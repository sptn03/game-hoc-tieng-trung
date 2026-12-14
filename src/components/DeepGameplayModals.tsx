import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Volume2,
  CheckCircle2,
  Lock,
  Sparkles,
  Heart,
  TrendingUp,
  GraduationCap,
  RotateCcw,
  Building2,
  Users,
  Handshake,
  ScanSearch,
} from 'lucide-react';
import {
  ACADEMY_EXTRA_VOCAB,
  FACTORY_BRANCHES,
  FactoryBranch,
  HrEventScenario,
  NegotiationScenario,
  SENTENCE_BUILDERS,
  SOP_DIALOGUE_QUESTS,
  STAFF_PROFILES,
  XRayCase,
} from '../data/deepSystemsData';
import { FACTORY_VOCAB } from '../data/factoryCurriculum';
import { StageUpgrade } from '../types/factory';
import { speakChinese } from '../utils/speech';

/* =========================================================
   1. 3-FACTORY BRANCH SWITCHER (3 BẢN ĐỒ NHÀ MÁY)
   ========================================================= */
interface FactorySwitcherModalProps {
  currentTier: 1 | 2 | 3;
  unlockedTiers: number[];
  money: number;
  rankLevel: number;
  onUnlockAndSwitch: (branch: FactoryBranch) => void;
  onSwitch: (tier: 1 | 2 | 3) => void;
  onClose: () => void;
}

export const FactorySwitcherModal: React.FC<FactorySwitcherModalProps> = ({
  currentTier,
  unlockedTiers,
  money,
  rankLevel,
  onUnlockAndSwitch,
  onSwitch,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl border-2 border-sky-300 bg-[#f8fbfc] text-slate-800 p-6 shadow-2xl animate-pop">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Building2 className="w-6 h-6 text-sky-600" />
            <div>
              <h2 className="text-lg font-black text-slate-900">🏭 Bản Đồ 3 Chi Nhánh Nhà Máy (工厂扩建)</h2>
              <p className="text-xs text-slate-500">Mở rộng quy mô từ Xưởng SMT → Nhà Máy 5G/Drone → Siêu Nhà Máy Xe Điện EV!</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="p-2 rounded-xl hover:bg-slate-200 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {FACTORY_BRANCHES.map((b) => {
            const isUnlocked = unlockedTiers.includes(b.tier);
            const isCurrent = currentTier === b.tier;
            const rankOk = rankLevel >= b.minRank;
            const canAfford = money >= b.unlockCost;
            return (
              <div
                key={b.tier}
                className={`p-4 rounded-2xl border-2 transition ${
                  isCurrent
                    ? 'bg-sky-50 border-sky-500 shadow-md'
                    : isUnlocked
                    ? 'bg-white border-emerald-300'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{b.badgeIcon}</span>
                      <span className="font-black text-slate-900">{b.nameVi}</span>
                      {isCurrent && (
                        <span className="px-2 py-0.5 rounded-full bg-sky-600 text-white text-[10px] font-black">
                          ĐANG VẬN HÀNH
                        </span>
                      )}
                    </div>
                    <div className="font-hanzi text-xs font-bold text-sky-700 mt-0.5">{b.nameZh}</div>
                    <p className="text-xs text-slate-600 mt-1">{b.subtitleVi}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {b.perks.map((p, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-[10px] font-bold text-slate-700">
                          ✨ {p}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="shrink-0">
                    {isCurrent ? (
                      <span className="px-4 py-2 rounded-xl bg-sky-100 text-sky-800 text-xs font-black inline-block">
                        ✅ Đang ở đây
                      </span>
                    ) : isUnlocked ? (
                      <button
                        type="button"
                        onClick={() => onSwitch(b.tier)}
                        className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 border-b-3 border-emerald-700 text-white text-xs font-black cursor-pointer"
                      >
                        Chuyển sang xưởng này →
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={!rankOk || !canAfford}
                        onClick={() => onUnlockAndSwitch(b)}
                        className={`px-4 py-2.5 rounded-xl text-xs font-black inline-flex items-center gap-1.5 ${
                          rankOk && canAfford
                            ? 'bg-amber-500 hover:bg-amber-600 border-b-3 border-amber-700 text-white cursor-pointer'
                            : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        {!rankOk ? <Lock className="w-3.5 h-3.5" /> : null}
                        {!rankOk ? `Cần Rank ${b.minRank}` : `Mở khóa (${b.unlockCost}¥)`}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   2. DEEP STAFF MANAGEMENT & TRAINING (QUẢN LÝ NHÂN SỰ LV.1->5)
   ========================================================= */
interface StaffManagementModalProps {
  upgrades: StageUpgrade[];
  staffLevels: Record<string, number>;
  teamMood: number;
  money: number;
  onTrainStaff: (upgradeId: string, cost: number) => void;
  onBoostMood: () => void;
  onOpenHire: () => void;
  onClose: () => void;
}

export const StaffManagementModal: React.FC<StaffManagementModalProps> = ({
  upgrades,
  staffLevels,
  teamMood,
  money,
  onTrainStaff,
  onBoostMood,
  onOpenHire,
  onClose,
}) => {
  const hiredIds = new Set(upgrades.filter((u) => u.purchased).map((u) => u.id));
  const hiredProfiles = STAFF_PROFILES.filter((p) => hiredIds.has(p.upgradeId));

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl border-2 border-emerald-300 bg-[#f8fbfc] text-slate-800 p-6 shadow-2xl animate-pop">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Users className="w-6 h-6 text-emerald-600" />
            <div>
              <h2 className="text-lg font-black text-slate-900">👥 Quản Lý & Đào Tạo Đội Ngũ (团队培训 Lv.1→5)</h2>
              <p className="text-xs text-slate-500">Nâng cấp tay nghề nhân viên & giữ tinh thần cao để tăng mạnh tốc độ + doanh thu!</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="p-2 rounded-xl hover:bg-slate-200 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Team Mood Bar */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-sky-50 border-2 border-emerald-200 mb-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex-1 w-full">
            <div className="flex items-center justify-between text-xs font-black text-slate-800 mb-1">
              <span className="inline-flex items-center gap-1">
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> Tinh Thần Toàn Xưởng (士气): {teamMood}%
              </span>
              <span className="text-emerald-700">
                {teamMood >= 80 ? '🔥 Hưng phấn (+20% tốc độ)' : teamMood >= 50 ? '😊 Ổn định' : '😓 Mệt mỏi (-15% tốc độ)'}
              </span>
            </div>
            <div className="w-full h-2.5 bg-white rounded-full overflow-hidden border border-emerald-200">
              <div
                className={`h-full transition-all ${teamMood >= 75 ? 'bg-emerald-500' : teamMood >= 45 ? 'bg-amber-400' : 'bg-rose-500'}`}
                style={{ width: `${Math.max(5, Math.min(100, teamMood))}%` }}
              />
            </div>
          </div>
          <button
            type="button"
            disabled={money < 40 || teamMood >= 100}
            onClick={onBoostMood}
            className={`px-3.5 py-2 rounded-xl text-xs font-black shrink-0 ${
              money >= 40 && teamMood < 100
                ? 'bg-orange-500 hover:bg-orange-600 border-b-3 border-orange-700 text-white cursor-pointer'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            🧋 Mời Trà Sữa (+20% Mood • 40¥)
          </button>
        </div>

        {hiredProfiles.length === 0 ? (
          <div className="py-10 text-center rounded-2xl bg-white border border-dashed border-slate-300">
            <p className="text-sm font-bold text-slate-600 mb-3">Bạn chưa tuyển nhân sự nào!</p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenHire();
              }}
              className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-black cursor-pointer"
            >
              Mở Bảng Tuyển Dụng Nhân Sự →
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {hiredProfiles.map((sp) => {
              const lv = staffLevels[sp.upgradeId] || 1;
              const isMax = lv >= 5;
              const cost = sp.trainBaseCost * lv;
              return (
                <div key={sp.upgradeId} className="p-3.5 rounded-2xl bg-white border-2 border-slate-200 flex items-center gap-3 shadow-sm">
                  <div className="w-16 h-16 rounded-2xl bg-sky-50 border border-sky-200 overflow-hidden shrink-0 flex items-start justify-center pt-1">
                    <img src={`/sprites/factory/${sp.sprite}.png`} alt={sp.nameVi} className="w-[82%] h-auto object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-black text-sm text-slate-900 truncate">{sp.nameVi}</span>
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-black">
                        Lv.{lv}/5
                      </span>
                    </div>
                    <div className="font-hanzi text-[11px] font-bold text-sky-700">{sp.nameZh}</div>
                    <div className="text-[11px] text-emerald-700 font-bold mt-0.5">
                      <TrendingUp className="w-3 h-3 inline mr-0.5" />
                      {sp.perLevelBonusVi}
                    </div>
                    <button
                      type="button"
                      disabled={isMax || money < cost}
                      onClick={() => onTrainStaff(sp.upgradeId, cost)}
                      className={`mt-2 w-full py-1.5 rounded-xl text-[11px] font-black ${
                        isMax
                          ? 'bg-emerald-100 text-emerald-800 cursor-default'
                          : money >= cost
                          ? 'bg-sky-600 hover:bg-sky-700 text-white cursor-pointer'
                          : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      {isMax ? '⭐ Đã Max Lv.5' : `Đào tạo lên Lv.${lv + 1} (${cost}¥)`}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   3. 3-ROUND VIP NEGOTIATION BATTLE (ĐÀM PHÁN 3 HIỆP)
   ========================================================= */
interface NegotiationBattleModalProps {
  scenario: NegotiationScenario;
  onFinish: (totalScore: number, rewardMoney: number) => void;
  onClose: () => void;
}

export const NegotiationBattleModal: React.FC<NegotiationBattleModalProps> = ({
  scenario,
  onFinish,
  onClose,
}) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showVi, setShowVi] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const round = scenario.rounds[roundIdx];

  useEffect(() => {
    if (round) speakChinese(round.clientHanzi, 0.86);
  }, [round]);

  const handlePick = (opt: (typeof round.options)[number]) => {
    if (feedback) return;
    speakChinese(opt.hanzi, 0.9);
    const nextScore = score + opt.score;
    setScore(nextScore);
    setFeedback(opt.feedbackVi);

    setTimeout(() => {
      setFeedback(null);
      setShowVi(false);
      if (roundIdx + 1 < scenario.rounds.length) {
        setRoundIdx(roundIdx + 1);
      } else {
        const reward = Math.round(scenario.baseReward * (0.4 + (nextScore / 6) * 1.1));
        onFinish(nextScore, reward);
      }
    }, 1100);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-xl rounded-3xl border-3 border-amber-400 bg-gradient-to-b from-[#fffdf5] to-white text-slate-800 p-6 shadow-2xl animate-pop">
        <div className="flex items-center justify-between mb-3">
          <span className="px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-black inline-flex items-center gap-1.5">
            <Handshake className="w-4 h-4" /> Đàm Phán VIP • Hiệp {roundIdx + 1}/{scenario.rounds.length}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-amber-800">Điểm tin cậy: {score}/6</span>
            <button type="button" onClick={onClose} className="p-1 rounded-lg hover:bg-amber-100 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="text-sm font-black text-slate-900 mb-3">{scenario.titleVi}</div>

        <div className="flex items-start gap-4 mb-4">
          <div className="w-20 h-20 rounded-2xl bg-amber-50 border-2 border-amber-300 overflow-hidden shrink-0 flex items-start justify-center pt-1">
            <img src={`/sprites/factory/${scenario.clientSprite}.png`} alt={scenario.clientName} className="w-[82%] h-auto object-contain" />
          </div>
          <div className="flex-1 rounded-2xl bg-white border border-amber-200 p-3.5 shadow-sm">
            <div className="text-xs font-black text-amber-700 mb-1">{scenario.clientName}:</div>
            <div className="font-hanzi text-base font-black text-slate-900">{round.clientHanzi}</div>
            <div className="text-xs font-semibold text-sky-700 mt-1">{round.clientPinyin}</div>
            {showVi && <div className="text-xs font-bold text-emerald-700 mt-1.5 pt-1.5 border-t border-slate-100">{round.clientVi}</div>}
            <div className="flex items-center gap-2 mt-2">
              <button
                type="button"
                onClick={() => speakChinese(round.clientHanzi, 0.8)}
                className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Nghe lại
              </button>
              <button
                type="button"
                onClick={() => setShowVi((v) => !v)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                {showVi ? 'Ẩn dịch' : 'Xem dịch'}
              </button>
            </div>
          </div>
        </div>

        {feedback ? (
          <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-400 text-emerald-900 text-sm font-black text-center">
            ✨ {feedback}
          </div>
        ) : (
          <div className="space-y-2.5">
            {round.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handlePick(opt)}
                className="w-full p-3.5 rounded-2xl bg-white hover:bg-amber-50 border-2 border-slate-200 hover:border-amber-400 text-left transition cursor-pointer shadow-sm"
              >
                <div className="font-hanzi text-sm sm:text-base font-black text-slate-900">{opt.hanzi}</div>
                <div className="text-xs font-semibold text-amber-700">{opt.pinyin}</div>
                <div className="text-xs text-slate-500 mt-0.5">{opt.vi}</div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   4. VISUAL X-RAY BGA DEFECT INSPECTION (SOI MẠCH TÌM LỖI THẬT)
   ========================================================= */
interface XRayInspectionModalProps {
  xrayCase: XRayCase;
  onSuccess: (rewardMoney: number) => void;
  onClose: () => void;
}

export const XRayInspectionModal: React.FC<XRayInspectionModalProps> = ({
  xrayCase,
  onSuccess,
  onClose,
}) => {
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [wrongMsg, setWrongMsg] = useState('');
  const [done, setDone] = useState(false);

  const chipLabels = ['IC-U1 (CPU)', 'IC-U2 (RF 5G)', 'IC-U3 (Power)', 'IC-U4 (Memory)'];

  const handleSlotClick = (slot: number) => {
    if (slot === xrayCase.defectSlot) {
      setSelectedSlot(slot);
      setWrongMsg('');
    } else {
      setWrongMsg('Chip này mối hàn đẹp (良品)! Hãy nhìn kỹ 3 chip còn lại để tìm chân lỗi!');
    }
  };

  const handlePickTerm = (hanzi: string) => {
    speakChinese(hanzi, 0.85);
    if (hanzi === xrayCase.correctHanzi) {
      setDone(true);
      setWrongMsg('');
      setTimeout(() => onSuccess(xrayCase.rewardMoney), 750);
    } else {
      setWrongMsg('Sai thuật ngữ lỗi rồi! Xem kỹ hình ảnh X-Ray rồi chọn lại nhé.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-xl rounded-3xl border-3 border-cyan-400 bg-slate-950 text-cyan-50 p-6 shadow-2xl animate-pop">
        <div className="flex items-center justify-between mb-3">
          <span className="px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-xs font-black inline-flex items-center gap-1.5">
            <ScanSearch className="w-4 h-4" /> ☢️ Soi X-Ray BGA Thực Chiến (X-Ray透视检测)
          </span>
          <button type="button" onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-cyan-200 mb-3">
          {selectedSlot === null
            ? 'Bước 1: Quan sát 4 khu vực chip trên màn hình X-Ray và BẤM VÀO CHIP CÓ LỖI!'
            : 'Bước 2: Đã khoanh vùng chip lỗi! Hãy gọi ĐÚNG tên lỗi bằng tiếng Trung:'}
        </p>

        {/* Simulated X-Ray PCB Grid */}
        <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-900 border-2 border-cyan-500/40 mb-4">
          {[0, 1, 2, 3].map((slot) => {
            const isDefect = slot === xrayCase.defectSlot;
            const isPicked = selectedSlot === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => handleSlotClick(slot)}
                className={`p-3 rounded-xl border-2 text-left transition cursor-pointer relative ${
                  isPicked
                    ? 'bg-rose-950/80 border-rose-400 ring-2 ring-rose-400'
                    : 'bg-slate-950 hover:bg-slate-800 border-cyan-700/60'
                }`}
              >
                <div className="text-[11px] font-mono font-bold text-cyan-300 mb-2">{chipLabels[slot]}</div>
                {/* BGA Solder Ball Visual Grid */}
                <div className="grid grid-cols-4 gap-1.5 w-24 mx-auto my-1">
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((ball) => {
                    let cls = 'w-3.5 h-3.5 rounded-full bg-cyan-300 shadow-[0_0_6px_#22d3ee]';
                    if (isDefect && xrayCase.defectVisual === 'solder_bridge' && (ball === 1 || ball === 2)) {
                      cls = 'w-5 h-3.5 rounded-full bg-rose-400 shadow-[0_0_8px_#fb7185]';
                    } else if (isDefect && xrayCase.defectVisual === 'cold_solder' && ball === 5) {
                      cls = 'w-3.5 h-3.5 rounded-full border-2 border-dashed border-rose-400 bg-transparent';
                    } else if (isDefect && xrayCase.defectVisual === 'tombstone' && ball === 2) {
                      cls = 'w-2 h-5 -mt-1.5 rounded bg-amber-400 shadow-[0_0_8px_#fbbf24]';
                    } else if (isDefect && xrayCase.defectVisual === 'misaligned' && (ball === 4 || ball === 5)) {
                      cls = 'w-3.5 h-3.5 translate-x-2 -translate-y-1 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]';
                    }
                    return <div key={ball} className={cls} />;
                  })}
                </div>
                <div className="text-[10px] text-center text-slate-400 mt-2">
                  {isPicked ? '🎯 ĐÃ PHÁT HIỆN LỖI!' : 'Bấm kiểm tra'}
                </div>
              </button>
            );
          })}
        </div>

        {done ? (
          <div className="py-3 text-center text-emerald-400 font-black">
            ✅ Chuẩn xác: {xrayCase.correctHanzi} ({xrayCase.correctPinyin} — {xrayCase.correctVi})! +{xrayCase.rewardMoney}¥!
          </div>
        ) : selectedSlot !== null ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {xrayCase.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handlePickTerm(opt.hanzi)}
                className="p-3 rounded-xl bg-slate-900 hover:bg-cyan-900/50 border-2 border-cyan-500/50 text-center cursor-pointer transition"
              >
                <div className="font-hanzi text-lg font-black text-white">{opt.hanzi}</div>
                <div className="text-xs text-cyan-300 font-bold">{opt.pinyin}</div>
                <div className="text-[11px] text-slate-300 mt-0.5">{opt.vi}</div>
              </button>
            ))}
          </div>
        ) : null}

        {wrongMsg && (
          <div className="mt-3 p-2.5 rounded-xl bg-rose-950/80 border border-rose-500 text-rose-200 text-xs font-bold text-center">
            {wrongMsg}
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   5. HR / EMPLOYEE EVENT MODAL (NHÂN VIÊN XIN NGHỈ / ĐÒI LƯƠNG)
   ========================================================= */
interface HrEventModalProps {
  event: HrEventScenario;
  onResolve: (moneyDelta: number, moodDelta: number, resultVi: string) => void;
  onClose: () => void;
}

export const HrEventModal: React.FC<HrEventModalProps> = ({ event, onResolve, onClose }) => {
  const [showVi, setShowVi] = useState(false);

  useEffect(() => {
    speakChinese(event.hanzi, 0.88);
  }, [event.hanzi]);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-3xl border-3 border-violet-300 bg-[#faf8ff] text-slate-800 p-6 shadow-2xl animate-pop">
        <div className="flex items-center justify-between mb-4">
          <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-black">
            💬 Tình Huống Quản Lý Nhân Sự (员工汇报)
          </span>
          <button type="button" onClick={onClose} className="p-1.5 rounded-xl hover:bg-violet-100 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-start gap-4 mb-4">
          <div className="w-20 h-20 rounded-2xl bg-violet-50 border-2 border-violet-300 overflow-hidden shrink-0 flex items-start justify-center pt-1">
            <img src={`/sprites/factory/${event.staffSprite}.png`} alt={event.staffName} className="w-[82%] h-auto object-contain" />
          </div>
          <div className="flex-1 rounded-2xl bg-white border border-violet-200 p-3.5">
            <div className="text-xs font-black text-violet-700 mb-1">{event.staffName}:</div>
            <div className="font-hanzi text-base font-black text-slate-900">{event.hanzi}</div>
            <div className="text-xs font-semibold text-amber-700 mt-1">{event.pinyin}</div>
            {showVi && <div className="text-xs font-bold text-emerald-700 mt-1.5 pt-1.5 border-t border-slate-100">{event.vi}</div>}
            <div className="flex items-center gap-2 mt-2">
              <button
                type="button"
                onClick={() => speakChinese(event.hanzi, 0.82)}
                className="px-2.5 py-1 rounded-lg bg-violet-50 text-violet-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Nghe lại
              </button>
              <button
                type="button"
                onClick={() => setShowVi((v) => !v)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
              >
                {showVi ? 'Ẩn dịch' : 'Xem dịch'}
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          {event.options.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                speakChinese(opt.hanzi, 0.9);
                onResolve(opt.moneyDelta, opt.moodDelta, opt.resultVi);
              }}
              className="w-full p-3.5 rounded-2xl bg-white hover:bg-violet-50 border-2 border-slate-200 hover:border-violet-400 text-left transition cursor-pointer"
            >
              <div className="font-hanzi text-sm font-black text-slate-900">{opt.hanzi}</div>
              <div className="text-xs font-semibold text-violet-700">{opt.pinyin}</div>
              <div className="text-xs text-slate-500 mt-0.5">{opt.vi}</div>
              <div className="flex items-center gap-2 mt-1.5 text-[10px] font-black">
                {opt.moneyDelta !== 0 && (
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800">{opt.moneyDelta}¥</span>
                )}
                <span className={`px-2 py-0.5 rounded ${opt.moodDelta >= 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                  Mood {opt.moodDelta >= 0 ? `+${opt.moodDelta}%` : `${opt.moodDelta}%`}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   6. CHINESE ACADEMY MODAL (HỌC VIỆN 3 CHẾ ĐỘ: GHÉP CÂU • ĐỌC SOP • KHO TỪ)
   ========================================================= */
interface ChineseAcademyModalProps {
  onEarnReward: (money: number, xp: number) => void;
  onClose: () => void;
}

export const ChineseAcademyModal: React.FC<ChineseAcademyModalProps> = ({ onEarnReward, onClose }) => {
  const [tab, setTab] = useState<'sentence' | 'sop' | 'dict'>('sentence');
  const [sbIdx, setSbIdx] = useState(0);
  const [pickedTokens, setPickedTokens] = useState<string[]>([]);
  const [sbStatus, setSbStatus] = useState<'idle' | 'ok' | 'err'>('idle');

  const [sopIdx, setSopIdx] = useState(0);
  const [sopFeedback, setSopFeedback] = useState<'idle' | 'ok' | 'err'>('idle');
  const [dictFilter, setDictFilter] = useState<string>('all');

  const curSb = SENTENCE_BUILDERS[sbIdx % SENTENCE_BUILDERS.length];
  const shuffledTokens = useMemo(() => {
    const arr = [...curSb.correctTokens];
    // Deterministic shuffle so tokens don't jump on re-render
    return arr.sort((a, b) => ((a.charCodeAt(0) * 17 + sbIdx * 7) % 13) - ((b.charCodeAt(0) * 17 + sbIdx * 7) % 13));
  }, [curSb, sbIdx]);

  const allVocab = useMemo(() => [...FACTORY_VOCAB, ...ACADEMY_EXTRA_VOCAB], []);
  const filteredVocab = useMemo(
    () => (dictFilter === 'all' ? allVocab : allVocab.filter((v) => v.category === dictFilter)),
    [allVocab, dictFilter]
  );

  const handleTokenClick = (tok: string) => {
    if (sbStatus === 'ok') return;
    const next = [...pickedTokens, tok];
    setPickedTokens(next);
    if (next.length === curSb.correctTokens.length) {
      if (next.join('') === curSb.fullHanzi) {
        setSbStatus('ok');
        speakChinese(curSb.fullHanzi, 0.88);
        onEarnReward(35, 22);
      } else {
        setSbStatus('err');
      }
    }
  };

  const curSop = SOP_DIALOGUE_QUESTS[sopIdx % SOP_DIALOGUE_QUESTS.length];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl border-2 border-indigo-300 bg-[#f8faff] text-slate-800 p-6 shadow-2xl animate-pop">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-indigo-600" />
            <div>
              <h2 className="text-lg font-black text-slate-900">🎓 Học Viện Tiếng Trung Công Xưởng (中文学院)</h2>
              <p className="text-xs text-slate-500">Ghép câu giao tiếp • Đọc bảng SOP & Hội thoại dài • Từ điển {allVocab.length}+ từ thực chiến!</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="p-2 rounded-xl hover:bg-slate-200 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-4 flex-wrap">
          <button
            type="button"
            onClick={() => setTab('sentence')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black cursor-pointer ${
              tab === 'sentence' ? 'bg-indigo-600 text-white shadow' : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            🧩 Ghép Câu ({SENTENCE_BUILDERS.length} bài)
          </button>
          <button
            type="button"
            onClick={() => setTab('sop')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black cursor-pointer ${
              tab === 'sop' ? 'bg-indigo-600 text-white shadow' : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            📘 Đọc SOP & Hội Thoại ({SOP_DIALOGUE_QUESTS.length} bài)
          </button>
          <button
            type="button"
            onClick={() => setTab('dict')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black cursor-pointer ${
              tab === 'dict' ? 'bg-indigo-600 text-white shadow' : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            📚 Kho {allVocab.length} Từ Thực Chiến
          </button>
        </div>

        {tab === 'sentence' && (
          <div className="p-5 rounded-2xl bg-white border-2 border-indigo-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[11px] font-black">
                Câu {(sbIdx % SENTENCE_BUILDERS.length) + 1}/{SENTENCE_BUILDERS.length} • {curSb.topicVi} (HSK {curSb.hsk})
              </span>
              <button
                type="button"
                onClick={() => speakChinese(curSb.fullHanzi, 0.8)}
                className="px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Nghe câu mẫu
              </button>
            </div>

            <div className="text-base font-black text-slate-900 mb-1">🇻🇳 "{curSb.vi}"</div>
            <div className="text-xs font-bold text-amber-700 mb-4">Gợi ý Pinyin: {curSb.pinyin}</div>

            {/* Answer Zone */}
            <div className="min-h-14 p-3 rounded-2xl bg-slate-50 border-2 border-dashed border-indigo-300 flex flex-wrap items-center gap-2 mb-4">
              {pickedTokens.length === 0 ? (
                <span className="text-xs text-slate-400 font-semibold">Bấm lần lượt các mảnh chữ Hán bên dưới để ghép thành câu...</span>
              ) : (
                pickedTokens.map((t, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-hanzi font-black text-base shadow">
                    {t}
                  </span>
                ))
              )}
            </div>

            {/* Token Pool */}
            <div className="flex flex-wrap gap-2 mb-4">
              {shuffledTokens.map((tok, i) => {
                const used = pickedTokens.includes(tok);
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={used}
                    onClick={() => handleTokenClick(tok)}
                    className={`px-4 py-2 rounded-xl font-hanzi font-black text-base border-2 transition ${
                      used
                        ? 'bg-slate-100 border-slate-200 text-slate-300 cursor-not-allowed'
                        : 'bg-white hover:bg-indigo-50 border-indigo-300 text-slate-900 cursor-pointer shadow-sm'
                    }`}
                  >
                    {tok}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setPickedTokens([]);
                  setSbStatus('idle');
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Ghép lại
              </button>

              {sbStatus === 'ok' && (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-emerald-700 inline-flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Chuẩn xác! +35¥ & +XP!
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSbIdx((n) => n + 1);
                      setPickedTokens([]);
                      setSbStatus('idle');
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-black cursor-pointer"
                  >
                    Câu tiếp theo →
                  </button>
                </div>
              )}

              {sbStatus === 'err' && (
                <span className="text-xs font-black text-rose-600">Chưa đúng thứ tự ngữ pháp tiếng Trung! Bấm "Ghép lại" nhé.</span>
              )}
            </div>
          </div>
        )}

        {tab === 'sop' && (
          <div className="p-5 rounded-2xl bg-white border-2 border-indigo-100 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-black">
                Bài {(sopIdx % SOP_DIALOGUE_QUESTS.length) + 1}/{SOP_DIALOGUE_QUESTS.length} • {curSop.titleVi} (HSK {curSop.hsk})
              </span>
            </div>

            <div className="space-y-2.5 mb-4">
              {curSop.lines.map((line, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-black text-indigo-700">{line.speaker}:</div>
                    <div className="font-hanzi text-base font-black text-slate-900">{line.hanzi}</div>
                    <div className="text-xs text-amber-700 font-semibold">{line.pinyin}</div>
                    {sopFeedback === 'ok' && <div className="text-xs text-emerald-700 font-bold mt-1">{line.vi}</div>}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakChinese(line.hanzi, 0.85)}
                    className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-sky-50 text-sky-700 cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="text-sm font-black text-slate-900 mb-2">❓ {curSop.questionVi}</div>
            <div className="space-y-2">
              {curSop.options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (opt.correct) {
                      setSopFeedback('ok');
                      onEarnReward(45, 28);
                    } else {
                      setSopFeedback('err');
                    }
                  }}
                  className="w-full p-3 rounded-xl bg-slate-50 hover:bg-indigo-50 border-2 border-slate-200 hover:border-indigo-400 text-left text-xs font-bold cursor-pointer"
                >
                  {opt.textVi}
                </button>
              ))}
            </div>

            {sopFeedback === 'ok' && (
              <div className="mt-3 flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-300">
                <span className="text-xs font-black text-emerald-800 inline-flex items-center gap-1">
                  <Sparkles className="w-4 h-4" /> Xuất sắc! +45¥ & +XP Đọc Hiểu!
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSopIdx((n) => n + 1);
                    setSopFeedback('idle');
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-black cursor-pointer"
                >
                  Bài tiếp theo →
                </button>
              </div>
            )}
            {sopFeedback === 'err' && (
              <div className="mt-2 text-xs font-bold text-rose-600">Chưa chính xác! Hãy nghe và đọc kỹ lại đoạn hội thoại trên nhé.</div>
            )}
          </div>
        )}

        {tab === 'dict' && (
          <div>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {[
                { id: 'all', label: `Tất cả (${allVocab.length})` },
                { id: 'basic', label: 'Đời sống & Vào ca' },
                { id: 'smt', label: 'SMT & Máy móc' },
                { id: 'qc', label: 'QC & Lỗi' },
                { id: 'te_pe', label: 'TE / PE / ME' },
                { id: 'mgmt', label: 'Quản lý' },
                { id: 'contract', label: 'Hợp đồng & Xuất khẩu' },
              ].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setDictFilter(c.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                    dictFilter === c.id ? 'bg-sky-600 text-white' : 'bg-white border border-slate-200 text-slate-600'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-96 overflow-y-auto pr-1">
              {filteredVocab.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => speakChinese(v.hanzi, 0.82)}
                  className="p-2.5 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 flex items-center justify-between text-left cursor-pointer transition"
                >
                  <div>
                    <div className="font-hanzi font-black text-sm text-slate-900">
                      {v.icon} {v.hanzi}{' '}
                      <span className="text-[10px] font-sans font-bold text-sky-700 ml-1">HSK {v.hskLevel}</span>
                    </div>
                    <div className="text-[11px] font-semibold text-amber-700">{v.pinyin}</div>
                    <div className="text-[11px] text-slate-600">{v.meaningVi}</div>
                  </div>
                  <Volume2 className="w-4 h-4 text-sky-500 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
