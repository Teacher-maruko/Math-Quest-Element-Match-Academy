/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Math Quest: Element Match Academy Types

export type MathCategory = 
  | '加法'
  | '減法'
  | '乘法'
  | '除法'
  | '分數'
  | '小數'
  | '幾何'
  | '時間'
  | '重量與容量'
  | '應用題'
  | '邏輯推理'
  | '素養題';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface MathQuestion {
  id: string;
  question: string;
  options: string[];
  answer: number; // Index in options (0-3)
  difficulty: Difficulty;
  category: MathCategory;
  grade: number; // 1-6
  creator?: 'system' | 'teacher' | 'ai';
}

export type ElementType = 'fire' | 'water' | 'wood' | 'thunder' | 'crystal' | 'star';

export const ELEMENT_INFO: Record<ElementType, { name: string; symbol: string; color: string; bg: string }> = {
  fire: { name: '火元素', symbol: '🔥', color: 'text-red-500', bg: 'bg-red-100 hover:bg-red-200 border border-red-300' },
  water: { name: '水元素', symbol: '💧', color: 'text-blue-500', bg: 'bg-blue-100 hover:bg-blue-200 border border-blue-300' },
  wood: { name: '木元素', symbol: '🌱', color: 'text-green-500', bg: 'bg-green-100 hover:bg-green-200 border border-green-300' },
  thunder: { name: '雷元素', symbol: '⚡', color: 'text-yellow-500', bg: 'bg-yellow-100 hover:bg-yellow-200 border border-yellow-300' },
  crystal: { name: '水晶元素', symbol: '💎', color: 'text-cyan-500', bg: 'bg-cyan-100 hover:bg-cyan-200 border border-cyan-300' },
  star: { name: '星光元素', symbol: '⭐', color: 'text-purple-500', bg: 'bg-purple-100 hover:bg-purple-200 border border-purple-300' },
};

export interface GridItem {
  id: string; // Dynamic ID for tracking
  row: number;
  col: number;
  type: ElementType;
  isSpecial?: 'row' | 'column' | 'rainbow'; // 4-match or 5-match
  isMatched?: boolean;
}

export interface Pet {
  id: string;
  name: string;
  element: ElementType;
  bonusType: 'xp' | 'gold' | 'mana' | 'damage';
  bonusValue: number; // e.g. 1.15 (+15%), or static addition
  description: string;
  cost: number;
  unlocked: boolean;
  avatar: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  requirement: string;
  unlockedAt?: string;
  icon: string;
  progressMax: number;
  currentProgress: number;
}

export interface UserStats {
  totalPlayed: number;
  totalCorrect: number;
  timeSpent: number; // in seconds
  themeAccuracy: Record<string, { total: number; correct: number }>;
}

export interface Homework {
  id: string;
  classId: string;
  theme: MathCategory;
  difficulty: Difficulty;
  count: number;
  dueDate: string;
  title: string;
  completedBy: string[]; // List of student IDs
}

export interface Student {
  id: string;
  name: string;
  seatNumber: number;
  classId: string;
  grade: number;
  level: number;
  xp: number;
  gold: number;
  activePetId: string | null;
  ownedPetIds: string[];
  currentTitle: string;
  ownedTitles: string[];
  unlockedChapter: number;
  unlockedLevel: number; // Current Level in chapter (1-5)
  stats: UserStats;
  completedHomeworkIds: string[];
}

export interface Teacher {
  id: string;
  name: string;
  schoolName: string;
  classes: string[]; // Class IDs
}

export interface Classroom {
  id: string;
  name: string;
  grade: number;
  teacherId: string;
  students: {
    id: string;
    name: string;
    seatNumber: number;
  }[];
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  className: string;
  score: number; // e.g. Max Stage or XP or Answer count
  correctRate: number; // percentage
  level: number;
  completedCount: number;
  unlockedChapter: number;
  timestamp: string;
}

export interface Monster {
  id: string;
  name: string;
  hp: number;
  maxHp: number;
  goldReward: number;
  xpReward: number;
  avatar: string;
  skillName: string;
  skillText: string;
  isBoss: boolean;
  elementWeakness?: ElementType;
}

export interface Chapter {
  id: number;
  name: string;
  description: string;
  bgGradient: string; // CSS bg gradient
  textColor: string;
  levels: {
    levelNum: number;
    name: string;
    monster: Monster;
  }[];
}
