import React, { useState } from 'react';
import {
  BookOpen,
  ShoppingBag,
  Volume2,
  X,
  Check,
  Sparkles,
  Award,
  ArrowRight,
  Headphones,
  Mic,
  Eye,
  PenTool,
} from 'lucide-react';
import { getNextLevelXp, VOCAB_LIST, VOCAB_MAP } from '../data/curriculum';
import {
  DaySummaryData,
  ShopUpgrade,
  SkillsState,
  SkillType,
  VocabCategory,
  VocabMastery,
} from '../types/game';
import { speakChinese } from '../utils/speech';

/* =========================================================
   1. VOCAB NOTEBOOK & 4-SKILL PROGRESS MODAL (Sổ Tay Chủ Quán)
   ========================================================= */
interface VocabNotebookModalProps {
  skills: SkillsState;
  masteryMap: Record<string, VocabMastery>;
  onPracticeChar: (char: string) => void;
  onClose: () => void;
}

const SKILL_META: Record<
  SkillType,
  { label: string; zh: string; color: string; bar: string; icon: React.ReactNode }
> = {
  listening: {
    label: 'Nghe',
    zh: '听力',
    color: 'text-sky-300',
    bar: 'from-sky-400 to-cyan-400',
    icon: <Headphones className="w-4 h-4" />,
  },
  speaking: {
    label: 'Nói',
    zh: '口语',
    color: 'text-emerald-300',
    bar: 'from-emerald-400 to-teal-400',
    icon: <Mic className="w-4 h-4" />,
  },
  reading: {
    label: 'Đọc',
    zh: '阅读',
    color: 'text-amber-300',
    bar: 'from-amber-400 to-orange-400',
    icon: <Eye className="w-4 h-4" />,
  },
  writing: {
    label: 'Viết / Gõ',
    zh: '书写',
    color: 'text-indigo-300',
    bar: 'from-indigo-400 to-purple-400',
    icon: <PenTool className="w-4 h-4" />,
  },
};

export const VocabNotebookModal: React.FC<VocabNotebookModalProps> = ({
  skills,
  masteryMap,
  onPracticeChar,
  onClose,
}) => {
  const [filter, setFilter] = useState<VocabCategory | 'all'>('all');
  const filtered = filter === 'all' ? VOCAB_LIST : VOCAB_LIST.filter((v) => v.category === filter);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-2xl border border-amber-500/35 bg-[#131726] shadow-2xl animate-pop overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-base font-bold text-white">Sổ Tay Chủ Quán & 4 Kỹ Năng</h3>
              <p className="text-xs text-slate-400">
                Từ đạt ≥45% sẽ ẩn icon, ≥75% sẽ ẩn Pinyin để bạn phản xạ như người bản xứ!
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-5">
          {/* 4-Skill Level Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {(Object.keys(SKILL_META) as SkillType[]).map((key) => {
              const meta = SKILL_META[key];
              const prog = skills[key];
              const nextXp = getNextLevelXp(prog.level);
              const pct = Math.min(100, Math.round((prog.xp / nextXp) * 100));
              return (
                <div
                  key={key}
                  className="rounded-xl bg-[#0d101b] border border-slate-800 p-3 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`inline-flex items-center gap-1 text-xs font-bold ${meta.color}`}>
                      {meta.icon} {meta.label}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-mono-num font-bold text-amber-300">
                      HSK {prog.level}
                    </span>
                  </div>
                  <div className="font-hanzi text-xs text-slate-400 mb-2">{meta.zh} • {prog.xp} XP</div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${meta.bar}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'Tất cả' },
              { id: 'drink', label: '🥤 Nước' },
              { id: 'food', label: '🍜 Đồ ăn' },
              { id: 'topping', label: '🍳 Khẩu vị' },
              { id: 'pc', label: '💻 Máy tính' },
              { id: 'repair', label: '🔧 Sửa máy' },
              { id: 'phrase', label: '💬 Giao tiếp' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id as VocabCategory | 'all')}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                  filter === cat.id
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Vocab Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {filtered.map((v) => {
              const m = masteryMap[v.id]?.mastery ?? 0;
              return (
                <div
                  key={v.id}
                  className="rounded-xl bg-[#0d101b] border border-slate-800 hover:border-slate-700 p-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-2xl">{v.icon}</span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-hanzi text-base font-bold text-white">{v.hanzi}</span>
                        <span className="text-xs text-amber-300">{v.pinyin}</span>
                      </div>
                      <div className="text-xs text-slate-400 truncate">{v.meaningVi}</div>
                      <div className="flex items-center gap-2 mt-1.5">
                        <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-amber-400 to-emerald-400"
                            style={{ width: `${m}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-mono-num text-slate-400">{m}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => speakChinese(v.hanzi, 0.85)}
                      className="p-2 rounded-lg bg-sky-500/15 hover:bg-sky-500/30 text-sky-300 cursor-pointer"
                      title="Nghe phát âm"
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
                        className="p-2 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/30 text-indigo-300 cursor-pointer"
                        title={`Tập viết chữ ${v.writableChar}`}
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
   2. SHOP UPGRADES MODAL (Cửa Hàng Nâng Cấp Quán)
   ========================================================= */
interface ShopUpgradeModalProps {
  money: number;
  upgrades: ShopUpgrade[];
  onBuyUpgrade: (id: string) => void;
  onClose: () => void;
}

export const ShopUpgradeModal: React.FC<ShopUpgradeModalProps> = ({
  money,
  upgrades,
  onBuyUpgrade,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-xl max-h-[85vh] flex flex-col rounded-2xl border border-amber-500/35 bg-[#131726] shadow-2xl animate-pop overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-base font-bold text-white">Nâng Cấp Quán Net Cỏ (升级商店)</h3>
              <p className="text-xs text-slate-400">
                Tiền hiện có: <span className="font-mono-num font-bold text-amber-300">{money}¥</span>
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-3">
          {upgrades.map((up) => {
            const canAfford = money >= up.cost && !up.purchased;
            return (
              <div
                key={up.id}
                className={`rounded-xl border p-3.5 flex items-center justify-between gap-3 transition ${
                  up.purchased
                    ? 'bg-emerald-950/20 border-emerald-500/30'
                    : 'bg-[#0d101b] border-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-slate-800/80 flex items-center justify-center text-2xl">
                    {up.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">{up.nameVi}</span>
                      <span className="font-hanzi text-xs text-amber-300">({up.nameZh})</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{up.descriptionVi}</p>
                  </div>
                </div>

                {up.purchased ? (
                  <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold inline-flex items-center gap-1 shrink-0">
                    <Check className="w-4 h-4" /> Đã mua
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => onBuyUpgrade(up.id)}
                    className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-mono-num font-extrabold text-xs shrink-0 transition cursor-pointer disabled:cursor-not-allowed"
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
   3. DAY SUMMARY MODAL (Tổng Kết Ca Trực)
   ========================================================= */
interface DaySummaryModalProps {
  summary: DaySummaryData;
  onNextDay: () => void;
  onOpenShop: () => void;
}

export const DaySummaryModal: React.FC<DaySummaryModalProps> = ({
  summary,
  onNextDay,
  onOpenShop,
}) => {
  const uniqueVocab = Array.from(new Set(summary.practicedVocabIds))
    .map((id) => VOCAB_MAP[id])
    .filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-2xl border border-amber-400/40 bg-[#141827] p-6 shadow-2xl animate-pop">
        <div className="text-center mb-5">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-400/40 text-amber-300 mb-2">
            <Award className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-black text-white">Hết Ca Ngày {summary.day}! 🌙</h2>
          <p className="text-xs text-slate-400 mt-1">
            Quán Net Cỏ Phố Hoa đang ngày càng đông khách!
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2.5 mb-4">
          <div className="rounded-xl bg-[#0d101b] border border-slate-800 p-3 text-center">
            <div className="text-[11px] text-slate-400">Doanh thu</div>
            <div className="font-mono-num text-lg font-black text-amber-300 mt-0.5">
              +{summary.moneyEarned}¥
            </div>
          </div>
          <div className="rounded-xl bg-[#0d101b] border border-slate-800 p-3 text-center">
            <div className="text-[11px] text-slate-400">Khách phục vụ</div>
            <div className="font-mono-num text-lg font-black text-cyan-300 mt-0.5">
              {summary.customersServed}
            </div>
          </div>
          <div className="rounded-xl bg-[#0d101b] border border-slate-800 p-3 text-center">
            <div className="text-[11px] text-slate-400">Tiền Tip</div>
            <div className="font-mono-num text-lg font-black text-emerald-300 mt-0.5">
              +{summary.tipsEarned}¥
            </div>
          </div>
        </div>

        {/* Practiced Vocab Review */}
        {uniqueVocab.length > 0 && (
          <div className="rounded-xl bg-[#0d101b] border border-slate-800 p-3.5 mb-5">
            <div className="text-xs font-bold text-slate-300 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Từ vựng vừa dùng thực chiến hôm nay:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {uniqueVocab.slice(0, 10).map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => speakChinese(v.hanzi, 0.85)}
                  className="px-2.5 py-1 rounded-lg bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{v.icon}</span>
                  <span className="font-hanzi font-bold text-white">{v.hanzi}</span>
                  <span className="text-amber-300 text-[10px]">{v.pinyin}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenShop}
            className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-sm inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" /> Nâng Cấp Quán
          </button>
          <button
            type="button"
            onClick={onNextDay}
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-sm inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            Sang Ngày {summary.day + 1} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
