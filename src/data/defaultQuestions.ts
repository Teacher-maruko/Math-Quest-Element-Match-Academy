/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MathQuestion, MathCategory } from '../types';

export const DEFAULT_QUESTIONS: MathQuestion[] = [
  // Grade 1-2 Math questions
  {
    id: 'g1_add_1',
    question: '魔法藥水瓶左邊有 5 個，右邊有 4 個，合起來共有幾個藥水瓶？',
    options: ['8 個', '9 個', '10 個', '7 個'],
    answer: 1,
    difficulty: 'easy',
    category: '加法',
    grade: 1,
    creator: 'system'
  },
  {
    id: 'g1_sub_1',
    question: '學院大廳原本放了 10 本魔法書，被借走 4 本後，還剩下幾本？',
    options: ['5 本', '6 本', '7 本', '8 本'],
    answer: 1,
    difficulty: 'easy',
    category: '減法',
    grade: 1,
    creator: 'system'
  },
  {
    id: 'g2_mul_1',
    question: '小樹精每天可以收集 3 顆雷光石，一星期（7天）總共可以收集幾顆雷光石？',
    options: ['18 顆', '21 顆', '24 顆', '15 顆'],
    answer: 1,
    difficulty: 'easy',
    category: '乘法',
    grade: 2,
    creator: 'system'
  },
  {
    id: 'g2_div_1',
    question: '老師把 24 枝魔法筆平分給 4 位學徒，每個人可以拿到幾枝魔法筆？',
    options: ['5 枝', '6 枝', '7 枝', '8 枝'],
    answer: 1,
    difficulty: 'easy',
    category: '除法',
    grade: 2,
    creator: 'system'
  },
  // Grade 3-4 Math questions
  {
    id: 'g3_frac_1',
    question: '一箱魔法蛋糕平分成 8 塊，小火龍吃了其中 3 塊，那是吃了幾箱蛋糕？',
    options: ['3/8 箱', '8/3 箱', '5/8 箱', '1/8 箱'],
    answer: 0,
    difficulty: 'medium',
    category: '分數',
    grade: 3,
    creator: 'system'
  },
  {
    id: 'g3_dec_1',
    question: '一根魔法蠟燭長 1 公尺，燒掉 0.4 公尺後，還剩下多長？',
    options: ['0.5 公尺', '0.6 公尺', '0.7 公尺', '0.4 公尺'],
    answer: 1,
    difficulty: 'medium',
    category: '小數',
    grade: 3,
    creator: 'system'
  },
  {
    id: 'g3_geom_1',
    question: '一個正方形圍牆，每邊長 9 公尺，周長是多少公尺？',
    options: ['18 公尺', '24 公尺', '36 公尺', '45 公尺'],
    answer: 2,
    difficulty: 'medium',
    category: '幾何',
    grade: 3,
    creator: 'system'
  },
  {
    id: 'g3_time_1',
    question: '小雷鳥從下午 1 點 45 分開始訓練，練習了 50 分鐘，結束是多少時間？',
    options: ['下午 2 點 35 分', '下午 2 點 45 分', '下午 2 點 25 分', '下午 2 點 15 分'],
    answer: 0,
    difficulty: 'medium',
    category: '時間',
    grade: 3,
    creator: 'system'
  },
  // Grade 4-5 Math questions
  {
    id: 'g4_weight_1',
    question: '水精靈的魔法盆載重限制是 3 公斤。現在裝了 1500 公克的魔光沙與 800 公克的星河碎屑，還能再裝多重？',
    options: ['700 公克', '800 公克', '1000 公克', '500 公克'],
    answer: 0,
    difficulty: 'medium',
    category: '重量與容量',
    grade: 4,
    creator: 'system'
  },
  {
    id: 'g4_app_1',
    question: '新學員小強買了 3 瓶價格一樣的魔力藥水，付了 500 元，找回 140 元，一瓶藥水多少元？',
    options: ['110 元', '120 元', '130 元', '140 元'],
    answer: 1,
    difficulty: 'medium',
    category: '應用題',
    grade: 4,
    creator: 'system'
  },
  {
    id: 'g5_log_1',
    question: '有一個魔法寶箱的密碼是 4 個數字：1、3、5、7。根據提示：第一位數字最大、最後一位是最小奇數、第三位比第二位小、但大於最後一位。請問密碼為何？',
    options: ['7-5-3-1', '7-3-5-1', '5-7-3-1', '7-1-5-3'],
    answer: 0,
    difficulty: 'hard',
    category: '邏輯推理',
    grade: 5,
    creator: 'system'
  },
  {
    id: 'g5_lit_1',
    question: '魔法學院配合環保，全院飲用水改用大桶儲水。一桶大水盆有 12 公升。如果每位新學員每天用 350 毫升洗漱，共 30 位學員，這盆水夠用嗎？如果不夠，差多少？如果夠，剩多少？',
    options: [
      '夠用，還剩下 1.5 公升',
      '不夠用，還少 1.5 公升',
      '夠用，還剩下 2 公升',
      '不夠用，還少 2.5 公升'
    ],
    answer: 0,
    difficulty: 'hard',
    category: '素養題',
    grade: 5,
    creator: 'system'
  },
  // Grade 6 Math questions
  {
    id: 'g6_frac_2',
    question: '一包魔法肥料重 2又1/2 公斤，分裝到每袋可裝 5/8 公斤的小袋子中，共可裝成幾袋？',
    options: ['3 袋', '4 袋', '5 袋', '6 袋'],
    answer: 1,
    difficulty: 'hard',
    category: '分數',
    grade: 6,
    creator: 'system'
  },
  {
    id: 'g6_app_3',
    question: '魔法學院招收新生，第一天面試錄取率是 15%，有 120 位錄取。請問第一天共有多少人參加面試？',
    options: ['600 人', '800 人', '1000 人', '1200 人'],
    answer: 1,
    difficulty: 'hard',
    category: '應用題',
    grade: 6,
    creator: 'system'
  },
  {
    id: 'g6_geom_2',
    question: '一個圓形魔法陣的半徑是 10 公分，請問這個圓形魔法陣的面積大約是多少平方公分？（圓周率用 3.14 算）',
    options: ['31.4 平方公分', '62.8 平方公分', '314 平方公分', '157 平方公分'],
    answer: 2,
    difficulty: 'medium',
    category: '幾何',
    grade: 6,
    creator: 'system'
  }
];

export const CATEGORIES: MathCategory[] = [
  '加法',
  '減法',
  '乘法',
  '除法',
  '分數',
  '小數',
  '幾何',
  '時間',
  '重量與容量',
  '應用題',
  '邏輯推理',
  '素養題'
];

export const GRADES = [1, 2, 3, 4, 5, 6];
