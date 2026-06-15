/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { GridItem, ElementType, ELEMENT_INFO, Monster, Student, Pet } from '../types';
import { Heart, Zap, Play, RotateCcw, Volume2, ShieldAlert, Award, Star, Gift, Flame, Compass } from 'lucide-react';

interface MatchThreeGameProps {
  monster: Monster;
  student: Student;
  equippedPet: Pet | null;
  onGameWin: (xp: number, gold: number) => void;
  onGameLose: () => void;
  onTriggerQuestion: () => void;
  manaValue: number; // Controlled by top level App state or shared
  setManaValue: React.Dispatch<React.SetStateAction<number>>;
  activeMathQuestion: () => void; // Replenishing math trigger
}

// 8x8 grid constants
const ROWS = 8;
const COLS = 8;

const ALL_ELEMENTS: ElementType[] = ['fire', 'water', 'wood', 'thunder', 'crystal', 'star'];

// Generates a random element without initial 3-matches
function getRandomElement(forbidden: ElementType[] = []): ElementType {
  const options = ALL_ELEMENTS.filter(e => !forbidden.includes(e));
  const activeOptions = options.length > 0 ? options : ALL_ELEMENTS;
  return activeOptions[Math.floor(Math.random() * activeOptions.length)];
}

export default function MatchThreeGame({
  monster,
  student,
  equippedPet,
  onGameWin,
  onGameLose,
  onTriggerQuestion,
  manaValue,
  setManaValue,
  activeMathQuestion
}: MatchThreeGameProps) {
  const [grid, setGrid] = useState<GridItem[][]>([]);
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);
  
  // RPG State elements
  const [monsterHp, setMonsterHp] = useState(monster.hp);
  const [playerHp, setPlayerHp] = useState(100 + student.level * 15);
  const maxPlayerHp = 100 + student.level * 15;
  const [combatLogs, setCombatLogs] = useState<string[]>(['冒險開始！準備對決 ' + monster.name]);
  const [comboCount, setComboCount] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [floatingDamage, setFloatingDamage] = useState<{ amount: number; isPlayer: boolean; id: number } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Initialize board on load
  useEffect(() => {
    initBoard();
    setMonsterHp(monster.hp);
    setPlayerHp(100 + student.level * 15);
    setComboCount(0);
    setIsGameOver(false);
    setCombatLogs(['冒險開始！準備對決 ' + monster.name]);
  }, [monster, student.level]);

  // Handle Monster Counter-attack loops
  useEffect(() => {
    if (monsterHp <= 0 && !isGameOver) {
      setIsGameOver(true);
      // Calculate reward multipliers
      let xpMultiplier = 1;
      let goldMultiplier = 1;
      if (equippedPet) {
        if (equippedPet.bonusType === 'xp') xpMultiplier = equippedPet.bonusValue;
        if (equippedPet.bonusType === 'gold') goldMultiplier = equippedPet.bonusValue;
      }
      
      const xpReward = Math.round(monster.xpReward * xpMultiplier);
      const goldReward = Math.round(monster.goldReward * goldMultiplier);
      
      setCombatLogs((prev) => [...prev, `🎉 勝利！擊敗了 ${monster.name}！獲得了 ${xpReward} 經驗值與 ${goldReward} 金幣。`]);
      setTimeout(() => onGameWin(xpReward, goldReward), 2500);
    }
  }, [monsterHp, isGameOver]);

  // Initial secure board generation without pre-existing matches
  const initBoard = () => {
    let newGrid: GridItem[][] = [];
    for (let r = 0; r < ROWS; r++) {
      newGrid[r] = [];
      for (let c = 0; c < COLS; c++) {
        // Look left and up to avoid creating 3 matches at start
        const forbidden: ElementType[] = [];
        if (c >= 2 && newGrid[r][c - 1].type === newGrid[r][c - 2].type) {
          forbidden.push(newGrid[r][c - 1].type);
        }
        if (r >= 2 && newGrid[r - 1][c].type === newGrid[r - 2][c].type) {
          forbidden.push(newGrid[r - 1][c].type);
        }
        
        newGrid[r][c] = {
          id: `item_${r}_${c}_${Math.random().toString(36).substr(2, 4)}`,
          row: r,
          col: c,
          type: getRandomElement(forbidden)
        };
      }
    }
    setGrid(newGrid);
  };

  // Switch adjacencies function
  const selectCell = async (r: number, c: number) => {
    if (isGameOver || isProcessing) return;

    if (!selectedCell) {
      setSelectedCell({ row: r, col: c });
    } else {
      const { row: pr, col: pc } = selectedCell;
      const isAdjacent = Math.abs(r - pr) + Math.abs(c - pc) === 1;

      if (isAdjacent) {
        // Swap pieces costing Mana
        if (manaValue < 15) {
          setCombatLogs((prev) => [...prev, '⚠️ 提示：移位需要 15 點魔力值。請點擊「吟唱數學奧義題目」來吸取充能！']);
          setSelectedCell(null);
          return;
        }

        setIsProcessing(true);
        setManaValue(prev => Math.max(0, prev - 15));
        await performSwap(pr, pc, r, c);
      } else {
        // Click other cell directly to reselect
        setSelectedCell({ row: r, col: c });
      }
    }
  };

  const performSwap = async (r1: number, c1: number, r2: number, c2: number) => {
    let currentGrid = [...grid.map(row => [...row])];
    
    // Swap animation emulation
    const tempType = currentGrid[r1][c1].type;
    const tempSpecial = currentGrid[r1][c1].isSpecial;
    currentGrid[r1][c1].type = currentGrid[r2][c2].type;
    currentGrid[r1][c1].isSpecial = currentGrid[r2][c2].isSpecial;
    currentGrid[r2][c2].type = tempType;
    currentGrid[r2][c2].isSpecial = tempSpecial;

    // Detect if matches occur
    const { hasMatches, matchCells, specialMatches } = findMatches(currentGrid);

    if (hasMatches) {
      setGrid(currentGrid);
      await triggerEliminationChain(currentGrid, matchCells, specialMatches, 1);
    } else {
      // No match, swap back
      const tempTypeBack = currentGrid[r1][c1].type;
      const tempSpecialBack = currentGrid[r1][c1].isSpecial;
      currentGrid[r1][c1].type = currentGrid[r2][c2].type;
      currentGrid[r1][c1].isSpecial = currentGrid[r2][c2].isSpecial;
      currentGrid[r2][c2].type = tempTypeBack;
      currentGrid[r2][c2].isSpecial = tempSpecialBack;
      
      setGrid(currentGrid);
      setCombatLogs((prev) => [...prev, '💫 吟唱偏誤：移位後未形成相消，元素結晶回彈重置。']);
      setIsProcessing(false);
    }
    setSelectedCell(null);
  };

  // Find matches of vertical and horizontal
  const findMatches = (board: GridItem[][]) => {
    let matchGrid = board.map(row => row.map(() => false));
    let hasMatches = false;
    let matchCount = 0;
    let specialMatches: { row: number; col: number; type: 'row' | 'column' | 'rainbow' }[] = [];

    // Horizontal check
    for (let r = 0; r < ROWS; r++) {
      let matchLen = 1;
      for (let c = 0; c < COLS; c++) {
        const isEnd = c === COLS - 1;
        if (!isEnd && board[r][c].type === board[r][c + 1].type) {
          matchLen++;
        } else {
          if (matchLen >= 3) {
            hasMatches = true;
            matchCount++;
            for (let i = c - matchLen + 1; i <= c; i++) {
              matchGrid[r][i] = true;
            }
            // Match-4 or Match-5 specialties
            if (matchLen === 4) {
              specialMatches.push({ row: r, col: c - 1, type: 'row' });
            } else if (matchLen >= 5) {
              specialMatches.push({ row: r, col: c - 2, type: 'rainbow' });
            }
          }
          matchLen = 1;
        }
      }
    }

    // Vertical check
    for (let c = 0; c < COLS; c++) {
      let matchLen = 1;
      for (let r = 0; r < ROWS; r++) {
        const isEnd = r === ROWS - 1;
        if (!isEnd && board[r][c].type === board[r + 1][c].type) {
          matchLen++;
        } else {
          if (matchLen >= 3) {
            hasMatches = true;
            matchCount++;
            for (let i = r - matchLen + 1; i <= r; i++) {
              matchGrid[i][c] = true;
            }
            if (matchLen === 4) {
              specialMatches.push({ row: r - 1, col: c, type: 'column' });
            } else if (matchLen >= 5) {
              specialMatches.push({ row: r - 2, col: c, type: 'rainbow' });
            }
          }
          matchLen = 1;
        }
      }
    }

    return { hasMatches, matchCells: matchGrid, specialMatches };
  };

  // Complete elimination loops cascade cascade
  const triggerEliminationChain = async (
    currentGrid: GridItem[][],
    matchCells: boolean[][],
    specialMatches: any[],
    combo: number
  ) => {
    // 1. Calculate items eliminated
    let count = 0;
    let damagedElementGroups: Record<ElementType, number> = {
      fire: 0, water: 0, wood: 0, thunder: 0, crystal: 0, star: 0
    };

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (matchCells[r][c]) {
          count++;
          damagedElementGroups[currentGrid[r][c].type]++;
          
          // Trigger specialties explosions
          if (currentGrid[r][c].isSpecial === 'row') {
            // Blow whole row
            for (let i = 0; i < COLS; i++) { matchCells[r][i] = true; }
          } else if (currentGrid[r][c].isSpecial === 'column') {
            // Blow whole col
            for (let i = 0; i < ROWS; i++) { matchCells[i][c] = true; }
          }
        }
      }
    }

    // PET Damage Buff calculations
    let multiplierBonus = 1;
    if (equippedPet && equippedPet.bonusType === 'damage') {
      multiplierBonus = equippedPet.bonusValue;
    }

    // Compute Base RPG Damage: 12 HP per crystal eliminated * combo multiplier * Pet Bonus multiplier
    const totalDmgDealt = Math.round(count * 8 * (1 + (combo - 1) * 0.35) * multiplierBonus);
    
    // Float Damage tag
    setFloatingDamage({ amount: totalDmgDealt, isPlayer: false, id: Date.now() });

    // Update HP and Logs
    setMonsterHp((prev) => Math.max(0, prev - totalDmgDealt));
    setComboCount(combo);
    setCombatLogs((prev) => [
      ...prev,
      `🔥 消除水晶 x${count}！連擊Combo ${combo}！重創魔物 ${totalDmgDealt} 點血量。`
    ]);

    // 2. Clear items, inject new Specialty Gems
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (matchCells[r][c]) {
          currentGrid[r][c].isMatched = true;
        }
      }
    }

    // Place Specialty creations
    specialMatches.forEach((sm: any) => {
      if (sm.row >= 0 && sm.row < ROWS && sm.col >= 0 && sm.col < COLS) {
        currentGrid[sm.row][sm.col].isMatched = false;
        currentGrid[sm.row][sm.col].isSpecial = sm.type;
      }
    });

    setGrid([...currentGrid]);

    // Delay to visualize elimination before drop
    await new Promise(resolve => setTimeout(resolve, 350));

    // 3. APPLY GRAVITY FALLING & REPLENISH
    for (let c = 0; c < COLS; c++) {
      // Trace elements bottom-up
      let writeRow = ROWS - 1;
      for (let r = ROWS - 1; r >= 0; r--) {
        if (!currentGrid[r][c].isMatched) {
          if (writeRow !== r) {
            currentGrid[writeRow][c].type = currentGrid[r][c].type;
            currentGrid[writeRow][c].isSpecial = currentGrid[r][c].isSpecial;
          }
          writeRow--;
        }
      }
      // Fill the upper empty fields with fresh elements
      for (let r = writeRow; r >= 0; r--) {
        currentGrid[r][c] = {
          id: `item_${r}_${c}_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
          row: r,
          col: c,
          type: getRandomElement()
        };
      }
    }

    // Set updated grid
    setGrid([...currentGrid]);

    // Delay for gravity settle
    await new Promise(resolve => setTimeout(resolve, 350));

    // 4. CHECK DYNAMIC SUBSEQUENT COMBOS MATCH CHANCES
    const nextChain = findMatches(currentGrid);
    if (nextChain.hasMatches) {
      await triggerEliminationChain(currentGrid, nextChain.matchCells, nextChain.specialMatches, combo + 1);
    } else {
      // Loop ends, trigger Monster Counterattack turn if game is still active
      if (monsterHp - totalDmgDealt > 0) {
        await triggerMonsterTurn();
      }
      setIsProcessing(false);
    }
  };

  // Monster Turn attacks student
  const triggerMonsterTurn = async () => {
    // Generate random skill hits or hits
    const hitAmount = Math.max(12, Math.round(15 + Math.random() * 12 + student.level * 2));
    setFloatingDamage({ amount: hitAmount, isPlayer: true, id: Date.now() + 1 });
    
    setPlayerHp((prev) => {
      const nextHp = Math.max(0, prev - hitAmount);
      if (nextHp <= 0) {
        setIsGameOver(true);
        setCombatLogs((prevLogs) => [...prevLogs, `💀 戰敗！學徒不支倒地，被 ${monster.name} 擊倒了。`]);
        setTimeout(() => onGameLose(), 2500);
      }
      return nextHp;
    });

    setCombatLogs((prev) => [
      ...prev,
      `💥 【防守階段】${monster.name} 反擊施展「${monster.skillName}」，造成 ${hitAmount} 點傷害！ (剩餘生命：${Math.max(0, playerHp - hitAmount)})`
    ]);
  };

  // Instant Spells logic within fight
  const triggerInstantSpell = (spellType: 'heal' | 'lightning') => {
    if (isGameOver || isProcessing) return;

    if (spellType === 'heal') {
      if (manaValue < 30) {
        setCombatLogs((prev) => [...prev, '⚠️ 魔力不足！治療術需要 30 點魔力值。']);
        return;
      }
      setManaValue(prev => Math.max(0, prev - 30));
      const healing = Math.round(maxPlayerHp * 0.45);
      setPlayerHp(prev => Math.min(maxPlayerHp, prev + healing));
      setCombatLogs((prev) => [...prev, `💚 法力詠唱！施展「聖光治療術」恢復了學徒 ${healing} 點生命值。`]);
    } else if (spellType === 'lightning') {
      if (manaValue < 45) {
        setCombatLogs((prev) => [...prev, '⚠️ 魔力不足！極限天雷術需要 45 點魔力值。']);
        return;
      }
      setManaValue(prev => Math.max(0, prev - 45));
      const lightningDmg = 150 + student.level * 10;
      setMonsterHp(prev => Math.max(0, prev - lightningDmg));
      setFloatingDamage({ amount: lightningDmg, isPlayer: false, id: Date.now() + 2 });
      setCombatLogs((prev) => [...prev, `⚡ 元素爆發！施展「究極落雷」直接粉碎魔物 ${lightningDmg} 點生命值。`]);
    }
  };

  return (
    <div id="match3-game-screen" className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-6xl mx-auto">
      
      {/* RPG Health Display (Left Column / Top Panel) */}
      <div className="lg:col-span-4 space-y-4">
        
        {/* Monster Card Panel */}
        <div className="bg-[#FFF9E5] border-4 border-[#8E6E53] rounded-3xl p-5 shadow-sm relative overflow-hidden">
          {/* Flame element label */}
          <div className="absolute -top-1 -right-1 bg-[#8E6E53] text-white text-[10px] uppercase font-bold tracking-widest py-1 px-3.5 rounded-bl-xl flex items-center gap-1 shadow-xs">
            <Flame className="w-3.5 h-3.5 text-yellow-500 fill-yellow-400" />
            敵對魔物
          </div>

          <div className="flex items-center gap-4.5 mt-3.5">
            <div className="text-5xl filter drop-shadow-md shrink-0 bg-[#FAF3E0] hover:scale-110 transition duration-300 w-16 h-16 rounded-full border-2 border-[#D4C3A3] flex items-center justify-center">
              {monster.avatar}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#5D4037] text-lg">{monster.name}</span>
                {monster.isBoss && (
                  <span className="bg-[#8E6E53] text-white text-[9px] px-2 py-0.5 rounded-full font-bold tracking-wider shadow-sm mr-1">
                    魔王BOSS
                  </span>
                )}
              </div>
              
              {/* Monster HP bar */}
              <div className="w-full bg-[#E8DCC4] border border-[#D4C3A3] rounded-full h-4 mt-2 relative overflow-hidden shadow-inner">
                <div 
                  className="bg-gradient-to-r from-red-400 to-red-650 h-full rounded-full transition-all duration-300"
                  style={{ width: `${Math.max(0, (monsterHp / monster.hp) * 100)}%` }}
                ></div>
                <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-[#5D4037] drop-shadow-xs">
                  生命 {monsterHp} / {monster.hp}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 border-t border-[#E8DCC4] pt-3 text-xs text-[#5D4037]">
            <span className="font-bold flex items-center gap-1 text-[#4A3B31]">
              <ShieldAlert className="w-3.5 h-3.5 text-[#8E6E53]" />
              發動技能：{monster.skillName}
            </span>
            <p className="mt-1 text-[#4A3B31]/80 leading-relaxed font-semibold">{monster.skillText}</p>
          </div>
        </div>

        {/* Player Card Panel */}
        <div className="bg-white border-4 border-[#C19A6B] rounded-3xl p-5 shadow-sm relative overflow-hidden">
          {/* Student Status label */}
          <div className="absolute -top-1 -right-1 bg-[#C19A6B] text-white text-[10px] uppercase font-bold px-3.5 py-1 rounded-bl-xl flex items-center gap-1 shadow-sm">
            🛡️ 我的屬性
          </div>

          <div className="flex items-center gap-3 mt-3.5 mb-2">
            <div className="text-4xl">🧙‍♂️</div>
            <div>
              <div className="font-bold text-[#5D4037] leading-tight">學徒 {student.name}</div>
              <div className="text-[11px] text-[#8E6E53] mt-1 font-semibold">稱號：{student.currentTitle || '數字新手'}</div>
            </div>
          </div>

          {/* Player HP bar */}
          <div className="space-y-1 mt-4">
            <div className="flex justify-between items-center text-xs text-[#8E6E53] font-bold">
              <span className="flex items-center gap-1 text-red-600">
                <Heart className="w-4 h-4 fill-red-400" />
                防禦血量 HP
              </span>
              <span>{playerHp} / {maxPlayerHp}</span>
            </div>
            <div className="w-full bg-[#FAF3E0] border border-[#D4C3A3] rounded-full h-4.5 relative overflow-hidden shadow-inner">
              <div 
                className="bg-gradient-to-r from-red-400 to-emerald-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${Math.max(0, (playerHp / maxPlayerHp) * 100)}%` }}
              ></div>
            </div>
          </div>

          {/* Mana power bar */}
          <div className="space-y-1 mt-4">
            <div className="flex justify-between items-center text-xs text-[#8E6E53] font-bold">
              <span className="flex items-center gap-1 text-cyan-600 font-extrabold">
                <Zap className="w-4 h-4 text-cyan-500 fill-cyan-300 animate-pulse" />
                冒險魔力 MANA (移動棋子/施法)
              </span>
              <span>{manaValue} / 100</span>
            </div>
            <div className="w-full bg-[#FAF3E0] border border-[#D4C3A3] rounded-full h-4.5 relative overflow-hidden shadow-inner">
              <div 
                className="bg-gradient-to-r from-cyan-400 to-sky-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${manaValue}%` }}
              ></div>
            </div>
          </div>

          {/* Answer to replenish Mana section */}
          <div className="mt-5 border-t border-[#E8DCC4] pt-4 text-center">
            <button
              id="replenish-mana-action"
              onClick={activeMathQuestion}
              className="w-full py-3 px-4 bg-[#8E6E53] hover:bg-[#5D4037] text-white rounded-2xl text-xs font-bold shadow-sm hover:shadow-md transition-transform hover:-translate-y-0.5"
            >
              📖 吟唱數學奧義題目 (補充 +25 魔力值)
            </button>
            <p className="text-[10px] text-[#8E6E53]/80 mt-1.5 italic font-bold">
              魔力不足 15 時將無法移位！每答對一題可獲得魔力加成及高額金幣！
            </p>
          </div>
        </div>

        {/* Instant magical spells casting panel */}
        <div className="bg-[#FAF3E0] border-2 border-[#D4C3A3] rounded-2xl p-4 shadow-sm">
          <span className="text-xs font-bold text-[#8E6E53] uppercase block border-b border-[#E8DCC4] pb-1 mb-2">
            🔮 疾風瞬發魔法
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              id="cast-heal"
              onClick={() => triggerInstantSpell('heal')}
              disabled={manaValue < 30 || playerHp >= maxPlayerHp}
              className={`p-2.5 rounded-xl border flex flex-col items-center justify-center transition ${
                manaValue >= 30 && playerHp < maxPlayerHp
                  ? 'bg-emerald-50 border-emerald-300 hover:bg-emerald-100 text-emerald-800 font-bold'
                  : 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed text-xs'
              }`}
            >
              <span className="text-lg">💚</span>
              <span className="text-xs mt-1">神聖治療術</span>
              <span className="text-[9px] text-[#8E6E53]">(消耗 30 魔力)</span>
            </button>
            <button
              id="cast-lightning"
              onClick={() => triggerInstantSpell('lightning')}
              disabled={manaValue < 45}
              className={`p-2.5 rounded-xl border flex flex-col items-center justify-center transition ${
                manaValue >= 45
                  ? 'bg-yellow-50 border-yellow-300 hover:bg-yellow-100 text-yellow-850 font-bold'
                  : 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed text-xs'
              }`}
            >
              <span className="text-lg">⚡</span>
              <span className="text-xs mt-1">怒魔落雷破</span>
              <span className="text-[9px] text-[#8E6E53]">(消耗 45 魔力)</span>
            </button>
          </div>
        </div>
      </div>

      {/* 8x8 三消消消樂棋盤 Board Canvas (Right Column / Center Panel) */}
      <div className="lg:col-span-8 flex flex-col items-center">
        
        {/* Floating Combos indicators & score log */}
        <div className="w-full max-w-lg mb-2 flex justify-between items-center px-2">
          <div className="bg-white border border-[#D4C3A3] rounded-xl px-4 py-1.5 text-xs text-[#8E6E53] font-bold flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-[#8E6E53] animate-spin" />
            <span>三消操作費：15 魔力值 / 次</span>
          </div>
          {comboCount > 0 && (
            <div className="bg-[#FFF9E5] border-2 border-[#8E6E53] px-3 py-1 rounded-xl text-xs font-bold text-[#5D4037] animate-pulse flex items-center gap-1 shadow-sm">
              <Star className="w-4 h-4 fill-[#C19A6B] text-[#C19A6B]" />
              <span>{comboCount} 連擊 Combo！</span>
            </div>
          )}
        </div>

        {/* Main Grid Card Canvas */}
        <div className="bg-[#FAF3E0] border-8 border-[#8E6E53] rounded-[2rem] p-3 shadow-md relative">
          
          {/* Board Grid overlay cells */}
          <div className="grid grid-cols-8 gap-1 bg-white/95 rounded-2xl p-2 h-[340px] w-[340px] sm:h-[420px] sm:w-[420px] select-none relative overflow-hidden">
            {grid.map((rowArr, rIdx) => 
              rowArr.map((cell, cIdx) => {
                const isSelected = selectedCell?.row === rIdx && selectedCell?.col === cIdx;
                const cellInfo = ELEMENT_INFO[cell.type];
                
                return (
                  <div
                    key={cell.id}
                    id={`grid-cell-${rIdx}-${cIdx}`}
                    onClick={() => selectCell(rIdx, cIdx)}
                    className={`cursor-pointer rounded-xl flex items-center justify-center text-3xl sm:text-4xl transition-all duration-200 relative ${
                      isSelected 
                        ? 'bg-[#E8DCC4] ring-4 ring-[#8E6E53] scale-[1.05] z-10' 
                        : cell.isMatched 
                          ? 'opacity-0 scale-50 transition-all duration-300' 
                          : cellInfo?.bg || 'bg-white hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    {/* The Element Symbol emoji */}
                    <span className="p-1 max-w-full drop-shadow-sm flex items-center justify-center transform active:scale-90 hover:scale-110 duration-150">
                      {cellInfo?.symbol}
                    </span>

                    {/* Special Gems Deco */}
                    {cell.isSpecial && (
                      <span className="absolute -top-1 -left-1 bg-[#8E6E53] text-white font-extrabold text-[8px] sm:text-[9px] px-1 rounded-br-md shadow">
                        {cell.isSpecial === 'row' ? '↔️' : cell.isSpecial === 'column' ? '↕️' : '🌈'}
                      </span>
                    )}
                  </div>
                );
              })
            )}

            {/* Floating Combat Damage Tag Overlay */}
            {floatingDamage && (
              <div 
                key={floatingDamage.id}
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-black text-3xl sm:text-4xl pointer-events-none drop-shadow-md animate-bounce z-40 ${
                  floatingDamage.isPlayer ? 'text-red-700' : 'text-amber-800'
                }`}
              >
                {floatingDamage.isPlayer ? `-${floatingDamage.amount} HP` : `💥 ${floatingDamage.amount}`}
              </div>
            )}
          </div>
        </div>

        {/* Combat Adventure Log Console */}
        <div className="w-full max-w-lg mt-4 bg-white border-4 border-[#8E6E53] rounded-2xl p-3.5 shadow-sm">
          <span className="text-[10px] text-[#8E6E53] font-bold uppercase block tracking-wider mb-2.5 border-b border-[#E8DCC4] pb-1 flex items-center gap-1">
            💻 學院戰役記錄日誌 (冒險記錄)
          </span>
          <div className="h-28 overflow-y-auto space-y-1.5 pr-2 custom-scrollbar font-mono text-xs font-semibold text-[#5D4037]">
            {combatLogs.map((logStr, lIdx) => (
              <div 
                key={lIdx} 
                className={`leading-relaxed ${
                  logStr.includes('⚠️') 
                    ? 'text-yellow-700 font-extrabold' 
                    : logStr.includes('戰敗') || logStr.includes('防守')
                      ? 'text-red-650' 
                      : logStr.includes('勝利') 
                        ? 'text-green-700' 
                        : 'text-[#4A3B31]'
                }`}
              >
                {logStr}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
