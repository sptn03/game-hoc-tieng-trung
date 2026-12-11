import { EXTRA_WECHAT_TASKS, EXTRA_WORKPLACE_VOCAB } from './learningExpansion';
import {
  AlarmDef,
  AlarmTypeId,
  CareerRank,
  FactoryVocabItem,
  FactoryWeChatTask,
  InterviewQuestion,
  OEMContract,
  StageUpgrade,
  SupplyItemDef,
} from '../types/factory';

export const CAREER_RANKS: CareerRank[] = [
  {
    level: 1,
    code: 'OP',
    titleVi: 'Công Nhân Đứng Chuyền',
    titleZh: '产线作业员',
    pinyin: 'Chǎnxiàn Zuòyèyuán',
    minCareerXp: 0,
    badgeColor: '#0284c7',
    unlockDescVi: 'Nạp bản mạch PCB, chạy chuyền, phân loại hàng OK/NG.',
  },
  {
    level: 2,
    code: 'QC',
    titleVi: 'Nhân Viên Kiểm Hàng QC',
    titleZh: '品检员 (IPQC)',
    pinyin: 'Pǐnjiǎnyuán',
    minCareerXp: 70,
    badgeColor: '#16a34a',
    unlockDescVi: 'Bắt lỗi thực tế (虚焊, 少件, 偏移) & nâng cấp bàn soi QC.',
  },
  {
    level: 3,
    code: 'SMT',
    titleVi: 'Kỹ Thuật Viên SMT',
    titleZh: 'SMT技术员',
    pinyin: 'SMT Jìshùyuán',
    minCareerXp: 170,
    badgeColor: '#d97706',
    unlockDescVi: 'Thay cuộn Feeder, nạp thiếc, sửa kẹt bản mạch (卡板) chuyền SMT.',
  },
  {
    level: 4,
    code: 'TE/PE',
    titleVi: 'Kỹ Sư TE / PE',
    titleZh: 'TE/PE工程师',
    pinyin: 'Gōngchéngshī',
    minCareerXp: 300,
    badgeColor: '#7c3aed',
    unlockDescVi: 'Hiệu chuẩn đồ gá Test (治具), kéo tỷ lệ Yield (良率), nâng cấp MES.',
  },
  {
    level: 5,
    code: 'LEADER',
    titleVi: 'Tổ Trưởng / Chủ Quản',
    titleZh: '线长 / 主管',
    pinyin: 'Xiànzhǎng / Zhǔguǎn',
    minCareerXp: 460,
    badgeColor: '#db2777',
    unlockDescVi: 'Tuyển & Giao việc cho công nhân/kỹ thuật AI bằng tiếng Trung!',
  },
  {
    level: 6,
    code: 'BOSS',
    titleVi: 'Chủ Xưởng Khởi Nghiệp',
    titleZh: '创业厂长',
    pinyin: 'Chàngzhǎng',
    minCareerXp: 650,
    badgeColor: '#dc2626',
    unlockDescVi: 'Ký hợp đồng OEM giá trị lớn (签合同), quản lý toàn nhà máy!',
  },
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'iq_1',
    interviewerHanzi: '你好！欢迎来我们电子厂面试。请介绍一下你自己。',
    interviewerPinyin: 'Nǐ hǎo! Huānyíng lái wǒmen diànzǐchǎng miànshì. Qǐng jièshào yīxià nǐ zìjǐ.',
    interviewerVi: 'Chào bạn! Chào mừng đến phỏng vấn tại nhà máy điện tử của chúng tôi. Hãy giới thiệu bản thân nhé.',
    options: [
      {
        hanzi: '主管你好！我想应聘作业员，我会努力工作！',
        pinyin: 'Zhǔguǎn nǐ hǎo! Wǒ xiǎng yìngpìn zuòyèyuán, wǒ huì nǔlì gōngzuò!',
        vi: 'Chào Chủ quản! Tôi muốn ứng tuyển nhân viên chuyền, tôi sẽ làm việc chăm chỉ!',
        correct: true,
      },
      {
        hanzi: '我要一碗泡面，加鸡蛋！',
        pinyin: 'Wǒ yào yī wǎn pàomiàn, jiā jīdàn!',
        vi: 'Tôi muốn một bát mì tôm thêm trứng!',
        correct: false,
      },
    ],
  },
  {
    id: 'iq_2',
    interviewerHanzi: '进无尘车间之前，必须穿什么？',
    interviewerPinyin: 'Jìn wúchén chējiān zhīqián, bìxū chuān shénme?',
    interviewerVi: 'Trước khi vào xưởng phòng sạch (Cleanroom), bắt buộc phải mặc/đeo gì?',
    options: [
      {
        hanzi: '必须穿无尘服，戴静电手环！',
        pinyin: 'Bìxū chuān wúchénfú, dài jìngdiàn shǒuhuán!',
        vi: 'Bắt buộc mặc đồ phòng sạch và đeo vòng tĩnh điện ESD!',
        correct: true,
      },
      {
        hanzi: '不用穿，直接进去开机！',
        pinyin: 'Bùyòng chuān, zhíjiē jìnqù kāijī!',
        vi: 'Không cần mặc, cứ vào thẳng bật máy!',
        correct: false,
      },
    ],
  },
  {
    id: 'iq_3',
    interviewerHanzi: '很好！如果产线出现不良品，你应该放哪里？',
    interviewerPinyin: 'Hěn hǎo! Rúguǒ chǎnxiàn chūxiàn bùliángpǐn, nǐ yīnggāi fàng nǎlǐ?',
    interviewerVi: 'Rất tốt! Nếu trên chuyền xuất hiện hàng lỗi (NG), bạn phải để vào đâu?',
    options: [
      {
        hanzi: '放进红色不良品箱，并报告QC！',
        pinyin: 'Fàng jìn hóngsè bùliángpǐn xiāng, bìng bàogào QC!',
        vi: 'Bỏ vào thùng đỏ hàng NG và báo cáo cho QC!',
        correct: true,
      },
      {
        hanzi: '直接打包发货给客户！',
        pinyin: 'Zhíjiē dǎbāo fāhuò gěi kèhù!',
        vi: 'Đóng gói giao thẳng cho khách hàng luôn!',
        correct: false,
      },
    ],
  },
];

export const FACTORY_VOCAB: FactoryVocabItem[] = [
  // Basic / Operator
  { id: 'mianshi', hanzi: '面试', pinyin: 'miànshì', meaningVi: 'Phỏng vấn xin việc', category: 'basic', hskLevel: 1, icon: '📝' },
  { id: 'wuchenfu', hanzi: '无尘服', pinyin: 'wúchénfú', meaningVi: 'Đồ phòng sạch (ESD)', category: 'basic', hskLevel: 1, icon: '🥼' },
  { id: 'kaiji', hanzi: '开机', pinyin: 'kāijī', meaningVi: 'Bật máy / Chạy máy', category: 'basic', hskLevel: 1, icon: '▶️', writableChar: '开' },
  { id: 'tingxian', hanzi: '停线', pinyin: 'tíngxiàn', meaningVi: 'Dừng chuyền', category: 'basic', hskLevel: 1, icon: '⏹️', writableChar: '停' },
  { id: 'kongban', hanzi: 'PCB空板', pinyin: 'PCB kōngbǎn', meaningVi: 'Bản mạch PCB trắng', category: 'basic', hskLevel: 1, icon: '🟩', writableChar: '板' },
  { id: 'liangpin', hanzi: '良品', pinyin: 'liángpǐn', meaningVi: 'Hàng đạt (OK)', category: 'basic', hskLevel: 1, icon: '✅', writableChar: '良' },
  { id: 'buliangpin', hanzi: '不良品', pinyin: 'bùliángpǐn', meaningVi: 'Hàng lỗi (NG)', category: 'basic', hskLevel: 1, icon: '❌', writableChar: '不' },

  // QC / IPQC
  { id: 'xunxian', hanzi: '巡线', pinyin: 'xúnxiàn', meaningVi: 'Đi tuần chuyền', category: 'qc', hskLevel: 2, icon: '🔍' },
  { id: 'xuhan', hanzi: '虚焊', pinyin: 'xūhàn', meaningVi: 'Hàn giả / hở chân hàn', category: 'qc', hskLevel: 2, icon: '⚡' },
  { id: 'shaojian', hanzi: '少件', pinyin: 'shǎojiàn', meaningVi: 'Thiếu linh kiện', category: 'qc', hskLevel: 2, icon: '🧩', writableChar: '少' },
  { id: 'pianyi', hanzi: '偏移', pinyin: 'piānyí', meaningVi: 'Lệch linh kiện', category: 'qc', hskLevel: 2, icon: '📐' },
  { id: 'fangong', hanzi: '返工', pinyin: 'fǎngōng', meaningVi: 'Làm lại (Rework)', category: 'qc', hskLevel: 2, icon: '🔄', writableChar: '工' },

  // SMT
  { id: 'tiepianji', hanzi: '贴片机', pinyin: 'tiēpiànjī', meaningVi: 'Máy gắn chip SMT', category: 'smt', hskLevel: 2, icon: '🤖' },
  { id: 'feida', hanzi: '飞达 / 料盘', pinyin: 'fēidá / liàopán', meaningVi: 'Cuộn linh kiện Feeder', category: 'smt', hskLevel: 2, icon: '🎞️', writableChar: '料' },
  { id: 'xigao', hanzi: '锡膏', pinyin: 'xīgāo', meaningVi: 'Kem thiếc hàn', category: 'smt', hskLevel: 2, icon: '🧪' },
  { id: 'queliao', hanzi: '缺料', pinyin: 'quēliào', meaningVi: 'Hết liệu / Thiếu liệu', category: 'smt', hskLevel: 2, icon: '🚨' },
  { id: 'kaban', hanzi: '卡板', pinyin: 'kǎbǎn', meaningVi: 'Kẹt bản mạch trên chuyền', category: 'smt', hskLevel: 3, icon: '🔧', writableChar: '卡' },
  { id: 'huanliao', hanzi: '换料', pinyin: 'huànliào', meaningVi: 'Thay cuộn linh kiện', category: 'smt', hskLevel: 2, icon: '♻️' },

  // TE / PE
  { id: 'zhiju', hanzi: '测试治具', pinyin: 'cèshì zhìjù', meaningVi: 'Đồ gá Test (TE Fixture)', category: 'te_pe', hskLevel: 3, icon: '📟' },
  { id: 'lianglv', hanzi: '良率', pinyin: 'liánglǜ', meaningVi: 'Tỷ lệ hàng đạt (Yield)', category: 'te_pe', hskLevel: 3, icon: '📈' },
  { id: 'jiaozhun', hanzi: '校准', pinyin: 'jiàozhǔn', meaningVi: 'Hiệu chuẩn thiết bị', category: 'te_pe', hskLevel: 3, icon: '🎛️' },
  { id: 'yichang', hanzi: '异常', pinyin: 'yìcháng', meaningVi: 'Bất thường / Lỗi hệ thống', category: 'te_pe', hskLevel: 3, icon: '⚠️' },

  // Management / Supervisor
  { id: 'channeng', hanzi: '产能', pinyin: 'chǎnnéng', meaningVi: 'Sản lượng (Output)', category: 'mgmt', hskLevel: 3, icon: '🏭' },
  { id: 'zaohui', hanzi: '早会', pinyin: 'zǎohuì', meaningVi: 'Họp giao ban đầu ca', category: 'mgmt', hskLevel: 3, icon: '🗣️' },
  { id: 'zhuguan', hanzi: '主管', pinyin: 'zhǔguǎn', meaningVi: 'Chủ quản / Quản lý', category: 'mgmt', hskLevel: 3, icon: '🧑‍💼' },

  // Contract / Entrepreneurship
  { id: 'qianhetong', hanzi: '签合同', pinyin: 'qiān hétong', meaningVi: 'Ký hợp đồng', category: 'contract', hskLevel: 4, icon: '✍️', writableChar: '合' },
  { id: 'jiaoqi', hanzi: '交期', pinyin: 'jiāoqī', meaningVi: 'Hạn giao hàng (Lead time)', category: 'contract', hskLevel: 4, icon: '📅' },
  { id: 'danjia', hanzi: '单价', pinyin: 'dānjià', meaningVi: 'Đơn giá sản phẩm', category: 'contract', hskLevel: 4, icon: '💰' },
  ...EXTRA_WORKPLACE_VOCAB,
];

export const SUPPLY_ITEMS: SupplyItemDef[] = [
  { id: 'pcb_blank', vocabId: 'kongban', hanzi: 'PCB空板', pinyin: 'kōngbǎn', nameVi: 'Mạch trắng', icon: '🟩' },
  { id: 'feeder_reel', vocabId: 'feida', hanzi: '飞达料盘', pinyin: 'fēidá', nameVi: 'Cuộn Feeder', icon: '🎞️' },
  { id: 'solder_paste', vocabId: 'xigao', hanzi: '锡膏', pinyin: 'xīgāo', nameVi: 'Kem thiếc', icon: '🧪' },
  { id: 'smt_tool', vocabId: 'kaban', hanzi: '维修工具', pinyin: 'gōngjù', nameVi: 'Đồ sửa SMT', icon: '🔧' },
  { id: 'te_probe', vocabId: 'zhiju', hanzi: '校准探针', pinyin: 'tànzhēn', nameVi: 'Kim đo TE', icon: '📟' },
];

export const ALARMS: Record<AlarmTypeId, AlarmDef> = {
  need_pcb: {
    id: 'need_pcb',
    stage: 'loader',
    requiredSupply: 'pcb_blank',
    vocabIds: ['kongban', 'queliao'],
    hanzi: '上板机缺PCB空板了！',
    pinyin: 'Shàngbǎnjī quē PCB kōngbǎn le!',
    vi: 'Máy nạp mạch hết bản mạch PCB trắng rồi!',
    icon: '🟩',
    rewardMoney: 22,
    careerXp: 16,
  },
  need_feeder: {
    id: 'need_feeder',
    stage: 'smt',
    requiredSupply: 'feeder_reel',
    vocabIds: ['tiepianji', 'feida', 'queliao', 'huanliao'],
    hanzi: '贴片机缺料！快拿飞达料盘！',
    pinyin: 'Tiēpiànjī quēliào! Kuài ná fēidá liàopán!',
    vi: 'Máy gắn chip SMT hết liệu! Mau lấy cuộn Feeder!',
    icon: '🎞️',
    rewardMoney: 28,
    careerXp: 22,
  },
  need_solder: {
    id: 'need_solder',
    stage: 'smt',
    requiredSupply: 'solder_paste',
    vocabIds: ['xigao', 'queliao'],
    hanzi: '印刷机锡膏不足，请加锡膏！',
    pinyin: 'Yìnshuājī xīgāo bùzú, qǐng jiā xīgāo!',
    vi: 'Máy in thiếc thiếu kem thiếc, hãy thêm kem thiếc!',
    icon: '🧪',
    rewardMoney: 26,
    careerXp: 20,
  },
  board_jam: {
    id: 'board_jam',
    stage: 'smt',
    requiredSupply: 'smt_tool',
    vocabIds: ['kaban', 'tingxian', 'tiepianji'],
    hanzi: '报警！贴片机卡板了，拿工具修！',
    pinyin: 'Bàojǐng! Tiēpiànjī kǎbǎn le, ná gōngjù xiū!',
    vi: 'Báo động! Máy SMT bị kẹt bản mạch rồi, mang đồ nghề sửa!',
    icon: '🔧',
    rewardMoney: 34,
    careerXp: 26,
  },
  qc_defect: {
    id: 'qc_defect',
    stage: 'aoi_qc',
    requiredSupply: null,
    vocabIds: ['xunxian', 'xuhan', 'shaojian', 'buliangpin'],
    hanzi: 'QC报警！发现芯片虚焊不良品！',
    pinyin: 'QC bàojǐng! Fāxiàn xīnpiàn xūhàn bùliángpǐn!',
    vi: 'Báo động QC! Phát hiện hàng lỗi hở chân hàn (虚焊)!',
    icon: '🔍',
    rewardMoney: 30,
    careerXp: 24,
    qcOptions: [
      { hanzi: '虚焊 (Hàn giả / Hở chân) → Thùng Đỏ NG', pinyin: 'Xūhàn → Bùliángpǐn', vi: 'Phân loại lỗi Hàn giả', correct: true },
      { hanzi: '良品 (Hàng Đạt OK) → Đóng gói luôn', pinyin: 'Liángpǐn → Fāhuò', vi: 'Cho qua hàng đạt', correct: false },
      { hanzi: '缺锡膏 (Hết kem thiếc) → Ra kho', pinyin: 'Quē xīgāo', vi: 'Báo hết kem thiếc', correct: false },
    ],
  },
  te_fixture_fail: {
    id: 'te_fixture_fail',
    stage: 'te_test',
    requiredSupply: 'te_probe',
    vocabIds: ['zhiju', 'jiaozhun', 'lianglv', 'yichang'],
    hanzi: 'TE测试治具异常！需要探针校准！',
    pinyin: 'TE cèshì zhìjù yìcháng! Xūyào tànzhēn jiàozhǔn!',
    vi: 'Đồ gá Test TE bất thường! Cần kim đo để hiệu chuẩn!',
    icon: '📟',
    rewardMoney: 38,
    careerXp: 30,
  },
};

export const INITIAL_STAGE_UPGRADES: StageUpgrade[] = [
  // Stage 1: Loader
  {
    id: 'up_auto_loader',
    stage: 'loader',
    stageLabelVi: 'Công đoạn 1: Nạp Liệu (上料段)',
    nameVi: 'Máy Nạp Bản Mạch Tự Động',
    nameZh: '自动上板机',
    pinyin: 'zìdòng shàngbǎnjī',
    descVi: 'Tự động đẩy bản mạch PCB vào chuyền nhanh hơn 35%.',
    effectVi: '+35% tốc độ chuyền',
    cost: 80,
    minRank: 1,
    icon: '🟩',
    purchased: false,
  },
  // Stage 2: SMT
  {
    id: 'up_highspeed_smt',
    stage: 'smt',
    stageLabelVi: 'Công đoạn 2: Chuyền SMT (贴片段)',
    nameVi: 'Máy Gắn Chip Tốc Độ Cao',
    nameZh: '高速贴片机',
    pinyin: 'gāosù tiēpiànjī',
    descVi: 'Giảm 30% lỗi kẹt mạch (卡板) và tăng sản lượng mạch/phút.',
    effectVi: '+40% sản lượng & ít kẹt mạch',
    cost: 140,
    minRank: 2,
    icon: '🤖',
    purchased: false,
  },
  {
    id: 'up_reflow_8zone',
    stage: 'smt',
    stageLabelVi: 'Công đoạn 2: Chuyền SMT (贴片段)',
    nameVi: 'Lò Hàn 8 Vùng Nhiệt',
    nameZh: '八温区回流焊',
    pinyin: 'bā wēnqū huíliúhàn',
    descVi: 'Mối hàn cực chuẩn, giảm mạnh lỗi hàn giả (虚焊).',
    effectVi: '+6% tỷ lệ Yield (良率)',
    cost: 190,
    minRank: 3,
    icon: '🔥',
    purchased: false,
  },
  // Stage 3: QC / AOI
  {
    id: 'up_aoi_scanner',
    stage: 'qc',
    stageLabelVi: 'Công đoạn 3: Kiểm Hàng QC (品检段)',
    nameVi: 'Máy Soi Quang Học AOI',
    nameZh: 'AOI光学检测仪',
    pinyin: 'AOI guāngxué jiǎncèyí',
    descVi: 'Tự động phát hiện sớm lỗi thiếu kiện/lệch kiện, tăng thưởng QC.',
    effectVi: '+25% tiền thưởng kiểm hàng',
    cost: 150,
    minRank: 2,
    icon: '🔬',
    purchased: false,
  },
  // Stage 4: TE / PE
  {
    id: 'up_pneumatic_fixture',
    stage: 'te',
    stageLabelVi: 'Công đoạn 4: Thử Nghiệm TE (测试段)',
    nameVi: 'Đồ Gá Test Khí Nén & MES',
    nameZh: '气动治具 + MES系统',
    pinyin: 'qìdòng zhìjù',
    descVi: 'Tự động ghi nhận Yield lên hệ thống MES, tăng giá trị mỗi mạch OK.',
    effectVi: '+30% doanh thu mỗi mạch OK',
    cost: 220,
    minRank: 4,
    icon: '📟',
    purchased: false,
  },
  // Stage 5: Staff (4 Real AI Factory Roles using custom ESD sprites!)
  {
    id: 'staff_material',
    stage: 'staff',
    stageLabelVi: 'Đội Ngũ Nhân Sự AI (团队管理)',
    nameVi: 'Tuyển Cấp Liệu — Tiểu Mỹ (物料员)',
    nameZh: '招聘物料员：小美',
    pinyin: 'zhāopìn wùliàoyuán',
    descVi: 'Tự chạy ra kệ kho lấy PCB空板 nạp liên tục vào Máy In Thiếc (印刷机)!',
    effectVi: 'AI Tiểu Mỹ tự nạp PCB → In Thiếc',
    cost: 90,
    minRank: 1,
    icon: '👩‍🔧',
    purchased: false,
  },
  {
    id: 'staff_smt',
    stage: 'staff',
    stageLabelVi: 'Đội Ngũ Nhân Sự AI (团队管理)',
    nameVi: 'Tuyển Kỹ Thuật SMT — A Cường (SMT技术员)',
    nameZh: '招聘SMT技术员：阿强',
    pinyin: 'zhāopìn SMT jìshùyuán',
    descVi: 'Tự chuyển mạch dọc chuyền SMT (In thiếc → Gắn chip → Lò hàn → AOI) & tự sửa báo động SMT!',
    effectVi: 'AI A Cường vận hành & sửa chuyền SMT',
    cost: 140,
    minRank: 2,
    icon: '🧑‍🔧',
    purchased: false,
  },
  {
    id: 'staff_qc',
    stage: 'staff',
    stageLabelVi: 'Đội Ngũ Nhân Sự AI (团队管理)',
    nameVi: 'Tuyển Kiểm Hàng QC — Chị Lệ (IPQC/FQC)',
    nameZh: '招聘品检员：丽姐',
    pinyin: 'zhāopìn pǐnjiǎnyuán',
    descVi: 'Tự chuyển SMT良品 từ AOI sang Lắp Ráp / FQC hoặc mang ra Pallet Xuất Hàng!',
    effectVi: 'AI Chị Lệ chuyển hàng QC & Xuất hàng',
    cost: 190,
    minRank: 2,
    icon: '👩‍🔬',
    purchased: false,
  },
  {
    id: 'staff_te',
    stage: 'staff',
    stageLabelVi: 'Đội Ngũ Nhân Sự AI (团队管理)',
    nameVi: 'Tuyển Kỹ Sư TE — A Minh (TE工程师)',
    nameZh: '招聘TE工程师：阿明',
    pinyin: 'zhāopìn TE gōngchéngshī',
    descVi: 'Tự vận hành trạm Lắp ráp → Test TE → FQC → Xuất thành phẩm 👑 90¥/cái!',
    effectVi: 'AI A Minh tự động hóa Xưởng 2 (ASSY/TE/FQC)',
    cost: 240,
    minRank: 3,
    icon: '👨‍💻',
    purchased: false,
  },
];

export const OEM_CONTRACTS: OEMContract[] = [
  {
    id: 'ct_sample',
    clientName: 'StartUp Demo Lab (创客样品单)',
    productZh: '试产样品板',
    productPinyin: 'Shìchǎn yàngpǐn bǎn',
    productVi: 'Đơn Thử Mẫu Khởi Nghiệp (Nhỏ)',
    targetQty: 5,
    unitPrice: 14,
    bonusMoney: 65,
    minYield: 80,
    timeLimitSec: 110,
    minRank: 1,
    clauseZh: '小批量试产5片，检验贴片品质，按时交货奖励65元！',
    clausePinyin: 'Xiǎo pīliàng shìchǎn 5 piàn, jiǎnyàn tiēpiàn pǐnzhì, ànshí jiāohuò jiǎnglì 65 yuán!',
    clauseVi: 'Đơn thử mẫu nhỏ 5 mạch, kiểm tra chất lượng SMT, giao đúng hạn thưởng 65¥!',
  },
  {
    id: 'ct_earbud',
    clientName: 'Shenzhen Audio Tech (深圳声学)',
    productZh: '蓝牙耳机主板',
    productPinyin: 'Lányá ěrjī zhǔbǎn',
    productVi: 'Bo mạch Tai nghe Bluetooth',
    targetQty: 12,
    unitPrice: 16,
    bonusMoney: 110,
    minYield: 85,
    timeLimitSec: 130,
    minRank: 1,
    clauseZh: '交期紧迫，要求良率达到85%以上，按时完成奖励110元！',
    clausePinyin: 'Jiāoqī jǐnpò, yāoqiú liánglǜ dádào 85% yǐshàng, ànshí wánchéng jiǎnglì 110 yuán!',
    clauseVi: 'Hạn giao gấp, yêu cầu Yield ≥85%, hoàn thành đúng hạn thưởng 110¥!',
  },
  {
    id: 'ct_watch',
    clientName: 'Suzhou SmartWear (苏州智能穿戴)',
    productZh: '智能手表PCBA',
    productPinyin: 'Zhìnéng shǒubiǎo PCBA',
    productVi: 'Mạch Đồng hồ Thông minh',
    targetQty: 18,
    unitPrice: 16,
    bonusMoney: 160,
    minYield: 90,
    timeLimitSec: 140,
    minRank: 2,
    clauseZh: '高精度SMT贴片，良率须达90%，准时交货奖励160元！',
    clausePinyin: 'Gāojīngdù SMT tiēpiàn, liánglǜ xū dá 90%, zhǔnshí jiāohuò jiǎnglì 160 yuán!',
    clauseVi: 'Gắn chip SMT độ chính xác cao, Yield ≥90%, giao đúng hạn thưởng 160¥!',
  },
  {
    id: 'ct_auto',
    clientName: 'BYD Auto Electronics (汽车电子)',
    productZh: '车载控制主板',
    productPinyin: 'Chēzài kòngzhì zhǔbǎn',
    productVi: 'Bo mạch Điều khiển Ô tô điện',
    targetQty: 25,
    unitPrice: 24,
    bonusMoney: 300,
    minYield: 93,
    timeLimitSec: 160,
    minRank: 4,
    clauseZh: '车规级测试标准，TE全检良率93%以上，完成奖励300元！',
    clausePinyin: 'Chēguījí cèshì biāozhǔn, TE quánjiǎn liánglǜ 93% yǐshàng, wánchéng jiǎnglì 300 yuán!',
    clauseVi: 'Chuẩn test ô tô, TE kiểm 100% Yield ≥93%, hoàn thành thưởng 300¥!',
  },
];

export const FACTORY_WECHAT_TASKS: FactoryWeChatTask[] = [
  {
    id: 'fwc_1',
    senderName: 'Giám Đốc Vương (王厂长)',
    senderRole: 'Sếp lớn nhà máy',
    avatarKey: 'fac_boss',
    incomingHanzi: '一号线贴片机修好了吗？客户在催交期！',
    incomingPinyin: 'Yī hào xiàn tiēpiànjī xiūhǎo le ma? Kèhù zài cuī jiāoqī!',
    incomingVi: 'Máy gắn chip Line 1 sửa xong chưa? Khách đang giục hạn giao hàng!',
    promptVi: 'Gõ Pinyin "haole" để báo sếp "Xong rồi ạ (好了)"',
    targetPinyin: 'haole',
    targetHanzi: '好了',
    candidates: [
      { pinyin: 'haole', hanzi: '好了', vi: 'Xong rồi ạ' },
      { pinyin: 'huaile', hanzi: '坏了', vi: 'Hỏng rồi' },
      { pinyin: 'xiaban', hanzi: '下班', vi: 'Tan ca' },
    ],
    rewardMoney: 35,
  },
  {
    id: 'fwc_2',
    senderName: 'Tiểu Mỹ (小美 - QC)',
    senderRole: 'Nhân viên kiểm hàng',
    avatarKey: 'fac_worker',
    incomingHanzi: '主管，今天良率达到96%了，可以发货吗？',
    incomingPinyin: 'Zhǔguǎn, jīntiān liánglǜ dádào 96% le, kěyǐ fāhuò ma?',
    incomingVi: 'Chủ quản ơi, hôm nay Yield đạt 96% rồi, xuất hàng được chưa ạ?',
    promptVi: 'Gõ Pinyin "keyi" để duyệt "Được nhé (可以)"',
    targetPinyin: 'keyi',
    targetHanzi: '可以',
    candidates: [
      { pinyin: 'keyi', hanzi: '可以', vi: 'Được nhé' },
      { pinyin: 'buxing', hanzi: '不行', vi: 'Không được' },
      { pinyin: 'tingxian', hanzi: '停线', vi: 'Dừng chuyền' },
    ],
    rewardMoney: 30,
  },
  {
    id: 'fwc_3',
    senderName: 'Giám Đốc Vương (王厂长)',
    senderRole: 'Sếp lớn nhà máy',
    avatarKey: 'fac_boss',
    incomingHanzi: '新订单数量很大，明天能准时交货吗？',
    incomingPinyin: 'Xīn dìngdān shùliàng hěn dà, míngtiān néng zhǔnshí jiāohuò ma?',
    incomingVi: 'Đơn hàng mới số lượng rất lớn, ngày mai có giao đúng hạn được không?',
    promptVi: 'Gõ Pinyin "meiwenti" để cam kết "Không thành vấn đề (没问题)"',
    targetPinyin: 'meiwenti',
    targetHanzi: '没问题',
    candidates: [
      { pinyin: 'meiwenti', hanzi: '没问题', vi: 'Không thành vấn đề' },
      { pinyin: 'queliao', hanzi: '缺料', vi: 'Thiếu liệu' },
      { pinyin: 'xiexie', hanzi: '谢谢', vi: 'Cảm ơn' },
    ],
    rewardMoney: 42,
  },
  ...EXTRA_WECHAT_TASKS,
];

export function getRankForXp(careerXp: number): CareerRank {
  let current = CAREER_RANKS[0];
  for (const r of CAREER_RANKS) {
    if (careerXp >= r.minCareerXp) current = r;
  }
  return current;
}

export function getNextRank(level: number): CareerRank | null {
  return CAREER_RANKS.find((r) => r.level === level + 1) || null;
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
