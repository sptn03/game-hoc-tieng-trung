import {
  CustomerArchetype,
  CustomerArchetypeId,
  CounterOrder,
  MenuItemDef,
  MenuItemId,
  ModifierDef,
  ModifierId,
  RepairPartDef,
  RepairPartId,
  ShopUpgrade,
  SkillsState,
  SpeechToken,
  VocabItem,
  VocabMastery,
  WeChatTask,
} from '../types/game';

export const VOCAB_LIST: VocabItem[] = [
  // Phrases
  { id: 'laoban', hanzi: '老板', pinyin: 'lǎobǎn', meaningVi: 'Ông chủ', category: 'phrase', hskLevel: 1, icon: '🧑‍💼' },
  { id: 'nihao', hanzi: '你好', pinyin: 'nǐ hǎo', meaningVi: 'Xin chào', category: 'phrase', hskLevel: 1, icon: '👋', writableChar: '好' },
  { id: 'huanying', hanzi: '欢迎光临', pinyin: 'huānyíng guānglín', meaningVi: 'Hoan nghênh quý khách', category: 'phrase', hskLevel: 2, icon: '🏮' },
  { id: 'woyao', hanzi: '我要', pinyin: 'wǒ yào', meaningVi: 'Tôi muốn', category: 'phrase', hskLevel: 1, icon: '👉' },
  { id: 'xiexie', hanzi: '谢谢', pinyin: 'xièxie', meaningVi: 'Cảm ơn', category: 'phrase', hskLevel: 1, icon: '🙏' },
  { id: 'haode', hanzi: '好的', pinyin: 'hǎo de', meaningVi: 'Được ạ / OK', category: 'phrase', hskLevel: 1, icon: '👌', writableChar: '好' },

  // Numbers & Time
  { id: 'yi', hanzi: '一', pinyin: 'yī', meaningVi: 'Một (1)', category: 'number', hskLevel: 1, icon: '1️⃣', writableChar: '一' },
  { id: 'liang', hanzi: '两', pinyin: 'liǎng', meaningVi: 'Hai (2)', category: 'number', hskLevel: 1, icon: '2️⃣', writableChar: '两' },
  { id: 'san', hanzi: '三', pinyin: 'sān', meaningVi: 'Ba (3)', category: 'number', hskLevel: 1, icon: '3️⃣', writableChar: '三' },
  { id: 'xiaoshi', hanzi: '小时', pinyin: 'xiǎoshí', meaningVi: 'Giờ (tiếng)', category: 'pc', hskLevel: 1, icon: '⏱️', writableChar: '小' },

  // PC
  { id: 'kaiji', hanzi: '开机', pinyin: 'kāijī', meaningVi: 'Mở máy', category: 'pc', hskLevel: 1, icon: '💻', writableChar: '开' },
  { id: 'diannao', hanzi: '电脑', pinyin: 'diànnǎo', meaningVi: 'Máy tính', category: 'pc', hskLevel: 1, icon: '🖥️', writableChar: '电' },

  // Drinks & Food
  { id: 'shui', hanzi: '水', pinyin: 'shuǐ', meaningVi: 'Nước lọc', category: 'drink', hskLevel: 1, icon: '💧', writableChar: '水' },
  { id: 'kele', hanzi: '可乐', pinyin: 'kělè', meaningVi: 'Coca-Cola', category: 'drink', hskLevel: 1, icon: '🥤' },
  { id: 'binghongcha', hanzi: '冰红茶', pinyin: 'bīnghóngchá', meaningVi: 'Trà chanh đá', category: 'drink', hskLevel: 2, icon: '🧊', writableChar: '茶' },
  { id: 'naicha', hanzi: '奶茶', pinyin: 'nǎichá', meaningVi: 'Trà sữa', category: 'drink', hskLevel: 2, icon: '🧋', writableChar: '茶' },
  { id: 'paomian', hanzi: '泡面', pinyin: 'pàomiàn', meaningVi: 'Mì tôm', category: 'food', hskLevel: 1, icon: '🍜', writableChar: '面' },

  // Modifiers / Toppings
  { id: 'jidan', hanzi: '加鸡蛋', pinyin: 'jiā jīdàn', meaningVi: 'Thêm trứng', category: 'topping', hskLevel: 1, icon: '🍳' },
  { id: 'bingde', hanzi: '冰的', pinyin: 'bīng de', meaningVi: 'Loại lạnh / có đá', category: 'topping', hskLevel: 2, icon: '❄️' },
  { id: 'shaotang', hanzi: '少糖', pinyin: 'shǎo táng', meaningVi: 'Ít đường', category: 'topping', hskLevel: 2, icon: '🍬', writableChar: '少' },
  { id: 'rede', hanzi: '热的', pinyin: 'rè de', meaningVi: 'Loại nóng', category: 'topping', hskLevel: 1, icon: '🔥', writableChar: '热' },

  // Repairs
  { id: 'shubiao', hanzi: '鼠标', pinyin: 'shǔbiāo', meaningVi: 'Chuột máy tính', category: 'repair', hskLevel: 2, icon: '🖱️' },
  { id: 'erji', hanzi: '耳机', pinyin: 'ěrjī', meaningVi: 'Tai nghe', category: 'repair', hskLevel: 2, icon: '🎧', writableChar: '耳' },
  { id: 'wangxian', hanzi: '网断了', pinyin: 'wǎng duàn le', meaningVi: 'Mất mạng', category: 'repair', hskLevel: 2, icon: '📡', writableChar: '网' },
  { id: 'kongtiao', hanzi: '空调', pinyin: 'kōngtiáo', meaningVi: 'Điều hòa', category: 'repair', hskLevel: 2, icon: '❄️' },
  { id: 'huaile', hanzi: '坏了', pinyin: 'huài le', meaningVi: 'Hỏng rồi', category: 'repair', hskLevel: 2, icon: '🔧', writableChar: '坏' },
];

export const VOCAB_MAP: Record<string, VocabItem> = Object.fromEntries(
  VOCAB_LIST.map((v) => [v.id, v])
);

export const MENU_ITEMS: MenuItemDef[] = [
  { id: 'water', vocabId: 'shui', hanzi: '水', pinyin: 'shuǐ', nameVi: 'Nước lọc', price: 5, icon: '💧' },
  { id: 'cola', vocabId: 'kele', hanzi: '可乐', pinyin: 'kělè', nameVi: 'Coca-Cola', price: 8, icon: '🥤' },
  { id: 'iced_tea', vocabId: 'binghongcha', hanzi: '冰红茶', pinyin: 'bīnghóngchá', nameVi: 'Trà chanh', price: 10, icon: '🍋' },
  { id: 'noodles', vocabId: 'paomian', hanzi: '泡面', pinyin: 'pàomiàn', nameVi: 'Mì tôm', price: 15, icon: '🍜' },
  { id: 'milk_tea', vocabId: 'naicha', hanzi: '奶茶', pinyin: 'nǎichá', nameVi: 'Trà sữa', price: 18, icon: '🧋', requiresUpgrade: 'milk_tea_bar' },
];

export const MODIFIERS: ModifierDef[] = [
  { id: 'egg', vocabId: 'jidan', hanzi: '加鸡蛋', pinyin: 'jiā jīdàn', nameVi: 'Thêm trứng', price: 5, icon: '🍳', appliesTo: ['noodles'] },
  { id: 'iced', vocabId: 'bingde', hanzi: '冰的', pinyin: 'bīng de', nameVi: 'Lạnh / Đá', price: 2, icon: '❄️', appliesTo: ['water', 'cola', 'iced_tea', 'milk_tea'] },
  { id: 'less_sugar', vocabId: 'shaotang', hanzi: '少糖', pinyin: 'shǎo táng', nameVi: 'Ít đường', price: 0, icon: '🍬', appliesTo: ['iced_tea', 'milk_tea'] },
  { id: 'hot', vocabId: 'rede', hanzi: '热的', pinyin: 'rè de', nameVi: 'Nóng', price: 0, icon: '🔥', appliesTo: ['water', 'milk_tea'] },
];

export const REPAIR_PARTS: RepairPartDef[] = [
  {
    id: 'mouse',
    vocabId: 'shubiao',
    hanzi: '鼠标',
    pinyin: 'shǔbiāo',
    nameVi: 'Chuột mới',
    issueHanzi: '鼠标坏了',
    issuePinyin: 'shǔbiāo huài le',
    issueVi: 'Chuột hỏng rồi',
    icon: '🖱️',
    writableChar: '坏',
  },
  {
    id: 'headset',
    vocabId: 'erji',
    hanzi: '耳机',
    pinyin: 'ěrjī',
    nameVi: 'Tai nghe',
    issueHanzi: '耳机没声音',
    issuePinyin: 'ěrjī méi shēngyīn',
    issueVi: 'Tai nghe mất tiếng',
    icon: '🎧',
    writableChar: '耳',
  },
  {
    id: 'network',
    vocabId: 'wangxian',
    hanzi: '网线',
    pinyin: 'wǎngxiàn',
    nameVi: 'Dây mạng',
    issueHanzi: '网断了',
    issuePinyin: 'wǎng duàn le',
    issueVi: 'Mất mạng rồi',
    icon: '📡',
    writableChar: '网',
  },
  {
    id: 'ac',
    vocabId: 'kongtiao',
    hanzi: '空调',
    pinyin: 'kōngtiáo',
    nameVi: 'Điều hòa',
    issueHanzi: '太热了，开空调',
    issuePinyin: 'tài rè le, kāi kōngtiáo',
    issueVi: 'Nóng quá, bật điều hòa',
    icon: '❄️',
    writableChar: '热',
  },
];

export const CUSTOMER_ARCHETYPES: Record<CustomerArchetypeId, CustomerArchetype> = {
  xiaoming: {
    id: 'xiaoming',
    nameVi: 'Tiểu Minh',
    nameZh: '小明',
    pinyin: 'Xiǎomíng',
    roleVi: 'Sinh viên cày đêm (Nói chậm, dễ tính)',
    speechRate: 0.78,
    patienceSeconds: 55,
    tipMultiplier: 1.0,
    accentColor: '#38bdf8',
    minDay: 1,
  },
  lijie: {
    id: 'lijie',
    nameVi: 'Chị Lệ',
    nameZh: '丽姐',
    pinyin: 'Lìjiě',
    roleVi: 'Chủ tạp hóa đối diện (Thích ăn mì)',
    speechRate: 0.85,
    patienceSeconds: 50,
    tipMultiplier: 1.15,
    accentColor: '#f472b6',
    minDay: 1,
  },
  qiangge: {
    id: 'qiangge',
    nameVi: 'A Cường',
    nameZh: '强哥',
    pinyin: 'Qiánggē',
    roleVi: 'Game thủ nóng tính (Nói nhanh, tip cao)',
    speechRate: 0.96,
    patienceSeconds: 40,
    tipMultiplier: 1.35,
    accentColor: '#fb923c',
    minDay: 1,
  },
  meimei: {
    id: 'meimei',
    nameVi: 'Mỹ Mỹ',
    nameZh: '美美',
    pinyin: 'Měiměi',
    roleVi: 'Streamer (Nghiện trà sữa ít đường)',
    speechRate: 0.92,
    patienceSeconds: 44,
    tipMultiplier: 1.4,
    accentColor: '#c084fc',
    minDay: 2,
  },
  wangshu: {
    id: 'wangshu',
    nameVi: 'Chú Vương',
    nameZh: '王叔',
    pinyin: 'Wángshū',
    roleVi: 'Bảo vệ phố Hoa (Kỹ tính, thích trà nóng)',
    speechRate: 0.84,
    patienceSeconds: 48,
    tipMultiplier: 1.25,
    accentColor: '#34d399',
    minDay: 2,
  },
};

export const INITIAL_UPGRADES: ShopUpgrade[] = [
  {
    id: 'pc_4',
    nameVi: 'Mua thêm Máy #4',
    nameZh: '四号机',
    pinyin: 'sì hào jī',
    descriptionVi: 'Mở khóa thêm 1 chỗ ngồi cho khách cày net.',
    cost: 60,
    icon: '🖥️',
    purchased: false,
    category: 'pc',
  },
  {
    id: 'milk_tea_bar',
    nameVi: 'Quầy Trà Sữa (奶茶机)',
    nameZh: '奶茶机',
    pinyin: 'nǎichájī',
    descriptionVi: 'Mở khóa món Trà Sữa (18¥) + từ vựng khẩu vị mới.',
    cost: 85,
    icon: '🧋',
    purchased: false,
    category: 'kitchen',
  },
  {
    id: 'pc_5',
    nameVi: 'Mua thêm Máy #5',
    nameZh: '五号机',
    pinyin: 'wǔ hào jī',
    descriptionVi: 'Mở rộng dãy máy lên 5 dàn.',
    cost: 110,
    icon: '🖥️',
    purchased: false,
    category: 'pc',
  },
  {
    id: 'gaming_upgrade',
    nameVi: 'Nâng Cấp Dàn PC Gaming RGB',
    nameZh: '电竞电脑',
    pinyin: 'diànjìng diànnǎo',
    descriptionVi: 'Tăng 40% tiền giờ máy & giảm tỷ lệ hỏng vặt.',
    cost: 150,
    icon: '⚡',
    purchased: false,
    category: 'pc',
  },
  {
    id: 'ac_pro',
    nameVi: 'Điều Hòa Inverter Phố Hoa',
    nameZh: '高级空调',
    pinyin: 'gāojí kōngtiáo',
    descriptionVi: 'Khách mát mẻ, tăng thêm 25% thanh kiên nhẫn.',
    cost: 120,
    icon: '❄️',
    purchased: false,
    category: 'comfort',
  },
  {
    id: 'pc_6',
    nameVi: 'Mua thêm Máy #6 (VIP)',
    nameZh: '六号VIP机',
    pinyin: 'liù hào VIP jī',
    descriptionVi: 'Hoàn thiện full 6 dàn máy của quán Net Cỏ!',
    cost: 180,
    icon: '👑',
    purchased: false,
    category: 'pc',
  },
];

export const WECHAT_TASKS: WeChatTask[] = [
  {
    id: 'wc_1',
    archetypeId: 'xiaoming',
    incomingHanzi: '老板，我十分钟后到，帮我留一台电脑！',
    incomingPinyin: 'Lǎobǎn, wǒ shí fēnzhōng hòu dào, bāng wǒ liú yī tái diànnǎo!',
    incomingVi: 'Ông chủ ơi, 10 phút nữa em tới, giữ giúp em 1 máy nhé!',
    promptVi: 'Gõ Pinyin "haode" để trả lời "Được ạ (好的)"',
    targetPinyin: 'haode',
    targetHanzi: '好的',
    targetVi: 'Được ạ!',
    candidates: [
      { pinyin: 'haode', hanzi: '好的', vi: 'Được ạ' },
      { pinyin: 'buhao', hanzi: '不好', vi: 'Không tốt' },
      { pinyin: 'xiexie', hanzi: '谢谢', vi: 'Cảm ơn' },
    ],
    rewardMoney: 25,
  },
  {
    id: 'wc_2',
    archetypeId: 'meimei',
    incomingHanzi: '老板，今天有奶茶吗？我想喝冰的！',
    incomingPinyin: 'Lǎobǎn, jīntiān yǒu nǎichá ma? Wǒ xiǎng hē bīng de!',
    incomingVi: 'Ông chủ ơi, hôm nay có trà sữa không? Em muốn uống lạnh!',
    promptVi: 'Gõ Pinyin "you" để trả lời "Có ạ (有)"',
    targetPinyin: 'you',
    targetHanzi: '有',
    targetVi: 'Có ạ!',
    candidates: [
      { pinyin: 'you', hanzi: '有', vi: 'Có' },
      { pinyin: 'meiyou', hanzi: '没有', vi: 'Không có' },
      { pinyin: 'naicha', hanzi: '奶茶', vi: 'Trà sữa' },
    ],
    rewardMoney: 28,
  },
  {
    id: 'wc_3',
    archetypeId: 'qiangge',
    incomingHanzi: '兄弟，一会儿开黑，准备两碗泡面加鸡蛋！',
    incomingPinyin: 'Xiōngdì, yīhuìr kāihēi, zhǔnbèi liǎng wǎn pàomiàn jiā jīdàn!',
    incomingVi: 'Ông anh ơi, lát nữa lập team đánh game, chuẩn bị 2 bát mì thêm trứng nhé!',
    promptVi: 'Gõ Pinyin "meiwenti" để trả lời "Không thành vấn đề (没问题)"',
    targetPinyin: 'meiwenti',
    targetHanzi: '没问题',
    targetVi: 'Không thành vấn đề!',
    candidates: [
      { pinyin: 'meiwenti', hanzi: '没问题', vi: 'Không vấn đề' },
      { pinyin: 'paomian', hanzi: '泡面', vi: 'Mì tôm' },
      { pinyin: 'taihaole', hanzi: '太好了', vi: 'Tuyệt quá' },
    ],
    rewardMoney: 35,
  },
  {
    id: 'wc_4',
    archetypeId: 'lijie',
    incomingHanzi: '小老板，矿泉水送到了，放门口哦！',
    incomingPinyin: 'Xiǎo lǎobǎn, kuàngquánshuǐ sòng dào le, fàng ménkǒu o!',
    incomingVi: 'Ông chủ nhỏ ơi, nước suối giao tới rồi, chị để ngoài cửa nhé!',
    promptVi: 'Gõ Pinyin "xiexie" để cảm ơn chị Lệ (谢谢)',
    targetPinyin: 'xiexie',
    targetHanzi: '谢谢',
    targetVi: 'Cảm ơn chị!',
    candidates: [
      { pinyin: 'xiexie', hanzi: '谢谢', vi: 'Cảm ơn' },
      { pinyin: 'nihao', hanzi: '你好', vi: 'Xin chào' },
      { pinyin: 'zaijian', hanzi: '再见', vi: 'Tạm biệt' },
    ],
    rewardMoney: 22,
  },
];

const HOUR_TOKENS: Record<number, SpeechToken> = {
  1: { hanzi: '一小时', pinyin: 'yī xiǎoshí', meaningVi: '1 giờ', vocabId: 'yi', icon: '1️⃣⏱️' },
  2: { hanzi: '两小时', pinyin: 'liǎng xiǎoshí', meaningVi: '2 giờ', vocabId: 'liang', icon: '2️⃣⏱️' },
  3: { hanzi: '三小时', pinyin: 'sān xiǎoshí', meaningVi: '3 giờ', vocabId: 'san', icon: '3️⃣⏱️' },
};

const SPEAKING_PROMPTS = [
  {
    hanzi: '欢迎光临',
    pinyin: 'Huānyíng guānglín',
    meaningVi: 'Hoan nghênh quý khách!',
    acceptKeywords: ['欢迎', '光临', 'huanying'],
    options: [
      { hanzi: '欢迎光临！', pinyin: 'Huānyíng guānglín!', meaningVi: 'Hoan nghênh quý khách!', correct: true },
      { hanzi: '鼠标坏了！', pinyin: 'Shǔbiāo huài le!', meaningVi: 'Chuột hỏng rồi!', correct: false },
      { hanzi: '再见！', pinyin: 'Zàijiàn!', meaningVi: 'Tạm biệt!', correct: false },
    ],
  },
  {
    hanzi: '好的，请稍等',
    pinyin: 'Hǎo de, qǐng shāoděng',
    meaningVi: 'Được ạ, xin đợi một chút!',
    acceptKeywords: ['好', '稍等', '等', 'haode'],
    options: [
      { hanzi: '好的，请稍等！', pinyin: 'Hǎo de, qǐng shāoděng!', meaningVi: 'Được ạ, xin đợi một chút!', correct: true },
      { hanzi: '太热了！', pinyin: 'Tài rè le!', meaningVi: 'Nóng quá!', correct: false },
      { hanzi: '不要水！', pinyin: 'Bùyào shuǐ!', meaningVi: 'Không lấy nước!', correct: false },
    ],
  },
  {
    hanzi: '谢谢老板',
    pinyin: 'Xièxie lǎobǎn',
    meaningVi: 'Cảm ơn (khách/ông chủ)!',
    acceptKeywords: ['谢谢', 'xiexie'],
    options: [
      { hanzi: '谢谢，慢走！', pinyin: 'Xièxie, mànzǒu!', meaningVi: 'Cảm ơn, đi cẩn thận nhé!', correct: true },
      { hanzi: '网断了！', pinyin: 'Wǎng duàn le!', meaningVi: 'Mất mạng rồi!', correct: false },
      { hanzi: '我要泡面！', pinyin: 'Wǒ yào pàomiàn!', meaningVi: 'Tôi muốn mì tôm!', correct: false },
    ],
  },
];

function pickWeighted<T>(items: T[], getWeight: (item: T) => number): T {
  const total = items.reduce((acc, it) => acc + Math.max(1, getWeight(it)), 0);
  let r = Math.random() * total;
  for (const it of items) {
    r -= Math.max(1, getWeight(it));
    if (r <= 0) return it;
  }
  return items[0];
}

export function generateCustomerOrder(params: {
  day: number;
  hasEmptyPC: boolean;
  purchasedUpgrades: string[];
  masteryMap: Record<string, VocabMastery>;
  skills: SkillsState;
}): CounterOrder {
  const { day, hasEmptyPC, purchasedUpgrades, masteryMap, skills } = params;

  const availableArchetypes = Object.values(CUSTOMER_ARCHETYPES).filter((a) => a.minDay <= day);
  const arch = availableArchetypes[Math.floor(Math.random() * availableArchetypes.length)];

  const availableMenu = MENU_ITEMS.filter(
    (m) => !m.requiresUpgrade || purchasedUpgrades.includes(m.requiresUpgrade)
  );

  // Adaptive SRS weight: lower mastery items appear more often!
  const chosenFood = pickWeighted(availableMenu, (m) => {
    const mVal = masteryMap[m.vocabId]?.mastery ?? 0;
    return 120 - mVal;
  });

  // Decide order shape based on Day & Empty PC availability
  let wantPC = false;
  let wantFood = false;

  if (day === 1) {
    // Day 1: alternate single simple orders (either PC only OR Food only) so it's super approachable
    if (hasEmptyPC && Math.random() < 0.5) {
      wantPC = true;
    } else {
      wantFood = true;
    }
  } else {
    // Day 2+: can be PC only, Food only, or Combo PC + Food!
    const roll = Math.random();
    if (hasEmptyPC && roll < 0.35) {
      wantPC = true;
    } else if (hasEmptyPC && roll < 0.75) {
      wantPC = true;
      wantFood = true;
    } else {
      wantFood = true;
    }
  }

  const pcHours = wantPC ? ([1, 2, 3][Math.floor(Math.random() * (day === 1 ? 2 : 3))]) : undefined;

  let modifier: ModifierId | undefined;
  if (wantFood && day >= 2 && Math.random() < 0.65) {
    const validMods = MODIFIERS.filter((mod) => mod.appliesTo.includes(chosenFood.id));
    if (validMods.length > 0) {
      modifier = pickWeighted(validMods, (mod) => 120 - (masteryMap[mod.vocabId]?.mastery ?? 0)).id;
    }
  }

  const tokens: SpeechToken[] = [
    { hanzi: '老板，', pinyin: 'Lǎobǎn,', meaningVi: 'Ông chủ ơi,', vocabId: 'laoban' },
    { hanzi: '我要', pinyin: 'wǒ yào', meaningVi: 'tôi muốn', vocabId: 'woyao' },
  ];

  let rewardMoney = 0;
  const pcRate = purchasedUpgrades.includes('gaming_upgrade') ? 14 : 10;

  if (wantPC && pcHours) {
    tokens.push({ hanzi: '开机', pinyin: 'kāijī', meaningVi: 'mở máy', vocabId: 'kaiji', icon: '💻' });
    tokens.push(HOUR_TOKENS[pcHours]);
    rewardMoney += pcHours * pcRate;
  }

  if (wantPC && wantFood) {
    tokens.push({ hanzi: '，再要一份', pinyin: ', zài yào yī fèn', meaningVi: ', thêm một phần' });
  }

  if (wantFood) {
    tokens.push({
      hanzi: chosenFood.hanzi,
      pinyin: chosenFood.pinyin,
      meaningVi: chosenFood.nameVi,
      vocabId: chosenFood.vocabId,
      icon: chosenFood.icon,
    });
    rewardMoney += chosenFood.price;

    if (modifier) {
      const modDef = MODIFIERS.find((m) => m.id === modifier)!;
      tokens.push({
        hanzi: `（${modDef.hanzi}）`,
        pinyin: modDef.pinyin,
        meaningVi: modDef.nameVi,
        vocabId: modDef.vocabId,
        icon: modDef.icon,
      });
      rewardMoney += modDef.price;
    }
  }

  const fullHanzi = tokens.map((t) => t.hanzi).join('');
  const fullPinyin = tokens.map((t) => t.pinyin).join(' ');
  const fullVi = tokens.map((t) => t.meaningVi).join(' ');

  const acBonus = purchasedUpgrades.includes('ac_pro') ? 1.25 : 1.0;
  const maxPatience = Math.round(arch.patienceSeconds * acBonus);

  // Audio-only challenge kicks in when Listening reaches Level 4 (HSK 4+)
  const audioOnly = skills.listening.level >= 4 && Math.random() < 0.45;

  // 35% chance of an optional Speaking Bonus prompt to train Speaking naturally!
  const speakingPrompt =
    Math.random() < 0.4
      ? SPEAKING_PROMPTS[Math.floor(Math.random() * SPEAKING_PROMPTS.length)]
      : undefined;

  return {
    id: `ord_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    archetypeId: arch.id,
    pcHours,
    foodItem: wantFood ? chosenFood.id : undefined,
    foodQty: wantFood ? 1 : undefined,
    modifier,
    tokens,
    fullHanzi,
    fullPinyin,
    fullVi,
    rewardMoney,
    patienceLeft: maxPatience,
    maxPatience,
    hintUsed: false,
    audioOnly,
    speakingPrompt,
  };
}

export function generateRepairSpeech(pcId: number, partId: RepairPartId) {
  const part = REPAIR_PARTS.find((p) => p.id === partId)!;
  const numMap: Record<number, { h: string; p: string }> = {
    1: { h: '一号机', p: 'yī hào jī' },
    2: { h: '二号机', p: 'èr hào jī' },
    3: { h: '三号机', p: 'sān hào jī' },
    4: { h: '四号机', p: 'sì hào jī' },
    5: { h: '五号机', p: 'wǔ hào jī' },
    6: { h: '六号机', p: 'liù hào jī' },
  };
  const num = numMap[pcId] || { h: `${pcId}号机`, p: `${pcId} hào jī` };

  const tokens: SpeechToken[] = [
    { hanzi: '老板！', pinyin: 'Lǎobǎn!', meaningVi: 'Ông chủ ơi!', vocabId: 'laoban' },
    { hanzi: num.h, pinyin: num.p, meaningVi: `Máy số ${pcId}`, icon: `🖥️#${pcId}` },
    { hanzi: part.issueHanzi + '！', pinyin: part.issuePinyin + '!', meaningVi: part.issueVi, vocabId: part.vocabId, icon: part.icon },
  ];

  return {
    hanzi: `老板！${num.h}${part.issueHanzi}！`,
    pinyin: `Lǎobǎn! ${num.p} ${part.issuePinyin}!`,
    vi: `Ông chủ ơi! Máy số ${pcId} ${part.issueVi.toLowerCase()}!`,
    tokens,
  };
}

export function getSkillLevelFromXp(xp: number): number {
  if (xp >= 240) return 4;
  if (xp >= 120) return 3;
  if (xp >= 45) return 2;
  return 1;
}

export function getNextLevelXp(level: number): number {
  if (level <= 1) return 45;
  if (level === 2) return 120;
  if (level === 3) return 240;
  return 400;
}
