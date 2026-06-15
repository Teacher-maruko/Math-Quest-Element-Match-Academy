/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LeaderboardEntry } from '../types';
import { Trophy, Medal, Search, Calendar, Users, Star } from 'lucide-react';

interface LeaderboardProps {
  currentStudentId: string | null;
  leaderboardData: LeaderboardEntry[];
  studentClassId: string | null;
}

export default function Leaderboard({ currentStudentId, leaderboardData, studentClassId }: LeaderboardProps) {
  const [filterTab, setFilterTab] = useState<'all' | 'class' | 'weekly'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Sorter / Filter
  const filteredData = leaderboardData.filter(entry => {
    // 1. Tab Filter
    if (filterTab === 'class' && studentClassId && entry.className !== studentClassId) {
      return false;
    }
    // Simple mock filter for weekly
    if (filterTab === 'weekly') {
      // Just take even-id students for weekly mock distinction
      if (entry.name.length % 2 === 0) return false;
    }
    // 2. Search query filter
    if (searchQuery.trim()) {
      return entry.name.includes(searchQuery) || entry.className.includes(searchQuery);
    }
    return true;
  }).sort((a, b) => b.score - a.score);

  return (
    <div id="leaderboard-panel" className="bg-[#FDF9F0] border-4 border-[#8E6E53] rounded-3xl p-6 shadow-md relative overflow-hidden max-w-4xl mx-auto tape-blue">
      {/* Decorative Ribbon Header */}
      <div className="absolute top-0 left-0 right-0 h-4 bg-[#8E6E53]"></div>
      
      {/* Tape Deco */}
      <div className="absolute -top-3 left-10 w-24 h-8 bg-blue-300/40 -rotate-3 border-b-2 border-blue-400/20"></div>
      <div className="absolute -top-2 right-12 w-20 h-8 bg-blue-300/40 rotate-6 border-b-2 border-blue-400/20"></div>

      <div className="flex flex-col items-center mb-6 pt-4">
        <h2 className="text-3xl font-extrabold text-[#5D4037] tracking-wider font-serif flex items-center gap-3">
          <Trophy className="w-8 h-8 text-yellow-500 fill-yellow-400 drop-shadow-md animate-bounce" />
          數位魔法學院 ‧ 魔法榮譽榜
        </h2>
        <p className="text-[#8E6E53] text-sm font-bold mt-1">累積消消樂魔力，與全院精英學徒共同競逐最高榮譽！</p>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        <button
          id="tab-all-leaderboard"
          onClick={() => setFilterTab('all')}
          className={`py-3 px-4 rounded-xl text-md font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
            filterTab === 'all'
              ? 'bg-[#8E6E53] text-white shadow border-b-4 border-[#5D4037]'
              : 'bg-white border border-[#D4C3A3] text-[#8E6E53] hover:bg-[#FAF3E0]'
          }`}
        >
          <Trophy className="w-5 h-5 col-span-1" />
          全校總排行
        </button>
        <button
          id="tab-class-leaderboard"
          onClick={() => setFilterTab('class')}
          className={`py-3 px-4 rounded-xl text-md font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
            filterTab === 'class'
              ? 'bg-[#8E6E53] text-white shadow border-b-4 border-[#5D4037]'
              : 'bg-white border border-[#D4C3A3] text-[#8E6E53] hover:bg-[#FAF3E0]'
          }`}
        >
          <Users className="w-5 h-5" />
          我的班級排行
        </button>
        <button
          id="tab-weekly-leaderboard"
          onClick={() => setFilterTab('weekly')}
          className={`py-3 px-4 rounded-xl text-md font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
            filterTab === 'weekly'
              ? 'bg-[#8E6E53] text-white shadow border-b-4 border-[#5D4037]'
              : 'bg-white border border-[#D4C3A3] text-[#8E6E53] hover:bg-[#FAF3E0]'
          }`}
        >
          <Calendar className="w-5 h-5" />
          本週大擂台
        </button>
      </div>

      {/* Search Input bar */}
      <div className="relative mb-5">
        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-[#8E6E53]/55" />
        </span>
        <input
          id="leaderboard-search"
          type="text"
          placeholder="搜尋學徒姓名或班級..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white border-2 border-[#D4C3A3] rounded-2xl text-[#4A3B31] placeholder-[#8E6E53]/50 focus:outline-none focus:ring-2 focus:ring-[#8E6E53] focus:border-[#8E6E53] font-medium"
        />
      </div>

      {/* Leaderboard Entries List */}
      <div className="bg-[#FAF3E0]/30 border-2 border-[#D4C3A3] rounded-2xl p-4 max-h-[460px] overflow-y-auto shadow-inner">
        {filteredData.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-400">
            <span className="text-4xl mb-2 flex justify-center">📜</span>
            <p className="font-bold text-[#8E6E53] mt-2">沒有找到符合的學徒紀錄</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredData.map((entry, index) => {
              const isCurrentUser = entry.id === currentStudentId;
              const rank = index + 1;
              const isTop3 = rank <= 3;
              
              const rankColors = [
                'bg-yellow-100 text-yellow-850 border-yellow-300 shadow-xs', // Gold
                'bg-slate-100 text-slate-800 border-slate-300 shadow-xs', // Silver
                'bg-[#FFF9E5] text-amber-900 border-[#D4C3A3] shadow-xs'  // Bronze
              ];

              return (
                <div
                  key={entry.id}
                  className={`flex items-center justify-between p-3.5 rounded-xl border-2 transition-all ${
                    isCurrentUser 
                      ? 'bg-[#FAF3E0] border-[#8E6E53] ring-2 ring-[#8E6E53] font-bold shadow-xs' 
                      : 'bg-white border-[#FAF3E0] hover:border-[#D4C3A3]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Rank Badge */}
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-md font-extrabold border-2 ${
                      isTop3 ? rankColors[rank - 1] : 'bg-[#FDF9F0] border-gray-300 text-gray-500'
                    }`}>
                      {isTop3 ? (
                        <Medal className={`w-6 h-6 ${rank === 1 ? 'text-yellow-600' : rank === 2 ? 'text-slate-500' : 'text-[#8E6E53]'}`} />
                      ) : (
                        rank
                      )}
                    </div>

                    {/* Avatar Emoji & Nickname */}
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xl">🧙‍♂️</span>
                        <span className="text-md text-[#5D4037] font-bold">{entry.name}</span>
                        {isCurrentUser && (
                          <span className="bg-[#8E6E53] text-white text-[10px] px-2 py-0.5 rounded-full font-bold scale-90">
                            我
                          </span>
                        )}
                      </div>
                      <div className="flex gap-2 text-xs text-[#8E6E53] mt-0.5 font-sans">
                        <span className="bg-[#FAF3E0] px-1.5 py-0.2 rounded border border-[#D4C3A3]/65">
                          {entry.className}
                        </span>
                        <span>等級 {entry.level}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right side Stats */}
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="text-sm font-bold text-[#8E6E53]">{entry.score.toLocaleString()} XP</div>
                      <div className="text-[11px] text-[#8E6E53] mt-0.5 flex items-center gap-0.5 justify-end">
                        <Star className="w-3 h-3 text-red-500 fill-red-400" />
                        答對率 {entry.correctRate}%
                      </div>
                    </div>
                    
                    <div className="hidden sm:block text-right text-xs text-gray-400 border-l border-[#D4C3A3] pl-4 font-sans">
                      <div>通關第 {entry.unlockedChapter} 章</div>
                      <div className="text-[10px] text-gray-400 mt-0.1 font-medium">累計答對 {entry.completedCount} 題</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between text-xs text-[#8E6E53] bg-white p-3 rounded-xl border border-[#D4C3A3]">
        <div className="flex items-center gap-1.5 font-bold">
          <span>🏆 提示：</span>
          <p className="font-semibold text-[#5D4037]">每在冒險地圖通關一小節或答對數學作業，即可賺取大量榮譽經驗值(XP)！</p>
        </div>
      </div>
    </div>
  );
}
