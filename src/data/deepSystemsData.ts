import { FactoryVocabItem } from '../types/factory';

/* =========================================================
   1. 3 UNLOCKABLE FACTORIES (3 BẢN ĐỒ / CHI NHÁNH)
   ========================================================= */
export interface FactoryBranch {
  tier: 1 | 2 | 3;
  nameVi: string;
  nameZh: string;
  subtitleVi: string;
  unlockCost: number;
  minRank: number;
  revMult: number;
  speedMult: number;
  themeColor: string;
  badgeIcon: string;
  perks: string[];
}

export const FACTORY_BRANCHES: FactoryBranch[] = [
  {
    tier: 1,
    nameVi: 'Nhà Máy 1: Xưởng SMT Khởi Nghiệp',
    nameZh: '深圳宝安 • SMT创业厂',
    subtitleVi: 'Xưởng tiêu chuẩn 6 khu vực — nền tảng học HSK 1–2 & dây chuyền cơ bản.',
    unlockCost: 0,
    minRank: 1,
    revMult: 1.0,
    speedMult: 1.0,
    themeColor: '#0284c7',
    badgeIcon: '🏭',
    perks: ['Doanh thu chuẩn x1.0', 'Tốc độ dây chuyền x1.0', 'Mở khóa sẵn từ Ngày 1'],
  },
  {
    tier: 2,
    nameVi: 'Nhà Máy 2: Khu Công Nghiệp 5G & Drone',
    nameZh: '苏州工业园 • 5G无人机智造基地',
    subtitleVi: 'Phòng sạch hạng A tông Xanh Ngọc 5G, chuyên bo mạch Smartphone 5G & Drone.',
    unlockCost: 2200,
    minRank: 3,
    revMult: 2.2,
    speedMult: 1.35,
    themeColor: '#0d9488',
    badgeIcon: '📡',
    perks: ['Doanh thu MỌI mạch x2.2!', 'Tốc độ dây chuyền +35%', 'Thưởng Container +50%', 'Mở giao diện Phòng Sạch 5G Cyan'],
  },
  {
    tier: 3,
    nameVi: 'Nhà Máy 3: Siêu Nhà Máy Xe Điện EV & AI 4.0',
    nameZh: '上海临港 • 新能源EV与AI超级工厂',
    subtitleVi: 'Siêu nhà máy không đèn chuẩn Tesla/Apple, chuyên ECU Xe Điện & AI Server GPU.',
    unlockCost: 6500,
    minRank: 5,
    revMult: 4.0,
    speedMult: 1.7,
    themeColor: '#d97706',
    badgeIcon: '👑',
    perks: ['Doanh thu MỌI mạch x4.0!', 'Tốc độ dây chuyền +70%', 'Thưởng Container x2.0', 'Giao diện Hoàng Kim Industry 4.0'],
  },
];

/* =========================================================
   2. DEEP STAFF ROSTER (Lv.1 -> Lv.5 + MOOD + TRAINING)
   ========================================================= */
export interface StaffProfile {
  upgradeId: string;
  nameVi: string;
  nameZh: string;
  roleVi: string;
  sprite: string;
  baseDailySalary: number;
  trainBaseCost: number;
  perLevelBonusVi: string;
}

export const STAFF_PROFILES: StaffProfile[] = [
  { upgradeId: 'staff_material', nameVi: 'Tiểu Mỹ', nameZh: '小美 • 物料员', roleVi: 'Cấp liệu Kho → SMT', sprite: 'worker_material', baseDailySalary: 15, trainBaseCost: 140, perLevelBonusVi: '+12% tốc độ cấp liệu' },
  { upgradeId: 'staff_smt', nameVi: 'A Cường', nameZh: '阿强 • SMT技术员', roleVi: 'Vận hành & sửa chuyền SMT', sprite: 'worker_smt', baseDailySalary: 22, trainBaseCost: 180, perLevelBonusVi: '+15% tốc độ chuyền SMT' },
  { upgradeId: 'staff_qc', nameVi: 'Chị Lệ', nameZh: '丽姐 • IPQC品检', roleVi: 'Kiểm hàng & luân chuyển QC', sprite: 'worker_qc', baseDailySalary: 25, trainBaseCost: 210, perLevelBonusVi: '+12% thưởng kiểm định' },
  { upgradeId: 'staff_te', nameVi: 'A Minh', nameZh: '阿明 • TE工程师', roleVi: 'Vận hành Xưởng 2 (ASSY/TE/FQC)', sprite: 'worker_te', baseDailySalary: 32, trainBaseCost: 260, perLevelBonusVi: '+15% giá trị thành phẩm' },
  { upgradeId: 'staff_me', nameVi: 'Kỹ Sư ME', nameZh: '张工 • ME设备师', roleVi: 'Bảo dưỡng máy & chống kẹt', sprite: 'char_me', baseDailySalary: 35, trainBaseCost: 300, perLevelBonusVi: '+10% tốc độ toàn xưởng' },
  { upgradeId: 'staff_ie', nameVi: 'Kỹ Sư IE', nameZh: '李工 • IE工业师', roleVi: 'Cân bằng chuyền & tối ưu giá', sprite: 'char_ie', baseDailySalary: 38, trainBaseCost: 340, perLevelBonusVi: '+12% lợi nhuận mỗi mạch' },
  { upgradeId: 'staff_pmc', nameVi: 'Điều Độ PMC', nameZh: '陈姐 • PMC生管', roleVi: 'Điều phối đơn OEM & lịch giao', sprite: 'char_pmc', baseDailySalary: 40, trainBaseCost: 380, perLevelBonusVi: '+15% thưởng Hợp đồng' },
  { upgradeId: 'staff_oqc', nameVi: 'Chuyên Viên OQC', nameZh: '林姐 • OQC出货', roleVi: 'Kiểm định & kẹp chì Container', sprite: 'char_oqc', baseDailySalary: 45, trainBaseCost: 420, perLevelBonusVi: '+20% thưởng Container' },
];

/* =========================================================
   3. 3-ROUND VIP NEGOTIATION BATTLES (ĐÀM PHÁN 3 HIỆP)
   ========================================================= */
export interface NegotiationRound {
  clientHanzi: string;
  clientPinyin: string;
  clientVi: string;
  options: { hanzi: string; pinyin: string; vi: string; score: number; feedbackVi: string }[];
}

export interface NegotiationScenario {
  id: string;
  titleVi: string;
  clientName: string;
  clientSprite: 'client_vip' | 'char_auditor';
  baseReward: number;
  rounds: NegotiationRound[];
}

export const NEGOTIATION_SCENARIOS: NegotiationScenario[] = [
  {
    id: 'neg_5g',
    titleVi: 'Đàm Phán Đơn Lớn Bo Mạch 5G',
    clientName: 'Giám Đốc Mua Hàng Tập Đoàn 5G',
    clientSprite: 'client_vip',
    baseReward: 380,
    rounds: [
      {
        clientHanzi: '你们的5G主板报价太高了，别的工厂比你们便宜20%！',
        clientPinyin: 'Nǐmen de 5G zhǔbǎn bàojià tài gāo le, biéde gōngchǎng bǐ nǐmen piányi 20%!',
        clientVi: 'Báo giá bo mạch 5G của bên bạn cao quá, xưởng khác rẻ hơn 20% đấy!',
        options: [
          { hanzi: '我们采用全自动AOI和X-Ray检测，良率99%，长期返修成本最低！', pinyin: 'Wǒmen cǎiyòng quánzìdòng AOI hé X-Ray jiǎncè, liánglǜ 99%, chángqī fǎnxiū chéngběn zuìdī!', vi: 'Bên tôi dùng AOI & X-Ray tự động, Yield 99%, chi phí bảo hành dài hạn thấp nhất!', score: 2, feedbackVi: 'Quá thuyết phục! Khách gật gù công nhận chất lượng!' },
          { hanzi: '那我们降价5%，并赠送首件免费试产！', pinyin: 'Nà wǒmen jiàngjià 5%, bìng zèngsòng shǒujiàn miǎnfèi shìchǎn!', vi: 'Vậy bên tôi giảm 5% và tặng miễn phí lô chạy thử đầu chuyền!', score: 1, feedbackVi: 'Khách hài lòng với thiện chí giảm giá nhẹ.' },
          { hanzi: '嫌贵就去别家做吧，我们不稀罕！', pinyin: 'Xián guì jiù qù biéjiā zuò ba, wǒmen bù xīhàn!', vi: 'Chê đắt thì qua chỗ khác mà làm, chúng tôi không cần!', score: 0, feedbackVi: 'Khách nhíu mày vì thái độ quá cứng rắn!' },
        ],
      },
      {
        clientHanzi: '品质不错，但交期非常紧，七天内能出货吗？',
        clientPinyin: 'Pǐnzhì bùcuò, dàn jiāoqī fēicháng jǐn, qītiān nèi néng chūhuò ma?',
        clientVi: 'Chất lượng ổn đấy, nhưng hạn giao rất gấp, trong 7 ngày có xuất hàng được không?',
        options: [
          { hanzi: '没问题！我们已安排PMC备料并开启双班倒，保证第6天准时装柜！', pinyin: 'Méiwèntí! Wǒmen yǐ ānpái PMC bèiliào bìng kāiqǐ shuāngbāndǎo, bǎozhèng dì 6 tiān zhǔnshí zhuāngguì!', vi: 'Không vấn đề! Chúng tôi đã cho PMC chuẩn bị liệu và chạy 2 ca, đảm bảo ngày thứ 6 đóng container đúng hẹn!', score: 2, feedbackVi: 'Tuyệt đỉnh chuyên nghiệp! Khách cực kỳ tin tưởng!' },
          { hanzi: '应该可以吧，到时候再看情况。', pinyin: 'Yīnggāi kěyǐ ba, dào shíhou zài kàn qíngkuàng.', vi: 'Chắc là được, đến lúc đó rồi xem tình hình.', score: 0, feedbackVi: 'Khách lo lắng vì bạn trả lời không chắc chắn!' },
        ],
      },
      {
        clientHanzi: '如果出现客诉或者延迟交货，违约金怎么算？',
        clientPinyin: 'Rúguǒ chūxiàn kèsù huòzhě yánchí jiāohuò, wéiyuējīn zěnme suàn?',
        clientVi: 'Nếu xảy ra khiếu nại hoặc giao hàng trễ, tiền phạt hợp đồng tính thế nào?',
        options: [
          { hanzi: '我们承诺每批附带OQC全检报告，若延迟愿承担3%违约金，请放心签约！', pinyin: 'Wǒmen chéngnuò měipī fùdài OQC quánjiǎn bàogào, ruò yánchí yuàn chéngdān 3% wéiyuējīn, qǐng fàngxīn qiānyuē!', vi: 'Chúng tôi cam kết mỗi lô kèm báo cáo OQC 100%, nếu trễ chịu phạt 3%, mời ngài yên tâm ký hợp đồng!', score: 2, feedbackVi: 'CHỐT ĐƠN ĐỈNH CAO! Khách bắt tay ký ngay lập tức!' },
          { hanzi: '我们绝不赔钱，坏了自己修。', pinyin: 'Wǒmen jué bù péiqián, huài le zìjǐ xiū.', vi: 'Chúng tôi tuyệt đối không đền tiền, hỏng tự sửa.', score: 0, feedbackVi: 'Khách lắc đầu vì thiếu cam kết bảo hành!' },
        ],
      },
    ],
  },
  {
    id: 'neg_ev',
    titleVi: 'Thẩm Định Chuẩn Ô Tô Điện EV (IATF 16949)',
    clientName: 'Chuyên Gia Audit Tập Đoàn Xe Điện',
    clientSprite: 'char_auditor',
    baseReward: 520,
    rounds: [
      {
        clientHanzi: '汽车ECU关系到安全，你们怎么实现每一片板子的可追溯性？',
        clientPinyin: 'Qìchē ECU guānxì dào ānquán, nǐmen zěnme shíxiàn měi yī piàn bǎnzi de kě zhuīsùxìng?',
        clientVi: 'ECU ô tô liên quan đến an toàn, các bạn truy xuất nguồn gốc từng bản mạch thế nào?',
        options: [
          { hanzi: '每片PCB都用激光打标二维码，全程扫码录入MES系统！', pinyin: 'Měipiàn PCB dōu yòng jīguāng dǎbiāo èrwéimǎ, quánchéng sǎomǎ lùrù MES xìtǒng!', vi: 'Mỗi mạch PCB đều khắc Laser mã QR và quét lưu toàn bộ vào hệ thống MES!', score: 2, feedbackVi: 'Chuẩn IATF 16949! Chuyên gia chấm điểm tối đa!' },
          { hanzi: '我们用圆珠笔写在纸箱外面。', pinyin: 'Wǒmen yòng yuánzhūbǐ xiě zài zhǐxiāng wàimiàn.', vi: 'Chúng tôi lấy bút bi ghi bên ngoài thùng carton.', score: 0, feedbackVi: 'Chuyên gia đánh rớt mục truy xuất nguồn gốc!' },
        ],
      },
      {
        clientHanzi: '车间温湿度和防静电ESD标准怎么监控？',
        clientPinyin: 'Chējiān wēnshīdù hé fángjìngdiàn ESD biāozhǔn zěnme jiānkòng?',
        clientVi: 'Nhiệt độ độ ẩm xưởng và tiêu chuẩn chống tĩnh điện ESD giám sát ra sao?',
        options: [
          { hanzi: '入口有风淋室和ESD闸机，员工穿无尘服，系统24小时自动记录！', pinyin: 'Rùkǒu yǒu fēnglínshì hé ESD zhájī, yuángōng chuān wúchénfú, xìtǒng 24 xiǎoshí zìdòng jìlù!', vi: 'Cửa có buồng thổi bụi & cổng ESD, nhân viên mặc đồ phòng sạch, hệ thống tự ghi 24/24!', score: 2, feedbackVi: 'Xuất sắc! Điểm phòng sạch đạt 100/100!' },
          { hanzi: '天气热就开窗户吹吹风。', pinyin: 'Tiānqì rè jiù kāi chuānghu chuīchuī fēng.', vi: 'Trời nóng thì mở cửa sổ đón gió.', score: 0, feedbackVi: 'Mở cửa sổ là bụi vào hỏng hết phòng sạch!' },
        ],
      },
      {
        clientHanzi: '最后一个问题：如果产线突然发现连续3片不良品怎么办？',
        clientPinyin: 'Zuìhòu yīgè wèntí: rúguǒ chǎnxiàn tūrán fāxiàn liánxù 3 piàn bùliángpǐn zěnme bàn?',
        clientVi: 'Câu cuối cùng: Nếu dây chuyền bất ngờ phát hiện 3 mạch lỗi liên tiếp thì xử lý thế nào?',
        options: [
          { hanzi: '立刻触发安灯报警停线，隔离可疑品并召集PE/ME分析根因！', pinyin: 'Lìkè chùfā āndēng bàojǐng tíngxiàn, gélí kěyípǐn bìng zhàojí PE/ME fēnxī gēnyīn!', vi: 'Kích hoạt đèn Andon dừng chuyền ngay, cách ly lô nghi ngờ và gọi PE/ME tìm nguyên nhân gốc!', score: 2, feedbackVi: 'HOÀN HẢO! Vượt qua Audit Xe Điện EV cấp độ cao nhất!' },
          { hanzi: '先继续生产，等下班再说。', pinyin: 'Xiān jìxù shēngchǎn, děng xiàbān zàishuō.', vi: 'Cứ chạy tiếp, đợi tan ca rồi tính.', score: 0, feedbackVi: 'Vi phạm nghiêm trọng quy tắc dừng chuyền chất lượng!' },
        ],
      },
    ],
  },
];

/* =========================================================
   4. VISUAL X-RAY BGA DEFECT INSPECTION (SOI MẠCH TÌM LỖI THẬT)
   ========================================================= */
export interface XRayCase {
  id: string;
  defectSlot: 0 | 1 | 2 | 3; // Which of the 4 chips has the visual defect
  defectVisual: 'cold_solder' | 'solder_bridge' | 'tombstone' | 'misaligned';
  correctHanzi: string;
  correctPinyin: string;
  correctVi: string;
  options: { hanzi: string; pinyin: string; vi: string }[];
  rewardMoney: number;
}

export const XRAY_CASES: XRayCase[] = [
  {
    id: 'xr_1',
    defectSlot: 1,
    defectVisual: 'solder_bridge',
    correctHanzi: '连锡',
    correctPinyin: 'liánxī',
    correctVi: 'Dính thiếc / Chạm chân chip',
    options: [
      { hanzi: '连锡', pinyin: 'liánxī', vi: 'Dính thiếc / Chạm chân' },
      { hanzi: '少件', pinyin: 'shǎojiàn', vi: 'Thiếu linh kiện' },
      { hanzi: '划伤', pinyin: 'huáshāng', vi: 'Trầy xước vỏ' },
    ],
    rewardMoney: 140,
  },
  {
    id: 'xr_2',
    defectSlot: 2,
    defectVisual: 'cold_solder',
    correctHanzi: '虚焊',
    correctPinyin: 'xūhàn',
    correctVi: 'Hàn giả / Hở chân hàn',
    options: [
      { hanzi: '虚焊', pinyin: 'xūhàn', vi: 'Hàn giả / Hở chân' },
      { hanzi: '反件', pinyin: 'fǎnjiàn', vi: 'Gắn ngược cực' },
      { hanzi: '良率', pinyin: 'liánglǜ', vi: 'Tỷ lệ hàng đạt' },
    ],
    rewardMoney: 150,
  },
  {
    id: 'xr_3',
    defectSlot: 0,
    defectVisual: 'tombstone',
    correctHanzi: '立碑',
    correctPinyin: 'lìbēi',
    correctVi: 'Dựng bia linh kiện (Tombstone)',
    options: [
      { hanzi: '立碑', pinyin: 'lìbēi', vi: 'Dựng bia linh kiện' },
      { hanzi: '连锡', pinyin: 'liánxī', vi: 'Dính thiếc' },
      { hanzi: '卡板', pinyin: 'kǎbǎn', vi: 'Kẹt bản mạch' },
    ],
    rewardMoney: 160,
  },
  {
    id: 'xr_4',
    defectSlot: 3,
    defectVisual: 'misaligned',
    correctHanzi: '偏移',
    correctPinyin: 'piānyí',
    correctVi: 'Lệch vị trí chip (Misaligned)',
    options: [
      { hanzi: '偏移', pinyin: 'piānyí', vi: 'Lệch vị trí chip' },
      { hanzi: '虚焊', pinyin: 'xūhàn', vi: 'Hàn giả' },
      { hanzi: '缺料', pinyin: 'quēliào', vi: 'Thiếu vật tư' },
    ],
    rewardMoney: 165,
  },
];

/* =========================================================
   5. HR / STAFF EVENTS (NHÂN VIÊN XIN NGHỈ / ĐÒI LƯƠNG)
   ========================================================= */
export interface HrEventScenario {
  id: string;
  staffSprite: string;
  staffName: string;
  hanzi: string;
  pinyin: string;
  vi: string;
  options: {
    hanzi: string;
    pinyin: string;
    vi: string;
    moneyDelta: number;
    moodDelta: number;
    resultVi: string;
  }[];
}

export const HR_EVENTS: HrEventScenario[] = [
  {
    id: 'hr_leave',
    staffSprite: 'worker_material',
    staffName: 'Tiểu Mỹ (物料员)',
    hanzi: '主管，我今天有点感冒发烧，能不能请半天病假去医院？',
    pinyin: 'Zhǔguǎn, wǒ jīntiān yǒudiǎn gǎnmào fāshāo, néng bù néng qǐng bàntiān bìngjià qù yīyuàn?',
    vi: 'Chủ quản ơi, hôm nay em hơi cảm sốt, cho em xin nghỉ phép ốm nửa ngày đi bệnh viện được không ạ?',
    options: [
      {
        hanzi: '身体要紧！批准病假，好好休息，医药费公司报销！',
        pinyin: 'Shēntǐ yàojǐn! Pīzhǔn bìngjià, hǎohāo xiūxi, yīyàofèi gōngsī bàoxiāo!',
        vi: 'Sức khỏe là trên hết! Duyệt nghỉ ốm, nghỉ ngơi cho khỏe, công ty hỗ trợ tiền thuốc!',
        moneyDelta: -30,
        moodDelta: 20,
        resultVi: 'Cả xưởng cảm động! Tinh thần toàn đội +20% (chạy nhanh hơn hẳn)!',
      },
      {
        hanzi: '可以请假，记得把工作交接给同事再走！',
        pinyin: 'Kěyǐ qǐngjià, jìde bǎ gōngzuò jiāojiē gěi tóngshì zài zǒu!',
        vi: 'Nghỉ được nhé, nhớ bàn giao công việc cho đồng nghiệp rồi hãy về!',
        moneyDelta: 0,
        moodDelta: 10,
        resultVi: 'Xử lý chuẩn mực quản lý! Tinh thần toàn đội +10%!',
      },
      {
        hanzi: '不行，今天不准请假，继续加班！',
        pinyin: 'Bùxíng, jīntiān bùzhǔn qǐngjià, jìxù jiābān!',
        vi: 'Không được, hôm nay cấm nghỉ phép, tiếp tục tăng ca!',
        moneyDelta: 0,
        moodDelta: -18,
        resultVi: 'Nhân viên buồn bã! Tinh thần toàn đội giảm -18%!',
      },
    ],
  },
  {
    id: 'hr_raise',
    staffSprite: 'worker_smt',
    staffName: 'A Cường (SMT技术员)',
    hanzi: '厂长，我这个月修好了十几次贴片机，良率一直98%，可以发点绩效奖金吗？',
    pinyin: 'Chǎngzhǎng, wǒ zhège yuè xiūhǎo le shíjǐ cì tiēpiànjī, liánglǜ yīzhí 98%, kěyǐ fā diǎn jìxiào jiǎngjīn ma?',
    vi: 'Giám đốc ơi, tháng này em sửa hơn chục lần máy gắn chip, Yield giữ vững 98%, thưởng thêm chút KPI được không ạ?',
    options: [
      {
        hanzi: '干得漂亮！马上发60元绩效奖金，继续保持！',
        pinyin: 'Gànde piàoliang! Mǎshàng fā 60 yuán jìxiào jiǎngjīn, jìxù bǎochí!',
        vi: 'Làm tốt lắm! Thưởng ngay 60¥ tiền KPI, tiếp tục phát huy nhé!',
        moneyDelta: -60,
        moodDelta: 25,
        resultVi: 'A Cường cực kỳ hưng phấn! Tinh thần toàn đội +25%!',
      },
      {
        hanzi: '辛苦了！今晚请全组喝奶茶，月底一起评优秀员工！',
        pinyin: 'Xīnkǔ le! Jīnwǎn qǐng quánzǔ hē nǎichá, yuèdǐ yīqǐ píng yōuxiù yuángōng!',
        vi: 'Vất vả rồi! Tối nay sếp mời cả tổ uống trà sữa, cuối tháng xét nhân viên xuất sắc nhé!',
        moneyDelta: -25,
        moodDelta: 14,
        resultVi: 'Mọi người vui vẻ! Tinh thần toàn đội +14%!',
      },
    ],
  },
];

/* =========================================================
   6. SENTENCE BUILDER EXERCISES (GHÉP CÂU GIAO TIẾP THỰC CHIẾN)
   ========================================================= */
export interface SentenceBuilderItem {
  id: string;
  hsk: number;
  topicVi: string;
  vi: string;
  pinyin: string;
  correctTokens: string[];
  fullHanzi: string;
}

export const SENTENCE_BUILDERS: SentenceBuilderItem[] = [
  { id: 'sb_1', hsk: 1, topicVi: 'Vào ca', vi: 'Tôi đi làm đúng giờ mỗi ngày.', pinyin: 'Wǒ měitiān ànshí shàngbān.', correctTokens: ['我', '每天', '按时', '上班'], fullHanzi: '我每天按时上班' },
  { id: 'sb_2', hsk: 1, topicVi: 'Căng-tin', vi: 'Cô ơi cho tôi một phần cơm và thịt kho.', pinyin: 'Āyí, gěi wǒ yīfèn mǐfàn hé hóngshāoròu.', correctTokens: ['阿姨', '给我', '一份', '米饭和红烧肉'], fullHanzi: '阿姨给我一份米饭和红烧肉' },
  { id: 'sb_3', hsk: 2, topicVi: 'Chuyền SMT', vi: 'Máy gắn chip thiếu linh kiện rồi, mau đi lấy Feeder!', pinyin: 'Tiēpiànjī quēliào le, kuài qù ná fēidá!', correctTokens: ['贴片机', '缺料了', '快去', '拿飞达'], fullHanzi: '贴片机缺料了快去拿飞达' },
  { id: 'sb_4', hsk: 2, topicVi: 'Kiểm hàng QC', vi: 'Bản mạch này bị lỗi hàn giả, bỏ vào thùng đỏ!', pinyin: 'Zhè piàn bǎnzi xūhàn le, fàng jìn hóngxiāng!', correctTokens: ['这片板子', '虚焊了', '放进', '红箱'], fullHanzi: '这片板子虚焊了放进红箱' },
  { id: 'sb_5', hsk: 2, topicVi: 'Tăng ca', vi: 'Tối nay tôi có thể tăng ca hai tiếng.', pinyin: 'Jīnwǎn wǒ kěyǐ jiābān liǎng gè xiǎoshí.', correctTokens: ['今晚', '我可以', '加班', '两个小时'], fullHanzi: '今晚我可以加班两个小时' },
  { id: 'sb_6', hsk: 3, topicVi: 'Đổi mã hàng', vi: 'Thay lưới thép trước, làm hàng đầu chuyền xong mới bật máy.', pinyin: 'Xiān huàn gāngwǎng, zuòhǎo shǒujiàn zài kāijī.', correctTokens: ['先换', '钢网', '做好首件', '再开机'], fullHanzi: '先换钢网做好首件再开机' },
  { id: 'sb_7', hsk: 3, topicVi: 'Báo cáo Sếp', vi: 'Báo cáo Giám đốc, hôm nay tỷ lệ đạt là 98%.', pinyin: 'Bàogào chàngzhǎng, jīntiān liánglǜ shì 98%.', correctTokens: ['报告厂长', '今天', '良率是', '98%'], fullHanzi: '报告厂长今天良率是98%' },
  { id: 'sb_8', hsk: 3, topicVi: 'Kỹ thuật TE', vi: 'Kim đo đồ gá bị lỏng, tôi hiệu chuẩn ngay lập tức.', pinyin: 'Zhìjù tànzhēn sōng le, wǒ mǎshàng jiàozhǔn.', correctTokens: ['治具探针', '松了', '我马上', '校准'], fullHanzi: '治具探针松了我马上校准' },
  { id: 'sb_9', hsk: 3, topicVi: 'Xuất Container', vi: 'Báo cáo OQC đã đạt, mời kẹp chì cho xe xuất bến!', pinyin: 'OQC bàogào yǐ hégé, qǐng dǎ fēngtiáo fāchē!', correctTokens: ['OQC报告', '已合格', '请打封条', '发车'], fullHanzi: 'OQC报告已合格请打封条发车' },
  { id: 'sb_10', hsk: 4, topicVi: 'Đàm phán OEM', vi: 'Chúng tôi đảm bảo chất lượng cao nhất và giao đúng hạn!', pinyin: 'Wǒmen bǎozhèng zuìgāo pǐnzhì hé zhǔnshí jiāohuò!', correctTokens: ['我们保证', '最高品质', '和', '准时交货'], fullHanzi: '我们保证最高品质和准时交货' },
  { id: 'sb_11', hsk: 2, topicVi: 'Đời sống TQ', vi: 'Xin hỏi gần ký túc xá có siêu thị không?', pinyin: 'Qǐngwèn sùshè fùjìn yǒu chāoshì ma?', correctTokens: ['请问', '宿舍附近', '有', '超市吗'], fullHanzi: '请问宿舍附近有超市吗' },
  { id: 'sb_12', hsk: 2, topicVi: 'Đời sống TQ', vi: 'Cái này bao nhiêu tiền, có thể quét mã WeChat không?', pinyin: 'Zhège duōshǎo qián, kěyǐ wēixìn sǎomǎ ma?', correctTokens: ['这个', '多少钱', '可以', '微信扫码吗'], fullHanzi: '这个多少钱可以微信扫码吗' },
];

/* =========================================================
   7. SOP & LONG DIALOGUE COMPREHENSION (ĐỌC HIỂU SOP & HỘI THOẠI)
   ========================================================= */
export interface SopDialogueQuest {
  id: string;
  hsk: number;
  titleVi: string;
  lines: { speaker: string; hanzi: string; pinyin: string; vi: string }[];
  questionVi: string;
  options: { textVi: string; correct: boolean }[];
}

export const SOP_DIALOGUE_QUESTS: SopDialogueQuest[] = [
  {
    id: 'sop_1',
    hsk: 2,
    titleVi: 'Bảng Quy Định Phòng Sạch (无尘车间SOP)',
    lines: [
      { speaker: 'SOP 1', hanzi: '进入SMT车间前，必须穿好无尘服和静电鞋。', pinyin: 'Jìnrù SMT chējiān qián, bìxū chuānhǎo wúchénfú hé jìngdiànxié.', vi: 'Trước khi vào xưởng SMT, bắt buộc mặc đồ phòng sạch và giày tĩnh điện.' },
      { speaker: 'SOP 2', hanzi: '通过风淋室吹尘15秒，严禁带手机和零食进车间。', pinyin: 'Tōngguò fēnglínshì chuīchén 15 miǎo, yánjìn dài shǒujī hé língshí jìn chējiān.', vi: 'Đi qua buồng thổi bụi 15 giây, nghiêm cấm mang điện thoại và đồ ăn vặt vào xưởng.' },
    ],
    questionVi: 'Theo bảng SOP trên, điều nào bị NGHIÊM CẤM khi vào xưởng SMT?',
    options: [
      { textVi: 'Mang điện thoại và đồ ăn vặt vào xưởng', correct: true },
      { textVi: 'Đi qua buồng thổi bụi 15 giây', correct: false },
      { textVi: 'Mặc đồ phòng sạch và giày tĩnh điện', correct: false },
    ],
  },
  {
    id: 'sop_2',
    hsk: 3,
    titleVi: 'Hội Thoại Giao Ca Đêm (夜班交接记录)',
    lines: [
      { speaker: 'Ca Ngày (白班)', hanzi: '一号线今天已经生产了320片蓝牙主板，良率97%。', pinyin: 'Yī hào xiàn jīntiān yǐjīng shēngchǎn le 320 piàn lányá zhǔbǎn, liánglǜ 97%.', vi: 'Line 1 hôm nay đã làm được 320 mạch Bluetooth, tỷ lệ đạt 97%.' },
      { speaker: 'Ca Đêm (夜班)', hanzi: '明白了！机器有什么异常需要注意吗？', pinyin: 'Míngbai le! Jīqì yǒu shénme yìcháng xūyào zhùyì ma?', vi: 'Rõ rồi! Máy móc có bất thường gì cần chú ý không?' },
      { speaker: 'Ca Ngày (白班)', hanzi: '贴片机3号飞达有点抛料，夜班记得换一个新飞达。', pinyin: 'Tiēpiànjī 3 hào fēidá yǒudiǎn pāoliào, yèbān jìde huàn yīgè xīn fēidá.', vi: 'Feeder số 3 máy gắn chip hơi bị văng linh kiện, ca đêm nhớ thay Feeder mới nhé.' },
    ],
    questionVi: 'Nhân viên ca đêm cần làm việc gì đặc biệt khi nhận ca?',
    options: [
      { textVi: 'Thay Feeder số 3 mới vì bị văng linh kiện (抛料)', correct: true },
      { textVi: 'Tắt máy đi ngủ vì đã đủ 320 mạch', correct: false },
      { textVi: 'Hủy bỏ toàn bộ 320 mạch Bluetooth', correct: false },
    ],
  },
  {
    id: 'sop_3',
    hsk: 4,
    titleVi: 'Email Khiếu Nại & Báo Cáo 8D (客诉处理)',
    lines: [
      { speaker: 'Khách OEM', hanzi: '我们在你们上周发的货里发现了5片BGA虚焊。', pinyin: 'Wǒmen zài nǐmen shàngzhōu fā de huò lǐ fāxiàn le 5 piàn BGA xūhàn.', vi: 'Chúng tôi phát hiện 5 mạch bị hàn giả BGA trong lô hàng tuần trước.' },
      { speaker: 'Chủ Quản', hanzi: '非常抱歉！我们已用X-Ray复检库存，并将在24小时内提交8D改善报告。', pinyin: 'Fēicháng bàoqiàn! Wǒmen yǐ yòng X-Ray fùjiǎn kùcún, bìng jiāng zài 24 xiǎoshí nèi tíjiāo 8D gǎishàn bàogào.', vi: 'Vô cùng xin lỗi! Chúng tôi đã dùng X-Ray kiểm lại tồn kho và sẽ nộp báo cáo cải tiến 8D trong 24 giờ.' },
    ],
    questionVi: 'Chủ quản cam kết nộp báo cáo cải tiến 8D trong bao lâu?',
    options: [
      { textVi: 'Trong vòng 24 giờ', correct: true },
      { textVi: 'Trong vòng 1 tháng', correct: false },
      { textVi: 'Không cần nộp báo cáo', correct: false },
    ],
  },
  {
    id: 'sop_4',
    hsk: 2,
    titleVi: 'Đời Sống Trung Quốc: Đi Khám Bệnh & Mua Thuốc',
    lines: [
      { speaker: 'Bác sĩ (医生)', hanzi: '你哪里不舒服？发烧几天了？', pinyin: 'Nǐ nǎlǐ bù shūfu? Fāshāo jǐ tiān le?', vi: 'Bạn khó chịu ở đâu? Bị sốt mấy ngày rồi?' },
      { speaker: 'Công nhân', hanzi: '我嗓子痛，有点咳嗽，昨天晚上开始发烧。', pinyin: 'Wǒ sǎngzi tòng, yǒudiǎn késou, zuótiān wǎnshang kāishǐ fāshāo.', vi: 'Tôi đau họng, hơi ho, tối qua bắt đầu sốt ạ.' },
      { speaker: 'Bác sĩ (医生)', hanzi: '给你开感冒药，每天饭后吃三次，多喝温水！', pinyin: 'Gěi nǐ kāi gǎnmàoyào, měitiān fànhòu chī sāncì, duō hē wēnshuǐ!', vi: 'Kê thuốc cảm cho bạn, mỗi ngày uống 3 lần sau ăn, uống nhiều nước ấm nhé!' },
    ],
    questionVi: 'Bác sĩ dặn uống thuốc như thế nào?',
    options: [
      { textVi: 'Mỗi ngày uống 3 lần sau khi ăn + uống nhiều nước ấm', correct: true },
      { textVi: 'Uống 1 lần trước khi đi ngủ với nước đá', correct: false },
      { textVi: 'Không cần uống thuốc', correct: false },
    ],
  },
];

/* =========================================================
   8. 60+ EXTRA REAL-LIFE & ADVANCED CHINESE VOCAB (TỔNG ~140+ TỪ)
   ========================================================= */
export const ACADEMY_EXTRA_VOCAB: FactoryVocabItem[] = [
  // Daily China Life (Đi làm & sinh sống tại TQ)
  { id: 'v_saoma', hanzi: '扫码支付', pinyin: 'sǎomǎ zhīfù', meaningVi: 'Quét mã thanh toán (WeChat/Alipay)', category: 'basic', hskLevel: 2, icon: '📱' },
  { id: 'v_kuaidi', hanzi: '快递', pinyin: 'kuàidì', meaningVi: 'Chuyển phát nhanh / Ship hàng', category: 'basic', hskLevel: 2, icon: '📦' },
  { id: 'v_waimai', hanzi: '外卖', pinyin: 'wàimài', meaningVi: 'Đồ ăn đặt ship', category: 'basic', hskLevel: 2, icon: '🛵' },
  { id: 'v_chaoshi', hanzi: '超市', pinyin: 'chāoshì', meaningVi: 'Siêu thị', category: 'basic', hskLevel: 1, icon: '🛒' },
  { id: 'v_yiyuan', hanzi: '医院', pinyin: 'yīyuàn', meaningVi: 'Bệnh viện', category: 'basic', hskLevel: 1, icon: '🏥' },
  { id: 'v_yinhang', hanzi: '银行卡', pinyin: 'yínhángkǎ', meaningVi: 'Thẻ ngân hàng (nhận lương)', category: 'basic', hskLevel: 2, icon: '💳' },
  { id: 'v_ditie', hanzi: '地铁', pinyin: 'dìtiě', meaningVi: 'Tàu điện ngầm', category: 'basic', hskLevel: 2, icon: '🚇' },
  { id: 'v_zufang', hanzi: '租房', pinyin: 'zūfáng', meaningVi: 'Thuê phòng trọ', category: 'basic', hskLevel: 2, icon: '🏠' },
  { id: 'v_bingjia', hanzi: '病假', pinyin: 'bìngjià', meaningVi: 'Nghỉ phép ốm', category: 'basic', hskLevel: 2, icon: '🤒' },
  { id: 'v_quanqin', hanzi: '全勤奖', pinyin: 'quánqínjiǎng', meaningVi: 'Thưởng chuyên cần (đi làm đủ)', category: 'basic', hskLevel: 3, icon: '🏅' },
  { id: 'v_jiaoxin', hanzi: '加薪', pinyin: 'jiāxīn', meaningVi: 'Tăng lương', category: 'mgmt', hskLevel: 3, icon: '📈' },
  { id: 'v_jiaojie', hanzi: '交接班', pinyin: 'jiāojiēbān', meaningVi: 'Bàn giao ca làm việc', category: 'mgmt', hskLevel: 3, icon: '🤝' },
  // Advanced SMT / Industry 4.0
  { id: 'v_pianyi', hanzi: '偏移', pinyin: 'piānyí', meaningVi: 'Lệch vị trí linh kiện', category: 'qc', hskLevel: 3, icon: '📐' },
  { id: 'v_xizui', hanzi: '吸嘴', pinyin: 'xīzuǐ', meaningVi: 'Đầu hút Nozzle máy SMT', category: 'smt', hskLevel: 3, icon: '🔩' },
  { id: 'v_fenglins', hanzi: '风淋室', pinyin: 'fēnglínshì', meaningVi: 'Buồng thổi bụi Air Shower', category: 'smt', hskLevel: 3, icon: '💨' },
  { id: 'v_jiguang', hanzi: '激光打标', pinyin: 'jīguāng dǎbiāo', meaningVi: 'Khắc mã Laser QR', category: 'smt', hskLevel: 4, icon: '⚡' },
  { id: 'v_bofenghan', hanzi: '波峰焊', pinyin: 'bōfēnghàn', meaningVi: 'Lò hàn sóng DIP', category: 'smt', hskLevel: 4, icon: '🌊' },
  { id: 'v_laohua', hanzi: '老化测试', pinyin: 'lǎohuà cèshì', meaningVi: 'Test lão hóa (Aging / Burn-in)', category: 'te_pe', hskLevel: 4, icon: '🔋' },
  { id: 'v_shepin', hanzi: '射频测试', pinyin: 'shèpín cèshì', meaningVi: 'Test sóng vô tuyến RF 5G', category: 'te_pe', hskLevel: 4, icon: '📡' },
  { id: 'v_zhuisu', hanzi: '可追溯性', pinyin: 'kě zhuīsùxìng', meaningVi: 'Khả năng truy xuất nguồn gốc', category: 'te_pe', hskLevel: 4, icon: '🔎' },
  // Export & Customs
  { id: 'v_jizhuangx', hanzi: '集装箱', pinyin: 'jízhuāngxiāng', meaningVi: 'Thùng Container xuất khẩu', category: 'contract', hskLevel: 3, icon: '🚚' },
  { id: 'v_baoguan', hanzi: '报关', pinyin: 'bàoguān', meaningVi: 'Khai báo hải quan', category: 'contract', hskLevel: 4, icon: '🛃' },
  { id: 'v_fengtiao', hanzi: '封条', pinyin: 'fēngtiáo', meaningVi: 'Chì niêm phong Container', category: 'contract', hskLevel: 4, icon: '🔒' },
  { id: 'v_fangxing', hanzi: '放行', pinyin: 'fàngxíng', meaningVi: 'Cho thông quan / Mở cổng xuất', category: 'contract', hskLevel: 3, icon: '✅' },
  { id: 'v_baojia', hanzi: '报价', pinyin: 'bàojià', meaningVi: 'Báo giá sản phẩm', category: 'contract', hskLevel: 3, icon: '💲' },
  { id: 'v_chengben', hanzi: '成本', pinyin: 'chéngběn', meaningVi: 'Chi phí giá thành', category: 'contract', hskLevel: 3, icon: '📊' },
  { id: 'v_gonying', hanzi: '合作共赢', pinyin: 'hézuò gòngyíng', meaningVi: 'Hợp tác cùng thắng (Win-Win)', category: 'contract', hskLevel: 4, icon: '🏆' },
  { id: 'v_8d', hanzi: '8D改善报告', pinyin: '8D gǎishàn bàogào', meaningVi: 'Báo cáo khắc phục lỗi 8D', category: 'qc', hskLevel: 4, icon: '📑' },
];
