/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Chapter } from '../types';

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    name: '第一章：史萊姆草原',
    description: '綠意盎然的草原，居住著各種初階的數字史萊姆。答對數學題，消除元素結晶，擊敗牠們吧！',
    bgGradient: 'from-green-100 to-emerald-200 border-green-300',
    textColor: 'text-emerald-800',
    levels: [
      {
        levelNum: 1,
        name: '草原入口：綠色小可愛',
        monster: {
          id: 'm_1_1',
          name: 'Q彈加法史萊姆',
          hp: 120,
          maxHp: 120,
          goldReward: 20,
          xpReward: 30,
          avatar: '🟢',
          skillName: '跳躍撞擊',
          skillText: '對玩家造成 10 點傷害。',
          isBoss: false,
          elementWeakness: 'fire'
        }
      },
      {
        levelNum: 2,
        name: '草原深處：粉紅干擾',
        monster: {
          id: 'm_1_2',
          name: '黏糊減法史萊姆',
          hp: 180,
          maxHp: 180,
          goldReward: 35,
          xpReward: 45,
          avatar: '🔴',
          skillName: '黏液纏繞',
          skillText: '玩家下回合消除消除獲得的魔力減半。',
          isBoss: false,
          elementWeakness: 'water'
        }
      },
      {
        levelNum: 3,
        name: '草原奇遇：巨型考驗',
        monster: {
          id: 'm_1_3',
          name: '國王史萊姆【魔王】',
          hp: 350,
          maxHp: 350,
          goldReward: 100,
          xpReward: 150,
          avatar: '👑',
          skillName: '泰山壓頂',
          skillText: '每 3 回合造成 40 點高額傷害。手下敗將！',
          isBoss: true,
          elementWeakness: 'wood'
        }
      }
    ]
  },
  {
    id: 2,
    name: '第二章：數字森林',
    description: '茂密的魔力樹林，光斑在草地上跳躍。傳説森林深處藏有用乘法與除法鎖起來的古老寶箱。',
    bgGradient: 'from-emerald-100 to-teal-200 border-teal-300',
    textColor: 'text-teal-800',
    levels: [
      {
        levelNum: 1,
        name: '森林小徑：樹皮守衛',
        monster: {
          id: 'm_2_1',
          name: '乘法野菇精',
          hp: 250,
          maxHp: 250,
          goldReward: 50,
          xpReward: 70,
          avatar: '🍄',
          skillName: '孢子煙霧',
          skillText: '蒙蔽玩家視線，造成 20 點傷害。',
          isBoss: false,
          elementWeakness: 'fire'
        }
      },
      {
        levelNum: 2,
        name: '迷霧林地：雷擊地帶',
        monster: {
          id: 'm_2_2',
          name: '雷電飛鼠',
          hp: 300,
          maxHp: 300,
          goldReward: 65,
          xpReward: 90,
          avatar: '🐿️',
          skillName: '十萬伏特',
          skillText: '發射雷電，隨機干擾元素棋盤。造成 25 點傷害。',
          isBoss: false,
          elementWeakness: 'crystal'
        }
      },
      {
        levelNum: 3,
        name: '遠古巨樹：森林守護者',
        monster: {
          id: 'm_2_3',
          name: '千年巨螯樹妖【魔王】',
          hp: 550,
          maxHp: 550,
          goldReward: 180,
          xpReward: 250,
          avatar: '🌳',
          skillName: '根鬚纏繞',
          skillText: '束縛玩家，造成 60 點傷害，並封鎖火元素一回合！',
          isBoss: true,
          elementWeakness: 'fire'
        }
      }
    ]
  },
  {
    id: 3,
    name: '第三章：幾何神殿',
    description: '宏偉的白色石柱與等寬線條，這裡的雕像都代表著角度、面積與空間的秘密！',
    bgGradient: 'from-blue-100 to-indigo-200 border-indigo-300',
    textColor: 'text-indigo-800',
    levels: [
      {
        levelNum: 1,
        name: '神殿迴廊：石雕甦醒',
        monster: {
          id: 'm_3_1',
          name: '幾何三角石獅',
          hp: 380,
          maxHp: 380,
          goldReward: 80,
          xpReward: 120,
          avatar: '🦁',
          skillName: '三角咆哮',
          skillText: '造成 30 點傷害。',
          isBoss: false,
          elementWeakness: 'water'
        }
      },
      {
        levelNum: 2,
        name: '光線密室：折射棱鏡',
        monster: {
          id: 'm_3_2',
          name: '稜鏡傀儡',
          hp: 420,
          maxHp: 420,
          goldReward: 95,
          xpReward: 150,
          avatar: '💎',
          skillName: '七彩射線',
          skillText: '產生棱光，隨機重置 3 顆消除道具。造成 35 點傷害。',
          isBoss: false,
          elementWeakness: 'thunder'
        }
      },
      {
        levelNum: 3,
        name: '神殿核心：神聖審判',
        monster: {
          id: 'm_3_3',
          name: '正八面體守護者【魔王】',
          hp: 800,
          maxHp: 800,
          goldReward: 300,
          xpReward: 400,
          avatar: '🤖',
          skillName: '絕對幾何矩陣',
          skillText: '釋放等角光炮，造成 80 點高額傷害。必須精準解答！',
          isBoss: true,
          elementWeakness: 'star'
        }
      }
    ]
  },
  {
    id: 4,
    name: '第四章：分數洞窟',
    description: '晶瑩剔透的鐘乳石洞，閃爍著比例與分割的光芒。這裡所有事物都要「等分」才能看清真面目。',
    bgGradient: 'from-cyan-100 to-sky-200 border-sky-300',
    textColor: 'text-sky-800',
    levels: [
      {
        levelNum: 1,
        name: '洞窟入口：寒風刺骨',
        monster: {
          id: 'm_4_1',
          name: '半截幽靈',
          hp: 500,
          maxHp: 500,
          goldReward: 120,
          xpReward: 180,
          avatar: '👻',
          skillName: '靈魂分割',
          skillText: '對玩家造成當前 1/4 剩餘血量的傷害。',
          isBoss: false,
          elementWeakness: 'star'
        }
      },
      {
        levelNum: 2,
        name: '深淵之上：脆弱冰橋',
        monster: {
          id: 'm_4_2',
          name: '寒冰蝙蝠',
          hp: 550,
          maxHp: 550,
          goldReward: 140,
          xpReward: 210,
          avatar: '🦇',
          skillName: '暴風雪球',
          skillText: '凍結棋盤，造成 40 點傷害。',
          isBoss: false,
          elementWeakness: 'fire'
        }
      },
      {
        levelNum: 3,
        name: '冰晶王座：洞窟霸主',
        monster: {
          id: 'm_4_3',
          name: '九頭冰霜巨蛇【魔王】',
          hp: 1100,
          maxHp: 1100,
          goldReward: 450,
          xpReward: 600,
          avatar: '🐍',
          skillName: '分數極寒凝視',
          skillText: '造成 100 點巨額物理與魔法傷害。小心招架！',
          isBoss: true,
          elementWeakness: 'wood'
        }
      }
    ]
  },
  {
    id: 5,
    name: '第五章：魔法高塔',
    description: '矗立在雲端的高塔，是魔法研究的最前線！這裡重力與時間被重新定義。',
    bgGradient: 'from-purple-100 to-fuchsia-200 border-fuchsia-300',
    textColor: 'text-fuchsia-800',
    levels: [
      {
        levelNum: 1,
        name: '圖書館：書卷墨香',
        monster: {
          id: 'm_5_1',
          name: '魔法禁忌書狂',
          hp: 750,
          maxHp: 750,
          goldReward: 180,
          xpReward: 260,
          avatar: '📖',
          skillName: '紙張切割',
          skillText: '召喚銳利指針，造成 50 點傷害。',
          isBoss: false,
          elementWeakness: 'thunder'
        }
      },
      {
        levelNum: 2,
        name: '高塔露臺：元素匯流',
        monster: {
          id: 'm_5_2',
          name: '高塔黑眼巫師',
          hp: 850,
          maxHp: 850,
          goldReward: 200,
          xpReward: 300,
          avatar: '🧙',
          skillName: '黑魔法雷擊',
          skillText: '造成 60 點傷害，並清空玩家的消除魔力！',
          isBoss: false,
          elementWeakness: 'crystal'
        }
      },
      {
        levelNum: 3,
        name: '觀星閣：塔頂星空',
        monster: {
          id: 'm_5_3',
          name: '魔導賢者阿卡斯【魔王】',
          hp: 1600,
          maxHp: 1600,
          goldReward: 600,
          xpReward: 800,
          avatar: '🔮',
          skillName: '星辰湮滅破',
          skillText: '蓄力一擊造成 140 點毀滅性傷害。答錯將承受極高代價。',
          isBoss: true,
          elementWeakness: 'water'
        }
      }
    ]
  },
  {
    id: 6,
    name: '第六章：元素王城',
    description: '昔日繁榮的魔法核心。元素魔王已用混亂邪惡的數學謎題封印了王城，只有真正的大魔導師能解開它！',
    bgGradient: 'from-orange-100 to-red-200 border-red-300',
    textColor: 'text-red-900',
    levels: [
      {
        levelNum: 1,
        name: '王城護城河：熔岩守衛',
        monster: {
          id: 'm_6_1',
          name: '烈焰熔岩巨人',
          hp: 1200,
          maxHp: 1200,
          goldReward: 250,
          xpReward: 400,
          avatar: '🧌',
          skillName: '火流星雨',
          skillText: '召喚熔岩石群，造成 75 點大面積傷害。',
          isBoss: false,
          elementWeakness: 'water'
        }
      },
      {
        levelNum: 2,
        name: '金鑾大殿：黑影重重',
        monster: {
          id: 'm_6_2',
          name: '暗影暗魔龍',
          hp: 1500,
          maxHp: 1500,
          goldReward: 300,
          xpReward: 500,
          avatar: '🐉',
          skillName: '黑焰龍息',
          skillText: '吐出地獄黑火，扣除學員 90 點生命值。',
          isBoss: false,
          elementWeakness: 'star'
        }
      },
      {
        levelNum: 3,
        name: '王城最高之巔：終焉之戰',
        monster: {
          id: 'm_6_3',
          name: '混亂元素魔王【終極魔王】',
          hp: 2500,
          maxHp: 2500,
          goldReward: 2000,
          xpReward: 2000,
          avatar: '😈',
          skillName: '宇宙幾何大歸零',
          skillText: '每 4 回合施展滅世魔法，造成 220 點雷霆重擊！解鎖終極全才數學素養考驗！',
          isBoss: true,
          elementWeakness: 'crystal'
        }
      }
    ]
  }
];

export const PETS_STORE = [
  {
    id: 'pet_dragon',
    name: '小火龍',
    element: 'fire' as const,
    bonusType: 'damage' as const,
    bonusValue: 1.2, // +20% damage
    description: '噴射烈火之息！提升三消攻擊力 20%。',
    cost: 150,
    avatar: '🐲',
    unlocked: false
  },
  {
    id: 'pet_spirit',
    name: '水精靈',
    element: 'water' as const,
    bonusType: 'mana' as const,
    bonusValue: 1.5, // +50% mana from correct answer
    description: '水幕守護。答對問題時獲得的魔力上限與初始值大幅提高 50%。',
    cost: 200,
    avatar: '🧜‍♀️',
    unlocked: false
  },
  {
    id: 'pet_treant',
    name: '年幼樹精',
    element: 'wood' as const,
    bonusType: 'gold' as const,
    bonusValue: 1.3, // +30% gold reward
    description: '大地招財。關卡結束後獲得的金金金幣額外獎勵 30%。',
    cost: 100,
    avatar: '👶',
    unlocked: false
  },
  {
    id: 'pet_thunderbird',
    name: '雷光角鳥',
    element: 'thunder' as const,
    bonusType: 'xp' as const,
    bonusValue: 1.25, // +25% XP reward
    description: '雷霆歷練。關卡獲勝獲得的冒險經驗值加成 25%。',
    cost: 120,
    avatar: '🦅',
    unlocked: false
  },
  {
    id: 'pet_unicorn',
    name: '獨角獸',
    element: 'crystal' as const,
    bonusType: 'damage' as const,
    bonusValue: 1.15, // +15% damage and rainbow chance
    description: '神聖獨角。冒險攻擊力加成 15%，水晶和星光消除更強！',
    cost: 300,
    avatar: '🦄',
    unlocked: false
  },
  {
    id: 'pet_phoenix',
    name: '不死鳳凰',
    element: 'star' as const,
    bonusType: 'damage' as const,
    bonusValue: 1.35, // +35% damage
    description: '涅槃重火。星光高華！技能與三消輸出大幅暴增 35%！',
    cost: 500,
    avatar: '✨',
    unlocked: false
  }
];

export const DEFAULT_ACHIEVEMENTS = [
  {
    id: 'ach_novice',
    title: '初級學徒',
    description: '初入魔法修行，答對第一道數學題。',
    requirement: '答對 1 題數學題',
    icon: '🏅',
    progressMax: 1,
    currentProgress: 0
  },
  {
    id: 'ach_calc',
    title: '計算高手',
    description: '心算能力卓越，累計答對 15 道題目。',
    requirement: '答對 15 題數學題',
    icon: '🏅',
    progressMax: 15,
    currentProgress: 0
  },
  {
    id: 'ach_master',
    title: '百題達人',
    description: '題海無涯，修行勤奮！累計答對 100 道題目。',
    requirement: '答對 100 題數學題',
    icon: '🏆',
    progressMax: 100,
    currentProgress: 0
  },
  {
    id: 'ach_match',
    title: '三消大師',
    description: '一指成消！在一場遊戲中達成 4 連消或 5 連消 5 次。',
    requirement: '達成特殊相消（4/5消）5 次',
    icon: '💎',
    progressMax: 5,
    currentProgress: 0
  },
  {
    id: 'ach_logic',
    title: '邏輯專家',
    description: '完成邏輯推理或素養題主題關卡 3 次。',
    requirement: '答對邏輯推理或素養題 5 題',
    icon: '👁️‍🗨️',
    progressMax: 5,
    currentProgress: 0
  },
  {
    id: 'ach_prof',
    title: '魔法教授',
    description: '等級達到第 10 等以上，學識淵博。',
    requirement: '學員等級達 10 等',
    icon: '🎓',
    progressMax: 10,
    currentProgress: 1
  },
  {
    id: 'ach_archmage',
    title: '數學大魔導師',
    description: '成功擊敗第六章終極魔王，拯救元素魔法王國！',
    requirement: '通關第六章王城核心',
    icon: '🌟',
    progressMax: 1,
    currentProgress: 0
  }
];
