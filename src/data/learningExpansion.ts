import { FactoryVocabItem, FactoryWeChatTask } from '../types/factory';

// Extended real-world Chinese factory + daily workplace communication curriculum (HSK 1 -> HSK 4+)
export const EXTRA_WORKPLACE_VOCAB: FactoryVocabItem[] = [
  // Daily Workplace & Life (Giao tiếp đi làm hàng ngày)
  { id: 'shangban', hanzi: '上班', pinyin: 'shàngbān', meaningVi: 'Đi làm / Vào ca', category: 'basic', hskLevel: 1, icon: '🌅', writableChar: '上' },
  { id: 'xiaban', hanzi: '下班', pinyin: 'xiàbān', meaningVi: 'Tan ca / Hết giờ làm', category: 'basic', hskLevel: 1, icon: '🌆', writableChar: '下' },
  { id: 'daka', hanzi: '打卡', pinyin: 'dǎkǎ', meaningVi: 'Chấm công / Quẹt thẻ', category: 'basic', hskLevel: 1, icon: '🪪' },
  { id: 'changpai', hanzi: '厂牌', pinyin: 'chǎngpái', meaningVi: 'Thẻ nhân viên nhà máy', category: 'basic', hskLevel: 1, icon: '🎫' },
  { id: 'shitang', hanzi: '食堂', pinyin: 'shítáng', meaningVi: 'Nhà ăn công ty (Căng-tin)', category: 'basic', hskLevel: 1, icon: '🍱' },
  { id: 'sushe', hanzi: '宿舍', pinyin: 'sùshè', meaningVi: 'Ký túc xá công ty', category: 'basic', hskLevel: 1, icon: '🛏️' },
  { id: 'jiaban', hanzi: '加班', pinyin: 'jiābān', meaningVi: 'Tăng ca (OT)', category: 'basic', hskLevel: 2, icon: '🌙', writableChar: '加' },
  { id: 'qingjia', hanzi: '请假', pinyin: 'qǐngjià', meaningVi: 'Xin nghỉ phép', category: 'basic', hskLevel: 2, icon: '📄' },
  { id: 'gongzi', hanzi: '工资', pinyin: 'gōngzī', meaningVi: 'Tiền lương', category: 'basic', hskLevel: 2, icon: '💵' },
  { id: 'baiban', hanzi: '白班 / 夜班', pinyin: 'báibān / yèbān', meaningVi: 'Ca ngày / Ca đêm', category: 'basic', hskLevel: 2, icon: '🌗' },
  { id: 'baogao', hanzi: '报告', pinyin: 'bàogào', meaningVi: 'Báo cáo', category: 'basic', hskLevel: 2, icon: '📢' },
  { id: 'mingbai', hanzi: '明白了', pinyin: 'míngbai le', meaningVi: 'Tôi hiểu rồi / Rõ ạ', category: 'basic', hskLevel: 1, icon: '👌', writableChar: '明' },
  { id: 'mashang', hanzi: '马上', pinyin: 'mǎshàng', meaningVi: 'Ngay lập tức', category: 'basic', hskLevel: 2, icon: '⚡' },
  { id: 'xinku', hanzi: '辛苦了', pinyin: 'xīnkǔ le', meaningVi: 'Vất vả rồi (câu chào cuối ca)', category: 'basic', hskLevel: 2, icon: '🙏' },

  // Deeper QC / Quality
  { id: 'shoujian', hanzi: '首件', pinyin: 'shǒujiàn', meaningVi: 'Sản phẩm đầu chuyền (First Article)', category: 'qc', hskLevel: 2, icon: '1️⃣' },
  { id: 'choujian', hanzi: '抽检', pinyin: 'chōujiǎn', meaningVi: 'Kiểm tra rút mẫu (Sampling)', category: 'qc', hskLevel: 2, icon: '🧪' },
  { id: 'libei', hanzi: '立碑', pinyin: 'lìbēi', meaningVi: 'Lỗi dựng bia linh kiện (Tombstone)', category: 'qc', hskLevel: 3, icon: '🪦' },
  { id: 'lianxi', hanzi: '连锡', pinyin: 'liánxī', meaningVi: 'Lỗi dính thiếc / chạm chân', category: 'qc', hskLevel: 3, icon: '🔗' },
  { id: 'huashang', hanzi: '划伤', pinyin: 'huáshāng', meaningVi: 'Trầy xước ngoại quan', category: 'qc', hskLevel: 2, icon: '🩹' },
  { id: 'fanjian', hanzi: '反件', pinyin: 'fǎnjiàn', meaningVi: 'Gắn ngược cực linh kiện', category: 'qc', hskLevel: 3, icon: '🔄' },
  { id: 'waiguan', hanzi: '外观检验', pinyin: 'wàiguān jiǎnyàn', meaningVi: 'Kiểm tra ngoại quan (FQC)', category: 'qc', hskLevel: 2, icon: '👀' },
  { id: 'chuhuo', hanzi: '出货检验', pinyin: 'chūhuò jiǎnyàn', meaningVi: 'Kiểm hàng xuất xưởng (OQC)', category: 'qc', hskLevel: 3, icon: '🚢' },

  // Deeper SMT / Production
  { id: 'gangwang', hanzi: '钢网', pinyin: 'gāngwǎng', meaningVi: 'Lưới thép in thiếc (Stencil)', category: 'smt', hskLevel: 3, icon: '🕸️' },
  { id: 'paoliao', hanzi: '抛料', pinyin: 'pāoliào', meaningVi: 'Văng linh kiện / Hao hụt liệu', category: 'smt', hskLevel: 3, icon: '💨' },
  { id: 'huanxian', hanzi: '换线', pinyin: 'huànxiàn', meaningVi: 'Đổi mã hàng / Đổi chuyền', category: 'smt', hskLevel: 2, icon: '🔁' },
  { id: 'huiliuhan', hanzi: '回流焊', pinyin: 'huíliúhàn', meaningVi: 'Lò hàn đối lưu (Reflow Oven)', category: 'smt', hskLevel: 2, icon: '🔥' },
  { id: 'yinshuaji', hanzi: '印刷机', pinyin: 'yìnshuājī', meaningVi: 'Máy in kem thiếc', category: 'smt', hskLevel: 2, icon: '🖨️' },
  { id: 'zuzhuang', hanzi: '组装', pinyin: 'zǔzhuāng', meaningVi: 'Lắp ráp hoàn thiện (ASSY)', category: 'smt', hskLevel: 2, icon: '🔩' },
  { id: 'baozhuang', hanzi: '包装', pinyin: 'bāozhuāng', meaningVi: 'Đóng gói (Packing)', category: 'smt', hskLevel: 2, icon: '📦' },

  // Deeper TE / PE / ME / IE
  { id: 'wuce', hanzi: '误测', pinyin: 'wùcè', meaningVi: 'Lỗi test giả (False Fail)', category: 'te_pe', hskLevel: 3, icon: '❓' },
  { id: 'baoyang', hanzi: '保养 (PM)', pinyin: 'bǎoyǎng', meaningVi: 'Bảo dưỡng máy định kỳ', category: 'te_pe', hskLevel: 3, icon: '🛠️' },
  { id: 'pingjing', hanzi: '瓶颈工位', pinyin: 'píngjǐng gōngwèi', meaningVi: 'Công đoạn nút thắt cổ chai', category: 'te_pe', hskLevel: 4, icon: '⏳' },
  { id: 'sop', hanzi: '作业指导书', pinyin: 'zuòyè zhǐdǎoshū', meaningVi: 'Tài liệu hướng dẫn công việc (SOP)', category: 'te_pe', hskLevel: 3, icon: '📘' },
  { id: 'xianpingheng', hanzi: '线平衡', pinyin: 'xiàn pínghéng', meaningVi: 'Cân bằng chuyền (IE Line Balance)', category: 'te_pe', hskLevel: 4, icon: '⚖️' },

  // Management, Audit & Contracts
  { id: 'gongdan', hanzi: '工单', pinyin: 'gōngdān', meaningVi: 'Lệnh sản xuất (Work Order)', category: 'mgmt', hskLevel: 3, icon: '📋' },
  { id: 'anpai', hanzi: '安排人员', pinyin: 'ānpái rényuán', meaningVi: 'Sắp xếp nhân sự', category: 'mgmt', hskLevel: 3, icon: '👥' },
  { id: 'jixiao', hanzi: '绩效 (KPI)', pinyin: 'jìxiào', meaningVi: 'Đánh giá hiệu suất KPI', category: 'mgmt', hskLevel: 4, icon: '📊' },
  { id: 'shenchang', hanzi: '审厂', pinyin: 'shěnchǎng', meaningVi: 'Kiểm tra / Audit nhà máy', category: 'contract', hskLevel: 4, icon: '🏛️' },
  { id: 'kesu', hanzi: '客诉', pinyin: 'kèsù', meaningVi: 'Khiếu nại khách hàng', category: 'contract', hskLevel: 4, icon: '📞' },
  { id: 'weiyuejin', hanzi: '违约金', pinyin: 'wéiyuējīn', meaningVi: 'Tiền phạt vi phạm hợp đồng', category: 'contract', hskLevel: 4, icon: '⚖️' },
  { id: 'dingdan', hanzi: '订单', pinyin: 'dìngdān', meaningVi: 'Đơn đặt hàng', category: 'contract', hskLevel: 3, icon: '🧾', writableChar: '单' },
];

export interface MorningBriefing {
  dayMod: number;
  topicVi: string;
  hsk: number;
  speaker: 'director' | 'client_vip' | 'worker_qc';
  speakerName: string;
  hanzi: string;
  pinyin: string;
  vi: string;
  options: { hanzi: string; pinyin: string; vi: string; correct: boolean }[];
  rewardMoney: number;
  vocabIds: string[];
}

export const MORNING_BRIEFINGS: MorningBriefing[] = [
  {
    dayMod: 1,
    topicVi: 'Họp đầu ca: Điểm danh & Nhận chỉ tiêu (早会)',
    hsk: 1,
    speaker: 'director',
    speakerName: 'Giám Đốc Vương (王厂长)',
    hanzi: '大家早上好！今天要按时打卡上班，注意穿好无尘服！',
    pinyin: 'Dàjiā zǎoshang hǎo! Jīntiān yào ànshí dǎkǎ shàngbān, zhùyì chuānhǎo wúchénfú!',
    vi: 'Chào buổi sáng mọi người! Hôm nay nhớ chấm công đúng giờ và mặc kỹ đồ phòng sạch nhé!',
    options: [
      { hanzi: '明白！我马上去检查静电手环和产线！', pinyin: 'Míngbai! Wǒ mǎshàng qù jiǎnchá jìngdiàn shǒuhuán hé chǎnxiàn!', vi: 'Rõ ạ! Em đi kiểm tra vòng tĩnh điện và dây chuyền ngay!', correct: true },
      { hanzi: '今天我想回宿舍睡觉，不想上班。', pinyin: 'Jīntiān wǒ xiǎng huí sùshè shuìjiào, bùxiǎng shàngbān.', vi: 'Hôm nay em muốn về ký túc xá ngủ, không muốn đi làm.', correct: false },
    ],
    rewardMoney: 25,
    vocabIds: ['shangban', 'daka', 'wuchenfu', 'mingbai'],
  },
  {
    dayMod: 2,
    topicVi: 'Giao tiếp thực tế: Sếp hỏi tăng ca (加班)',
    hsk: 2,
    speaker: 'director',
    speakerName: 'Giám Đốc Vương (王厂长)',
    hanzi: '这个订单交期很紧，今晚你能加班两个小时吗？有加班费！',
    pinyin: 'Zhège dìngdān jiāoqī hěn jǐn, jīnwǎn nǐ néng jiābān liǎng gè xiǎoshí ma? Yǒu jiābānfèi!',
    vi: 'Đơn hàng này hạn giao gấp lắm, tối nay bạn tăng ca 2 tiếng được không? Có tiền tăng ca nhé!',
    options: [
      { hanzi: '没问题厂长！我配合加班，保证完成产能！', pinyin: 'Méiwèntí chàngzhǎng! Wǒ pèihé jiābān, bǎozhèng wánchéng chǎnnéng!', vi: 'Không vấn đề Giám đốc! Em phối hợp tăng ca, đảm bảo đủ sản lượng!', correct: true },
      { hanzi: '贴片机在食堂吃饭。', pinyin: 'Tiēpiànjī zài shítáng chīfàn.', vi: 'Máy gắn chip đang ăn cơm ở căng-tin.', correct: false },
    ],
    rewardMoney: 35,
    vocabIds: ['jiaban', 'dingdan', 'jiaoqi', 'channeng'],
  },
  {
    dayMod: 3,
    topicVi: 'Sự kiện BOSS: Khách hàng Audit Nhà Máy (审厂)',
    hsk: 3,
    speaker: 'client_vip',
    speakerName: 'Khách VIP OEM (客户代表)',
    hanzi: '我们来审厂了！请问你们SMT车间怎么控制虚焊和少件不良？',
    pinyin: 'Wǒmen lái shěnchǎng le! Qǐngwèn nǐmen SMT chējiān zěnme kòngzhì xūhàn hé shǎojiàn bùliáng?',
    vi: 'Chúng tôi đến Audit nhà máy! Xin hỏi xưởng SMT của các bạn kiểm soát lỗi hàn giả và thiếu linh kiện thế nào?',
    options: [
      { hanzi: '我们有首件检验、回流焊温控和100% AOI光学检测！', pinyin: 'Wǒmen yǒu shǒujiàn jiǎnyàn, huíliúhàn wēnkòng hé 100% AOI guāngxué jiǎncè!', vi: 'Chúng tôi có kiểm hàng đầu chuyền, kiểm soát nhiệt lò hàn và soi AOI 100%!', correct: true },
      { hanzi: '坏了就放进良品箱，看不出来的。', pinyin: 'Huài le jiù fàng jìn liángpǐn xiāng, kàn bù chūlái de.', vi: 'Hỏng thì bỏ vào thùng hàng đạt, không nhìn ra đâu.', correct: false },
    ],
    rewardMoney: 60,
    vocabIds: ['shenchang', 'xuhan', 'shaojian', 'shoujian'],
  },
  {
    dayMod: 4,
    topicVi: 'Giao tiếp xưởng: Báo cáo đổi mã hàng (换线)',
    hsk: 2,
    speaker: 'worker_qc',
    speakerName: 'Chị Lệ — IPQC (丽姐)',
    hanzi: '主管，一号线马上要换线做新手表主板，需要准备什么？',
    pinyin: 'Zhǔguǎn, yī hào xiàn mǎshàng yào huànxiàn zuò xīn shǒubiǎo zhǔbǎn, xūyào zhǔnbèi shénme?',
    vi: 'Chủ quản ơi, Line 1 sắp đổi mã hàng sang mạch đồng hồ mới, cần chuẩn bị gì ạ?',
    options: [
      { hanzi: '先换钢网和飞达料盘，做好首件确认再开机！', pinyin: 'Xiān huàn gāngwǎng hé fēidá liàopán, zuòhǎo shǒujiàn quèrèn zài kāijī!', vi: 'Thay lưới thép và cuộn Feeder trước, xác nhận hàng đầu chuyền xong mới chạy máy!', correct: true },
      { hanzi: '不用准备，直接下班去食堂！', pinyin: 'Bùyòng zhǔnbèi, zhíjiē xiàbān qù shítáng!', vi: 'Không cần chuẩn bị, tan ca ra nhà ăn luôn!', correct: false },
    ],
    rewardMoney: 40,
    vocabIds: ['huanxian', 'gangwang', 'feida', 'shoujian'],
  },
  {
    dayMod: 5,
    topicVi: 'Xử lý sự cố TE: Tỷ lệ lỗi test giả cao (误测)',
    hsk: 3,
    speaker: 'director',
    speakerName: 'Giám Đốc Vương (王厂长)',
    hanzi: 'TE测试站今天良率掉到82%了，查出原因了吗？',
    pinyin: 'TE cèshì zhàn jīntiān liánglǜ diào dào 82% le, cháchū yuányīn le ma?',
    vi: 'Trạm Test TE hôm nay Yield tụt xuống 82% rồi, đã tìm ra nguyên nhân chưa?',
    options: [
      { hanzi: '报告厂长，是测试治具探针松了导致误测，我马上校准！', pinyin: 'Bàogào chàngzhǎng, shì cèshì zhìjù tànzhēn sōng le dǎozhì wùcè, wǒ mǎshàng jiàozhǔn!', vi: 'Báo cáo Giám đốc, do kim đo đồ gá bị lỏng gây test giả, em hiệu chuẩn ngay!', correct: true },
      { hanzi: '良率越高越不好，82%太高了。', pinyin: 'Liánglǜ yuè gāo yuè bù hǎo, 82% tài gāo le.', vi: 'Yield càng cao càng tệ, 82% là quá cao rồi.', correct: false },
    ],
    rewardMoney: 50,
    vocabIds: ['lianglv', 'zhiju', 'wuce', 'jiaozhun'],
  },
  {
    dayMod: 6,
    topicVi: 'Sự kiện BOSS: Xử lý khiếu nại khách hàng (客诉)',
    hsk: 4,
    speaker: 'client_vip',
    speakerName: 'Khách VIP OEM (客户代表)',
    hanzi: '这批货有几片外壳划伤，我们要发起客诉，你们怎么处理？',
    pinyin: 'Zhè pī huò yǒu jǐ piàn wàiké huáshāng, wǒmen yào fāqǐ kèsù, nǐmen zěnme chǔlǐ?',
    vi: 'Lô hàng này có mấy chiếc bị trầy vỏ, chúng tôi sẽ gửi khiếu nại, bên bạn xử lý thế nào?',
    options: [
      { hanzi: '非常抱歉！我们立刻隔离返工，并加强FQC外观检验提交报告！', pinyin: 'Fēicháng bàoqiàn! Wǒmen lìkè gélí fǎngōng, bìng jiāqiáng FQC wàiguān jiǎnyàn tíjiāo bàogào!', vi: 'Vô cùng xin lỗi! Chúng tôi lập tức cách ly làm lại, tăng cường soi ngoại quan FQC và gửi báo cáo!', correct: true },
      { hanzi: '一点划伤没关系，你们自己修吧。', pinyin: 'Yīdiǎn huáshāng méiguānxi, nǐmen zìjǐ xiū ba.', vi: 'Trầy một chút không sao đâu, các anh tự sửa đi.', correct: false },
    ],
    rewardMoney: 75,
    vocabIds: ['huashang', 'kesu', 'fangong', 'waiguan'],
  },
];

export const EXTRA_WECHAT_TASKS: FactoryWeChatTask[] = [
  {
    id: 'fwc_4',
    senderName: 'Tiểu Mỹ (小美 - 物料员)',
    senderRole: 'Nhân viên cấp liệu',
    avatarKey: 'fac_worker',
    incomingHanzi: '主管，今天加班有食堂夜宵吗？',
    incomingPinyin: 'Zhǔguǎn, jīntiān jiābān yǒu shítáng yèxiāo ma?',
    incomingVi: 'Chủ quản ơi, hôm nay tăng ca có ăn đêm ở căng-tin không ạ?',
    promptVi: 'Gõ Pinyin "you" để trả lời "Có nhé (有)"',
    targetPinyin: 'you',
    targetHanzi: '有',
    candidates: [
      { pinyin: 'you', hanzi: '有', vi: 'Có nhé' },
      { pinyin: 'meiyou', hanzi: '没有', vi: 'Không có' },
      { pinyin: 'jiaban', hanzi: '加班', vi: 'Tăng ca' },
    ],
    rewardMoney: 28,
  },
  {
    id: 'fwc_5',
    senderName: 'Giám Đốc Vương (王厂长)',
    senderRole: 'Giám đốc nhà máy',
    avatarKey: 'fac_boss',
    incomingHanzi: '明天客户来审厂，记得把5S卫生做好！',
    incomingPinyin: 'Míngtiān kèhù lái shěnchǎng, jìde bǎ 5S wèishēng zuòhǎo!',
    incomingVi: 'Ngày mai khách đến Audit xưởng, nhớ làm sạch vệ sinh 5S nhé!',
    promptVi: 'Gõ Pinyin "mingbai" để trả lời "Rõ ạ (明白)"',
    targetPinyin: 'mingbai',
    targetHanzi: '明白',
    candidates: [
      { pinyin: 'mingbai', hanzi: '明白', vi: 'Rõ ạ' },
      { pinyin: 'qingjia', hanzi: '请假', vi: 'Xin nghỉ' },
      { pinyin: 'xiaban', hanzi: '下班', vi: 'Tan ca' },
    ],
    rewardMoney: 38,
  },
  {
    id: 'fwc_6',
    senderName: 'Chị Lệ (丽姐 - IPQC)',
    senderRole: 'Kiểm hàng tuần chuyền',
    avatarKey: 'fac_worker',
    incomingHanzi: '首件检验已经合格，可以正式开机生产了！',
    incomingPinyin: 'Shǒujiàn jiǎnyàn yǐjīng hégé, kěyǐ zhèngshì kāijī shēngchǎn le!',
    incomingVi: 'Kiểm tra hàng đầu chuyền đã đạt, có thể chính thức bật máy sản xuất rồi!',
    promptVi: 'Gõ Pinyin "kaiji" để hô lệnh "Bật máy (开机)"',
    targetPinyin: 'kaiji',
    targetHanzi: '开机',
    candidates: [
      { pinyin: 'kaiji', hanzi: '开机', vi: 'Bật máy' },
      { pinyin: 'tingxian', hanzi: '停线', vi: 'Dừng chuyền' },
      { pinyin: 'fangong', hanzi: '返工', vi: 'Làm lại' },
    ],
    rewardMoney: 34,
  },
];

export function getDailyKpiTarget(day: number): number {
  return Math.min(30, 4 + day * 2);
}

export function getTodayDateStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
