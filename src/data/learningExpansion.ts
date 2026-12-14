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
  speaker: 'director' | 'client_vip' | 'worker_qc' | 'char_auditor' | 'char_leader' | 'char_security' | 'char_chef';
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
  {
    dayMod: 7,
    topicVi: 'Đầu tuần mới: Bảo dưỡng thiết bị định kỳ (设备保养 PM)',
    hsk: 3,
    speaker: 'char_leader',
    speakerName: 'Tổ Trưởng Chuyền SMT (线长)',
    hanzi: '今天是周一，开机前别忘了给贴片机和回流焊做PM保养！',
    pinyin: 'Jīntiān shì zhōuyī, kāijī qián bié wàng le gěi tiēpiànjī hé huíliúhàn zuò PM bǎoyǎng!',
    vi: 'Hôm nay là Thứ Hai, trước khi bật máy đừng quên bảo dưỡng PM cho máy gắn chip và lò hàn nhé!',
    options: [
      { hanzi: '明白！我已经检查了吸嘴气压和轨道润滑！', pinyin: 'Míngbai! Wǒ yǐjīng jiǎnchá le xīzuǐ qìyā hé guǐdào rùnhuá!', vi: 'Rõ ạ! Em đã kiểm tra áp suất đầu hút và tra dầu ray chuyền rồi!', correct: true },
      { hanzi: '机器不需要保养，坏了再买新的。', pinyin: 'Jīqì bù xūyào bǎoyǎng, huài le zài mǎi xīn de.', vi: 'Máy không cần bảo dưỡng, hỏng thì mua máy mới.', correct: false },
    ],
    rewardMoney: 55,
    vocabIds: ['baoyang', 'tiepianji', 'huiliuhan'],
  },
  {
    dayMod: 8,
    topicVi: 'Sự kiện BOSS: Kiểm xưởng ISO 9001 đột xuất (突击审厂)',
    hsk: 4,
    speaker: 'char_auditor',
    speakerName: 'Chuyên Gia Audit ISO (审核员)',
    hanzi: '你好！请出示这条产线的SOP作业指导书和静电点检记录！',
    pinyin: 'Nǐhǎo! Qǐng chūshì zhè tiáo chǎnxiàn de SOP zuòyè zhǐdǎoshū hé jìngdiàn diǎnjiǎn jìlù!',
    vi: 'Xin chào! Vui lòng xuất trình bảng SOP hướng dẫn công việc và sổ kiểm tra tĩnh điện của chuyền này!',
    options: [
      { hanzi: '您好！SOP挂在工位上方，每日ESD点检表在这里请过目！', pinyin: 'Nínhǎo! SOP guà zài gōngwèi shàngfāng, měirì ESD diǎnjiǎnbiǎo zài zhèlǐ qǐng guòmù!', vi: 'Chào ngài! SOP treo ngay trên trạm làm việc, bảng kiểm ESD hàng ngày ở đây mời ngài xem!', correct: true },
      { hanzi: '我们没有文件，全靠工人凭感觉做。', pinyin: 'Wǒmen méiyǒu wénjiàn, quán kào gōngrén píng gǎnjué zuò.', vi: 'Chúng tôi không có tài liệu, toàn làm theo cảm tính thôi.', correct: false },
    ],
    rewardMoney: 95,
    vocabIds: ['shenchang', 'sop', 'wuchenfu'],
  },
  {
    dayMod: 9,
    topicVi: 'Tối ưu sản lượng: Giải quyết nút thắt cổ chai (瓶颈工位)',
    hsk: 4,
    speaker: 'director',
    speakerName: 'Giám Đốc Vương (王厂长)',
    hanzi: '现在SMT贴片很快，但组装工位成了瓶颈工位，堆了很多板子！',
    pinyin: 'Xiànzài SMT tiēpiàn hěn kuài, dàn zǔzhuāng gōngwèi chéng le píngjǐng gōngwèi, duī le hěnduō bǎnzi!',
    vi: 'Bây giờ gắn chip SMT rất nhanh nhưng trạm Lắp ráp đang thành nút thắt cổ chai, ùn tắc nhiều mạch quá!',
    options: [
      { hanzi: '建议引进自动锁螺丝机，并安排IE重新做线平衡！', pinyin: 'Jiànyì yǐnjìn zìdòng suǒ luósījī, bìng ānpái IE chóngxīn zuò xiàn pínghéng!', vi: 'Đề xuất lắp Robot bắn vít tự động và cho IE cân bằng lại chuyền ạ!', correct: true },
      { hanzi: '那把SMT关掉，大家一起休息吧。', pinyin: 'Nà bǎ SMT guāndiào, dàjiā yīqǐ xiūxi ba.', vi: 'Vậy tắt máy SMT đi, cả xưởng cùng nghỉ thôi.', correct: false },
    ],
    rewardMoney: 70,
    vocabIds: ['pingjing', 'xianpingheng', 'zuzhuang'],
  },
  {
    dayMod: 10,
    topicVi: 'Đàm phán đơn hàng lớn: Khách ép giảm đơn giá (谈单价)',
    hsk: 4,
    speaker: 'client_vip',
    speakerName: 'Giám Đốc Mua Hàng OEM (采购总监)',
    hanzi: '我们要下5G手机主板大单，但单价能不能再便宜15%？',
    pinyin: 'Wǒmen yào xià 5G shǒujī zhǔbǎn dàdān, dàn dānjià néng bù néng zài piányi 15%?',
    vi: 'Chúng tôi muốn đặt đơn lớn bo mạch điện thoại 5G, nhưng đơn giá giảm thêm 15% được không?',
    options: [
      { hanzi: '我们采用3D SPI和X-Ray全检，良率高达99%，最多优惠5%保证品质！', pinyin: 'Wǒmen cǎiyòng 3D SPI hé X-Ray quánjiǎn, liánglǜ gāodá 99%, zuìduō yōuhuì 5% bǎozhèng pǐnzhì!', vi: 'Bên tôi dùng 3D SPI & X-Ray kiểm 100%, Yield 99%, tối đa giảm 5% để giữ chất lượng cao nhất!', correct: true },
      { hanzi: '好吧，便宜50%，我们用劣质锡膏做。', pinyin: 'Hǎoba, piányi 50%, wǒmen yòng lièzhì xīgāo zuò.', vi: 'Thôi giảm hẳn 50%, bọn tôi dùng kem thiếc dỏm làm cho.', correct: false },
    ],
    rewardMoney: 110,
    vocabIds: ['danjia', 'dingdan', 'qianhetong'],
  },
  {
    dayMod: 11,
    topicVi: 'Xuất khẩu Container: Kiểm tra cổng bảo vệ & hải quan (出货报关)',
    hsk: 3,
    speaker: 'char_security',
    speakerName: 'Bác Bảo Vệ Cổng Xưởng (门卫大叔)',
    hanzi: '集装箱大货车到了！出货放行条和OQC检验报告带齐了吗？',
    pinyin: 'Jízhuāngxiāng dà huòchē dào le! Chūhuò fàngxíngtiáo hé OQC jiǎnyàn bàogào dài qí le ma?',
    vi: 'Xe tải Container lớn tới rồi! Giấy xuất xưởng và báo cáo kiểm OQC đã mang đủ chưa?',
    options: [
      { hanzi: '都带齐了！核对完箱数、打好封条马上放行发车！', pinyin: 'Dōu dài qí le! Héduì wán xiāngshù, dǎhǎo fēngtiáo mǎshàng fàngxíng fāchē!', vi: 'Đủ hết rồi bác ơi! Kiểm đếm số thùng, kẹp chì niêm phong xong là xuất bến ngay!', correct: true },
      { hanzi: '不用检查，直接把空箱子拉走吧。', pinyin: 'Bùyòng jiǎnchá, zhíjiē bǎ kōng xiāngzi lāzǒu ba.', vi: 'Khỏi kiểm tra, cứ chở thùng rỗng đi luôn đi.', correct: false },
    ],
    rewardMoney: 85,
    vocabIds: ['chuhuo', 'baozhuang', 'baogao'],
  },
  {
    dayMod: 12,
    topicVi: 'Đời sống nhà máy: Chăm lo bữa ăn tăng ca (食堂夜宵)',
    hsk: 2,
    speaker: 'char_chef',
    speakerName: 'Cô Bếp Trưởng Căng-tin (食堂阿姨)',
    hanzi: '今晚全厂赶无人机订单加班，我多加了红烧肉和鸡汤，记得通知大家来打饭！',
    pinyin: 'Jīnwǎn quánchǎng gǎn wúrénjī dìngdān jiābān, wǒ duō jiā le hóngshāoròu hé jītāng, jìde tōngzhī dàjiā lái dǎfàn!',
    vi: 'Tối nay cả xưởng chạy gấp đơn Drone tăng ca, cô nấu thêm thịt kho tàu và canh gà, nhớ báo anh em ra lấy cơm nhé!',
    options: [
      { hanzi: '太感谢阿姨了！大家辛苦了，吃完饭更有干劲！', pinyin: 'Tài gǎnxiè āyí le! Dàjiā xīnkǔ le, chīwán fàn gèng yǒu gànjìn!', vi: 'Cảm ơn cô nhiều ạ! Mọi người vất vả rồi, ăn no xong làm càng sung!', correct: true },
      { hanzi: '不吃晚饭，大家饿着肚子干活。', pinyin: 'Bù chī wǎnfàn, dàjiā èzhe dùzi gànhuó.', vi: 'Không ăn tối đâu, cứ để mọi người nhịn đói làm việc.', correct: false },
    ],
    rewardMoney: 65,
    vocabIds: ['shitang', 'jiaban', 'xinku'],
  },
  {
    dayMod: 13,
    topicVi: 'Sự cố kỹ thuật cao: Lỗi BGA & Đứng bia linh kiện (立碑与连锡)',
    hsk: 4,
    speaker: 'worker_qc',
    speakerName: 'Chị Lệ — Trưởng nhóm QC (品检组长)',
    hanzi: '报告！刚用X-Ray抽检发现几片汽车ECU有立碑和连锡，怎么办？',
    pinyin: 'Bàogào! Gāng yòng X-Ray chōujiǎn fāxiàn jǐ piàn qìchē ECU yǒu lìbēi hé liánxī, zěnme bàn?',
    vi: 'Báo cáo! Vừa dùng máy X-Ray rút mẫu thấy vài mạch ECU ô tô bị dựng bia và dính thiếc, xử lý sao ạ?',
    options: [
      { hanzi: '立刻停线隔离！调低回流焊升温斜率并清洗钢网！', pinyin: 'Lìkè tíngxiàn gélí! Tiáodī huíliúhàn shēngwēn xiélǜ bìng qīngxǐ gāngwǎng!', vi: 'Dừng chuyền cách ly ngay! Hạ tốc độ tăng nhiệt lò hàn và rửa lại lưới thép!', correct: true },
      { hanzi: '立碑代表质量好，直接包装出货！', pinyin: 'Lìbēi dàibiǎo zhìliàng hǎo, zhíjiē bāozhuāng chūhuò!', vi: 'Dựng bia là hàng tốt đó, cứ đóng gói xuất đi!', correct: false },
    ],
    rewardMoney: 100,
    vocabIds: ['libei', 'lianxi', 'choujian', 'gangwang'],
  },
  {
    dayMod: 14,
    topicVi: 'Quản lý cấp cao: Họp KPI & Chia thưởng tháng (月度绩效)',
    hsk: 4,
    speaker: 'director',
    speakerName: 'Giám Đốc Vương (王厂长)',
    hanzi: '本月产线良率98%、零客诉！你觉得怎么激励团队绩效最好？',
    pinyin: 'Běnyuè chǎnxiàn liánglǜ 98%, líng kèsù! Nǐ juéde zěnme jīlì tuánduì jìxiào zuì hǎo?',
    vi: 'Tháng này Yield chuyền đạt 98%, 0 khiếu nại! Theo bạn khích lệ KPI đội ngũ thế nào là tốt nhất?',
    options: [
      { hanzi: '发全勤奖和良率奖金，并提拔表现优秀的员工晋升！', pinyin: 'Fā quánqínjiǎng hé liánglǜ jiǎngjīn, bìng tíbá biǎoxiàn yōuxiù de yuángōng jìnshēng!', vi: 'Thưởng chuyên cần & thưởng Yield, đồng thời đề bạt thăng chức cho nhân viên xuất sắc!', correct: true },
      { hanzi: '取消工资，让大家免费加班。', pinyin: 'Qǔxiāo gōngzī, ràng dàjiā miǎnfèi jiābān.', vi: 'Cắt lương đi, bảo mọi người tăng ca miễn phí.', correct: false },
    ],
    rewardMoney: 120,
    vocabIds: ['jixiao', 'gongzi', 'anpai', 'kesu'],
  },
  {
    dayMod: 15,
    topicVi: 'Đỉnh cao sự nghiệp: Ký hợp đồng chiến lược toàn cầu (全球战略签约)',
    hsk: 4,
    speaker: 'client_vip',
    speakerName: 'Chủ Tịch Tập Đoàn Quốc Tế (跨国集团总裁)',
    hanzi: '祝贺你们通过全部审核！准备好签下年度千万级工业4.0总包合同了吗？',
    pinyin: 'Zhùhè nǐmen tōngguò quánbù shěnhé! Zhǔnbèi hǎo qiānxià niándù qiānwànjí Gōngyè 4.0 zǒngbāo hétong le ma?',
    vi: 'Chúc mừng các bạn đã vượt qua toàn bộ kiểm định! Đã sẵn sàng ký hợp đồng tổng thầu Công nghiệp 4.0 hàng chục triệu tệ chưa?',
    options: [
      { hanzi: '荣幸之至！我们将以最高品质和最快交期，实现合作共赢！', pinyin: 'Róngxìng zhī zhì! Wǒmen jiāng yǐ zuìgāo pǐnzhì hé zuìkuài jiāoqī, shíxiàn hézuò gòngyíng!', vi: 'Vô cùng vinh hạnh! Chúng tôi sẽ đảm bảo chất lượng đỉnh cao và giao hàng nhanh nhất, hợp tác cùng thắng!', correct: true },
      { hanzi: '我忘了带笔，明年再说吧。', pinyin: 'Wǒ wàng le dài bǐ, míngnián zàishuō ba.', vi: 'Tôi quên mang bút rồi, để năm sau tính nhé.', correct: false },
    ],
    rewardMoney: 180,
    vocabIds: ['qianhetong', 'jiaoqi', 'channeng'],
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
  {
    id: 'fwc_7',
    senderName: 'Bác Bảo Vệ (门卫大叔)',
    senderRole: 'Cổng xuất Container',
    avatarKey: 'fac_worker',
    incomingHanzi: '集装箱货车已经在厂门口了，现在放行进厂吗？',
    incomingPinyin: 'Jízhuāngxiāng huòchē yǐjīng zài chǎng ménkǒu le, xiànzài fàngxíng jìnchǎng ma?',
    incomingVi: 'Xe Container đã đậu ở cổng xưởng rồi, bây giờ cho vào bãi xuất hàng nhé?',
    promptVi: 'Gõ Pinyin "fangxing" để ra lệnh "Cho qua / Mở cổng (放行)"',
    targetPinyin: 'fangxing',
    targetHanzi: '放行',
    candidates: [
      { pinyin: 'fangxing', hanzi: '放行', vi: 'Cho vào / Mở cổng' },
      { pinyin: 'tingche', hanzi: '停车', vi: 'Dừng xe' },
      { pinyin: 'qingjia', hanzi: '请假', vi: 'Xin nghỉ' },
    ],
    rewardMoney: 42,
  },
  {
    id: 'fwc_8',
    senderName: 'Kỹ Sư ME (设备工程师)',
    senderRole: 'Bảo trì thiết bị',
    avatarKey: 'fac_worker',
    incomingHanzi: '回流焊8温区温度曲线校准完毕，可以继续过炉了！',
    incomingPinyin: 'Huíliúhàn 8 wēnqū wēndù qūxiàn jiàozhǔn wánbì, kěyǐ jìxù guòlú le!',
    incomingVi: 'Lò hàn 8 vùng đã hiệu chuẩn xong biểu đồ nhiệt, có thể cho mạch qua lò tiếp rồi!',
    promptVi: 'Gõ Pinyin "xinku" để cảm ơn "Vất vả rồi (辛苦)"',
    targetPinyin: 'xinku',
    targetHanzi: '辛苦',
    candidates: [
      { pinyin: 'xinku', hanzi: '辛苦', vi: 'Vất vả rồi' },
      { pinyin: 'huaile', hanzi: '坏了', vi: 'Hỏng rồi' },
      { pinyin: 'queliao', hanzi: '缺料', vi: 'Thiếu liệu' },
    ],
    rewardMoney: 46,
  },
  {
    id: 'fwc_9',
    senderName: 'Điều Độ PMC (计划员)',
    senderRole: 'Lập kế hoạch sản xuất',
    avatarKey: 'fac_worker',
    incomingHanzi: '客户临时加急插单20片无人机飞控板，我们接吗？',
    incomingPinyin: 'Kèhù línshí jiājí chādān 20 piàn wúrénjī fēikòngbǎn, wǒmen jiē ma?',
    incomingVi: 'Khách vừa chèn gấp đơn 20 mạch bay Drone, xưởng mình nhận không sếp?',
    promptVi: 'Gõ Pinyin "jiedan" để chốt "Nhận đơn (接单)"',
    targetPinyin: 'jiedan',
    targetHanzi: '接单',
    candidates: [
      { pinyin: 'jiedan', hanzi: '接单', vi: 'Nhận đơn' },
      { pinyin: 'tingxian', hanzi: '停线', vi: 'Dừng chuyền' },
      { pinyin: 'fangong', hanzi: '返工', vi: 'Làm lại' },
    ],
    rewardMoney: 55,
  },
  {
    id: 'fwc_10',
    senderName: 'Khách VIP OEM (大客户)',
    senderRole: 'Tập đoàn xe điện EV',
    avatarKey: 'fac_boss',
    incomingHanzi: '你们的汽车ECU样品测试全通过了！马上签正式合同！',
    incomingPinyin: 'Nǐmen de qìchē ECU yàngpǐn cèshì quán tōngguò le! Mǎshàng qiān zhèngshì hétong!',
    incomingVi: 'Mẫu mạch ECU ô tô bên bạn vượt qua toàn bộ bài test rồi! Ký hợp đồng chính thức ngay nhé!',
    promptVi: 'Gõ Pinyin "hezuo" để chúc "Hợp tác vui vẻ (合作)"',
    targetPinyin: 'hezuo',
    targetHanzi: '合作',
    candidates: [
      { pinyin: 'hezuo', hanzi: '合作', vi: 'Hợp tác' },
      { pinyin: 'kesu', hanzi: '客诉', vi: 'Khiếu nại' },
      { pinyin: 'xiaban', hanzi: '下班', vi: 'Tan ca' },
    ],
    rewardMoney: 68,
  },
];

export interface StoryChapter {
  chapter: number;
  minDay: number;
  maxDay: number;
  titleVi: string;
  titleZh: string;
  goalVi: string;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  { chapter: 1, minDay: 1, maxDay: 5, titleVi: 'Chương 1: Tân Binh Phòng Sạch', titleZh: '第一章 • 洁净室新人', goalVi: 'Làm chủ chuyền SMT, thuộc từ vựng HSK 1-2 & tuyển đội ngũ đầu tiên.' },
  { chapter: 2, minDay: 6, maxDay: 11, titleVi: 'Chương 2: Tự Động Hóa & Kiểm Xưởng', titleZh: '第二章 • 自动化与审厂', goalVi: 'Mở khóa máy 3D SPI, Laser QR, xuất Container đầu tiên & vượt Audit ISO.' },
  { chapter: 3, minDay: 12, maxDay: 18, titleVi: 'Chương 3: Kỹ Sư Cao Cấp 5G & Drone', titleZh: '第三章 • 5G与无人机产线', goalVi: 'Lắp X-Ray BGA, Robot bắn vít, Buồng RF 5G & tuyển kỹ sư PE/ME/IE.' },
  { chapter: 4, minDay: 19, maxDay: 24, titleVi: 'Chương 4: Chuẩn Xe Điện EV Quốc Tế', titleZh: '第四章 • 新能源车规级', goalVi: 'Vận hành nhà máy tự động toàn phần, xuất Container liên tục & nhận đơn ECU.' },
  { chapter: 5, minDay: 25, maxDay: 30, titleVi: 'Chương 5: Đế Chế Công Xưởng 4.0', titleZh: '第五章 • 工业4.0大亨', goalVi: 'Hoàn thành Siêu hợp đồng AI Server & Tập đoàn Quốc tế, chinh phục 30 ngày!' },
];

export function getChapterForDay(day: number): StoryChapter {
  return STORY_CHAPTERS.find((c) => day >= c.minDay && day <= c.maxDay) || STORY_CHAPTERS[STORY_CHAPTERS.length - 1];
}

export interface CanteenOrderQuiz {
  chefHanzi: string;
  chefPinyin: string;
  chefVi: string;
  options: { hanzi: string; pinyin: string; vi: string; correct: boolean }[];
}

export const CANTEEN_ORDERS: CanteenOrderQuiz[] = [
  {
    chefHanzi: '小伙子，今天有红烧肉、炒青菜和番茄蛋汤，你要吃什么？',
    chefPinyin: 'Xiǎohuǒzi, jīntiān yǒu hóngshāoròu, chǎo qīngcài hé fānqié dàntāng, nǐ yào chī shénme?',
    chefVi: 'Cháu ơi, hôm nay có thịt kho tàu, rau xào và canh cà chua trứng, cháu muốn ăn gì?',
    options: [
      { hanzi: '阿姨，来一份红烧肉和炒青菜，谢谢！', pinyin: 'Āyí, lái yī fèn hóngshāoròu hé chǎo qīngcài, xièxie!', vi: 'Cô ơi cho cháu 1 phần thịt kho tàu và rau xào, cảm ơn cô!', correct: true },
      { hanzi: '阿姨，给我两盘贴片机和锡膏！', pinyin: 'Āyí, gěi wǒ liǎng pán tiēpiànjī hé xīgāo!', vi: 'Cô ơi cho cháu 2 đĩa máy gắn chip và kem thiếc!', correct: false },
    ],
  },
  {
    chefHanzi: '打饭要刷厂牌哦，米饭够不够？要不要加饭？',
    chefPinyin: 'Dǎfàn yào shuā chǎngpái o, mǐfàn gòu bù gòu? Yào bù yào jiāfàn?',
    chefVi: 'Lấy cơm phải quẹt thẻ xưởng nhé, cơm có đủ không? Có muốn thêm cơm không?',
    options: [
      { hanzi: '刷好了！请多加一点米饭，下午还要赶产能！', pinyin: 'Shuāhǎo le! Qǐng duō jiā yīdiǎn mǐfàn, xiàwǔ hái yào gǎn chǎnnéng!', vi: 'Cháu quẹt thẻ rồi ạ! Cho thêm chút cơm, chiều còn chạy sản lượng!', correct: true },
      { hanzi: '米饭有虚焊，我要退货返工！', pinyin: 'Mǐfàn yǒu xūhàn, wǒ yào tuìhuò fǎngōng!', vi: 'Cơm bị lỗi hàn giả, cháu đòi trả hàng làm lại!', correct: false },
    ],
  },
  {
    chefHanzi: '今天加班辛苦了！食堂准备了免费水果和绿豆汤解暑！',
    chefPinyin: 'Jīntiān jiābān xīnkǔ le! Shítáng zhǔnbèi le miǎnfèi shuǐguǒ hé lǜdòutāng jiěshǔ!',
    chefVi: 'Hôm nay tăng ca vất vả rồi! Căng-tin có trái cây miễn phí và chè đậu xanh giải nhiệt nhé!',
    options: [
      { hanzi: '太好了，谢谢阿姨！您也辛苦了！', pinyin: 'Tài hǎo le, xièxie āyí! Nín yě xīnkǔ le!', vi: 'Tuyệt quá, cảm ơn cô! Cô cũng vất vả rồi ạ!', correct: true },
      { hanzi: '我要去仓库给绿豆汤贴片。', pinyin: 'Wǒ yào qù cāngkù gěi lǜdòutāng tiēpiàn.', vi: 'Cháu đi ra kho gắn chip cho chè đậu xanh.', correct: false },
    ],
  },
];

export interface ContainerExportQuiz {
  guardHanzi: string;
  guardPinyin: string;
  guardVi: string;
  options: { hanzi: string; pinyin: string; vi: string; correct: boolean }[];
}

export const CONTAINER_EXPORTS: ContainerExportQuiz[] = [
  {
    guardHanzi: '集装箱装满6箱成品了！请问OQC出货检验全部合格了吗？',
    guardPinyin: 'Jízhuāngxiāng zhuāngmǎn 6 xiāng chéngpǐn le! Qǐngwèn OQC chūhuò jiǎnyàn quánbù hégé le ma?',
    guardVi: 'Container đã chất đầy 6 kiện thành phẩm rồi! Xin hỏi kiểm xuất OQC đã đạt 100% chưa?',
    options: [
      { hanzi: '全部合格！装箱单和OQC报告已签字，请打封条放行！', pinyin: 'Quánbù hégé! Zhuāngxiāngdān hé OQC bàogào yǐ qiānzì, qǐng dǎ fēngtiáo fàngxíng!', vi: 'Đạt 100%! Phiếu đóng gói và báo cáo OQC đã ký, mời kẹp chì niêm phong cho xe xuất bến!', correct: true },
      { hanzi: '没检查，把不良品一起塞进去吧。', pinyin: 'Méi jiǎnchá, bǎ bùliángpǐn yīqǐ sāi jìnqù ba.', vi: 'Chưa kiểm, cứ nhét cả hàng lỗi vào chung đi.', correct: false },
    ],
  },
  {
    guardHanzi: '这批货要发往海外港口，交期很紧，报关文件核对好了吗？',
    guardPinyin: 'Zhè pī huò yào fāwǎng hǎiwài gǎngkǒu, jiāoqī hěn jǐn, bàoguān wénjiàn héduì hǎo le ma?',
    guardVi: 'Lô hàng này xuất ra cảng biển quốc tế, hạn giao rất gấp, chứng từ hải quan đã đối chiếu xong chưa?',
    options: [
      { hanzi: '核对无误！数量、型号、封条号完全一致，准时发车！', pinyin: 'Héduì wúwù! Shùliàng, xínghào, fēngtiáohào wánquán yīzhì, zhǔnshí fāchē!', vi: 'Đối chiếu không sai sót! Số lượng, mã hàng, số chì khớp 100%, xuất bến đúng giờ!', correct: true },
      { hanzi: '文件忘在宿舍床上了，先开走吧。', pinyin: 'Wénjiàn wàng zài sùshè chuángshàng le, xiān kāizǒu ba.', vi: 'Quên giấy tờ trên giường ký túc xá rồi, cứ chạy trước đi.', correct: false },
    ],
  },
];

export function getDailyKpiTarget(day: number): number {
  return Math.min(40, 4 + day * 2);
}

export function getTodayDateStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
