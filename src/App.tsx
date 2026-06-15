/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  MathQuestion, Student, Pet, Classroom, Homework, LeaderboardEntry, Monster,
  ElementType, MathCategory, Achievement
} from './types';
import { DEFAULT_QUESTIONS, CATEGORIES } from './data/defaultQuestions';
import { PETS_STORE, DEFAULT_ACHIEVEMENTS } from './data/chaptersData';
import GameWorldMap from './components/GameWorldMap';
import MatchThreeGame from './components/MatchThreeGame';
import MathQuestionModal from './components/MathQuestionModal';
import StudentProfile from './components/StudentProfile';
import TeacherDashboard from './components/TeacherDashboard';
import Leaderboard from './components/Leaderboard';
import { 
  Shield, Star, Sparkles, BookOpen, User, Users, Trophy, LogOut, 
  Settings, Award, HelpCircle, Gamepad2, Send, ChevronRight 
} from 'lucide-react';

export default function App() {
  // --- ROLE AND SESSION STATES ---
  const [userRole, setUserRole] = useState<'guest' | 'student' | 'teacher'>('guest');
  const [activeStudentName, setActiveStudentName] = useState<string>('');
  const [selectedStudentGrade, setSelectedStudentGrade] = useState<number>(3);
  const [activeTab, setActiveTab] = useState<'adventure' | 'profile' | 'leaderboard' | 'homework'>('adventure');

  // --- CORE SYSTEM DATA STATES (Offline-first / LocalStorage persistent) ---
  const [questions, setQuestions] = useState<MathQuestion[]>([]);
  const [classes, setClasses] = useState<Classroom[]>([]);
  const [homeworks, setHomeworks] = useState<Homework[]>([]);
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);
  const [allPets, setAllPets] = useState<Pet[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  // --- ACTIVE GAME LOOP BATTLE STATES ---
  const [activeMonster, setActiveMonster] = useState<Monster | null>(null);
  const [activeChapterId, setActiveChapterId] = useState<number | null>(null);
  const [activeLevelNum, setActiveLevelNum] = useState<number | null>(null);
  const [completedChapters, setCompletedChapters] = useState<number[]>([]);
  const [battleMana, setBattleMana] = useState<number>(40);

  // --- MATH QUESTION MODAL CONTROL ---
  const [activeAnsweringQuestion, setActiveAnsweringQuestion] = useState<MathQuestion | null>(null);
  const [homeworkModalQuestion, setHomeworkModalQuestion] = useState<MathQuestion | null>(null);
  const [activeHomeworkItem, setActiveHomeworkItem] = useState<Homework | null>(null);
  const [homeworkAnswerIdx, setHomeworkAnswerIdx] = useState<number>(0);

  // --- INITIAL MOUNT LOAD & POPULATE ---
  useEffect(() => {
    // 1. Load questions
    const savedQuestions = localStorage.getItem('mq_questions');
    if (savedQuestions) {
      setQuestions(JSON.parse(savedQuestions));
    } else {
      setQuestions(DEFAULT_QUESTIONS);
      localStorage.setItem('mq_questions', JSON.stringify(DEFAULT_QUESTIONS));
    }

    // 2. Load classes & students
    const savedClasses = localStorage.getItem('mq_classes');
    if (savedClasses) {
      setClasses(JSON.parse(savedClasses));
    } else {
      const defaultClasses: Classroom[] = [
        {
          id: '三年一班',
          name: '三年一班（青藤系）',
          grade: 3,
          teacherId: 't_阿卡斯',
          students: [
            { id: 'st_1', name: '小櫻', seatNumber: 1 },
            { id: 'st_2', name: '大雄', seatNumber: 2 },
            { id: 'st_3', name: '鳴人', seatNumber: 3 },
          ]
        },
        {
          id: '五年六班',
          name: '五年六班（高塔系）',
          grade: 5,
          teacherId: 't_阿卡斯',
          students: [
            { id: 'st_4', name: '靜香', seatNumber: 1 },
            { id: 'st_5', name: '小蓮', seatNumber: 2 },
          ]
        }
      ];
      setClasses(defaultClasses);
      localStorage.setItem('mq_classes', JSON.stringify(defaultClasses));
    }

    // 3. Load active pets state
    const savedPets = localStorage.getItem('mq_pets');
    if (savedPets) {
      setAllPets(JSON.parse(savedPets));
    } else {
      setAllPets(PETS_STORE);
      localStorage.setItem('mq_pets', JSON.stringify(PETS_STORE));
    }

    // 4. Load achievements
    const savedAchievements = localStorage.getItem('mq_achievements');
    if (savedAchievements) {
      setAchievements(JSON.parse(savedAchievements));
    } else {
      setAchievements(DEFAULT_ACHIEVEMENTS);
      localStorage.setItem('mq_achievements', JSON.stringify(DEFAULT_ACHIEVEMENTS));
    }

    // 5. Load homework tasks
    const savedHw = localStorage.getItem('mq_homework');
    if (savedHw) {
      setHomeworks(JSON.parse(savedHw));
    } else {
      const initialHw: Homework[] = [
        {
          id: 'hw_init_1',
          classId: '三年一班',
          theme: '乘法',
          difficulty: 'medium',
          count: 5,
          dueDate: '2026-06-25',
          title: '三年一班：乘法魔法精靈試煉',
          completedBy: []
        }
      ];
      setHomeworks(initialHw);
      localStorage.setItem('mq_homework', JSON.stringify(initialHw));
    }

    // 6. Generate mock leaderboards
    const savedLb = localStorage.getItem('mq_leaderboard');
    if (savedLb) {
      setLeaderboard(JSON.parse(savedLb));
    } else {
      // Create high records
      const defaultLb: LeaderboardEntry[] = [
        { id: 'st_1', name: '小櫻', className: '三年一班', score: 3200, correctRate: 95, level: 7, completedCount: 45, unlockedChapter: 3, timestamp: '1' },
        { id: 'st_3', name: '鳴人', className: '三年一班', score: 2850, correctRate: 78, level: 6, completedCount: 30, unlockedChapter: 2, timestamp: '2' },
        { id: 'st_4', name: '靜香', className: '五年六班', score: 4800, correctRate: 98, level: 10, completedCount: 65, unlockedChapter: 5, timestamp: '3' },
        { id: 'st_mock_1', name: '李阿龍', className: '三年一班', score: 1800, correctRate: 85, level: 4, completedCount: 20, unlockedChapter: 2, timestamp: '4' }
      ];
      setLeaderboard(defaultLb);
      localStorage.setItem('mq_leaderboard', JSON.stringify(defaultLb));
    }

    // 7. Auto login last student/teacher if exists
    const lastRole = localStorage.getItem('mq_last_role');
    if (lastRole === 'student') {
      const lastStudentData = localStorage.getItem('mq_active_student');
      if (lastStudentData) {
        setCurrentStudent(JSON.parse(lastStudentData));
        setUserRole('student');
      }
    } else if (lastRole === 'teacher') {
      setUserRole('teacher');
    }
  }, []);

  // --- SAVE SYSTEM HELPER TRIGGERS ---
  const saveAllToStorage = (studentObj: Student | null, updatedClasses = classes, updatedHws = homeworks, updatedLb = leaderboard, updatedQs = questions) => {
    if (studentObj) {
      localStorage.setItem('mq_active_student', JSON.stringify(studentObj));
      setCurrentStudent(studentObj);
      
      // Update leaderboard score representation
      const existsIndex = updatedLb.findIndex(e => e.id === studentObj.id);
      const totalCorrectAnswered = studentObj.stats.totalCorrect;
      const rate = studentObj.stats.totalPlayed > 0 
        ? Math.round((studentObj.stats.totalCorrect / studentObj.stats.totalPlayed) * 100) 
        : 0;

      const newLbEntry: LeaderboardEntry = {
        id: studentObj.id,
        name: studentObj.name,
        className: studentObj.classId,
        score: studentObj.xp * 10 + studentObj.gold, // Rank score logic
        correctRate: rate || 80,
        level: studentObj.level,
        completedCount: totalCorrectAnswered,
        unlockedChapter: studentObj.unlockedChapter,
        timestamp: new Date().toISOString()
      };

      if (existsIndex >= 0) {
        updatedLb[existsIndex] = newLbEntry;
      } else {
        updatedLb.push(newLbEntry);
      }
      localStorage.setItem('mq_leaderboard', JSON.stringify(updatedLb));
      setLeaderboard([...updatedLb]);
    }
    
    localStorage.setItem('mq_classes', JSON.stringify(updatedClasses));
    localStorage.setItem('mq_homework', JSON.stringify(updatedHws));
    localStorage.setItem('mq_questions', JSON.stringify(updatedQs));
    
    setClasses(updatedClasses);
    setHomeworks(updatedHws);
    setQuestions(updatedQs);
  };

  // --- STUDENT LOGIN & CREATOR ---
  const handleStudentLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeStudentName.trim()) return;

    // Check if student profile already holds inside localStorage
    const profileKey = `mq_profile_${activeStudentName}`;
    const storedProfile = localStorage.getItem(profileKey);

    if (storedProfile) {
      const parsed = JSON.parse(storedProfile);
      setCurrentStudent(parsed);
      saveAllToStorage(parsed);
    } else {
      // Create new student layout
      const newStudent: Student = {
        id: `stu_${Date.now()}`,
        name: activeStudentName,
        seatNumber: Math.floor(Math.random() * 30) + 1,
        classId: '三年一班',
        grade: selectedStudentGrade,
        level: 1,
        xp: 0,
        gold: 150,
        activePetId: null,
        ownedPetIds: ['pet_treant'], // Start with Treant for friendly onboarding!
        currentTitle: '初級學徒',
        ownedTitles: ['初級學徒'],
        unlockedChapter: 1,
        unlockedLevel: 1,
        stats: {
          totalPlayed: 0,
          totalCorrect: 0,
          timeSpent: 0,
          themeAccuracy: {
            '加法': { total: 0, correct: 0 },
            '減法': { total: 0, correct: 0 },
            '乘法': { total: 0, correct: 0 },
            '除法': { total: 0, correct: 0 }
          }
        },
        completedHomeworkIds: []
      };
      
      localStorage.setItem(profileKey, JSON.stringify(newStudent));
      setCurrentStudent(newStudent);
      saveAllToStorage(newStudent);
    }

    localStorage.setItem('mq_last_role', 'student');
    setUserRole('student');
    setActiveTab('adventure');
  };

  // --- ADVENTURE LEVEL TRIGGERS ---
  const handleSelectSubLevel = (chapterId: number, levelNum: number, monster: Monster) => {
    setActiveChapterId(chapterId);
    setActiveLevelNum(levelNum);
    setActiveMonster(monster);
    setBattleMana(45); // Reset combat mana to 45 points standard
  };

  // --- BATTLE ACTIONS & WIN REWARD calculations ---
  const handleLevelWinAction = (xpReward: number, goldReward: number) => {
    if (!currentStudent || activeChapterId === null || activeLevelNum === null) return;

    const nextStudent = { ...currentStudent };
    nextStudent.gold += goldReward;
    nextStudent.xp += xpReward;

    // Level-up triggers: xp needed = level * 150
    const checkLevelUp = () => {
      const needed = nextStudent.level * 150;
      if (nextStudent.xp >= needed) {
        nextStudent.xp -= needed;
        nextStudent.level += 1;
        
        // Award level accomplishments
        if (nextStudent.level === 3) {
          nextStudent.ownedTitles.push('計算高手');
          nextStudent.currentTitle = '計算高手';
        } else if (nextStudent.level === 6) {
          nextStudent.ownedTitles.push('邏輯專家');
          nextStudent.currentTitle = '邏輯專家';
        } else if (nextStudent.level === 10) {
          nextStudent.ownedTitles.push('魔法教授');
          nextStudent.currentTitle = '魔法教授';
        }
        checkLevelUp(); // Recursive check
      }
    };
    checkLevelUp();

    // Progress advancements
    if (activeLevelNum === 3) {
      // Beat chapter boss, unlock next chapter!
      if (activeChapterId === nextStudent.unlockedChapter) {
        nextStudent.unlockedChapter = Math.min(6, activeChapterId + 1);
        nextStudent.unlockedLevel = 1;
      }
    } else {
      // Advanced sub levels
      if (activeChapterId === nextStudent.unlockedChapter && activeLevelNum === nextStudent.unlockedLevel) {
        nextStudent.unlockedLevel = Math.min(3, activeLevelNum + 1);
      }
    }

    // Trigger achievements progress
    const updatedAchievements = achievements.map(ach => {
      if (ach.id === 'ach_novice' && ach.currentProgress < ach.progressMax) {
        ach.currentProgress = 1;
      }
      if (ach.id === 'ach_prof') {
        ach.currentProgress = nextStudent.level;
      }
      if (ach.id === 'ach_archmage' && nextStudent.unlockedChapter === 6 && activeLevelNum === 3) {
        ach.currentProgress = 1;
        if (!nextStudent.ownedTitles.includes('數學大魔導師')) {
          nextStudent.ownedTitles.push('數學大魔導師');
          nextStudent.currentTitle = '數學大魔導師';
        }
      }
      return ach;
    });

    setAchievements(updatedAchievements);
    localStorage.setItem('mq_achievements', JSON.stringify(updatedAchievements));

    // Save and reset combat elements
    const studentProfileKey = `mq_profile_${nextStudent.name}`;
    localStorage.setItem(studentProfileKey, JSON.stringify(nextStudent));
    saveAllToStorage(nextStudent);

    setActiveMonster(null);
    setActiveChapterId(null);
    setActiveLevelNum(null);
  };

  const handleLevelLose = () => {
    setActiveMonster(null);
    setActiveChapterId(null);
    setActiveLevelNum(null);
  };

  // --- REPLENISH MANA THROUGH MATHS TRIGGERS ---
  const handleActiveGameQuestionReplenish = () => {
    if (!currentStudent) return;
    
    // Choose appropriate question matching their grade and random categories
    const available = questions.filter(q => q.grade === currentStudent.grade || q.grade === currentStudent.grade - 1);
    const pool = available.length > 0 ? available : questions;
    const chosen = pool[Math.floor(Math.random() * pool.length)];

    setActiveAnsweringQuestion(chosen);
  };

  const handleMathAnswerFeedback = (isCorrect: boolean) => {
    if (!currentStudent || !activeAnsweringQuestion) return;

    const updatedStudent = { ...currentStudent };
    updatedStudent.stats.totalPlayed += 1;
    
    const theme = activeAnsweringQuestion.category;
    if (!updatedStudent.stats.themeAccuracy[theme]) {
      updatedStudent.stats.themeAccuracy[theme] = { total: 0, correct: 0 };
    }
    
    updatedStudent.stats.themeAccuracy[theme].total += 1;

    if (isCorrect) {
      updatedStudent.stats.totalCorrect += 1;
      updatedStudent.stats.themeAccuracy[theme].correct += 1;
      updatedStudent.gold += 35; // Award gold
      setBattleMana(prev => Math.min(100, prev + 25)); // Earn battle mana
      
      // Update achievements stats
      const updatedAchievements = achievements.map(ach => {
        if (ach.id === 'ach_calc') {
          ach.currentProgress = Math.min(ach.progressMax, updatedStudent.stats.totalCorrect);
        }
        if (ach.id === 'ach_master') {
          ach.currentProgress = Math.min(ach.progressMax, updatedStudent.stats.totalCorrect);
        }
        return ach;
      });
      setAchievements(updatedAchievements);
    }

    const studentProfileKey = `mq_profile_${updatedStudent.name}`;
    localStorage.setItem(studentProfileKey, JSON.stringify(updatedStudent));
    saveAllToStorage(updatedStudent);
  };

  // --- COMPONENT HANDLER CALLBACKS ---
  const handleSelectTitle = (title: string) => {
    if (!currentStudent) return;
    const nextS = { ...currentStudent, currentTitle: title };
    saveAllToStorage(nextS);
  };

  const handleBuyPet = (petId: string, cost: number) => {
    if (!currentStudent) return;
    if (currentStudent.gold < cost) return;

    const nextS = { ...currentStudent };
    nextS.gold -= cost;
    nextS.ownedPetIds.push(petId);

    saveAllToStorage(nextS);
  };

  const handleEquipPet = (petId: string | null) => {
    if (!currentStudent) return;
    const nextS = { ...currentStudent, activePetId: petId };
    saveAllToStorage(nextS);
  };

  // --- TEACHER METHODS ---
  const handleAddNewQuestion = (q: MathQuestion) => {
    const updated = [q, ...questions];
    saveAllToStorage(currentStudent, classes, homeworks, leaderboard, updated);
  };

  const handleDeleteQuestion = (id: string) => {
    const updated = questions.filter(q => q.id !== id);
    saveAllToStorage(currentStudent, classes, homeworks, leaderboard, updated);
  };

  const handleAddClass = (className: string, grade: number) => {
    const newCls: Classroom = {
      id: `class_${Date.now()}`,
      name: className,
      grade,
      teacherId: 't_阿卡斯',
      students: []
    };
    const updated = [...classes, newCls];
    saveAllToStorage(currentStudent, updated);
  };

  const handleAddStudent = (classId: string, name: string, seat: number) => {
    const updated = classes.map(cls => {
      if (cls.id === classId) {
        return {
          ...cls,
          students: [...cls.students, {
            id: `student_${Date.now()}`,
            name,
            seatNumber: seat
          }].sort((a, b) => a.seatNumber - b.seatNumber)
        };
      }
      return cls;
    });
    saveAllToStorage(currentStudent, updated);
  };

  const handleAssignHomework = (hw: Homework) => {
    const updated = [hw, ...homeworks];
    saveAllToStorage(currentStudent, classes, updated);
  };

  const handleStudentCompleteHomework = (hwId: string) => {
    if (!currentStudent) return;

    const nextS = { ...currentStudent };
    nextS.completedHomeworkIds.push(hwId);
    nextS.gold += 120; // High Gold reward!
    nextS.xp += 185;   // High XP reward!

    // Level up trigger
    const needed = nextS.level * 150;
    if (nextS.xp >= needed) {
      nextS.xp -= needed;
      nextS.level += 1;
    }

    const updatedHws = homeworks.map(h => {
      if (h.id === hwId) {
        return {
          ...h,
          completedBy: [...h.completedBy, nextS.id]
        };
      }
      return h;
    });

    saveAllToStorage(nextS, classes, updatedHws);
    alert('🎉 恭喜！解答完美！獲得加成 +120 金幣 與 +185 經驗值！');
  };

  // Logouts
  const handleLogout = () => {
    localStorage.removeItem('mq_last_role');
    setUserRole('guest');
    setCurrentStudent(null);
  };

  return (
    <div className="min-h-screen text-[#4A3B31] flex flex-col font-sans pb-12 notebook-container notebook-pattern select-none">
      
      {/* MAGICAL bookmark-inspired top HUD Navigation */}
      {userRole !== 'guest' && (
        <header className="bg-[#F7F1E3] text-[#4A3B31] shadow-sm border-b-2 border-[#E8DCC4] py-3.5 px-6 sticky top-0 z-40">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Title / Identity area */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#8E6E53] rounded-full flex items-center justify-center border-4 border-[#C19A6B] shadow-sm shrink-0">
                <span className="text-xl">🧙‍♂️</span>
              </div>
              <div>
                <h1 className="text-md font-bold tracking-tight text-[#5D4037]">
                  數字魔法學院 ‧ 元素消消樂
                </h1>
                <p className="text-[10px] text-[#C19A6B] font-semibold">
                  初級學徒數學修練
                </p>
              </div>
            </div>

            {/* Dynamic HUD components based on Roles */}
            {userRole === 'student' && currentStudent && (
              <div className="flex flex-wrap items-center gap-2 md:gap-4 text-xs font-bold bg-white/60 p-2 rounded-2xl border-2 border-[#D4C3A3] shadow-sm">
                {/* HUD user banner */}
                <div className="flex items-center gap-1.5 text-[#5D4037]">
                  <span>✨</span>
                  <span>{currentStudent.name}</span>
                  <span className="bg-[#C19A6B] text-white text-[9px] px-2 py-0.5 rounded-full font-bold">
                    {currentStudent.currentTitle}
                  </span>
                </div>
                
                {/* HUD Status specs */}
                <div className="bg-[#FAF3E0] text-[#5D4037] border border-[#D2B48C] p-1 px-2.5 rounded-lg text-[10px]">
                  等級 Lv.{currentStudent.level}
                </div>
                
                <div className="bg-[#FFF9E5] text-amber-800 border border-[#D2B48C] p-1 px-2.5 rounded-lg text-[10px]">
                  💰 {currentStudent.gold} 金幣
                </div>

                {/* Sub navigator lists */}
                <div className="flex items-center gap-1.5 border-l border-[#D4C3A3] pl-2 md:pl-4">
                  <button
                    onClick={() => { setActiveTab('adventure'); setActiveMonster(null); }}
                    className={`p-1 px-3.5 rounded-lg font-bold text-xs transition border ${
                      activeTab === 'adventure' 
                        ? 'bg-[#8E6E53] text-[#FAF6EC] border-[#5D4037]' 
                        : 'bg-white hover:bg-[#F7F1E3] text-[#4A3B31] border-[#D4C3A3]'
                    }`}
                  >
                    🚀 冒險
                  </button>
                  <button
                    onClick={() => setActiveTab('homework')}
                    className={`p-1 px-3.5 rounded-lg font-bold text-xs transition border ${
                      activeTab === 'homework' 
                        ? 'bg-[#8E6E53] text-[#FAF6EC] border-[#5D4037]' 
                        : 'bg-white hover:bg-[#F7F1E3] text-[#4A3B31] border-[#D4C3A3]'
                    }`}
                  >
                    📬 任務作業
                  </button>
                  <button
                    onClick={() => setActiveTab('profile')}
                    className={`p-1 px-3.5 rounded-lg font-bold text-xs transition border ${
                      activeTab === 'profile' 
                        ? 'bg-[#8E6E53] text-[#FAF6EC] border-[#5D4037]' 
                        : 'bg-white hover:bg-[#F7F1E3] text-[#4A3B31] border-[#D4C3A3]'
                    }`}
                  >
                    🐾 隨行神寵
                  </button>
                  <button
                    onClick={() => setActiveTab('leaderboard')}
                    className={`p-1 px-3.5 rounded-lg font-bold text-xs transition border ${
                      activeTab === 'leaderboard' 
                        ? 'bg-[#8E6E53] text-[#FAF6EC] border-[#5D4037]' 
                        : 'bg-white hover:bg-[#F7F1E3] text-[#4A3B31] border-[#D4C3A3]'
                    }`}
                  >
                    🏆 榮譽榜
                  </button>
                </div>

              </div>
            )}

            {userRole === 'teacher' && (
              <div className="flex items-center gap-3 text-xs font-bold bg-[#8E6E53]/10 p-1.5 px-3 rounded-lg border border-[#8E6E53]/40 text-[#5D4037]">
                <span className="bg-[#C19A6B] text-white rounded p-1 text-[10px] font-black leading-none">PROFESSOR</span>
                <p>數位魔法學院校長 ‧ 智慧管理台端</p>
              </div>
            )}

            {/* Logout actions */}
            <button
              onClick={handleLogout}
              className="px-3.5 py-1.5 bg-[#8E6E53] hover:bg-[#5D4037] text-white rounded-xl text-xs font-bold transition flex items-center gap-1 shrink-0 shadow-sm"
            >
              <LogOut className="w-3.5 h-3.5" />
              登出學殿
            </button>

          </div>
        </header>
      )}

      {/* Main Container screen routes switcher */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 md:p-6 mt-4">
        
        {/* VIEW 1: ROLE SELECT (GUEST LANDING SCREEN) */}
        {userRole === 'guest' && (
          <div className="max-w-2xl mx-auto bg-[#FDF9F0] border-4 border-[#8E6E53] rounded-[2.5rem] p-8 shadow-xl relative overflow-hidden mt-6 text-center tape-blue">
            {/* Paper Tape style sticker decoration from theme */}
            <div className="absolute -top-3 left-10 w-24 h-8 bg-blue-300/60 -rotate-2 border-b-2 border-blue-400/30"></div>
            
            <div className="flex flex-col items-center mb-6">
              <span className="text-6xl mb-4 animate-bounce filter drop-shadow">🧙‍♂️</span>
              <h2 className="text-3xl font-extrabold text-[#5D4037] tracking-wider font-serif">數字魔法學院 ‧ 元素消消樂</h2>
              <p className="text-xs text-[#8E6E53] font-bold max-w-md mt-2.5">
                打造臺灣小學生首選的數學冒險殿堂！三消棋盤連擊，詠唱元素咒語、收集神奇神寵！
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              {/* Student Role card */}
              <div className="bg-[#FFF9E5] border-2 border-[#D4C3A3] rounded-3xl p-6 flex flex-col justify-between hover:border-[#8E6E53] transition shadow-sm hover:shadow-md">
                <div>
                  <span className="text-4xl">✨</span>
                  <h3 className="font-bold text-md text-[#5D4037] mt-2">我是魔法新生 (學徒登入)</h3>
                  <p className="text-[11px] text-[#4A3B31]/80 mt-1 leading-relaxed">進入互動三消棋盤，解答數學通關史萊姆草原、數字森林，救贖元素王國！</p>
                </div>

                <form onSubmit={handleStudentLogin} className="mt-5 space-y-3">
                  <input
                    type="text"
                    required
                    placeholder="輸入您的學徒姓名或暱稱..."
                    value={activeStudentName}
                    onChange={(e) => setActiveStudentName(e.target.value)}
                    className="w-full bg-white border-2 border-[#D4C3A3] rounded-xl p-2.5 text-xs text-[#4A3728] text-center font-bold outline-none focus:border-[#8E6E53]"
                  />
                  
                  <div className="grid grid-cols-6 gap-1">
                    {[1, 2, 3, 4, 5, 6].map(gNum => (
                      <button
                        key={gNum}
                        type="button"
                        onClick={() => setSelectedStudentGrade(gNum)}
                        className={`py-1.5 rounded-lg border-2 text-xs font-bold transition ${
                          selectedStudentGrade === gNum
                            ? 'bg-[#8E6E53] text-white border-[#5D4037]'
                            : 'bg-white text-[#4A3B31] border-[#D4C3A3] hover:bg-[#FAF3E0]'
                        }`}
                      >
                        {gNum}年級
                      </button>
                    ))}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#8E6E53] hover:bg-[#5D4037] text-white rounded-xl text-xs font-bold shadow-sm flex items-center justify-center gap-1 transition"
                  >
                    進入修練大廳
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Teacher Role card */}
              <div className="bg-white border-2 border-[#D4C3A3] rounded-3xl p-6 flex flex-col justify-between hover:border-[#8E6E53] transition shadow-sm hover:shadow-md">
                <div>
                  <span className="text-4xl">👨‍🏫</span>
                  <h3 className="font-bold text-md text-[#5D4037] mt-2">我是學院教授 (教師端)</h3>
                  <p className="text-[11px] text-[#4A3B31]/80 mt-1 leading-relaxed">建立晶亮班級學生名單、利用 AI 自動產生魔法題目、派送作業，分析學徒常錯主題。</p>
                </div>

                <div className="mt-8">
                  <button
                    id="teacher-mode-trigger"
                    onClick={() => {
                        localStorage.setItem('mq_last_role', 'teacher');
                        setUserRole('teacher');
                    }}
                    className="w-full py-3.5 border-2 border-[#8E6E53] bg-white hover:bg-[#FAF3E0] rounded-xl text-xs font-bold text-[#8E6E53] flex items-center justify-center gap-1.5 transition shadow-sm"
                  >
                    <Settings className="w-4 h-4 text-[#8E6E53]" />
                    進入校長治理大門
                  </button>
                </div>
              </div>

            </div>

            <div className="mt-8 border-t border-[#D4C3A3] pt-5 text-[10px] text-[#8E6E53] flex justify-center gap-4 font-semibold">
              <span>🇨🇳 禁止中國用語</span>
              <span>🇹🇼 全體使用臺灣國小教育大綱及慣用語語法</span>
            </div>
          </div>
        )}

        {/* VIEW 2: TEACHER CONTROLLER PANELS */}
        {userRole === 'teacher' && (
          <TeacherDashboard
            questions={questions}
            classes={classes}
            homeworks={homeworks}
            onAddQuestion={handleAddNewQuestion}
            onDeleteQuestion={handleDeleteQuestion}
            onAddClass={handleAddClass}
            onAddStudent={handleAddStudent}
            onAssignHomework={handleAssignHomework}
            allHomeworks={homeworks}
            setQuestions={setQuestions}
            setClasses={setClasses}
          />
        )}

        {/* VIEW 3: STUDENT CORRUPTED JOURNEY LOOP */}
        {userRole === 'student' && currentStudent && (
          <div>
            
            {/* Displaying active elements */}
            {activeMonster ? (
              // Active三消消消樂戰鬥戰役 Screen
              <MatchThreeGame
                monster={activeMonster}
                student={currentStudent}
                equippedPet={allPets.find(p => p.id === currentStudent.activePetId) || null}
                onGameWin={handleLevelWinAction}
                onGameLose={handleLevelLose}
                onTriggerQuestion={handleActiveGameQuestionReplenish}
                manaValue={battleMana}
                setManaValue={setBattleMana}
                activeMathQuestion={handleActiveGameQuestionReplenish}
              />
            ) : (
              // Navigation tabs switches
              <div>
                
                {activeTab === 'adventure' && (
                  <GameWorldMap
                    student={currentStudent}
                    onSelectLevel={handleSelectSubLevel}
                    completedChapters={completedChapters}
                  />
                )}

                {activeTab === 'profile' && (
                  <StudentProfile
                    student={currentStudent}
                    allPets={allPets}
                    achievements={achievements}
                    onSelectTitle={handleSelectTitle}
                    onBuyPet={handleBuyPet}
                    onEquipPet={handleEquipPet}
                  />
                )}

                {activeTab === 'leaderboard' && (
                  <Leaderboard
                    currentStudentId={currentStudent.id}
                    leaderboardData={leaderboard}
                    studentClassId={currentStudent.classId}
                  />
                )}

                {activeTab === 'homework' && (
                  <div className="bg-[#FAF6EC] border-4 border-[#8B5A2B] rounded-3xl p-6 shadow-2xl relative overflow-hidden max-w-4xl mx-auto space-y-6">
                    <div className="border-b-2 border-dashed border-amber-200 pb-3">
                      <h2 className="text-2xl font-black text-[#4A3728] flex items-center gap-2">
                        📬 智慧作業任務佈告欄
                      </h2>
                      <p className="text-xs text-amber-800 font-bold mt-1">老師派送的指定魔法修煉！解鎖成就，賺取加成報酬！</p>
                    </div>

                    <div className="space-y-4">
                      {homeworks.filter(h => h.classId === currentStudent.classId).length === 0 ? (
                        <div className="py-12 bg-white border rounded-2xl text-center text-gray-400 font-bold">
                          <span>🍃 目前尚無指派給您的作業任務。您可以自由在「冒險章節」探索！</span>
                        </div>
                      ) : (
                        homeworks.filter(h => h.classId === currentStudent.classId).map(hw => {
                          const isDone = currentStudent.completedHomeworkIds.includes(hw.id);
                          
                          return (
                            <div 
                              key={hw.id}
                              className={`p-5 rounded-2xl border-2 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${
                                isDone 
                                  ? 'bg-green-50/40 border-green-300 opacity-80' 
                                  : 'bg-white border-amber-200 hover:border-amber-300 transition'
                              }`}
                            >
                              <div>
                                <h3 className="font-extrabold text-[#4A3728] text-base">{hw.title}</h3>
                                <div className="flex gap-2 text-[10px] font-bold text-gray-500 mt-1">
                                  <span>主題：{hw.theme}</span>
                                  <span>題數：{hw.count} 題</span>
                                  <span>截止期限：{hw.dueDate}</span>
                                </div>
                              </div>

                              <div>
                                {isDone ? (
                                  <span className="bg-green-150 text-green-800 bg-green-100 font-black border border-green-200 px-4 py-1.5 rounded-xl block text-center text-xs">
                                    ✓ 已通關完成 (報酬入袋)
                                  </span>
                                ) : (
                                  <button
                                    id={`solve-homework-${hw.id}`}
                                    onClick={() => {
                                      // Find matching question grade categorised for student homework
                                      const pool = questions.filter(q => q.category === hw.theme && (q.grade === currentStudent.grade || q.grade <= currentStudent.grade + 1));
                                      const selectedQ = pool.length > 0 ? pool[0] : DEFAULT_QUESTIONS[0];
                                      setHomeworkModalQuestion(selectedQ);
                                      setActiveHomeworkItem(hw);
                                    }}
                                    className="bg-amber-600 hover:bg-amber-700 text-[#FAF6EC] px-5 py-2.5 rounded-xl font-black text-xs shadow transition-all duration-300"
                                  >
                                    點擊解鎖數學試煉 ➔
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}

              </div>
            )}

          </div>
        )}

      </main>

      {/* RENDER ACTIVE GAME RESISTANCE POPUP (MATH EXERCISES ANSWERING SESSION) */}
      {activeAnsweringQuestion && (
        <MathQuestionModal
          question={activeAnsweringQuestion}
          onAnswerSubmit={handleMathAnswerFeedback}
          onClose={() => setActiveAnsweringQuestion(null)}
          earnedManaBonus={25}
        />
      )}

      {/* RENDER ACTIVE HOMEWORK EXCELLENT CHALLENGE MODULE */}
      {homeworkModalQuestion && activeHomeworkItem && (
        <MathQuestionModal
          question={homeworkModalQuestion}
          onAnswerSubmit={(correct) => {
            if (correct) {
              handleStudentCompleteHomework(activeHomeworkItem.id);
            } else {
              alert('吟唱失效！答案不正確，請再接再厲！');
            }
          }}
          onClose={() => {
            setHomeworkModalQuestion(null);
            setActiveHomeworkItem(null);
          }}
          earnedManaBonus={45}
        />
      )}

    </div>
  );
}
