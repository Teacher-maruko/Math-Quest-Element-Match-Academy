/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Chapter, Pet, Achievement, Monster } from '../types';

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    name: '第一章 - 史萊姆草原',
    description: '初級新生的冒險地點，與友善的史萊姆怪物對戰，學習基礎數學加減法。',
    bgGradient: 'from-green-200 to-green-100',
    textColor: 'text-green-800',
    levels: [
      {
        levelNum: 1,
        name: '綠色史萊姆',
        monster: {
          id: 'monster_slime_1',
          name: '綠色史萊姆',
          hp: 30,
          maxHp: 30,
          goldReward: 50,
          xpReward: 100,
          avatar: '🟢',
          skillName: '黏液噴射',
          skillText: '發射黏液攻擊',
          isBoss: false,
          elementWeakness: 'fire'
        }
      },
      {
        levelNum: 2,
        name: '藍色史萊姆',
        monster: {
          id: 'monster_slime_2',
          name: '藍色史萊姆',
          hp: 45,
          maxHp: 45,
          goldReward: 75,
          xpReward: 150,
          avatar: '🔵',
          skillName: '凍結液',
          skillText: '冷凍敵人',
          isBoss: false,
          elementWeakness: 'fire'
        }
      },
      {
        levelNum: 3,
        name: '草原之王 - 紅色史萊姆首領',
        monster: {
          id: 'monster_slime_boss',
          name: '紅色史萊姆首領',
          hp: 80,
          maxHp: 80,
          goldReward: 200,
          xpReward: 400,
          avatar: '🔴',
          skillName: '爆炸黏液',
          skillText: '強力的爆炸攻擊',
          isBoss: true,
          elementWeakness: 'water'
        }
      }
    ]
  },
  {
    id: 2,
    name: '第二章 - 數字森林',
    description: '進階冒險，遇見各式妖精與森林怪物，磨練乘除法技能。',
    bgGradient: 'from-emerald-300 to-teal-200',
    textColor: 'text-emerald-900',
    levels: [
      {
        levelNum: 1,
        name: '野生精靈',
        monster: {
          id: 'monster_sprite_1',
          name: '野生精靈',
          hp: 50,
          maxHp: 50,
          goldReward: 80,
          xpReward: 180,
          avatar: '🧚',
          skillName: '魔法箭',
          skillText: '射出魔法箭',
          isBoss: false,
          elementWeakness: 'wood'
        }
      },
      {
        levelNum: 2,
        name: '樹妖',
        monster: {
          id: 'monster_treant_1',
          name: '樹妖',
          hp: 65,
          maxHp: 65,
          goldReward: 120,
          xpReward: 250,
          avatar: '🌲',
          skillName: '藤蔓纏繞',
          skillText: '用藤蔓纏繞敵人',
          isBoss: false,
          elementWeakness: 'fire'
        }
      },
      {
        levelNum: 3,
        name: '森林之心 - 古樹首領',
        monster: {
          id: 'monster_forest_boss',
          name: '古樹首領',
          hp: 120,
          maxHp: 120,
          goldReward: 350,
          xpReward: 600,
          avatar: '🌳',
          skillName: '根系掌控',
          skillText: '控制整片森林',
          isBoss: true,
          elementWeakness: 'fire'
        }
      }
    ]
  },
  {
    id: 3,
    name: '第三章 - 火山熔岩洞',
    description: '高級挑戰區域，面對熾烈的火焰怪物，鍛煉分數與小數知識。',
    bgGradient: 'from-orange-400 to-red-300',
    textColor: 'text-red-900',
    levels: [
      {
        levelNum: 1,
        name: '火焰小怪',
        monster: {
          id: 'monster_fire_1',
          name: '火焰小怪',
          hp: 55,
          maxHp: 55,
          goldReward: 100,
          xpReward: 220,
          avatar: '🔥',
          skillName: '火球術',
          skillText: '發射火球',
          isBoss: false,
          elementWeakness: 'water'
        }
      },
      {
        levelNum: 2,
        name: '熔岩魔狼',
        monster: {
          id: 'monster_lavaWolf_1',
          name: '熔岩魔狼',
          hp: 80,
          maxHp: 80,
          goldReward: 150,
          xpReward: 320,
          avatar: '🐺',
          skillName: '熔岩咆哮',
          skillText: '強力的熔岩攻擊',
          isBoss: false,
          elementWeakness: 'water'
        }
      },
      {
        levelNum: 3,
        name: '火山之王 - 烈焰龍',
        monster: {
          id: 'monster_firedragon_boss',
          name: '烈焰龍',
          hp: 150,
          maxHp: 150,
          goldReward: 500,
          xpReward: 800,
          avatar: '🐉',
          skillName: '烈焰吐息',
          skillText: '無敵的龍火攻擊',
          isBoss: true,
          elementWeakness: 'water'
        }
      }
    ]
  },
  {
    id: 4,
    name: '第四章 - 冰雪領地',
    description: '極寒區域，冰雪元素怪物等待挑戰，熟練幾何與應用題。',
    bgGradient: 'from-blue-300 to-cyan-200',
    textColor: 'text-blue-950',
    levels: [
      {
        levelNum: 1,
        name: '冰雪地精',
        monster: {
          id: 'monster_ice_1',
          name: '冰雪地精',
          hp: 50,
          maxHp: 50,
          goldReward: 100,
          xpReward: 240,
          avatar: '❄️',
          skillName: '冰針術',
          skillText: '射出冰針',
          isBoss: false,
          elementWeakness: 'fire'
        }
      },
      {
        levelNum: 2,
        name: '冰霜巨人',
        monster: {
          id: 'monster_frostgiant_1',
          name: '冰霜巨人',
          hp: 90,
          maxHp: 90,
          goldReward: 180,
          xpReward: 380,
          avatar: '🏔️',
          skillName: '冰河時代',
          skillText: '凍結整個區域',
          isBoss: false,
          elementWeakness: 'fire'
        }
      },
      {
        levelNum: 3,
        name: '冰雪之心 - 冰雪皇后',
        monster: {
          id: 'monster_iceQueen_boss',
          name: '冰雪皇后',
          hp: 180,
          maxHp: 180,
          goldReward: 600,
          xpReward: 1000,
          avatar: '👑',
          skillName: '永恆寒冬',
          skillText: '極致的冰雪力量',
          isBoss: true,
          elementWeakness: 'fire'
        }
      }
    ]
  },
  {
    id: 5,
    name: '第五章 - 雷鳴山峰',
    description: '終極挑戰前的考驗，雷電與風暴怪物，考驗邏輯與推理能力。',
    bgGradient: 'from-yellow-300 to-purple-300',
    textColor: 'text-purple-900',
    levels: [
      {
        levelNum: 1,
        name: '小雷怪',
        monster: {
          id: 'monster_thunder_1',
          name: '小雷怪',
          hp: 60,
          maxHp: 60,
          goldReward: 120,
          xpReward: 280,
          avatar: '⚡',
          skillName: '雷電箭',
          skillText: '發射雷電',
          isBoss: false,
          elementWeakness: 'water'
        }
      },
      {
        levelNum: 2,
        name: '風暴精靈',
        monster: {
          id: 'monster_storm_1',
          name: '風暴精靈',
          hp: 100,
          maxHp: 100,
          goldReward: 200,
          xpReward: 420,
          avatar: '🌩️',
          skillName: '雷暴術',
          skillText: '召喚雷暴',
          isBoss: false,
          elementWeakness: 'wood'
        }
      },
      {
        levelNum: 3,
        name: '雷鳴之王 - 雷神',
        monster: {
          id: 'monster_thunderGod_boss',
          name: '雷神',
          hp: 200,
          maxHp: 200,
          goldReward: 750,
          xpReward: 1200,
          avatar: '⚡👹',
          skillName: '神聖雷鳴',
          skillText: '天地之力的雷電',
          isBoss: true,
          elementWeakness: 'water'
        }
      }
    ]
  },
  {
    id: 6,
    name: '第六章 - 元素聖殿',
    description: '終極之地，集合所有元素之力，面對最強大的敵人，成為真正的數學大魔導師！',
    bgGradient: 'from-pink-400 via-purple-400 to-indigo-500',
    textColor: 'text-white',
    levels: [
      {
        levelNum: 1,
        name: '元素守衛',
        monster: {
          id: 'monster_guardian_1',
          name: '元素守衛',
          hp: 100,
          maxHp: 100,
          goldReward: 200,
          xpReward: 400,
          avatar: '🛡️',
          skillName: '元素防禦',
          skillText: '多重元素防禦',
          isBoss: false,
          elementWeakness: 'crystal'
        }
      },
      {
        levelNum: 2,
        name: '元素化身',
        monster: {
          id: 'monster_avatar_1',
          name: '元素化身',
          hp: 140,
          maxHp: 140,
          goldReward: 300,
          xpReward: 550,
          avatar: '✨',
          skillName: '元素融合',
          skillText: '所有元素的力量',
          isBoss: false,
          elementWeakness: 'star'
        }
      },
      {
        levelNum: 3,
        name: '至高無上 - 元素魔王',
        monster: {
          id: 'monster_elementalKing_boss',
          name: '元素魔王',
          hp: 250,
          maxHp: 250,
          goldReward: 1000,
          xpReward: 2000,
          avatar: '👑✨',
          skillName: '無盡元素之力',
          skillText: '宇宙最強的魔法',
          isBoss: true,
          elementWeakness: 'star'
        }
      }
    ]
  }
];

export const PETS_STORE: Pet[] = [
  {
    id: 'pet_treant',
    name: '護林樹人',
    element: 'wood',
    bonusType: 'xp',
    bonusValue: 1.15,
    description: '穩定提升經驗值 +15%',
    cost: 0,
    unlocked: true,
    avatar: '🌲'
  },
  {
    id: 'pet_phoenix',
    name: '鳳凰',
    element: 'fire',
    bonusType: 'damage',
    bonusValue: 1.25,
    description: '提升戰鬥傷害 +25%，火焰元素克制',
    cost: 500,
    unlocked: false,
    avatar: '🔥'
  },
  {
    id: 'pet_krakken',
    name: '深海克拉肯',
    element: 'water',
    bonusType: 'mana',
    bonusValue: 35,
    description: '每回合額外獲得 +35 法力值',
    cost: 600,
    unlocked: false,
    avatar: '🌊'
  },
  {
    id: 'pet_thunderbird',
    name: '雷鳥',
    element: 'thunder',
    bonusType: 'gold',
    bonusValue: 1.2,
    description: '提升金幣掉落 +20%',
    cost: 450,
    unlocked: false,
    avatar: '⚡'
  },
  {
    id: 'pet_crystal_golem',
    name: '水晶石魔像',
    element: 'crystal',
    bonusType: 'xp',
    bonusValue: 1.3,
    description: '經驗值提升 +30%，罕見寵物',
    cost: 800,
    unlocked: false,
    avatar: '💎'
  },
  {
    id: 'pet_star_dragon',
    name: '星光龍',
    element: 'star',
    bonusType: 'damage',
    bonusValue: 1.4,
    description: '最強寵物，傷害提升 +40%',
    cost: 1200,
    unlocked: false,
    avatar: '⭐'
  }
];

export const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach_novice',
    title: '初級學徒',
    description: '完成第一次戰鬥',
    requirement: '贏得 1 場戰鬥',
    icon: '🎖️',
    progressMax: 1,
    currentProgress: 0
  },
  {
    id: 'ach_prof',
    title: '進階法師',
    description: '升級到 6 級',
    requirement: '達到等級 6',
    icon: '🔮',
    progressMax: 6,
    currentProgress: 0
  },
  {
    id: 'ach_archmage',
    title: '數學大魔導師',
    description: '完成所有 6 章節',
    requirement: '征服元素聖殿',
    icon: '👑',
    progressMax: 1,
    currentProgress: 0,
    unlockedAt: undefined
  },
  {
    id: 'ach_calc',
    title: '計算高手',
    description: '正確回答 50 道題目',
    requirement: '累計 50 道正確答題',
    icon: '🧮',
    progressMax: 50,
    currentProgress: 0
  },
  {
    id: 'ach_master',
    title: '知識大師',
    description: '正確回答 100 道題目',
    requirement: '累計 100 道正確答題',
    icon: '📚',
    progressMax: 100,
    currentProgress: 0
  }
];
