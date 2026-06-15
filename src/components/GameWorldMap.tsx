/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Chapter, Monster, Student } from '../types';
import { Lock, Play, Compass, ShieldAlert, Star, Trophy, Sparkles } from 'lucide-react';
import { CHAPTERS } from '../data/chaptersData';

interface GameWorldMapProps {
  student: Student;
  onSelectLevel: (chapterId: number, levelNum: number, monster: Monster) => void;
  completedChapters: number[];
}

export default function GameWorldMap({
  student,
  onSelectLevel,
  completedChapters
}: GameWorldMapProps) {
  return (
    <div id="game-world-map-container" className="space-y-8 max-w-6xl mx-auto">
      
      {/* Overview stats bar */}
      <div className="bg-[#FFF9E5] border-4 border-[#8E6E53] rounded-3xl p-5 shadow-sm flex flex-wrap gap-4 items-center justify-between relative overflow-hidden">
        {/* Deco strip */}
        <div className="absolute top-0 left-0 bottom-0 h-full w-2 bg-[#8E6E53]"></div>
        <div className="pl-3.5">
          <span className="text-xs uppercase font-extrabold text-[#8E6E53] tracking-wider flex items-center gap-1">
            <Compass className="w-4 h-4 animate-spin text-[#8E6E53]" />
            魔導新生的冒險征途
          </span>
          <h2 className="text-lg font-bold text-[#5D4037] mt-0.5">請選取一個關卡章節，進入數學大魔導挑戰！</h2>
        </div>

        <div className="flex gap-4 text-xs font-bold text-[#8E6E53] bg-white p-3 rounded-2xl border border-[#D4C3A3] shadow-xs">
          <div>🏅 已征服章節數：<span className="text-[#5D4037] font-bold">{student.unlockedChapter - 1} / 6 章</span></div>
          <div className="border-l border-[#D4C3A3] pl-3">🛡️ 當前極限：<span className="text-[#5D4037] font-bold">第 {student.unlockedChapter} 章</span></div>
        </div>
      </div>

      {/* Grid of the 6 Chapters story journey */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CHAPTERS.map(ch => {
          const isUnlocked = ch.id <= student.unlockedChapter;
          const isCompleted = ch.id < student.unlockedChapter || completedChapters.includes(ch.id);
          
          return (
            <div 
              key={ch.id}
              className={`bg-gradient-to-br ${ch.bgGradient} border-4 rounded-[2rem] p-6 shadow-md flex flex-col justify-between h-[410px] relative overflow-hidden transition-all duration-300 ${
                isUnlocked 
                  ? 'hover:shadow-lg hover:scale-[1.015] ring-2 ring-transparent hover:ring-[#8E6E53]' 
                  : 'grayscale opacity-75 cursor-not-allowed border-gray-400'
              }`}
            >
              {/* Completed Seal banner */}
              {isCompleted && (
                <div className="absolute -top-1 -left-1 bg-green-700 text-[#FAF6EC] text-[9px] uppercase tracking-wider font-bold px-3.5 py-1 rounded-br-2xl shadow flex items-center gap-1.5 z-10">
                  <Trophy className="w-3.5 h-3.5 text-yellow-300 fill-yellow-250 animate-bounce" />
                  已征服 Complete
                </div>
              )}

              {/* Header Title */}
              <div>
                <div className="flex justify-between items-start mt-3">
                  <h3 className={`text-xl font-bold ${ch.textColor}`}>{ch.name}</h3>
                  {!isUnlocked && (
                    <span className="bg-gray-800 text-white rounded-full p-2 border border-gray-600 shadow-md">
                      <Lock className="w-5.5 h-5.5" />
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#5D4037]/90 font-medium leading-relaxed mt-2.5">
                  {ch.description}
                </p>
              </div>

              {/* Sub levels node list buttons */}
              <div className="space-y-2.5 mt-5">
                <span className="text-[10px] text-[#5D4037] uppercase font-bold tracking-widest block border-b border-black/10 pb-0.5">
                  關卡章節：
                </span>
                {ch.levels.map(lvl => {
                  // Determine level locks
                  const isLvlUnlocked = isUnlocked && 
                    (ch.id < student.unlockedChapter || lvl.levelNum <= student.unlockedLevel);
                  
                  return (
                    <button
                      key={lvl.levelNum}
                      id={`level-button-${ch.id}-${lvl.levelNum}`}
                      disabled={!isLvlUnlocked}
                      onClick={() => onSelectLevel(ch.id, lvl.levelNum, { ...lvl.monster })}
                      className={`w-full text-left p-3 rounded-2xl flex justify-between items-center border-2 font-bold text-xs transition duration-150 ${
                        isLvlUnlocked 
                          ? 'bg-white hover:bg-[#FAF3E0] border-[#D4C3A3] text-[#4A3B31] shadow-xs hover:scale-[1.01]'
                          : 'bg-black/5 border-dashed border-gray-300 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-lg shrink-0">
                          {lvl.monster.isBoss ? '👿' : '👾'}
                        </span>
                        <div className="truncate">
                          <div className="font-extrabold text-[#4A3B31]">{lvl.name}</div>
                          <div className="text-[10px] text-[#8E6E53]/80 font-normal truncate mt-0.5">
                            {lvl.monster.name} (HP: {lvl.monster.hp})
                          </div>
                        </div>
                      </div>

                      {/* Launch adventure button */}
                      {isLvlUnlocked ? (
                        <div className="bg-[#8E6E53] hover:bg-[#5D4037] text-white p-1.5 px-3.5 rounded-full flex items-center gap-1 shadow-xs shrink-0 transition">
                          <Play className="w-3.5 h-3.5 fill-white shrink-0" />
                          <span>進入</span>
                        </div>
                      ) : (
                        <span className="text-[10px] text-gray-400 shrink-0">未解鎖</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Lock Warning Overlay */}
              {!isUnlocked && (
                <div className="absolute inset-0 bg-black/5 flex items-center justify-center p-3 text-center">
                  <div className="bg-white/95 border-2 border-gray-400 rounded-2xl p-4 shadow-xl max-w-xs">
                    <span className="text-xl">🔒</span>
                    <h4 className="font-extrabold text-gray-800 text-xs mt-1">此冒險章節尚未解鎖</h4>
                    <p className="text-[10px] text-gray-500 mt-1">請先征服前一章的所有首領(BOSS)，便可打開新領域的大門！</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}
