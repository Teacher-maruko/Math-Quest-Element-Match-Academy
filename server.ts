/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GoogleGenAI
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  console.log('Gemini API Key detected. Initializing client...');
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.log('No GEMINI_API_KEY found. AI Question generation will run in offline demo mode.');
}

// REST API for AI Question Generation
app.post('/api/gemini/generate-questions', async (req, res) => {
  const { grade, category, difficulty, count = 5 } = req.body;

  if (!grade || !category || !difficulty) {
    return res.status(400).json({ error: '缺少必要參數：grade, category, difficulty' });
  }

  // Offline Mock fallback questions if AI is not initialized
  if (!ai) {
    console.log('Running offline fallback for AI prompt generation.');
    return res.json({
      success: true,
      mode: 'offline-mock',
      questions: generateOfflineMockQuestions(Number(grade), category, difficulty, Number(count))
    });
  }

  try {
    const prompt = `請為臺灣國小學童設計 ${count} 題數學練習題。
    年級：國小 ${grade} 年級
    主題：${category}
    難度：${difficulty} (請依照當前年級主題的易、中、難出題)
    語言設定：必須使用繁體中文(臺灣語系及繁體常用字)，用語及慣用語需符合臺灣國小學生的理解程度，例如：「公尺」(不是米)、「公升」(不是升)、「公克」(不是克)、「公里」、「原子筆」、「園遊會」、「橡皮擦」、「鉛筆」、「貼紙」等。不要出現中國用語或怪異語感。
    題型風格：請融入「魔法世界、元素學院、史萊姆、水晶、法力、魔法藥水、獨角獸」等奇幻有趣的RPG題材，讓題目更有代入型！
    每個題目必須提供 4 個選項(options)，並指出正確答案的索引數值(answer, 範圍為 0 到 3，對應選項陣列 index)，答案索引對應的內容必須是唯一正確的！`;

    console.log(`Calling Gemini (gemini-3.5-flash) to generate ${category} questions for Grade ${grade}...`);
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `You are an expert Taiwanese elementary school mathematics teacher and educational game developer. 
        Your job is to generate mathematics questions based on requested grade, theme, and difficulty.
        You must output valid JSON strictly containing an array of math questions matching the requested schema. Do not output anything except the JSON array.`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: {
                type: Type.STRING,
                description: 'The mathematics question statement incorporating a magical fantasy RPG scenario, written in Taiwan traditional Chinese.'
              },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Exactly 4 multiple choice options. Include values, metrics or strings.'
              },
              answer: {
                type: Type.INTEGER,
                description: '0-based index of the correct option in options array (0 to 3).'
              }
            },
            required: ['question', 'options', 'answer']
          }
        }
      }
    });

    const textOutput = response.text || '[]';
    console.log('Gemini generated successfully.');
    const parsedQuestions = JSON.parse(textOutput.trim());

    // Inject unique ID, grade, category, difficulty, and creator
    const formattedQuestions = parsedQuestions.map((q: any, idx: number) => ({
      id: `ai_${Date.now()}_${idx}_${Math.random().toString(36).substr(2, 5)}`,
      question: q.question,
      options: q.options,
      answer: Number(q.answer) % 4, // Constraint to 0-3
      difficulty: difficulty,
      category: category,
      grade: Number(grade),
      creator: 'ai'
    }));

    return res.json({
      success: true,
      mode: 'ai',
      questions: formattedQuestions
    });

  } catch (error: any) {
    console.error('Gemini API call failed:', error);
    return res.status(500).json({
      error: 'AI 自動生成失敗，切換至本機備用題目庫。',
      details: error.message,
      fallback: true,
      questions: generateOfflineMockQuestions(Number(grade), category, difficulty, Number(count))
    });
  }
});

// Helper function to generate high-quality fallback questions offline when no API key exists or on error
function generateOfflineMockQuestions(grade: number, category: string, difficulty: string, count: number) {
  const generated: any[] = [];
  const suffix = difficulty === 'easy' ? '（初階練習）' : difficulty === 'medium' ? '（進階挑戰）' : '（終極大考驗）';
  
  for (let i = 1; i <= count; i++) {
    // We compose interactive themed math questions matching the requested category
    let questionText = '';
    let opts: string[] = [];
    let ansIdx = 0;

    switch (category) {
      case '加法':
        questionText = `【魔法草原】學徒小華收集了 ${10 * i} 顆火元素水晶，又在路上撿起 ${5 * i} 顆，他現在共有幾顆水晶？`;
        opts = [`${15 * i} 顆`, `${12 * i} 顆`, `${8 * i} 顆`, `${18 * i} 顆`].sort(() => Math.random() - 0.5);
        ansIdx = opts.indexOf(`${15 * i} 顆`);
        break;
      case '減法':
        questionText = `【元素降溫】水精靈的法力值有 ${100 * i} 點，施展了一次防禦泡泡消耗了 ${25 * i} 點，法力還剩下幾點？`;
        opts = [`${75 * i} 點`, `${80 * i} 點`, `${50 * i} 點`, `${90 * i} 點`].sort(() => Math.random() - 0.5);
        ansIdx = opts.indexOf(`${75 * i} 點`);
        break;
      case '乘法':
        questionText = `【學院種植】一個木盆能生長出 ${4 * i} 朵幸運草，法術灌溉後種了 8 個木盆，總共能生長出幾朵幸運草？`;
        opts = [`${32 * i} 朵`, `${24 * i} 朵`, `${36 * i} 朵`, `${40 * i} 朵`].sort(() => Math.random() - 0.5);
        ansIdx = opts.indexOf(`${32 * i} 朵`);
        break;
      case '除法':
        questionText = `【魔藥配給】高塔大魔導師想把 ${30 * i} 瓶體力藥水，平均分裝到 5 個魔法背袋，每個背袋能分到幾瓶？`;
        opts = [`${6 * i} 瓶`, `${5 * i} 瓶`, `${7 * i} 瓶`, `${8 * i} 瓶`].sort(() => Math.random() - 0.5);
        ansIdx = opts.indexOf(`${6 * i} 瓶`);
        break;
      case '分數':
        questionText = `【星河披薩】一個完整的星光魔法陣，被切成等比例的 8 瓣。如果魔王搶走了 ${3} 瓣，還剩下星光魔法陣的幾分之幾？`;
        opts = ['5/8', '3/8', '8/5', '1/2'];
        ansIdx = 0;
        break;
      case '幾何':
        questionText = `【神殿邊長】幾何神殿正方形祭壇的四個邊長總和是 ${20 * i} 公尺，請問每一個邊長是多少公尺？`;
        opts = [`${5 * i} 公尺`, `${4 * i} 公尺`, `${10 * i} 公尺`, `${8 * i} 公尺`].sort(() => Math.random() - 0.5);
        ansIdx = opts.indexOf(`${5 * i} 公尺`);
        break;
      case '邏輯推理':
        questionText = `【天秤大解密】若 1 隻火靈獸 的法力等於 2 隻水精靈，而 1 隻水精靈 等於 3 隻木樹精。那麼 2 隻火靈獸等於幾隻木樹精的力量？`;
        opts = ['12 隻', '6 隻', '10 隻', '8 隻'];
        ansIdx = 0;
        break;
      default:
        // Generic themed question
        questionText = `【魔王之謎-${category}】魔法學院期末考：這題是一道關於${category}的${suffix}。數值是 ${20 * i} 與 ${5 * i}，正確答案在選項中。`;
        opts = [`正確答案是 ${25 * i}`, `錯誤答案 ${20 * i}`, `錯誤答案 ${15 * i}`, `錯誤答案 ${100 * i}`].sort(() => Math.random() - 0.5);
        ansIdx = opts.indexOf(`正確答案是 ${25 * i}`);
    }

    generated.push({
      id: `ai_local_${Date.now()}_${i}_${Math.random().toString(36).substr(2, 4)}`,
      question: questionText,
      options: opts,
      answer: ansIdx,
      difficulty: difficulty,
      category: category,
      grade: grade,
      creator: 'ai'
    });
  }
  return generated;
}

// Vite integration middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Full-stack server for Math Quest active at http://localhost:${PORT}`);
  });
}

startServer();
