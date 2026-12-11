import React, { useEffect, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import {
  X,
  Volume2,
  Check,
  FileSignature,
  Wrench,
  BookOpen,
  PenTool,
  Eye,
  Headphones,
  Mic,
  MessageCircle,
  Sparkles,
  Award,
  Lock,
} from 'lucide-react';
import {
  CAREER_RANKS,
  FACTORY_VOCAB,
  getNextLevelXp,
  INTERVIEW_QUESTIONS,
  OEM_CONTRACTS,
} from '../data/factoryCurriculum';
import {
  ActiveContract,
  CareerRank,
  FactoryVocabCategory,
  FactoryWeChatTask,
  OEMContract,
  SkillsState,
  SkillType,
  StageUpgrade,
  VocabMastery,
} from '../types/factory';
import { isSpeechRecognitionSupported, speakChinese, startChineseListening } from '../utils/speech';

/* =========================================================
   1. JOB INTERVIEW MODAL (面试入职 — Chương 0)
   ========================================================= */
interface InterviewModalProps {
  onPass: () => void;
  onSkip: () => void;
}

export const InterviewModal: React.FC<InterviewModalProps> = ({ onPass, onSkip }) => {
  const [step, setStep] = useState(0);
  const [showVi, setShowVi] = useState(false);
  const [wrongMsg, setWrongMsg] = useState('');
  const q = INTERVIEW_QUESTIONS[step];

  useEffect(() => {
    speakChinese(q.interviewerHanzi, 0.85);
  }, [q.interviewerHanzi]);

  const handleAnswer = (opt: (typeof q.options)[number]) => {
    speakChinese(opt.hanzi, 0.9);
    if (opt.correct) {
      setWrongMsg('');
      setShowVi(false);
      if (step + 1 < INTERVIEW_QUESTIONS.length) {
        setStep(step + 1);
      } else {
        setTimeout(onPass, 500);
      }
    } else {
      setWrongMsg('Giám đốc lắc đầu: Câu này chưa đúng tác phong nhà máy điện tử rồi! Thử lại nhé.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-xl rounded-3xl border-2 border-sky-300 bg-[#f8fbfc] text-slate-800 p-6 shadow-2xl animate-pop">
        <div className="flex items-center justify-between mb-4">
          <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-extrabold">
            📝 Phỏng Vấn Xin Việc (面试) • Câu {step + 1}/{INTERVIEW_QUESTIONS.length}
          </span>
          <button
            type="button"
            onClick={onSkip}
            className="text-xs font-bold text-slate-500 hover:text-sky-700 cursor-pointer"
          >
            Bỏ qua vào xưởng →
          </button>
        </div>

        <div className="flex items-start gap-4 mb-5">
          <div className="w-20 h-20 rounded-2xl bg-sky-100 border-2 border-sky-300 overflow-hidden shrink-0 flex items-start justify-center pt-1">
            <img src="/sprites/factory/director.png" alt="Director Wang" className="w-[82%] h-auto object-contain" />
          </div>
          <div className="flex-1 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="text-xs font-bold text-sky-700 mb-1">Giám Đốc Vương (王厂长):</div>
            <div className="font-hanzi text-lg font-black text-slate-900">{q.interviewerHanzi}</div>
            <div className="text-xs font-semibold text-amber-700 mt-1">{q.interviewerPinyin}</div>
            {showVi && (
              <div className="text-xs font-bold text-emerald-700 mt-1.5 pt-1.5 border-t border-slate-100">
                {q.interviewerVi}
              </div>
            )}
            <div className="flex items-center gap-2 mt-2.5">
              <button
                type="button"
                onClick={() => speakChinese(q.interviewerHanzi, 0.8)}
                className="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Nghe lại
              </button>
              <button
                type="button"
                onClick={() => setShowVi((v) => !v)}
                className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold cursor-pointer"
              >
                {showVi ? 'Ẩn dịch' : 'Xem nghĩa tiếng Việt'}
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleAnswer(opt)}
              className="w-full p-3.5 rounded-2xl bg-white hover:bg-sky-50 border-2 border-slate-200 hover:border-sky-400 text-left transition cursor-pointer"
            >
              <div className="font-hanzi text-base font-bold text-slate-900">{opt.hanzi}</div>
              <div className="text-xs text-amber-700 font-medium">{opt.pinyin}</div>
              <div className="text-xs text-slate-500 mt-0.5">{opt.vi}</div>
            </button>
          ))}
        </div>

        {wrongMsg && (
          <p className="mt-3 text-xs font-bold text-rose-600 text-center">{wrongMsg}</p>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   2. STAGE UPGRADES & STAFF HIRING MODAL (升级设备 & 招聘)
   ========================================================= */
interface StageUpgradesModalProps {
  money: number;
  rankLevel: number;
  upgrades: StageUpgrade[];
  initialTab?: 'all' | 'loader' | 'smt' | 'qc' | 'te' | 'staff';
  onBuy: (id: string) => void;
  onClose: () => void;
}

export const StageUpgradesModal: React.FC<StageUpgradesModalProps> = ({
  money,
  rankLevel,
  upgrades,
  initialTab = 'all',
  onBuy,
  onClose,
}) => {
  const [tab, setTab] = useState<'all' | 'loader' | 'smt' | 'qc' | 'te' | 'staff'>(initialTab);
  const list = tab === 'all' ? upgrades : upgrades.filter((u) => u.stage === tab);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl max-h-[86vh] flex flex-col rounded-3xl border-2 border-violet-300 bg-[#f8fafc] text-slate-800 shadow-2xl animate-pop overflow-hidden">
        <div className="px-5 py-4 bg-white border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Wrench className="w-5 h-5 text-violet-600" />
            <div>
              <h3 className="text-base font-black text-slate-900">
                Nâng Cấp Từng Công Đoạn & Tuyển Nhân Sự (升级设备)
              </h3>
              <p className="text-xs text-slate-500">
                Ngân sách xưởng: <strong className="text-emerald-700 font-mono-num">{money}¥</strong> • Cấp bậc hiện tại:{' '}
                <strong className="text-sky-700">Rank {rankLevel}</strong>
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 pt-3 flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'Tất cả công đoạn' },
            { id: 'loader', label: '🟩 Nạp liệu' },
            { id: 'smt', label: '🤖 Chuyền SMT' },
            { id: 'qc', label: '🔬 QC / AOI' },
            { id: 'te', label: '📟 Test TE' },
            { id: 'staff', label: '👩‍🔧 Tuyển Nhân Sự AI' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                tab === t.id
                  ? 'bg-violet-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-5 overflow-y-auto space-y-3">
          {list.map((up) => {
            const lockedByRank = rankLevel < up.minRank;
            const canBuy = !up.purchased && !lockedByRank && money >= up.cost;
            return (
              <div
                key={up.id}
                className={`rounded-2xl border-2 p-4 flex items-center justify-between gap-3 ${
                  up.purchased
                    ? 'bg-emerald-50/70 border-emerald-300'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-2xl shrink-0 overflow-hidden">
                    {up.id.startsWith('staff_') ? (
                      <img
                        src={`/sprites/factory/worker_${up.id.replace('staff_', '')}.png`}
                        alt={up.nameVi}
                        className="w-[82%] h-auto object-contain pt-1"
                      />
                    ) : (
                      up.icon
                    )}
                  </div>
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-violet-600">
                      {up.stageLabelVi}
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-black text-slate-900">{up.nameVi}</span>
                      <span className="font-hanzi text-xs font-bold text-amber-700">
                        ({up.nameZh} • {up.pinyin})
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{up.descVi}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 text-[11px] font-bold">
                      ⚡ {up.effectVi}
                    </span>
                  </div>
                </div>

                {up.purchased ? (
                  <span className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-700 text-xs font-black inline-flex items-center gap-1 shrink-0">
                    <Check className="w-4 h-4" /> Đã lắp
                  </span>
                ) : lockedByRank ? (
                  <span className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-500 text-xs font-bold inline-flex items-center gap-1 shrink-0">
                    <Lock className="w-3.5 h-3.5" /> Cần Rank {up.minRank}
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={!canBuy}
                    onClick={() => onBuy(up.id)}
                    className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:bg-slate-200 disabled:text-slate-400 text-white font-mono-num font-black text-xs shrink-0 cursor-pointer disabled:cursor-not-allowed"
                  >
                    {up.cost}¥
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   3. OEM CONTRACT SIGNING MODAL (签合同)
   ========================================================= */
interface ContractModalProps {
  rankLevel: number;
  activeContract: ActiveContract | null;
  onSign: (contract: OEMContract) => void;
  onClose: () => void;
}

export const ContractModal: React.FC<ContractModalProps> = ({
  rankLevel,
  activeContract,
  onSign,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-xl max-h-[86vh] flex flex-col rounded-3xl border-2 border-amber-300 bg-[#fffdf7] text-slate-800 shadow-2xl animate-pop overflow-hidden">
        <div className="px-5 py-4 bg-amber-50 border-b border-amber-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FileSignature className="w-5 h-5 text-amber-600" />
            <div>
              <h3 className="text-base font-black text-slate-900">Ký Hợp Đồng Gia Công OEM (签合同)</h3>
              <p className="text-xs text-amber-800">
                Đọc điều khoản tiếng Trung (交期, 单价, 良率) để nhận đơn hàng lớn!
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl hover:bg-amber-100 text-slate-500 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-3">
          {activeContract && (
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4">
              <div className="text-xs font-extrabold text-emerald-700 mb-1">
                🔥 Đang chạy Hợp đồng: {activeContract.contract.productVi} ({activeContract.contract.productZh})
              </div>
              <div className="text-xs text-slate-600">
                Tiến độ: <strong>{activeContract.producedOk}/{activeContract.contract.targetQty} mạch OK</strong> • Thời gian còn:{' '}
                <strong className="font-mono-num">{activeContract.timeLeft}s</strong>
              </div>
            </div>
          )}

          {OEM_CONTRACTS.map((ct) => {
            const locked = rankLevel < ct.minRank;
            return (
              <div key={ct.id} className="rounded-2xl bg-white border-2 border-slate-200 p-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-bold text-slate-500">{ct.clientName}</div>
                    <div className="font-hanzi text-base font-black text-slate-900">
                      {ct.productZh} <span className="font-sans text-xs font-bold text-sky-700">({ct.productVi})</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakChinese(ct.clauseZh, 0.85)}
                    className="p-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 cursor-pointer"
                    title="Nghe điều khoản hợp đồng"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-xs">
                  <div className="font-hanzi font-bold text-slate-800">{ct.clauseZh}</div>
                  <div className="text-amber-700 mt-0.5">{ct.clausePinyin}</div>
                  <div className="text-emerald-700 font-medium mt-0.5">{ct.clauseVi}</div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2 text-xs font-mono-num">
                    <span className="px-2 py-0.5 rounded bg-slate-100 font-bold">数量: {ct.targetQty}</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold">单价: {ct.unitPrice}¥</span>
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-bold">Thưởng: +{ct.bonusMoney}¥</span>
                  </div>

                  {locked ? (
                    <span className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-500 text-xs font-bold inline-flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5" /> Cần Rank {ct.minRank}
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={Boolean(activeContract)}
                      onClick={() => onSign(ct)}
                      className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-slate-200 disabled:text-slate-400 text-white font-black text-xs cursor-pointer disabled:cursor-not-allowed"
                    >
                      ✍️ Ký Hợp Đồng (签合同)
                    </button>
                  )}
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
   4. FACTORY VOCAB NOTEBOOK, CAREER LADDER & 4 SKILLS
   ========================================================= */
interface FactoryNotebookModalProps {
  skills: SkillsState;
  careerXp: number;
  currentRankLevel: number;
  masteryMap: Record<string, VocabMastery>;
  onPracticeChar: (char: string) => void;
  onClose: () => void;
}

const SKILL_META: Record<SkillType, { label: string; zh: string; icon: React.ReactNode; bar: string }> = {
  listening: { label: 'Nghe', zh: '听力', icon: <Headphones className="w-4 h-4 text-sky-600" />, bar: 'bg-sky-500' },
  speaking: { label: 'Nói', zh: '口语', icon: <Mic className="w-4 h-4 text-emerald-600" />, bar: 'bg-emerald-500' },
  reading: { label: 'Đọc', zh: '阅读', icon: <Eye className="w-4 h-4 text-amber-600" />, bar: 'bg-amber-500' },
  writing: { label: 'Viết/Gõ', zh: '书写', icon: <PenTool className="w-4 h-4 text-indigo-600" />, bar: 'bg-indigo-500' },
};

export const FactoryNotebookModal: React.FC<FactoryNotebookModalProps> = ({
  skills,
  careerXp,
  currentRankLevel,
  masteryMap,
  onPracticeChar,
  onClose,
}) => {
  const [filter, setFilter] = useState<FactoryVocabCategory | 'all'>('all');
  const filtered = filter === 'all' ? FACTORY_VOCAB : FACTORY_VOCAB.filter((v) => v.category === filter);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-3xl border-2 border-sky-300 bg-[#f8fafc] text-slate-800 shadow-2xl animate-pop overflow-hidden">
        <div className="px-5 py-4 bg-white border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-sky-600" />
            <div>
              <h3 className="text-base font-black text-slate-900">
                Sổ Tay Công Xưởng • 4 Kỹ Năng & Lộ Trình Thăng Chức
              </h3>
              <p className="text-xs text-slate-500">Điểm sự nghiệp: <strong>{careerXp} XP</strong></p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-5">
          {/* 4 Skills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {(Object.keys(SKILL_META) as SkillType[]).map((k) => {
              const m = SKILL_META[k];
              const p = skills[k];
              const pct = Math.min(100, Math.round((p.xp / getNextLevelXp(p.level)) * 100));
              return (
                <div key={k} className="rounded-2xl bg-white border border-slate-200 p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold">
                      {m.icon} {m.label}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-mono-num font-black text-sky-700">
                      HSK {p.level}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 mb-1.5">{m.zh} • {p.xp} XP</div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${m.bar}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* 6-Rank Career Ladder */}
          <div className="rounded-2xl bg-white border border-slate-200 p-3.5">
            <div className="text-xs font-black text-slate-700 mb-2 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-500" /> Lộ Trình Thăng Chức Nhà Máy Điện Tử
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {CAREER_RANKS.map((r) => {
                const reached = currentRankLevel >= r.level;
                return (
                  <div
                    key={r.level}
                    className={`rounded-xl border p-2.5 text-xs ${
                      reached ? 'bg-sky-50 border-sky-300' : 'bg-slate-50 border-slate-200 opacity-65'
                    }`}
                  >
                    <div className="font-black text-slate-900">
                      {reached ? '✅ ' : '🔒 '}R{r.level}: {r.code} ({r.titleZh})
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">{r.titleVi}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'Tất cả' },
              { id: 'basic', label: '👷 Cơ bản' },
              { id: 'qc', label: '🔍 QC' },
              { id: 'smt', label: '🤖 SMT' },
              { id: 'te_pe', label: '📟 TE / PE' },
              { id: 'mgmt', label: '📋 Quản lý' },
              { id: 'contract', label: '✍️ Hợp đồng' },
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setFilter(c.id as FactoryVocabCategory | 'all')}
                className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                  filter === c.id ? 'bg-sky-600 text-white' : 'bg-white border border-slate-200 text-slate-600'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Factory Vocab Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {filtered.map((v) => {
              const mastery = masteryMap[v.id]?.mastery ?? 0;
              return (
                <div key={v.id} className="rounded-2xl bg-white border border-slate-200 p-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-2xl">{v.icon}</span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-hanzi text-base font-black text-slate-900">{v.hanzi}</span>
                        <span className="text-xs font-semibold text-amber-700">{v.pinyin}</span>
                      </div>
                      <div className="text-xs text-slate-500 truncate">{v.meaningVi}</div>
                      <div className="w-24 h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: `${mastery}%` }} />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => speakChinese(v.hanzi, 0.85)}
                      className="p-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    {v.writableChar && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onPracticeChar(v.writableChar!);
                        }}
                        className="p-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 cursor-pointer"
                      >
                        <PenTool className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   5. FACTORY WECHAT READING & PINYIN IME MODAL
   ========================================================= */
interface FactoryWeChatModalProps {
  task: FactoryWeChatTask;
  onComplete: (reward: number) => void;
  onClose: () => void;
}

export const FactoryWeChatModal: React.FC<FactoryWeChatModalProps> = ({ task, onComplete, onClose }) => {
  const [input, setInput] = useState('');
  const [showVi, setShowVi] = useState(false);
  const [sent, setSent] = useState(false);

  const norm = input.toLowerCase().replace(/[^a-z]/g, '');
  const cands = task.candidates.filter((c) => norm.length > 0 && c.pinyin.startsWith(norm));

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl border-2 border-emerald-400 bg-white text-slate-800 overflow-hidden shadow-2xl animate-pop">
        <div className="bg-emerald-600 px-4 py-3 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5" />
            <div>
              <div className="text-sm font-black">{task.senderName}</div>
              <div className="text-[11px] text-emerald-100">{task.senderRole} • Đọc & Gõ Pinyin</div>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-emerald-700 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          <div className="flex items-start gap-2.5">
            <div className="w-12 h-12 rounded-full bg-sky-100 border border-sky-300 overflow-hidden shrink-0 flex items-start justify-center pt-1">
              <img src={`/sprites/factory/${task.avatarKey === 'fac_boss' ? 'director' : 'worker_qc'}.png`} alt="" className="w-[82%] h-auto" />
            </div>
            <div className="flex-1 rounded-2xl rounded-tl-none bg-slate-100 p-3">
              <div className="font-hanzi text-base font-black text-slate-900">{task.incomingHanzi}</div>
              <div className="text-xs font-semibold text-amber-700 mt-0.5">{task.incomingPinyin}</div>
              {showVi && <div className="text-xs font-bold text-emerald-700 mt-1">{task.incomingVi}</div>}
              <div className="flex gap-3 mt-2 text-[11px] font-bold">
                <button type="button" onClick={() => speakChinese(task.incomingHanzi, 0.85)} className="text-sky-700 cursor-pointer">
                  🔊 Nghe
                </button>
                <button type="button" onClick={() => setShowVi(true)} className="text-amber-700 cursor-pointer">
                  Dịch gợi ý
                </button>
              </div>
            </div>
          </div>

          {sent ? (
            <div className="flex justify-end">
              <div className="rounded-2xl bg-emerald-500 text-white px-4 py-2 font-hanzi font-black">
                {task.targetHanzi} ✓ (+{task.rewardMoney}¥)
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 space-y-2">
              <div className="text-xs font-bold text-slate-700 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" /> {task.promptVi}
              </div>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Gõ Pinyin (VD: ${task.targetPinyin})...`}
                autoFocus
                className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 focus:border-emerald-500 outline-none text-sm font-mono-num"
              />
              <div className="min-h-10 flex items-center gap-2 flex-wrap">
                {cands.length > 0 ? (
                  cands.map((c, i) => (
                    <button
                      key={c.pinyin}
                      type="button"
                      onClick={() => {
                        if (c.pinyin === task.targetPinyin) {
                          setSent(true);
                          speakChinese(c.hanzi, 0.9);
                          setTimeout(() => onComplete(task.rewardMoney), 700);
                        } else {
                          setInput('');
                        }
                      }}
                      className="px-3 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-hanzi font-black text-sm cursor-pointer"
                    >
                      {i + 1}. {c.hanzi} <span className="font-sans text-[11px] font-normal">({c.vi})</span>
                    </button>
                  ))
                ) : (
                  <span className="text-xs text-slate-400 italic">Gõ Pinyin để hiện chữ Hán...</span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   6. FACTORY HANZI STROKE WRITER MODAL (写字)
   ========================================================= */
interface FactoryHanziModalProps {
  initialChar?: string;
  onSuccess: (char: string) => void;
  onClose: () => void;
}

const WRITABLE_FACTORY = FACTORY_VOCAB.filter((v) => v.writableChar);

export const FactoryHanziModal: React.FC<FactoryHanziModalProps> = ({ initialChar, onSuccess, onClose }) => {
  const [vocab, setVocab] = useState(
    () => WRITABLE_FACTORY.find((v) => v.writableChar === initialChar) || WRITABLE_FACTORY[0]
  );
  const [done, setDone] = useState(false);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<HanziWriter | null>(null);
  const char = vocab.writableChar || '开';

  useEffect(() => {
    if (!boxRef.current) return;
    boxRef.current.innerHTML = '';
    setDone(false);

    const w = HanziWriter.create(boxRef.current, char, {
      width: 210,
      height: 210,
      padding: 14,
      showOutline: true,
      strokeColor: '#0284c7',
      outlineColor: '#cbd5e1',
      drawingColor: '#16a34a',
      drawingWidth: 16,
    });
    writerRef.current = w;
    w.quiz({
      onComplete: () => {
        setDone(true);
        speakChinese(vocab.hanzi, 0.85);
        setTimeout(() => onSuccess(char), 800);
      },
    });
  }, [char, vocab.hanzi, onSuccess]);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl border-2 border-indigo-300 bg-white text-slate-800 p-5 shadow-2xl animate-pop">
        <div className="flex items-center justify-between mb-3">
          <div className="font-black text-base flex items-center gap-2">
            <PenTool className="w-5 h-5 text-indigo-600" /> Luyện Viết Nét Công Xưởng (写字)
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100 cursor-pointer">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-2 mb-3">
          {WRITABLE_FACTORY.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setVocab(v)}
              className={`px-2.5 py-1 rounded-lg border font-hanzi font-black text-sm shrink-0 cursor-pointer ${
                vocab.id === v.id ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-50 border-slate-200'
              }`}
            >
              {v.writableChar}
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center">
          <div className="mb-2 text-center">
            <span className="font-hanzi text-2xl font-black text-indigo-700">{char}</span>
            <span className="text-xs font-semibold text-slate-600 ml-2">
              {vocab.hanzi} ({vocab.pinyin}) — {vocab.meaningVi}
            </span>
          </div>
          <div className="rounded-2xl border-2 border-indigo-200 bg-slate-50 p-2">
            <div ref={boxRef} className="cursor-crosshair touch-none" />
          </div>
          <div className="w-full flex items-center justify-between mt-3 text-xs">
            <button
              type="button"
              onClick={() => writerRef.current?.animateCharacter()}
              className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold cursor-pointer"
            >
              👁️ Xem mẫu nét
            </button>
            {done && <span className="font-black text-emerald-600">✓ Chuẩn nét! +25 XP Viết</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   7. PROMOTION CELEBRATION MODAL (🎉 THĂNG CHỨC!)
   ========================================================= */
interface PromotionModalProps {
  rank: CareerRank;
  onClose: () => void;
}

export const PromotionModal: React.FC<PromotionModalProps> = ({ rank, onClose }) => {
  useEffect(() => {
    speakChinese(`恭喜晋升！${rank.titleZh}！`, 0.9);
  }, [rank.titleZh]);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl border-4 border-amber-400 bg-gradient-to-b from-[#fffdf5] to-[#fef3c7] text-slate-800 p-6 text-center shadow-2xl animate-pop">
        <div className="text-4xl mb-2">🏆✨🎉</div>
        <div className="text-xs font-black uppercase tracking-widest text-amber-700 mb-1">
          Chúc mừng thăng chức! (恭喜晋升)
        </div>
        <h2 className="text-2xl font-black text-slate-900">{rank.titleVi}</h2>
        <div className="font-hanzi text-xl font-black text-sky-700 mt-0.5">
          {rank.titleZh} <span className="text-xs font-sans text-amber-700">({rank.pinyin})</span>
        </div>
        <div className="my-4 rounded-2xl bg-white/90 border border-amber-200 p-3.5 text-xs text-slate-700 font-semibold">
          🔓 Quyền lợi & công đoạn mới: <br />
          <span className="text-sky-800 font-bold">{rank.unlockDescVi}</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 border-b-4 border-orange-700 active:border-b-0 active:translate-y-0.5 text-white font-black text-sm shadow-lg cursor-pointer"
        >
          Nhận Thẻ Chức Vụ Mới! (继续加油)
        </button>
      </div>
    </div>
  );
};

/* =========================================================
   8. SPEAKING REPORT MODAL (🗣️ BÁO CÁO SẾP — 口语)
   ========================================================= */
const REPORT_PHRASES = [
  {
    hanzi: '报告厂长，产线一切正常',
    pinyin: 'Bàogào chàngzhǎng, chǎnxiàn yīqiè zhèngcháng',
    vi: 'Báo cáo Giám đốc, dây chuyền mọi thứ đều bình thường!',
    keywords: ['报告', '厂长', '正常', '产线'],
    options: [
      { hanzi: '报告厂长，产线一切正常！', pinyin: 'Bàogào chàngzhǎng, chǎnxiàn yīqiè zhèngcháng!', correct: true },
      { hanzi: '我要下班回家睡觉！', pinyin: 'Wǒ yào xiàbān huíjiā shuìjiào!', correct: false },
    ],
  },
  {
    hanzi: '贴片机已经修好了',
    pinyin: 'Tiēpiànjī yǐjīng xiūhǎo le',
    vi: 'Máy gắn chip SMT đã sửa xong rồi ạ!',
    keywords: ['贴片机', '修好', '好了'],
    options: [
      { hanzi: '贴片机已经修好了！', pinyin: 'Tiēpiànjī yǐjīng xiūhǎo le!', correct: true },
      { hanzi: '今天没有订单！', pinyin: 'Jīntiān méiyǒu dìngdān!', correct: false },
    ],
  },
  {
    hanzi: '今天良率达到百分之九十八',
    pinyin: 'Jīntiān liánglǜ dádào bǎifēnzhī jiǔshíbā',
    vi: 'Hôm nay tỷ lệ Yield đạt 98% ạ!',
    keywords: ['良率', '九十八', '今天'],
    options: [
      { hanzi: '今天良率达到百分之九十八！', pinyin: 'Jīntiān liánglǜ dádào bǎifēnzhī jiǔshíbā!', correct: true },
      { hanzi: '全部都是不良品！', pinyin: 'Quánbù dōu shì bùliángpǐn!', correct: false },
    ],
  },
];

interface SpeakingReportModalProps {
  onSuccess: (bonus: number) => void;
  onClose: () => void;
}

export const SpeakingReportModal: React.FC<SpeakingReportModalProps> = ({ onSuccess, onClose }) => {
  const [phrase] = useState(() => REPORT_PHRASES[Math.floor(Math.random() * REPORT_PHRASES.length)]);
  const [quiet, setQuiet] = useState(!isSpeechRecognitionSupported());
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState('');
  const [err, setErr] = useState('');
  const [done, setDone] = useState(false);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    speakChinese(phrase.hanzi, 0.85);
    return () => stopRef.current?.();
  }, [phrase.hanzi]);

  const startMic = () => {
    setErr('');
    setHeard('');
    setListening(true);
    stopRef.current = startChineseListening(
      (txt) => {
        setHeard(txt);
        const ok = phrase.keywords.some((k) => txt.includes(k));
        if (ok) {
          setDone(true);
          setTimeout(() => onSuccess(25), 650);
        } else {
          setErr(`Nghe được "${txt}" — thử nói rõ lại nhé!`);
        }
      },
      (e) => setErr(e),
      () => setListening(false)
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl border-2 border-emerald-400 bg-white text-slate-800 p-5 shadow-2xl animate-pop">
        <div className="flex items-center justify-between mb-3">
          <div className="font-black text-base flex items-center gap-2 text-emerald-800">
            <Mic className="w-5 h-5 text-emerald-600" /> Báo Cáo Sếp (口语汇报 • +25¥)
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100 cursor-pointer">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-center mb-4">
          <div className="text-xs font-bold text-amber-700">{phrase.pinyin}</div>
          <div className="font-hanzi text-2xl font-black text-slate-900 my-1">{phrase.hanzi}</div>
          <div className="text-xs text-slate-500 mb-3">{phrase.vi}</div>
          <button
            type="button"
            onClick={() => speakChinese(phrase.hanzi, 0.8)}
            className="px-3 py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-800 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" /> Nghe mẫu phát âm
          </button>
        </div>

        {done ? (
          <div className="py-3 text-center text-emerald-600 font-black text-sm">
            🎉 Sếp khen: "干得好!" (+25¥ & +24 XP Nói!)
          </div>
        ) : !quiet ? (
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={listening ? () => stopRef.current?.() : startMic}
              className={`w-full py-3 rounded-2xl font-black text-sm text-white border-b-4 active:border-b-0 active:translate-y-0.5 cursor-pointer ${
                listening
                  ? 'bg-rose-500 border-rose-700 animate-pulse'
                  : 'bg-emerald-500 hover:bg-emerald-400 border-emerald-700'
              }`}
            >
              {listening ? '🎙️ Đang nghe bạn nói tiếng Trung...' : '🎙️ Bấm để nói báo cáo (zh-CN)'}
            </button>
            {heard && <div className="text-xs text-center text-sky-700 font-bold">Nghe được: {heard}</div>}
            {err && <div className="text-xs text-center text-rose-600 font-semibold">{err}</div>}
            <button
              type="button"
              onClick={() => setQuiet(true)}
              className="w-full py-2 text-xs font-bold text-slate-500 hover:text-slate-700 cursor-pointer"
            >
              🔇 Không tiện bật Mic? Chuyển Chế độ Im Lặng
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {phrase.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  speakChinese(opt.hanzi, 0.88);
                  if (opt.correct) {
                    setDone(true);
                    setTimeout(() => onSuccess(20), 600);
                  } else {
                    setErr('Câu này sếp mắng chết! Chọn lại nhé.');
                  }
                }}
                className="w-full p-3 rounded-2xl bg-slate-50 hover:bg-emerald-50 border-2 border-slate-200 hover:border-emerald-400 text-left cursor-pointer"
              >
                <div className="font-hanzi font-black text-slate-900">{opt.hanzi}</div>
                <div className="text-xs text-amber-700">{opt.pinyin}</div>
              </button>
            ))}
            {err && <div className="text-xs text-center text-rose-600 font-bold">{err}</div>}
          </div>
        )}
      </div>
    </div>
  );
};
