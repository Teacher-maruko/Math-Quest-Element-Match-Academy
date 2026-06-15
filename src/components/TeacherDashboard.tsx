/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MathQuestion, MathCategory, Difficulty, Classroom, Homework } from '../types';
import { CATEGORIES, GRADES } from '../data/defaultQuestions';
import { 
  Users, BookOpen, Plus, Trash2, Edit3, Grid, Sparkles, Send, 
  BarChart2, FileText, Upload, Database, Check, RefreshCw, Layers 
} from 'lucide-react';

interface TeacherDashboardProps {
  questions: MathQuestion[];
  classes: Classroom[];
  homeworks: Homework[];
  onAddQuestion: (q: MathQuestion) => void;
  onDeleteQuestion: (id: string) => void;
  onAddClass: (className: string, grade: number) => void;
  onAddStudent: (classId: string, name: string, seat: number) => void;
  onAssignHomework: (hw: Homework) => void;
  allHomeworks: Homework[];
  setQuestions: React.Dispatch<React.SetStateAction<MathQuestion[]>>;
  setClasses: React.Dispatch<React.SetStateAction<Classroom[]>>;
}

export default function TeacherDashboard({
  questions,
  classes,
  homeworks,
  onAddQuestion,
  onDeleteQuestion,
  onAddClass,
  onAddStudent,
  onAssignHomework,
  allHomeworks,
  setQuestions,
  setClasses
}: TeacherDashboardProps) {
  const [activeTab, setActiveTab] = useState<'questions' | 'classes' | 'homework' | 'analytics'>('questions');

  // --- QUESTION MANAGEMENT STATE ---
  const [newQQuestion, setNewQQuestion] = useState('');
  const [newQOptions, setNewQOptions] = useState(['', '', '', '']);
  const [newQAnswer, setNewQAnswer] = useState<number>(0);
  const [newQCategory, setNewQCategory] = useState<MathCategory>('加法');
  const [newQDifficulty, setNewQDifficulty] = useState<Difficulty>('medium');
  const [newQGrade, setNewQGrade] = useState<number>(3);
  
  // AI Generator state
  const [aiGrade, setAiGrade] = useState<number>(3);
  const [aiCategory, setAiCategory] = useState<MathCategory>('加法');
  const [aiDifficulty, setAiDifficulty] = useState<Difficulty>('medium');
  const [aiCount, setAiCount] = useState<number>(5);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResultCount, setAiResultCount] = useState<number | null>(null);

  // Batch import text state
  const [batchText, setBatchText] = useState('');
  // Mock file import drag state
  const [importStatus, setImportStatus] = useState<string | null>(null);

  // --- CLASS MANAGEMENT STATE ---
  const [newClassName, setNewClassName] = useState('');
  const [newClassGrade, setNewClassGrade] = useState<number>(1);
  const [selectedClassId, setSelectedClassId] = useState<string>('');
  
  // Single student addition form state
  const [studentName, setStudentName] = useState('');
  const [studentSeat, setStudentSeat] = useState<number>(1);

  // Bulk student roster input state
  const [studentBulkText, setStudentBulkText] = useState('');

  // --- HOMEWORK SYSTEM STATE ---
  const [hwClassId, setHwClassId] = useState('');
  const [hwTheme, setHwTheme] = useState<MathCategory>('加法');
  const [hwDifficulty, setHwDifficulty] = useState<Difficulty>('medium');
  const [hwCount, setHwCount] = useState<number>(10);
  const [hwDueDate, setHwDueDate] = useState<string>('2026-06-25');

  // API Client-sided Trigger for AI Questions
  const generateAIQuestions = async () => {
    setAiLoading(true);
    setAiResultCount(null);
    try {
      const response = await fetch('/api/gemini/generate-questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          grade: aiGrade,
          category: aiCategory,
          difficulty: aiDifficulty,
          count: aiCount
        })
      });

      const data = await response.json();
      if (data.questions && data.questions.length > 0) {
        // Save generated questions to the main database list
        data.questions.forEach((q: MathQuestion) => {
          onAddQuestion(q);
        });
        setAiResultCount(data.questions.length);
      }
    } catch (e) {
      console.error('Generated AI error:', e);
      alert('自動生成失敗，請確認伺服器與網路連結。');
    } finally {
      setAiLoading(false);
    }
  };

  // Parsing standard manual batch text (Format: Question | Opt1,Opt2,Opt3,Opt4 | AnswerIndex0to3 | Difficulty | Category | Grade)
  const parseBatchQuestions = () => {
    if (!batchText.trim()) return;
    
    // Split by new line
    const lines = batchText.split('\n');
    let addedCount = 0;

    lines.forEach((line, idx) => {
      const parts = line.split('|');
      if (parts.length >= 6) {
        const qText = parts[0].trim();
        const choices = parts[1].split(',').map(o => o.trim());
        const ans = Number(parts[2].trim());
        const diff = parts[3].trim() as Difficulty;
        const cat = parts[4].trim() as MathCategory;
        const gr = Number(parts[5].trim());

        if (qText && choices.length === 4 && !isNaN(ans)) {
          const mockQ: MathQuestion = {
            id: `manual_batch_${Date.now()}_${idx}_${Math.random().toString(36).substr(2, 4)}`,
            question: qText,
            options: choices,
            answer: ans,
            difficulty: diff || 'medium',
            category: cat || '加法',
            grade: gr || 3,
            creator: 'teacher'
          };
          onAddQuestion(mockQ);
          addedCount++;
        }
      }
    });

    setBatchText('');
    alert(`成功匯入 ${addedCount} 題自訂題目！`);
  };

  // Mock Dropzone file reader simulation for .xlsx and .docx
  const simulateFileImport = (fileType: 'xlsx' | 'docx') => {
    setImportStatus('正在分析與重組檔案架構...');
    setTimeout(() => {
      if (fileType === 'xlsx') {
        // Mock parsing xlsx spreadsheet content
        const mockQuestions: MathQuestion[] = [
          {
            id: `xls_q_${Date.now()}_1`,
            question: '班級園遊會共買了 12 包紅蜜糖，每一包重 3/4 公斤，總共重多少公斤？',
            options: ['9 公斤', '8 公斤', '10 公斤', '12 公斤'],
            answer: 0,
            difficulty: 'medium',
            category: '分數',
            grade: 5,
            creator: 'teacher'
          },
          {
            id: `xls_q_${Date.now()}_2`,
            question: '小精靈把 2.4 公升的藥水與 0.8 公升的糖漿混合，混出來的水體共是多少公升？',
            options: ['3.2 公升', '3.0 公升', '2.8 公升', '3.5 公升'],
            answer: 0,
            difficulty: 'easy',
            category: '小數',
            grade: 4,
            creator: 'teacher'
          }
        ];
        mockQuestions.forEach(q => onAddQuestion(q));
        setImportStatus(`成功解析！已從 Excel 檔案匯入 2 題精選題目。`);
      } else {
        // Mock parsing word content
        const mockQuestions: MathQuestion[] = [
          {
            id: `doc_q_${Date.now()}_1`,
            question: '【邏輯推理】魔法天秤：一隻火狐狸法力等於三隻水蜘蛛。一隻水蜘蛛等於二顆雷光松果。十顆雷光松果法力足夠換到一隻火狐狸的力量嗎？還是還差幾顆？',
            options: ['足夠，還剩 4 顆', '不夠，還差 1 顆', '不夠，還差 2 顆', '剛好'],
            answer: 1,
            difficulty: 'hard',
            category: '邏輯推理',
            grade: 6,
            creator: 'teacher'
          }
        ];
        mockQuestions.forEach(q => onAddQuestion(q));
        setImportStatus(`成功解析！已從 Word 文件匯入 1 題素養題目。`);
      }
      setTimeout(() => setImportStatus(null), 3000);
    }, 1200);
  };

  // Complete manual addition
  const submitSingleQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQQuestion.trim() || newQOptions.some(o => !o.trim())) {
      alert('請填寫完整題目與4個選項！');
      return;
    }

    const manualQ: MathQuestion = {
      id: `manual_single_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      question: newQQuestion,
      options: [...newQOptions],
      answer: newQAnswer,
      difficulty: newQDifficulty,
      category: newQCategory,
      grade: newQGrade,
      creator: 'teacher'
    };

    onAddQuestion(manualQ);
    setNewQQuestion('');
    setNewQOptions(['', '', '', '']);
    setNewQAnswer(0);
    alert('手動題目新增成功！');
  };

  // Create class roster manual line-by-line parser "Seat, StudentName"
  const parseBulkStudents = () => {
    if (!selectedClassId || !studentBulkText.trim()) {
      alert('請先選擇班級，並輸入學徒名單！');
      return;
    }

    const lines = studentBulkText.split('\n');
    let addedCount = 0;

    const updatedClasses = classes.map(cls => {
      if (cls.id === selectedClassId) {
        const studentList = [...cls.students];
        lines.forEach(line => {
          const splitPt = line.split(',');
          if (splitPt.length >= 2) {
            const seat = Number(splitPt[0].trim());
            const sName = splitPt[1].trim();
            if (sName && !isNaN(seat)) {
              studentList.push({
                id: `student_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
                name: sName,
                seatNumber: seat
              });
              addedCount++;
            }
          }
        });
        return {
          ...cls,
          students: studentList.sort((a, b) => a.seatNumber - b.seatNumber)
        };
      }
      return cls;
    });

    setClasses(updatedClasses);
    setStudentBulkText('');
    alert(`成功匯入 ${addedCount} 位新魔法學徒！`);
  };

  // Add a single student
  const handleAddSingleStudent = () => {
    if (!selectedClassId || !studentName.trim()) return;
    onAddStudent(selectedClassId, studentName, studentSeat);
    setStudentName('');
    setStudentSeat(prev => prev + 1);
  };

  // Homework dispatch triggers
  const dispatchHomeworkAssignment = () => {
    if (!hwClassId) {
      alert('請先選擇指定指派的水晶班級！');
      return;
    }

    const matchedClass = classes.find(c => c.id === hwClassId);
    const hwTitle = `🧙‍♂️ ${matchedClass?.name || '班級'}：${hwTheme}魔法試煉`;

    const newHw: Homework = {
      id: `hw_${Date.now()}`,
      classId: hwClassId,
      theme: hwTheme,
      difficulty: hwDifficulty,
      count: hwCount,
      dueDate: hwDueDate,
      title: hwTitle,
      completedBy: []
    };

    onAssignHomework(newHw);
    alert(`作業指派成功！班級 [${matchedClass?.name}] 將會收到「${hwTheme}魔法試煉」任務！`);
  };

  return (
    <div id="teacher-dashboard-container" className="bg-[#FDF9F0] border-4 border-[#8E6E53] rounded-3xl p-6 shadow-md relative overflow-hidden tape-blue">
      
      {/* Decorative notebook binding paper strip layout */}
      <div className="absolute top-0 left-0 right-0 h-4 bg-[#8E6E53]"></div>
      
      {/* Tape decoration */}
      <div className="absolute -top-3 left-10 w-24 h-8 bg-blue-300/40 -rotate-3 border-b-2 border-blue-400/20"></div>
      <div className="absolute -top-2 right-12 w-20 h-8 bg-blue-300/40 rotate-6 border-b-2 border-blue-400/20 font-sans"></div>

      {/* Main Title */}
      <div className="flex flex-col items-center mb-6 pt-4 text-center">
        <h1 className="text-3xl font-extrabold text-[#5D4037] tracking-wider font-serif flex items-center gap-2">
          數位魔法學院 ‧ 教師智慧管理後台
        </h1>
        <p className="text-xs text-[#8E6E53] font-bold mt-1">
          設計無限智能題庫、查看學生答題分析雷達、指派作業，讓學習在三消消消樂中突飛猛進！
        </p>
      </div>

      {/* Core Tabs Navigator */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
        <button
          onClick={() => setActiveTab('questions')}
          className={`py-3.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs ${
            activeTab === 'questions'
              ? 'bg-[#8E6E53] text-[#FAF6EC] border-b-4 border-[#524037]'
              : 'bg-white border border-[#D4C3A3] text-[#8E6E53] hover:bg-[#FAF3E0]'
          }`}
        >
          <Database className="w-4 h-4" />
          魔法題庫與AI智能產題
        </button>
        <button
          onClick={() => setActiveTab('classes')}
          className={`py-3.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs ${
            activeTab === 'classes'
              ? 'bg-[#8E6E53] text-[#FAF6EC] border-b-4 border-[#524037]'
              : 'bg-white border border-[#D4C3A3] text-[#8E6E53] hover:bg-[#FAF3E0]'
          }`}
        >
          <Users className="w-4 h-4" />
          班級管理與學徒匯入
        </button>
        <button
          onClick={() => setActiveTab('homework')}
          className={`py-3.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs ${
            activeTab === 'homework'
              ? 'bg-[#8E6E53] text-[#FAF6EC] border-b-4 border-[#524037]'
              : 'bg-white border border-[#D4C3A3] text-[#8E6E53] hover:bg-[#FAF3E0]'
          }`}
        >
          <Send className="w-4 h-4" />
          作業派送魔法任務
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`py-3.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs ${
            activeTab === 'analytics'
              ? 'bg-[#8E6E53] text-[#FAF6EC] border-b-4 border-[#524037]'
              : 'bg-white border border-[#D4C3A3] text-[#8E6E53] hover:bg-[#FAF3E0]'
          }`}
        >
          <BarChart2 className="w-4 h-4" />
          學徒修行學習分析
        </button>
      </div>

      {/* Tab Area 1: QUESTIONS & GENIAL AI */}
      {activeTab === 'questions' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* AI automatic questioning generator (left side) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Gemini AI Box */}
            <div className="bg-[#E6DAC3]/50 border-2 border-amber-700/30 rounded-2xl p-5 shadow-sm">
              <h3 className="text-md font-black text-[#5E3C1C] mb-3 flex items-center gap-1.5">
                <Sparkles className="w-5 h-5 text-amber-700 animate-spin" />
                Gemini AI 自動出題
              </h3>
              <p className="text-[11px] text-[#8B7355] leading-relaxed mb-4">
                選擇年級、主題與難度，使用大模型為您自動生成高度融入魔法奇幻情境的精準數學素養題！
              </p>
              
              <div className="space-y-3 text-xs font-bold">
                <div>
                  <label className="block text-[#4A3728] mb-1">選擇國小年級</label>
                  <select
                    value={aiGrade}
                    onChange={(e) => setAiGrade(Number(e.target.value))}
                    className="w-full bg-[#FAF6EC] border-2 border-[#D2B48C] rounded-lg p-2"
                  >
                    {GRADES.map(g => <option key={g} value={g}>{g} 年級</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-[#4A3728] mb-1">主題分類</label>
                  <select
                    value={aiCategory}
                    onChange={(e) => setAiCategory(e.target.value as MathCategory)}
                    className="w-full bg-[#FAF6EC] border-2 border-[#D2B48C] rounded-lg p-2"
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-[#4A3728] mb-1">難易度</label>
                  <select
                    value={aiDifficulty}
                    onChange={(e) => setAiDifficulty(e.target.value as Difficulty)}
                    className="w-full bg-[#FAF6EC] border-2 border-[#D2B48C] rounded-lg p-2"
                  >
                    <option value="easy">初階易</option>
                    <option value="medium">中階中</option>
                    <option value="hard">各項挑戰（難）</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#4A3728] mb-1">產題數量</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={aiCount}
                    onChange={(e) => setAiCount(Number(e.target.value))}
                    className="w-full bg-[#FAF6EC] border-2 border-[#D2B48C] rounded-lg p-2"
                  />
                </div>

                <button
                  id="trigger-ai-btn"
                  onClick={generateAIQuestions}
                  disabled={aiLoading}
                  className="w-full mt-2 py-3 px-4 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white rounded-xl font-bold flex items-center justify-center gap-1.5 shadow"
                >
                  {aiLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      正在魔法灌注出題中...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 fill-white" />
                      釋放 AI 智能生成題目
                    </>
                  )}
                </button>

                {aiResultCount !== null && (
                  <div className="bg-emerald-50 border border-emerald-300 rounded-lg p-3 text-emerald-800 flex items-center gap-2">
                    <Check className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>魔法生成完畢！${aiResultCount} 題已自動注入下方學院題庫中囉！</span>
                  </div>
                )}
              </div>
            </div>

            {/* Simulating spreadsheet Excel / Word Drag box */}
            <div className="bg-[#FCFAF2] border-2 border-[#D2B48C] rounded-2xl p-5 shadow-sm space-y-4">
              <h4 className="text-xs font-black text-[#5E3C1C] flex items-center gap-1">
                <Upload className="w-4 h-4" />
                教材批次大宗匯入 (Excel / Word)
              </h4>
              <p className="text-[10px] text-gray-500 font-semibold leading-relaxed">
                教師可以使用學校的試題檔或大宗 Excel / Word 文件，拖拉或點擊快速匯入魔法大廳。
              </p>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => simulateFileImport('xlsx')}
                  className="p-3 border-2 border-dashed border-green-300 hover:border-green-500 rounded-xl bg-green-50/40 text-left text-[11px] font-bold text-green-950 flex flex-col items-center justify-center text-center gap-1 transition"
                >
                  <FileText className="w-5 h-5 text-green-600" />
                  <span>Excel 試作匯入 (.xlsx)</span>
                  <span className="text-[9px] text-gray-400 font-normal">題目|答案|難度|主題</span>
                </button>
                <button
                  onClick={() => simulateFileImport('docx')}
                  className="p-3 border-2 border-dashed border-blue-300 hover:border-blue-500 rounded-xl bg-blue-50/40 text-left text-[11px] font-bold text-blue-950 flex flex-col items-center justify-center text-center gap-1 transition"
                >
                  <FileText className="w-5 h-5 text-blue-600" />
                  <span>Word 試作匯入 (.docx)</span>
                  <span className="text-[9px] text-gray-400 font-normal">自動情境解析程式</span>
                </button>
              </div>

              {importStatus && (
                <div className="text-[11px] font-bold text-amber-900 bg-amber-50 rounded-lg p-2.5 text-center border mr-1">
                  💡 {importStatus}
                </div>
              )}
            </div>
          </div>

          {/* Core manual questions (center side list) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Form for manual item */}
            <form onSubmit={submitSingleQuestion} className="bg-white border-2 border-[#D2B48C] rounded-2xl p-5 shadow-sm space-y-4 text-xs font-bold">
              <span className="text-xs font-black text-[#5E3C1C] border-b border-amber-200 pb-1 flex items-center gap-1">
                ✏️ 魔法書自訂出手動題目 (新增題型)
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#4A3728] mb-1">所屬年級</label>
                  <select
                    value={newQGrade}
                    onChange={(e) => setNewQGrade(Number(e.target.value))}
                    className="w-full bg-[#FAF6EC] border p-2 rounded-lg"
                  >
                    {GRADES.map(g => <option key={g} value={g}>{g} 年級</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[#4A3728] mb-1">主題與對應魔力科</label>
                  <select
                    value={newQCategory}
                    onChange={(e) => setNewQCategory(e.target.value as MathCategory)}
                    className="w-full bg-[#FAF6EC] border p-2 rounded-lg"
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#4A3728] mb-1">題目命題敘述 (可適度融入探究情境)</label>
                <textarea
                  placeholder="例如：小火龍買了五個魔法盆栽，付了100金幣..."
                  value={newQQuestion}
                  onChange={(e) => setNewQQuestion(e.target.value)}
                  className="w-full bg-[#FAF6EC] border p-2 rounded-lg h-16 resize-none font-medium"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {newQOptions.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-1">
                    <input
                      type="radio"
                      name="newQAnswer"
                      checked={newQAnswer === idx}
                      onChange={() => setNewQAnswer(idx)}
                      className="shrink-0 accent-amber-600"
                    />
                    <input
                      type="text"
                      placeholder={`填寫選項 ${idx + 1}`}
                      value={opt}
                      onChange={(e) => {
                        const copy = [...newQOptions];
                        copy[idx] = e.target.value;
                        setNewQOptions(copy);
                      }}
                      className="w-full bg-[#FAF6EC] border p-2 rounded-lg font-medium"
                    />
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-dashed">
                <span className="text-[10px] text-amber-800/60 font-semibold">
                  ⚠️ 請選取圓點標示該選項為「正確解答」。
                </span>
                <button
                  type="submit"
                  className="py-2.5 px-5 bg-amber-700 hover:bg-amber-800 text-white rounded-xl font-bold flex items-center gap-1 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  保存此手動題目
                </button>
              </div>
            </form>

            {/* List of currently available questions in DB */}
            <div className="bg-[#FAF6EC] border-2 border-[#D2B48C] rounded-2xl p-5 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-black text-[#5E3C1C] flex items-center gap-1.5">
                  📁 智慧題庫清單 ({questions.length} 題已建檔)
                </h3>
                <span className="text-[10px] bg-[#EFE7D5] text-[#8B5A2B] font-extrabold px-2.5 py-0.5 rounded-full border">
                  支援動態大宗存取
                </span>
              </div>

              <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                {questions.map(q => (
                  <div key={q.id} className="bg-white border border-[#E9DCC9] rounded-xl p-3.5 shadow-xs flex justify-between items-start gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="bg-amber-100 text-amber-800 text-[10px] font-black px-2 py-0.5 rounded border border-amber-200">
                          {q.grade} 年級
                        </span>
                        <span className="bg-blue-105 text-blue-800 text-[10px] font-black px-2 py-0.5 rounded border border-blue-200 bg-blue-50">
                          {q.category}
                        </span>
                        <span className="bg-purple-105 text-purple-800 text-[10px] font-black px-2 py-0.5 rounded border border-purple-200 bg-purple-50">
                          {q.difficulty === 'easy' ? '易' : q.difficulty === 'medium' ? '中' : '難'}
                        </span>
                        {q.creator && (
                          <span className={`text-[9px] px-1.5 rounded ${
                            q.creator === 'ai' ? 'bg-indigo-100 text-indigo-700 font-bold border border-indigo-200' : 'bg-orange-100 text-orange-700'
                          }`}>
                            {q.creator === 'ai' ? '✨ AI 題' : '👨‍🏫 師建'}
                          </span>
                        )}
                      </div>
                      
                      <p className="text-xs font-bold text-[#4A3728] leading-relaxed">{q.question}</p>
                      
                      {/* Show option index answers */}
                      <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold text-gray-500">
                        {q.options.map((opt, oIdx) => (
                          <span key={oIdx} className={q.answer === oIdx ? 'text-green-600 font-extrabold' : ''}>
                            {oIdx + 1}. {opt} {q.answer === oIdx && ' (正解)'}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      id={`delete-question-${q.id}`}
                      onClick={() => onDeleteQuestion(q.id)}
                      className="p-1 px-2.5 border-2 border-[#E9DCC9] hover:bg-red-50 hover:border-red-400 text-gray-400 hover:text-red-500 rounded-lg transition shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab Area 2: CLASSES & ALUMNI ROSTERS */}
      {activeTab === 'classes' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Create Class Card */}
            <div className="bg-white border-2 border-[#D2B48C] rounded-2xl p-5 shadow-sm text-xs font-bold space-y-4">
              <span className="text-xs font-black text-[#5E3C1C] border-b border-amber-200 pb-1 flex items-center gap-1.5">
                🏰 建立新的修練班級
              </span>
              
              <div>
                <label className="block text-[#4A3728] mb-1">班級名稱 (精確漢字)</label>
                <input
                  type="text"
                  placeholder="例如：三年一班"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  className="w-full bg-[#FAF6EC] border p-2.5 rounded-lg font-medium text-[#4A3728]"
                />
              </div>

              <div>
                <label className="block text-[#4A3728] mb-1">對應學期難度年級</label>
                <select
                  value={newClassGrade}
                  onChange={(e) => setNewClassGrade(Number(e.target.value))}
                  className="w-full bg-[#FAF6EC] border p-2.5 rounded-lg"
                >
                  {GRADES.map(g => <option key={g} value={g}>{g} 年級</option>)}
                </select>
              </div>

              <button
                id="create-class-action"
                onClick={() => {
                  if (!newClassName.trim()) return;
                  onAddClass(newClassName, newClassGrade);
                  setNewClassName('');
                  alert('新班級建立成效！隨後請在其名單下匯入學徒與座號。');
                }}
                className="w-full py-2.5 bg-amber-700 hover:bg-amber-800 text-white rounded-lg flex items-center justify-center gap-1 shadow-sm"
              >
                <Plus className="w-4 h-4" />
                新增開班授課
              </button>
            </div>

            {/* Selected Class details / students roster bulk */}
            <div className="bg-white border-2 border-[#D2B48C] rounded-2xl p-5 shadow-sm text-xs font-bold space-y-4">
              <span className="text-xs font-black text-[#5E3C1C] border-b border-amber-200 pb-1 flex items-center gap-1.5">
                📋 分組匯入修練學長名單 (批次CSV格式)
              </span>

              <div>
                <label className="block text-[#4A3728] mb-1">選取指定修練班級</label>
                <select
                  value={selectedClassId}
                  onChange={(e) => setSelectedClassId(e.target.value)}
                  className="w-full bg-[#FAF6EC] border p-2.5 rounded-lg"
                >
                  <option value="">-- 請選取水晶班級 --</option>
                  {classes.map(cls => (
                    <option key={cls.id} value={cls.id}>{cls.name} ({cls.grade} 年級)</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[#4A3728] mb-1">批次學名清冊 (CSV格式 每一行：座號,姓名)</label>
                <textarea
                  placeholder="格式：
1,小櫻
2,佐助
3,鳴人"
                  value={studentBulkText}
                  onChange={(e) => setStudentBulkText(e.target.value)}
                  className="w-full bg-[#FAF6EC] border p-2 rounded-lg h-24 resize-none font-medium text-gray-700"
                ></textarea>
              </div>

              <button
                id="import-bulk-students"
                onClick={parseBulkStudents}
                className="w-full py-2.5 bg-amber-750 bg-amber-800 hover:bg-amber-900 text-white rounded-lg flex items-center justify-center gap-1"
              >
                <Plus className="w-4 h-4" />
                大宗學名名單快速登入
              </button>
            </div>
          </div>

          {/* Current rosters statistics visual */}
          <div className="bg-[#FCFAF2] border-2 border-[#D2B48C] rounded-2xl p-5 shadow-sm">
            <h3 className="text-[#5E3C1C] font-black text-xs mb-3">📁 目前開班與座號名單一覽 ({classes.length} 班)</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {classes.map(cls => (
                <div key={cls.id} className="bg-white border rounded-xl p-4 space-y-2.5 shadow-xs">
                  <div className="flex justify-between items-center border-b pb-1">
                    <span className="font-extrabold text-[#4A3728] text-sm">{cls.name}</span>
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-black px-2 rounded">
                      {cls.grade} 年級 ‧ 共 {cls.students.length} 人
                    </span>
                  </div>
                  
                  {/* Internal rosters list */}
                  <div className="max-h-28 overflow-y-auto space-y-1.5 pr-1 text-[11px] text-[#A0522D] font-bold">
                    {cls.students.length === 0 ? (
                      <span className="text-gray-400 font-normal italic">目前沒有任何學徒登記...</span>
                    ) : (
                      cls.students.map(std => (
                        <div key={std.id} className="flex justify-between bg-amber-50/50 p-1.5 rounded">
                          <span>{std.seatNumber} 號 ‧ {std.name}</span>
                          <span className="text-[10px] text-gray-400 font-normal">等級 1 修煉中</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab Area 3: HOMEWORK DESPATCH */}
      {activeTab === 'homework' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5">
            <div className="bg-white border-2 border-[#D2B48C] rounded-2xl p-5 shadow-sm text-xs font-bold space-y-4">
              <span className="text-xs font-black text-[#5E3C1C] border-b border-amber-200 pb-1 flex items-center gap-1.5">
                🔮 施法！分發今日數學修練修研
              </span>
              <p className="text-[11px] text-gray-505 text-gray-500 font-semibold leading-relaxed">
                指定班級，選取對應的十二大數術水晶、難度以及題數，即可同步至學生的個人面板，答對可加倍魔力產出！
              </p>

              <div>
                <label className="block text-[#4A3728] mb-1">指派水晶班級</label>
                <select
                  value={hwClassId}
                  onChange={(e) => setHwClassId(e.target.value)}
                  className="w-full bg-[#FAF6EC] border p-2.5 rounded-lg"
                >
                  <option value="">-- 選取指定對應班級 --</option>
                  {classes.map(cls => (
                    <option key={cls.id} value={cls.id}>{cls.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#4A3728] mb-1">選取主題分類</label>
                  <select
                    value={hwTheme}
                    onChange={(e) => setHwTheme(e.target.value as MathCategory)}
                    className="w-full bg-[#FAF6EC] border p-2.5 rounded-lg"
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[#4A3728] mb-1">指定限度</label>
                  <select
                    value={hwDifficulty}
                    onChange={(e) => setHwDifficulty(e.target.value as Difficulty)}
                    className="w-full bg-[#FAF6EC] border p-2.5 rounded-lg"
                  >
                    <option value="easy">初等易 (1 階)</option>
                    <option value="medium">中等適中 (2 階)</option>
                    <option value="hard">終極難關 (3 階)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#4A3728] mb-1">限制題數</label>
                  <input
                    type="number"
                    min="5"
                    max="50"
                    value={hwCount}
                    onChange={(e) => setHwCount(Number(e.target.value))}
                    className="w-full bg-[#FAF6EC] border p-2.5 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-[#4A3728] mb-1">交付截止期限</label>
                  <input
                    type="date"
                    value={hwDueDate}
                    onChange={(e) => setHwDueDate(e.target.value)}
                    className="w-full bg-[#FAF6EC] border p-2.5 rounded-lg"
                  />
                </div>
              </div>

              <button
                id="dispatch-homework-action"
                onClick={dispatchHomeworkAssignment}
                className="w-full py-3 bg-[#8B5A2B] hover:bg-[#5E3C1C] text-white rounded-xl text-xs font-black shadow-md flex items-center justify-center gap-1 transition"
              >
                <Send className="w-4 h-4" />
                廣播派送！全體派送魔法作業
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#FCFAF2] border-2 border-[#D2B48C] rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-black text-[#5E3C1C] flex items-center gap-1">
                📬 本學季修研已分派記錄清冊
              </h3>
              
              <div className="space-y-3 max-h-[440px] overflow-y-auto pr-1">
                {allHomeworks.length === 0 ? (
                  <div className="py-12 border-2 border-dashed rounded-xl bg-white text-center text-[#8B7355] font-bold">
                    <span>📃 目前尚無任何分派記錄。</span>
                  </div>
                ) : (
                  allHomeworks.map(hw => {
                    const cls = classes.find(c => c.id === hw.classId);
                    return (
                      <div key={hw.id} className="bg-white border rounded-xl p-4 flex justify-between items-start hover:border-amber-400 transition shadow-xs">
                        <div className="space-y-1 text-xs">
                          <h4 className="font-extrabold text-[#4A3728] text-sm">{hw.title}</h4>
                          <div className="flex gap-2 text-[10px] text-gray-500 font-bold mt-1">
                            <span className="bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded border">
                              {cls?.name || '班級'}
                            </span>
                            <span className="bg-gray-105 text-gray-800 px-1.5 py-0.2 rounded border bg-gray-50">
                              共 {hw.count} 題 ‧ 級難 {hw.difficulty === 'easy' ? '易' : hw.difficulty === 'medium' ? '中' : '難'}
                            </span>
                          </div>
                          <p className="text-[10px] text-red-700 font-bold mt-1.5">截止期限：{hw.dueDate}</p>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="bg-emerald-50 text-emerald-800 text-[10px] font-black border border-emerald-200 px-2 py-0.5 rounded-full inline-block">
                            已派送成功
                          </span>
                          <div className="text-[10px] text-gray-400 mt-2">已完成人數：{hw.completedBy.length} 人</div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab Area 4: LEARNING ANALYTICS RADAR */}
      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <div className="lg:col-span-4 bg-white border-2 border-[#D2B48C] rounded-2xl p-5 shadow-sm text-xs font-bold space-y-4">
            <span className="text-xs font-black text-[#5E3C1C] border-b border-amber-200 pb-1 flex items-center gap-1">
              📊 修煉資料來源設定
            </span>
            
            <div>
              <label className="block text-[#4A3728] mb-1">班級篩選</label>
              <select className="w-full bg-[#FAF6EC] border p-2.5 rounded-lg text-gray-700">
                {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-[#4A3728] mb-1">快速導出修煉學情 excel</label>
              <button 
                onClick={() => alert('已生成本學季班級學習成長曲線 Excel 報表，成功導出學生學程記案！')}
                className="w-full py-2.5 border-2 border-amber-700 hover:bg-amber-600 hover:text-white rounded-lg text-amber-800 font-black flex items-center justify-center gap-1 transition"
              >
                <Upload className="w-4 h-4 rotate-180" />
                匯出全班學習報表
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 bg-white border-2 border-[#D2B48C] rounded-2xl p-5 shadow-sm space-y-6">
            <span className="text-xs font-black text-[#5E3C1C] border-b border-amber-200 pb-1 block">
              📈 學期核心成長雷達與常錯主題分析
            </span>

            {/* Simulated Charts layout with beautiful styled elements */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Analytics item 1: Correct rates */}
              <div className="border border-[#E9DCC9] rounded-xl p-4 bg-[#FAF6EC]/30">
                <h4 className="text-xs font-black text-[#8B5A2B] mb-3">學徒答題答對率排行</h4>
                <div className="space-y-2 text-xs font-bold text-gray-700">
                  <div className="flex justify-between items-center bg-white p-2 rounded">
                    <span>1. 林小櫻同學 (三年一班)</span>
                    <span className="text-green-650 text-green-700">96 %</span>
                  </div>
                  <div className="flex justify-between items-center bg-white p-2 rounded">
                    <span>2. 宇智佐助同學 (三年一班)</span>
                    <span className="text-green-650 text-green-700">92 %</span>
                  </div>
                  <div className="flex justify-between items-center bg-white p-2 rounded">
                    <span>3. 鳴人君大師 (三年一班)</span>
                    <span className="text-yellow-650 text-yellow-750">75 %</span>
                  </div>
                </div>
              </div>

              {/* Analytics item 2: Weak themes */}
              <div className="border border-[#E9DCC9] rounded-xl p-4 bg-[#FAF6EC]/30">
                <h4 className="text-xs font-black text-[#8B5A2B] mb-3">學院常錯題型排行 (最待強化主題)</h4>
                <div className="space-y-2 text-xs font-bold text-gray-700">
                  <div className="flex justify-between items-center bg-white p-2 rounded">
                    <span>💥 分數之極限題 (第四章)</span>
                    <span className="text-red-700">錯誤率 45%</span>
                  </div>
                  <div className="flex justify-between items-center bg-white p-2 rounded">
                    <span>💥 幾何周長面積 (第三章)</span>
                    <span className="text-red-700">錯誤率 32%</span>
                  </div>
                  <div className="flex justify-between items-center bg-white p-2 rounded">
                    <span>💥 應用題生活探究 (第二章)</span>
                    <span className="text-yellow-700">錯誤率 24%</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Graph Visual curve */}
            <div className="border border-[#E9DCC9] rounded-xl p-4 bg-[#FAF6EC]/30 text-center text-xs font-semibold text-gray-500">
              <h4 className="text-xs font-black text-[#8B5A2B] text-left mb-2">週平均作答正確率成長曲線</h4>
              <div className="h-28 flex items-end gap-3.5 justify-center pt-4 border-b border-gray-300">
                <div className="w-10 bg-amber-400 h-10 rounded-t flex items-center justify-center text-[9px] font-black text-[#4A3728]">52%</div>
                <div className="w-10 bg-amber-500 h-16 rounded-t flex items-center justify-center text-[9px] font-black text-[#4A3728]">65%</div>
                <div className="w-10 bg-amber-600 h-20 rounded-t flex items-center justify-center text-[9px] font-black text-[#4A3728]">78%</div>
                <div className="w-10 bg-amber-700 h-24 rounded-t flex items-center justify-center text-[9px] font-black text-[#4A3728]">89%</div>
              </div>
              <div className="flex justify-between px-6 text-[9px] mt-1 font-bold">
                <span>第一週</span>
                <span>第二週</span>
                <span>第三週</span>
                <span>第四週</span>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
