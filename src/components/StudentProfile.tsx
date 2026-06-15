/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Student, Pet, Achievement } from '../types';
import { Sparkles, Award, Wallet, Shield, Heart, Zap, Tag, BadgeCheck } from 'lucide-react';
import { PETS_STORE } from '../data/chaptersData';

interface StudentProfileProps {
  student: Student;
  allPets: Pet[];
  achievements: Achievement[];
  onSelectTitle: (title: string) => void;
  onBuyPet: (petId: string, cost: number) => void;
  onEquipPet: (petId: string | null) => void;
}

export default function StudentProfile({
  student,
  allPets,
  achievements,
  onSelectTitle,
  onBuyPet,
  onEquipPet
}: StudentProfileProps) {
  const [activeTab, setActiveTab] = useState<'status' | 'pets' | 'achievements'>('status');

  // Find equipped pet
  const equippedPet = allPets.find(p => p.id === student.activePetId);

  // Experience level meter percentage
  const xpPercent = Math.min(100, Math.floor((student.xp / (student.level * 150)) * 100));

  return (
    <div id="student-profile-panel" className="bg-[#FDF9F0] border-4 border-[#8E6E53] rounded-3xl p-6 shadow-md relative overflow-hidden max-w-4xl mx-auto tape-blue">
      {/* Tape Decoration */}
      <div className="absolute -top-3 left-1/3 w-32 h-8 bg-blue-300/40 -rotate-2 border-b-2 border-blue-400/20"></div>
      
      {/* Top Banner section */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 border-b-2 border-dashed border-[#D4C3A3] pb-6 mb-6">
        {/* Magic Medal Avatar */}
        <div className="relative">
          <div className="w-28 h-28 rounded-full bg-[#FAF3E0] border-4 border-[#8E6E53] flex items-center justify-center text-5xl shadow-sm">
            🧙‍♂️
          </div>
          {/* Level badge */}
          <div className="absolute -bottom-2 -right-2 bg-[#8E6E53] text-white px-3.5 py-1 rounded-full border-2 border-white text-xs font-bold shadow-xs">
            Lv.{student.level}
          </div>
        </div>

        {/* Text overview */}
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1.5 justify-center md:justify-start">
            <h2 className="text-2xl font-bold text-[#5D4037]">{student.name}</h2>
            <div className="flex items-center gap-1 bg-[#8E6E53] text-[#FAF6EC] text-xs px-2.5 py-0.5 rounded-full font-bold self-center shadow-xs">
              <Tag className="w-3" />
              {student.currentTitle || '魔法新生'}
            </div>
          </div>
          
          <div className="text-sm text-[#8E6E53] font-bold mb-3 flex flex-wrap justify-center md:justify-start gap-4">
            <span>🏫 班級：{student.classId}</span>
            <span>座號：{student.seatNumber} 號</span>
            <span className="flex items-center gap-1">
              <Wallet className="w-4 h-4 text-[#8E6E53]" />
              金幣：{student.gold}
            </span>
          </div>

          {/* Level XP Bar */}
          <div className="w-full max-w-md bg-[#FAF3E0] border border-[#D4C3A3] rounded-full h-5 relative overflow-hidden mb-1.5 shadow-inner">
            <div 
              className="bg-gradient-to-r from-[#C19A6B] to-[#8E6E53] h-full rounded-full transition-all duration-300"
              style={{ width: `${xpPercent}%` }}
            ></div>
            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-[#5D4037] drop-shadow-xs">
              經驗值 {student.xp} / {student.level * 150} ({xpPercent}%)
            </span>
          </div>
          
          {equippedPet ? (
            <p className="text-xs text-[#5D4037] font-semibold bg-[#FAF3E0] border border-[#D4C3A3]/60 rounded-lg px-2.5 py-1 inline-flex items-center gap-1.5 mt-1">
              <span>🐾 隨行寵物：{equippedPet.avatar} {equippedPet.name}</span>
              <span className="text-[#8E6E53]">({equippedPet.description})</span>
            </p>
          ) : (
            <p className="text-xs text-[#8E6E53]/75 italic mt-1 font-medium">目前沒有裝備任何寵物...</p>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#D4C3A3] mb-6">
        <button
          onClick={() => setActiveTab('status')}
          className={`px-4 py-2.5 text-md font-bold border-t-4 border-x-2 rounded-t-xl transition-all ${
            activeTab === 'status'
              ? 'bg-white text-[#8E6E53] border-t-[#8E6E53] border-x-[#D4C3A3] pb-3 shadow-xs'
              : 'bg-transparent text-[#8E6E53]/60 border-t-transparent border-x-transparent hover:text-[#5D4037]'
          }`}
        >
          🎓 魔力屬性
        </button>
        <button
          onClick={() => setActiveTab('pets')}
          className={`px-4 py-2.5 text-md font-bold border-t-4 border-x-2 rounded-t-xl transition-all ${
            activeTab === 'pets'
              ? 'bg-white text-[#8E6E53] border-t-[#8E6E53] border-x-[#D4C3A3] pb-3 shadow-xs'
              : 'bg-transparent text-[#8E6E53]/60 border-t-transparent border-x-transparent hover:text-[#5D4037]'
          }`}
        >
          🐾 魔法寵物屋
        </button>
        <button
          onClick={() => setActiveTab('achievements')}
          className={`px-4 py-2.5 text-md font-bold border-t-4 border-x-2 rounded-t-xl transition-all ${
            activeTab === 'achievements'
              ? 'bg-white text-[#8E6E53] border-t-[#8E6E53] border-x-[#D4C3A3] pb-3 shadow-xs'
              : 'bg-transparent text-[#8E6E53]/60 border-t-transparent border-x-transparent hover:text-[#5D4037]'
          }`}
        >
          🏅 成就徽章
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'status' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Section 1: Combat Statistics */}
          <div className="bg-white border-2 border-[#D4C3A3] rounded-2xl p-5 shadow-sm">
            <h3 className="text-lg font-bold text-[#5D4037] mb-4 border-b border-[#E8DCC4] pb-1 flex items-center gap-1.5">
              <Sparkles className="w-5 h-5 text-[#8E6E53]" />
              魔法冒險記錄
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#FAF3E0]/40 p-3 rounded-xl border border-[#D4C3A3] text-center">
                <span className="text-xs text-[#8E6E53] font-semibold block">解鎖魔章</span>
                <span className="text-xl font-bold text-[#5D4037]">第 {student.unlockedChapter} 章</span>
              </div>
              <div className="bg-[#FAF3E0]/40 p-3 rounded-xl border border-[#D4C3A3] text-center">
                <span className="text-xs text-[#8E6E53] font-semibold block">答題正確率</span>
                <span className="text-xl font-bold text-[#5D4037]">
                  {student.stats.totalPlayed > 0 
                    ? Math.round((student.stats.totalCorrect / student.stats.totalPlayed) * 100) 
                    : 0}%
                </span>
              </div>
              <div className="bg-[#FAF3E0]/40 p-3 rounded-xl border border-[#D4C3A3] text-center">
                <span className="text-xs text-[#8E6E53] font-semibold block">累計答題</span>
                <span className="text-xl font-bold text-[#5D4037]">{student.stats.totalCorrect} 題</span>
              </div>
              <div className="bg-[#FAF3E0]/40 p-3 rounded-xl border border-[#D4C3A3] text-center">
                <span className="text-xs text-[#8E6E53] font-semibold block">修行時間</span>
                <span className="text-xl font-bold text-[#5D4037]">
                  {Math.round(student.stats.timeSpent / 60)} 分鐘
                </span>
              </div>
            </div>

            {/* Title Selector */}
            <h4 className="text-sm font-bold text-[#5D4037] mt-6 mb-2">已獲得的稱號 (可切換配置)</h4>
            <div className="flex flex-wrap gap-2">
              {student.ownedTitles.map(title => {
                const isEquipped = student.currentTitle === title;
                return (
                  <button
                    key={title}
                    id={`equip-title-${title}`}
                    onClick={() => onSelectTitle(title)}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg border-2 transition-all ${
                      isEquipped 
                        ? 'bg-[#8E6E53] text-white border-[#5D4037] shadow-sm'
                        : 'bg-white text-[#8E6E53] border-[#D4C3A3] hover:bg-[#FAF3E0]'
                    }`}
                  >
                    {title} {isEquipped && '✓'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Math Theme Strengths */}
          <div className="bg-white border-2 border-[#D4C3A3] rounded-2xl p-5 shadow-sm">
            <h3 className="text-lg font-bold text-[#5D4037] mb-4 border-b border-[#E8DCC4] pb-1 flex items-center gap-1.5">
              <Award className="w-5 h-5 text-[#8E6E53]" />
              十二大數學主題雷達
            </h3>
            
            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
              {Object.entries(student.stats.themeAccuracy).map(([themeStr, data]) => {
                const percent = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
                return (
                  <div key={themeStr} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold text-[#5D4037]">
                      <span>{themeStr}</span>
                      <span>{data.correct} / {data.total} ({percent}%)</span>
                    </div>
                    <div className="w-full bg-[#FAF3E0] rounded-full h-2.5 overflow-hidden border border-[#D4C3A3] shadow-inner">
                      <div 
                        className={`h-full rounded-full ${
                          percent >= 80 ? 'bg-emerald-500' : percent >= 50 ? 'bg-amber-550' : 'bg-rose-500'
                        }`}
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'pets' && (
        <div>
          <div className="mb-4 bg-[#FAF3E0] border border-[#D4C3A3] p-3.5 rounded-xl text-[#5D4037] text-xs font-bold shadow-xs">
            🐾 魔法寵物小知識：寵物將能提供答題加成、金幣加成、或經驗加成！只能裝備一隻寵物隨行修行。
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {allPets.map(pet => {
              const isOwned = student.ownedPetIds.includes(pet.id);
              const isEquipped = student.activePetId === pet.id;
              
              return (
                <div 
                  key={pet.id} 
                  className={`border-2 rounded-2xl p-4 flex flex-col justify-between items-center text-center transition-all ${
                    isEquipped 
                      ? 'bg-white border-[#8E6E53] ring-2 ring-[#8E6E53]' 
                      : isOwned 
                        ? 'bg-white border-[#D4C3A3] hover:border-[#8E6E53]' 
                        : 'bg-white/60 border-dashed border-[#D4C3A3]/80 grayscale opacity-80 hover:grayscale-0 hover:opacity-100'
                  }`}
                >
                  <div className="text-4xl filter drop-shadow-md mb-2">{pet.avatar}</div>
                  <div>
                    <h4 className="font-bold text-[#5D4037] text-sm">{pet.name}</h4>
                    <p className="text-[11px] text-[#8E6E53] bg-[#FAF3E0] rounded-md border border-[#D4C3A3]/40 my-1 py-1 px-2.5">
                      {pet.description}
                    </p>
                  </div>

                  <div className="mt-4 w-full">
                    {isEquipped ? (
                      <button
                        onClick={() => onEquipPet(null)}
                        className="w-full py-1.5 px-3 bg-red-600 text-white rounded-lg text-xs font-bold hover:bg-red-700 transition"
                      >
                        取消跟隨
                      </button>
                    ) : isOwned ? (
                      <button
                        onClick={() => onEquipPet(pet.id)}
                        className="w-full py-1.5 px-3 bg-[#8E6E53] text-white rounded-lg text-xs font-bold hover:bg-[#5D4037] transition"
                      >
                        召喚隨行
                      </button>
                    ) : (
                      <button
                        onClick={() => onBuyPet(pet.id, pet.cost)}
                        disabled={student.gold < pet.cost}
                        className={`w-full py-1.5 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 ${
                          student.gold >= pet.cost
                            ? 'bg-[#C19A6B] hover:bg-[#8E6E53] text-white'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        <Wallet className="w-3.5 h-3.5" />
                        購買：{pet.cost} 金幣
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'achievements' && (
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {achievements.map(ach => {
              const isUnlocked = ach.currentProgress >= ach.progressMax;
              const percent = Math.min(100, Math.floor((ach.currentProgress / ach.progressMax) * 100));

              return (
                <div 
                  key={ach.id} 
                  className={`p-4 border-2 rounded-2xl flex gap-3 items-start transition-all ${
                    isUnlocked 
                      ? 'bg-white border-[#8E6E53] shadow-xs' 
                      : 'bg-white border-[#D4C3A3]'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl border-2 ${
                    isUnlocked ? 'bg-[#FFF9E5] border-[#8E6E53] text-yellow-600 animate-pulse' : 'bg-gray-100 border-gray-300 text-gray-400'
                  }`}>
                    {ach.icon}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-bold text-[#5D4037] text-sm truncate">{ach.title}</h4>
                      {isUnlocked && <BadgeCheck id={`badge-${ach.id}`} className="w-4 h-4 text-[#8E6E53] fill-[#FAF3E0] shrink-0" />}
                    </div>
                    <p className="text-xs text-[#8E6E53] mt-0.5 line-clamp-2">{ach.description}</p>
                    
                    {/* Progress indicator */}
                    <div className="mt-2.5">
                      <div className="flex justify-between text-[10px] text-[#8E6E53] font-bold mb-0.5">
                        <span>進度</span>
                        <span>{ach.currentProgress} / {ach.progressMax}</span>
                      </div>
                      <div className="w-full bg-[#FAF3E0] rounded-full h-1.5 overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-350 ${isUnlocked ? 'bg-[#8E6E53]' : 'bg-[#C19A6B]'}`}
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
