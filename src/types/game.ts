export type SkillType = 'listening' | 'speaking' | 'reading' | 'writing';

export interface SkillProgress {
  xp: number;
  level: number; // 1 = HSK 1, 2 = HSK 2, 3 = HSK 3, 4 = HSK 4+
  completed: number;
  correct: number;
}

export type SkillsState = Record<SkillType, SkillProgress>;

export type VocabCategory = 'drink' | 'food' | 'topping' | 'pc' | 'repair' | 'phrase' | 'number';

export interface VocabItem {
  id: string;
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  category: VocabCategory;
  hskLevel: 1 | 2 | 3;
  icon: string;
  writableChar?: string; // single hanzi for stroke-order practice
}

export interface VocabMastery {
  mastery: number; // 0 to 100
  seen: number;
  correct: number;
}

export type CustomerArchetypeId = 'xiaoming' | 'lijie' | 'qiangge' | 'meimei' | 'wangshu';

export type CustomerMood = 'happy' | 'neutral' | 'impatient' | 'angry' | 'excited';

export interface CustomerArchetype {
  id: CustomerArchetypeId;
  nameVi: string;
  nameZh: string;
  pinyin: string;
  roleVi: string;
  speechRate: number;
  patienceSeconds: number;
  tipMultiplier: number;
  accentColor: string;
  minDay: number;
}

export type MenuItemId = 'water' | 'cola' | 'iced_tea' | 'milk_tea' | 'noodles';
export type ModifierId = 'egg' | 'iced' | 'less_sugar' | 'hot';
export type RepairPartId = 'mouse' | 'headset' | 'network' | 'ac';

export interface MenuItemDef {
  id: MenuItemId;
  vocabId: string;
  hanzi: string;
  pinyin: string;
  nameVi: string;
  price: number;
  icon: string;
  requiresUpgrade?: string;
}

export interface ModifierDef {
  id: ModifierId;
  vocabId: string;
  hanzi: string;
  pinyin: string;
  nameVi: string;
  price: number;
  icon: string;
  appliesTo: MenuItemId[];
  requiresUpgrade?: string;
}

export interface RepairPartDef {
  id: RepairPartId;
  vocabId: string;
  hanzi: string;
  pinyin: string;
  nameVi: string;
  issueHanzi: string;
  issuePinyin: string;
  issueVi: string;
  icon: string;
  writableChar: string;
}

export interface SpeechToken {
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  vocabId?: string;
  icon?: string;
}

export interface CounterOrder {
  id: string;
  archetypeId: CustomerArchetypeId;
  pcHours?: number; // 1, 2, or 3
  foodItem?: MenuItemId;
  foodQty?: number;
  modifier?: ModifierId;
  tokens: SpeechToken[];
  fullHanzi: string;
  fullPinyin: string;
  fullVi: string;
  rewardMoney: number;
  patienceLeft: number;
  maxPatience: number;
  hintUsed: boolean;
  audioOnly: boolean;
  speakingPrompt?: {
    hanzi: string;
    pinyin: string;
    meaningVi: string;
    acceptKeywords: string[];
    options: { hanzi: string; pinyin: string; meaningVi: string; correct: boolean }[];
  };
}

export interface PCStation {
  id: number; // 1..6
  unlocked: boolean;
  tier: 'crt' | 'gaming';
  status: 'empty' | 'occupied' | 'broken';
  occupantId: CustomerArchetypeId | null;
  timeLeft: number; // in seconds
  totalTime: number;
  brokenPart: RepairPartId | null;
  brokenSpeech?: {
    hanzi: string;
    pinyin: string;
    vi: string;
    tokens: SpeechToken[];
  };
}

export interface WeChatTask {
  id: string;
  archetypeId: CustomerArchetypeId;
  incomingHanzi: string;
  incomingPinyin: string;
  incomingVi: string;
  promptVi: string;
  targetPinyin: string; // e.g. "haode"
  targetHanzi: string;  // e.g. "好的"
  targetVi: string;
  candidates: { pinyin: string; hanzi: string; vi: string }[];
  rewardMoney: number;
}

export interface ShopUpgrade {
  id: string;
  nameVi: string;
  nameZh: string;
  pinyin: string;
  descriptionVi: string;
  cost: number;
  icon: string;
  purchased: boolean;
  category: 'pc' | 'kitchen' | 'comfort';
}

export interface DaySummaryData {
  day: number;
  moneyEarned: number;
  tipsEarned: number;
  customersServed: number;
  repairsDone: number;
  mistakes: number;
  practicedVocabIds: string[];
  skillXpGained: Record<SkillType, number>;
}
