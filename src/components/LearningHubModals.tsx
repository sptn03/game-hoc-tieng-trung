import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Volume2,
  Sparkles,
  CheckCircle2,
  Calendar,
  Flame,
  ArrowRight,
  Zap,
  Award,
} from 'lucide-react';
import { FACTORY_VOCAB } from '../data/factoryCurriculum';
import {
  CANTEEN_ORDERS,
  CONTAINER_EXPORTS,
  MorningBriefing,
} from '../data/learningExpansion';
import { FactoryVocabItem, VocabMastery } from '../types/factory';
import { speakChinese } from '../utils/speech';

/* =========================================================
   1. MORNING BRIEFING & AUDIT BOSS MODAL (早会 / 审厂)
   ========================================================= */
interface MorningBriefingModalProps {
  day: number;
  briefing: MorningBriefing;
  onComplete: (rewardMoney: number, vocabIds: string[]) => void;
  onSkip: () => void;
}

export const MorningBriefingModal: React.FC<MorningBriefingModalProps> = ({
  day,
  briefing,
  onComplete,
  onSkip,
}) => {
  const [showVi, setShowVi] = useState(false);
  const [wrongMsg, setWrongMsg] = useState('');
  const [done, setDone] = useState(false);

  const isBoss = briefing.speaker === 'client_vip' || briefing.speaker === 'char_auditor';

  useEffect(() => {
    speakChinese(briefing.hanzi, 0.86);
  }, [briefing.hanzi]);

  const handlePick = (opt: MorningBriefing['options'][number]) => {
    speakChinese(opt.hanzi, 0.9);
    if (opt.correct) {
      setDone(true);
      setWrongMsg('');
      setTimeout(() => onComplete(briefing.rewardMoney, briefing.vocabIds), 750);
    } else {
      setWrongMsg('Chưa chuẩn tác phong rồi! Đọc kỹ câu hỏi rồi chọn lại nhé.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div
        className={`w-full max-w-xl rounded-3xl border-3 p-6 shadow-2xl animate-pop ${
          isBoss
            ? 'border-amber-400 bg-gradient-to-b from-[#fffdf5] to-[#fef3c7]'
            : 'border-sky-300 bg-[#f8fbfc]'
        } text-slate-800`}
      >
        <div className="flex items-center justify-between mb-4">
          <span
            className={`px-3 py-1 rounded-full text-xs font-black ${
              isBoss ? 'bg-amber-500 text-white' : 'bg-sky-100 text-sky-800'
            }`}
          >
            {isBoss ? '🏛️ SỰ KIỆN BOSS • ' : '🌅 '}Ngày {day}: {briefing.topicVi} (HSK {briefing.hsk})
          </span>
          <button
            type="button"
            onClick={onSkip}
            className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            Vào ca ngay →
          </button>
        </div>

        <div className="flex items-start gap-4 mb-4">
          <div className="w-20 h-20 rounded-2xl bg-white border-2 border-slate-200 overflow-hidden shrink-0 flex items-start justify-center pt-1 shadow">
            <img
              src={`/sprites/factory/${briefing.speaker}.png`}
              alt={briefing.speakerName}
              className="w-[82%] h-auto object-contain"
            />
          </div>
          <div className="flex-1 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="text-xs font-black text-sky-700 mb-1">{briefing.speakerName}:</div>
            <div className="font-hanzi text-base sm:text-lg font-black text-slate-900">
              {briefing.hanzi}
            </div>
            <div className="text-xs font-semibold text-amber-700 mt-1">{briefing.pinyin}</div>
            {showVi && (
              <div className="text-xs font-bold text-emerald-700 mt-1.5 pt-1.5 border-t border-slate-100">
                {briefing.vi}
              </div>
            )}
            <div className="flex items-center gap-2 mt-2.5">
              <button
                type="button"
                onClick={() => speakChinese(briefing.hanzi, 0.8)}
                className="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Nghe lại
              </button>
              <button
                type="button"
                onClick={() => setShowVi((v) => !v)}
                className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold cursor-pointer"
              >
                {showVi ? 'Ẩn dịch' : 'Dịch gợi ý'}
              </button>
            </div>
          </div>
        </div>

        {done ? (
          <div className="py-4 text-center text-emerald-700 font-black flex flex-col items-center gap-1">
            <CheckCircle2 className="w-9 h-9 text-emerald-500" />
            <span>Ứng xử cực chuyên nghiệp! +{briefing.rewardMoney}¥ Thưởng & +XP Giao tiếp 🎉</span>
          </div>
        ) : (
          <div className="space-y-2.5">
            {briefing.options.map((opt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handlePick(opt)}
                className="w-full p-3.5 rounded-2xl bg-white hover:bg-sky-50 border-2 border-slate-200 hover:border-sky-400 text-left transition cursor-pointer"
              >
                <div className="font-hanzi text-sm sm:text-base font-black text-slate-900">
                  {opt.hanzi}
                </div>
                <div className="text-xs text-amber-700 font-medium">{opt.pinyin}</div>
                <div className="text-xs text-slate-500 mt-0.5">{opt.vi}</div>
              </button>
            ))}
            {wrongMsg && <p className="text-xs font-bold text-rose-600 text-center">{wrongMsg}</p>}
          </div>
        )}
      </div>
    </div>
  );
};


/* =========================================================
   2. END-OF-DAY SHIFT SUMMARY MODAL (下班打卡总结)
   ========================================================= */
interface EndOfDayModalProps {
  day: number;
  dailyStreak: number;
  boardsToday: number;
  moneyEarnedToday: number;
  yieldPct: number;
  practicedIds: string[];
  onNextDay: () => void;
}

export const EndOfDayModal: React.FC<EndOfDayModalProps> = ({
  day,
  dailyStreak,
  boardsToday,
  moneyEarnedToday,
  yieldPct,
  practicedIds,
  onNextDay,
}) => {
  const vocabList = useMemo(() => {
    const uniq = Array.from(new Set(practicedIds));
    return uniq
      .map((id) => FACTORY_VOCAB.find((v) => v.id === id))
      .filter(Boolean) as FactoryVocabItem[];
  }, [practicedIds]);

  const attendanceBonus = 30 + day * 5;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-3xl border-3 border-amber-400 bg-[#fffdf7] text-slate-800 p-6 shadow-2xl animate-pop">
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-black mb-2">
            <Calendar className="w-3.5 h-3.5" /> Tan Ca Ngày {day}/30 (下班打卡)
          </div>
          <h2 className="text-2xl font-black text-slate-900">Hoàn Thành KPI Ca Làm Việc! 🌙</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            辛苦了！(Xīnkǔ le — Bạn đã vất vả rồi!) • Chuỗi đi làm:{' '}
            <strong className="text-orange-600 inline-flex items-center gap-0.5">
              <Flame className="w-3.5 h-3.5 fill-orange-500" /> {dailyStreak} ngày
            </strong>
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5 mb-4">
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-center">
            <div className="text-[11px] font-bold text-slate-500">Thu nhập ca</div>
            <div className="font-mono-num text-lg font-black text-emerald-700">+{moneyEarnedToday}¥</div>
          </div>
          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3 text-center">
            <div className="text-[11px] font-bold text-slate-500">Sản lượng ca</div>
            <div className="font-mono-num text-lg font-black text-sky-700">{boardsToday} mạch</div>
          </div>
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-center">
            <div className="text-[11px] font-bold text-slate-500">Thưởng chuyên cần</div>
            <div className="font-mono-num text-lg font-black text-amber-700">+{attendanceBonus}¥</div>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-3.5 mb-5">
          <div className="text-xs font-black text-slate-700 mb-2 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500" /> Từ vựng vừa thực chiến trong ca (bấm nghe lại):
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(vocabList.length > 0 ? vocabList : FACTORY_VOCAB.slice(0, 6)).slice(0, 8).map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => speakChinese(v.hanzi, 0.85)}
                className="px-2.5 py-1 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 text-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{v.icon}</span>
                <span className="font-hanzi font-black text-slate-900">{v.hanzi}</span>
                <span className="text-amber-700 text-[10px]">{v.pinyin}</span>
              </button>
            ))}
          </div>
          <div className="text-[11px] text-slate-400 mt-2">
            Tỷ lệ hàng đạt (良率): <strong className="text-emerald-700">{yieldPct}%</strong>
          </div>
        </div>

        <button
          type="button"
          onClick={onNextDay}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-sky-600 to-blue-600 border-b-4 border-blue-800 active:border-b-0 active:translate-y-0.5 text-white font-black text-sm inline-flex items-center justify-center gap-2 shadow-lg cursor-pointer"
        >
          Chấm Công Sang Ngày {day + 1} (明天上班) <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};


/* =========================================================
   3. 1-MINUTE QUICK STUDY DRILL (⚡ ÔN NHANH — HỌC MỌI NƠI)
   ========================================================= */
interface QuickStudyDrillModalProps {
  masteryMap: Record<string, VocabMastery>;
  onFinish: (correctCount: number, practicedIds: string[]) => void;
  onClose: () => void;
}

export const QuickStudyDrillModal: React.FC<QuickStudyDrillModalProps> = ({
  masteryMap,
  onFinish,
  onClose,
}) => {
  // Smart SRS: prioritize 5 words with lowest mastery!
  const questions = useMemo(() => {
    const sorted = [...FACTORY_VOCAB].sort((a, b) => {
      const ma = masteryMap[a.id]?.mastery ?? 0;
      const mb = masteryMap[b.id]?.mastery ?? 0;
      return ma - mb + (Math.random() * 16 - 8);
    });
    const picked = sorted.slice(0, 5);
    return picked.map((target) => {
      const distractors = FACTORY_VOCAB.filter((v) => v.id !== target.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      const options = [target, ...distractors].sort(() => Math.random() - 0.5);
      return { target, options };
    });
  }, [masteryMap]);

  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'ok' | 'err' | null>(null);
  const [finished, setFinished] = useState(false);

  const cur = questions[idx];

  useEffect(() => {
    if (cur && !finished) {
      speakChinese(cur.target.hanzi, 0.85);
    }
  }, [cur, finished]);

  const handleSelect = (opt: FactoryVocabItem) => {
    if (feedback) return;
    const isRight = opt.id === cur.target.id;
    setFeedback(isRight ? 'ok' : 'err');
    const nextScore = isRight ? score + 1 : score;
    if (isRight) setScore(nextScore);

    setTimeout(() => {
      setFeedback(null);
      if (idx + 1 < questions.length) {
        setIdx(idx + 1);
      } else {
        setFinished(true);
        onFinish(
          nextScore,
          questions.map((q) => q.target.id)
        );
      }
    }, 650);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl border-3 border-sky-400 bg-white text-slate-800 p-5 shadow-2xl animate-pop">
        <div className="flex items-center justify-between mb-3">
          <div className="font-black text-base flex items-center gap-2 text-sky-800">
            <Zap className="w-5 h-5 text-amber-500 fill-amber-400" /> Ôn Nhanh 1 Phút (SRS Mọi Nơi)
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100 cursor-pointer">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        {finished ? (
          <div className="py-6 text-center space-y-3">
            <Award className="w-12 h-12 text-amber-500 mx-auto" />
            <div className="text-xl font-black text-slate-900">
              Hoàn Thành! Đúng {score}/{questions.length} câu 🎉
            </div>
            <p className="text-xs text-slate-600">
              Đã cộng thẳng <strong>+{score * 10}¥</strong> + <strong>+{score * 8} XP Nghe/Đọc</strong> vào tiến độ xưởng của bạn!
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-black text-sm cursor-pointer"
            >
              Quay Lại Xưởng
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-2">
              <span>Câu {idx + 1}/{questions.length} • HSK {cur.target.hskLevel}</span>
              <span className="text-emerald-600">Đúng: {score}</span>
            </div>

            <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-5 text-center mb-4">
              <div className="text-3xl mb-1">{cur.target.icon}</div>
              <div className="font-hanzi text-3xl font-black text-slate-900">{cur.target.hanzi}</div>
              <div className="text-sm font-bold text-amber-700 mt-1">{cur.target.pinyin}</div>
              <button
                type="button"
                onClick={() => speakChinese(cur.target.hanzi, 0.8)}
                className="mt-3 px-3 py-1.5 rounded-xl bg-white border border-sky-300 text-sky-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer shadow-sm"
              >
                <Volume2 className="w-4 h-4" /> Nghe phát âm
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {cur.options.map((opt) => {
                const isTarget = opt.id === cur.target.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelect(opt)}
                    className={`p-3 rounded-2xl border-2 text-left text-sm font-bold transition cursor-pointer ${
                      feedback
                        ? isTarget
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-900'
                          : 'bg-slate-50 border-slate-200 opacity-50'
                        : 'bg-slate-50 hover:bg-sky-50 border-slate-200 hover:border-sky-400 text-slate-800'
                    }`}
                  >
                    {opt.meaningVi}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   4. CANTEEN LUNCH ORDER MODAL (食堂打饭 — Khu 5)
   ========================================================= */
interface CanteenOrderModalProps {
  day: number;
  alreadyAteToday: boolean;
  onComplete: () => void;
  onClose: () => void;
}

export const CanteenOrderModal: React.FC<CanteenOrderModalProps> = ({
  day,
  alreadyAteToday,
  onComplete,
  onClose,
}) => {
  const quiz = CANTEEN_ORDERS[(day - 1) % CANTEEN_ORDERS.length];
  const [showVi, setShowVi] = useState(false);
  const [wrongMsg, setWrongMsg] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    speakChinese(quiz.chefHanzi, 0.88);
  }, [quiz.chefHanzi]);

  const handlePick = (opt: (typeof quiz.options)[number]) => {
    speakChinese(opt.hanzi, 0.9);
    if (opt.correct) {
      setDone(true);
      setWrongMsg('');
      setTimeout(onComplete, 700);
    } else {
      setWrongMsg('Cô bếp cười xòa: Cháu nói nhầm chuyện nhà máy sang đồ ăn rồi! Chọn lại nhé!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-3xl border-3 border-orange-300 bg-[#fffaf5] text-slate-800 p-6 shadow-2xl animate-pop">
        <div className="flex items-center justify-between mb-4">
          <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-black">
            🍱 Căng-tin Nhà Máy (食堂打饭) • Giao Tiếp Đời Sống
          </span>
          <button type="button" onClick={onClose} className="p-1.5 rounded-xl hover:bg-orange-100 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-start gap-4 mb-4">
          <div className="w-20 h-20 rounded-2xl bg-orange-50 border-2 border-orange-300 overflow-hidden shrink-0 flex items-start justify-center pt-1 shadow">
            <img src="/sprites/factory/char_chef.png" alt="Chef" className="w-[82%] h-auto object-contain" />
          </div>
          <div className="flex-1 rounded-2xl bg-white border border-orange-200 p-3.5 shadow-sm">
            <div className="text-xs font-black text-orange-700 mb-1">Cô Bếp Trưởng (食堂阿姨):</div>
            <div className="font-hanzi text-base font-black text-slate-900">{quiz.chefHanzi}</div>
            <div className="text-xs font-semibold text-amber-700 mt-1">{quiz.chefPinyin}</div>
            {showVi && (
              <div className="text-xs font-bold text-emerald-700 mt-1.5 pt-1.5 border-t border-slate-100">
                {quiz.chefVi}
              </div>
            )}
            <div className="flex items-center gap-2 mt-2">
              <button
                type="button"
                onClick={() => speakChinese(quiz.chefHanzi, 0.82)}
                className="px-2.5 py-1 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Nghe lại
              </button>
              <button
                type="button"
                onClick={() => setShowVi((v) => !v)}
                className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold cursor-pointer"
              >
                {showVi ? 'Ẩn dịch' : 'Xem dịch'}
              </button>
            </div>
          </div>
        </div>

        {done ? (
          <div className="py-4 text-center text-emerald-700 font-black flex flex-col items-center gap-1">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
            <div>
              {alreadyAteToday
                ? '🍱 Luyện giao tiếp thành công! +10 XP Nghe & Nói!'
                : '🍱 Ăn trưa no nê! +25% Tốc Độ Xưởng hôm nay & +25¥!'}
            </div>
          </div>
        ) : (
          <div className="space-y-2.5">
            {quiz.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handlePick(opt)}
                className="w-full p-3.5 rounded-2xl bg-white hover:bg-orange-50 border-2 border-slate-200 hover:border-orange-400 text-left transition cursor-pointer shadow-sm"
              >
                <div className="font-hanzi text-base font-black text-slate-900">{opt.hanzi}</div>
                <div className="text-xs font-semibold text-orange-700">{opt.pinyin}</div>
                <div className="text-xs text-slate-500 mt-0.5">{opt.vi}</div>
              </button>
            ))}
            {wrongMsg && (
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                {wrongMsg}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   5. CONTAINER CUSTOMS EXPORT MODAL (集装箱发车 — Khu 6)
   ========================================================= */
interface ContainerExportModalProps {
  exportCount: number;
  rewardMoney: number;
  onComplete: () => void;
  onClose: () => void;
}

export const ContainerExportModal: React.FC<ContainerExportModalProps> = ({
  exportCount,
  rewardMoney,
  onComplete,
  onClose,
}) => {
  const quiz = CONTAINER_EXPORTS[exportCount % CONTAINER_EXPORTS.length];
  const [showVi, setShowVi] = useState(false);
  const [wrongMsg, setWrongMsg] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    speakChinese(quiz.guardHanzi, 0.86);
  }, [quiz.guardHanzi]);

  const handlePick = (opt: (typeof quiz.options)[number]) => {
    speakChinese(opt.hanzi, 0.9);
    if (opt.correct) {
      setDone(true);
      setWrongMsg('');
      setTimeout(onComplete, 750);
    } else {
      setWrongMsg('Bác bảo vệ chặn barie: Không đúng quy trình xuất hải quan! Chọn lại nhé.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-3xl border-3 border-teal-400 bg-gradient-to-b from-[#f0fdfa] to-white text-slate-800 p-6 shadow-2xl animate-pop">
        <div className="flex items-center justify-between mb-4">
          <span className="px-3 py-1 rounded-full bg-teal-600 text-white text-xs font-black">
            🚚 Xuất Container Hải Quan #{exportCount + 1} (集装箱发车)
          </span>
          <button type="button" onClick={onClose} className="p-1.5 rounded-xl hover:bg-teal-100 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-start gap-4 mb-4">
          <div className="w-20 h-20 rounded-2xl bg-teal-50 border-2 border-teal-300 overflow-hidden shrink-0 flex items-start justify-center pt-1 shadow">
            <img src="/sprites/factory/char_security.png" alt="Security" className="w-[82%] h-auto object-contain" />
          </div>
          <div className="flex-1 rounded-2xl bg-white border border-teal-200 p-3.5 shadow-sm">
            <div className="text-xs font-black text-teal-700 mb-1">Bác Bảo Vệ & Hải Quan Cổng (门卫核查):</div>
            <div className="font-hanzi text-base font-black text-slate-900">{quiz.guardHanzi}</div>
            <div className="text-xs font-semibold text-amber-700 mt-1">{quiz.guardPinyin}</div>
            {showVi && (
              <div className="text-xs font-bold text-emerald-700 mt-1.5 pt-1.5 border-t border-slate-100">
                {quiz.guardVi}
              </div>
            )}
            <div className="flex items-center gap-2 mt-2">
              <button
                type="button"
                onClick={() => speakChinese(quiz.guardHanzi, 0.82)}
                className="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Nghe lại
              </button>
              <button
                type="button"
                onClick={() => setShowVi((v) => !v)}
                className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold cursor-pointer"
              >
                {showVi ? 'Ẩn dịch' : 'Xem dịch'}
              </button>
            </div>
          </div>
        </div>

        {done ? (
          <div className="py-4 text-center text-emerald-700 font-black flex flex-col items-center gap-1">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
            <div>🚢 Đã kẹp chì xuất Container thành công! +{rewardMoney}¥ & +55 XP!</div>
          </div>
        ) : (
          <div className="space-y-2.5">
            {quiz.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handlePick(opt)}
                className="w-full p-3.5 rounded-2xl bg-white hover:bg-teal-50 border-2 border-slate-200 hover:border-teal-400 text-left transition cursor-pointer shadow-sm"
              >
                <div className="font-hanzi text-base font-black text-slate-900">{opt.hanzi}</div>
                <div className="text-xs font-semibold text-teal-700">{opt.pinyin}</div>
                <div className="text-xs text-slate-500 mt-0.5">{opt.vi}</div>
              </button>
            ))}
            {wrongMsg && (
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                {wrongMsg}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
