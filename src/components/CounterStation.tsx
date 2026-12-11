import React, { useState } from 'react';
import {
  Volume2,
  Turtle,
  Send,
  Mic,
  PenTool,
  Wrench,
  Sparkles,
  RotateCcw,
  Monitor,
  UtensilsCrossed,
} from 'lucide-react';
import {
  CUSTOMER_ARCHETYPES,
  MENU_ITEMS,
  MODIFIERS,
  REPAIR_PARTS,
} from '../data/curriculum';
import {
  CounterOrder,
  CustomerMood,
  MenuItemId,
  ModifierId,
  RepairPartId,
  SkillsState,
  VocabMastery,
} from '../types/game';
import { CharacterAvatar } from './CharacterAvatar';

interface CounterStationProps {
  order: CounterOrder | null;
  day: number;
  purchasedUpgrades: string[];
  masteryMap: Record<string, VocabMastery>;
  skills: SkillsState;
  selectedPCId: number | null;
  selectedHours: number | null;
  selectedFood: MenuItemId | null;
  selectedModifier: ModifierId | null;
  selectedTool: RepairPartId | null;
  onSelectHours: (h: number | null) => void;
  onSelectFood: (f: MenuItemId | null) => void;
  onSelectModifier: (m: ModifierId | null) => void;
  onSelectTool: (t: RepairPartId | null) => void;
  onClearTray: () => void;
  onServeOrder: () => void;
  onReplayAudio: (slow?: boolean) => void;
  onRequestHint: () => void;
  onOpenSpeaking: () => void;
  onOpenWritingPractice: () => void;
  onTokenClick: (hanzi: string) => void;
}

export const CounterStation: React.FC<CounterStationProps> = ({
  order,
  day,
  purchasedUpgrades,
  masteryMap,
  skills,
  selectedPCId,
  selectedHours,
  selectedFood,
  selectedModifier,
  selectedTool,
  onSelectHours,
  onSelectFood,
  onSelectModifier,
  onSelectTool,
  onClearTray,
  onServeOrder,
  onReplayAudio,
  onRequestHint,
  onOpenSpeaking,
  onOpenWritingPractice,
  onTokenClick,
}) => {
  const [peekedTokenIdx, setPeekedTokenIdx] = useState<number | null>(null);

  const arch = order ? CUSTOMER_ARCHETYPES[order.archetypeId] : null;
  const patiencePct = order ? Math.max(0, (order.patienceLeft / order.maxPatience) * 100) : 100;

  let mood: CustomerMood = 'neutral';
  if (order) {
    if (patiencePct > 65) mood = 'happy';
    else if (patiencePct > 35) mood = 'neutral';
    else if (patiencePct > 15) mood = 'impatient';
    else mood = 'angry';
  }

  const availableMenu = MENU_ITEMS.filter(
    (m) => !m.requiresUpgrade || purchasedUpgrades.includes(m.requiresUpgrade)
  );

  // Adaptive scaffolding rules per word token!
  const shouldShowIcon = (vocabId?: string) => {
    if (order?.hintUsed) return true;
    if (day === 1) return true;
    if (!vocabId) return false;
    const m = masteryMap[vocabId]?.mastery ?? 0;
    return m < 45 && skills.reading.level <= 2;
  };

  const shouldShowPinyin = (vocabId?: string) => {
    if (order?.hintUsed) return true;
    if (day <= 2 && skills.reading.level === 1) return true;
    if (!vocabId) return skills.reading.level <= 2;
    const m = masteryMap[vocabId]?.mastery ?? 0;
    return m < 75 && skills.reading.level <= 3;
  };

  const selectedFoodDef = MENU_ITEMS.find((m) => m.id === selectedFood);
  const selectedModDef = MODIFIERS.find((m) => m.id === selectedModifier);

  return (
    <div className="space-y-4">
      {/* CUSTOMER AT COUNTER CARD */}
      <div className="relative rounded-2xl border border-amber-400/25 bg-gradient-to-br from-[#1b1f33] via-[#151828] to-[#111320] p-4 shadow-2xl">
        {!order || !arch ? (
          <div className="py-10 flex flex-col items-center justify-center text-center gap-2 text-slate-400">
            <div className="text-3xl animate-float">🏮</div>
            <p className="text-sm font-semibold text-slate-200">Đang đợi khách tiếp theo ghé quán...</p>
            <p className="text-xs text-slate-400">
              Bạn có thể tranh thủ dọn máy, sửa máy hỏng hoặc luyện viết chữ Hán!
            </p>
          </div>
        ) : (
          <div className="animate-pop">
            {/* Customer Header + Patience */}
            <div className="flex items-start gap-3.5">
              <div className="flex flex-col items-center gap-1">
                <CharacterAvatar id={arch.id} mood={mood} size={76} className="shadow-lg" />
                <span className="text-[11px] font-bold text-slate-200">{arch.nameVi}</span>
                <span className="font-hanzi text-[10px] text-amber-300/90">{arch.nameZh}</span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">{arch.roleVi}</span>
                    {order.audioOnly && !order.hintUsed && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/25 text-purple-200 border border-purple-400/40">
                        🎧 HSK 4 Audio-Only
                      </span>
                    )}
                  </div>
                  <span className="font-mono-num text-xs font-bold text-amber-300">
                    +{order.rewardMoney}¥
                  </span>
                </div>

                {/* Patience Bar */}
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-3">
                  <div
                    className={`h-full transition-all duration-300 ${
                      patiencePct > 50
                        ? 'bg-gradient-to-r from-emerald-400 to-teal-300'
                        : patiencePct > 25
                        ? 'bg-gradient-to-r from-amber-400 to-orange-400'
                        : 'bg-gradient-to-r from-rose-500 to-red-500'
                    }`}
                    style={{ width: `${patiencePct}%` }}
                  />
                </div>

                {/* Adaptive Chinese Speech Bubble */}
                <div className="relative rounded-xl bg-[#0c0f1a] border border-slate-700/80 p-3.5 shadow-inner">
                  {order.audioOnly && !order.hintUsed ? (
                    <div className="py-2 flex flex-col items-center justify-center gap-2 text-center">
                      <p className="text-xs text-purple-200 font-medium">
                        🎧 Thử thách Nghe Thuần! Bấm Nghe lại để hiểu khách gọi gì.
                      </p>
                      <button
                        onClick={() => onReplayAudio(false)}
                        className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" /> Phát giọng nói khách
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-end gap-x-2 gap-y-2">
                      {order.tokens.map((tok, idx) => {
                        const showPin = shouldShowPinyin(tok.vocabId);
                        const showIco = shouldShowIcon(tok.vocabId);
                        const isPeeked = peekedTokenIdx === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setPeekedTokenIdx(isPeeked ? null : idx);
                              onTokenClick(tok.hanzi);
                            }}
                            className="group relative flex flex-col items-center px-1.5 py-1 rounded-lg hover:bg-amber-400/10 transition cursor-pointer"
                            title="Click để nghe & xem nghĩa từ này"
                          >
                            {showPin || isPeeked ? (
                              <span className="text-[11px] text-amber-300/90 font-medium leading-none mb-1">
                                {tok.pinyin}
                              </span>
                            ) : (
                              <span className="text-[10px] text-slate-600 leading-none mb-1">•••</span>
                            )}
                            <span className="font-hanzi text-lg sm:text-xl font-bold text-white leading-tight flex items-center gap-1">
                              {tok.hanzi}
                              {showIco && tok.icon && (
                                <span className="text-base">{tok.icon}</span>
                              )}
                            </span>
                            {(isPeeked || order.hintUsed) && (
                              <span className="text-[10px] text-emerald-300 mt-0.5 font-medium">
                                {tok.meaningVi}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Audio & Hint Controls */}
                  <div className="flex flex-wrap items-center gap-2 mt-3 pt-2.5 border-t border-slate-800/90">
                    <button
                      type="button"
                      onClick={() => onReplayAudio(false)}
                      className="px-2.5 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/30 text-sky-200 text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Nghe lại
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onRequestHint();
                        onReplayAudio(true);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 text-amber-200 text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
                      title="Nhờ khách nói chậm & hiện Pinyin + nghĩa tiếng Việt"
                    >
                      <Turtle className="w-3.5 h-3.5" /> 慢一点 (Chậm lại / Gợi ý)
                    </button>

                    {order.speakingPrompt && (
                      <button
                        type="button"
                        onClick={onOpenSpeaking}
                        className="ml-auto px-2.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-xs font-bold inline-flex items-center gap-1.5 transition animate-pulse cursor-pointer"
                      >
                        <Mic className="w-3.5 h-3.5" /> Nói chào (+Tip & XP Nói!)
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* TACTILE WORKSTATIONS: PC HOURS + KITCHEN + TOOLBOX */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* 1. PC Hours Selector */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-700/70 bg-[#141827] p-3.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                <Monitor className="w-4 h-4" /> Mở Máy (开机)
              </h3>
              <span className="text-[11px] font-mono-num text-slate-400">
                {selectedPCId ? `Máy #${selectedPCId}` : 'Chưa chọn máy'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { h: 1, zh: '一小时', py: '1 giờ' },
                { h: 2, zh: '两小时', py: '2 giờ' },
                { h: 3, zh: '三小时', py: '3 giờ' },
              ].map((opt) => (
                <button
                  key={opt.h}
                  type="button"
                  onClick={() => onSelectHours(selectedHours === opt.h ? null : opt.h)}
                  className={`py-2 px-1.5 rounded-xl border text-center transition cursor-pointer ${
                    selectedHours === opt.h
                      ? 'bg-cyan-500/25 border-cyan-400 text-white shadow-[0_0_12px_rgba(34,211,238,0.25)]'
                      : 'bg-slate-900/70 border-slate-700/80 text-slate-300 hover:border-cyan-500/40'
                  }`}
                >
                  <div className="font-hanzi text-sm font-bold">{opt.zh}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{opt.py}</div>
                </button>
              ))}
            </div>
          </div>
          <p className="text-[11px] text-slate-400 mt-2.5">
            {selectedHours && !selectedPCId
              ? '👆 Click chọn 1 máy trống ở Phòng Máy phía trên!'
              : 'Chọn số giờ + chọn máy trống trên sơ đồ.'}
          </p>
        </div>

        {/* 2. Kitchen & Drink Counter */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-700/70 bg-[#141827] p-3.5">
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
              <UtensilsCrossed className="w-4 h-4" /> Quầy Bếp & Nước (厨房)
            </h3>
            <span className="text-[10px] text-slate-400">Chọn món + khẩu vị</span>
          </div>

          {/* Main Food/Drinks */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-2.5">
            {availableMenu.map((item) => {
              const active = selectedFood === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (active) {
                      onSelectFood(null);
                      onSelectModifier(null);
                    } else {
                      onSelectFood(item.id);
                      onSelectModifier(null);
                    }
                  }}
                  className={`p-2 rounded-xl border text-left transition flex items-center gap-2 cursor-pointer ${
                    active
                      ? 'bg-amber-500/20 border-amber-400 text-white shadow-[0_0_12px_rgba(251,191,36,0.2)]'
                      : 'bg-slate-900/70 border-slate-700/80 text-slate-300 hover:border-amber-500/40'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <div className="min-w-0">
                    <div className="font-hanzi text-xs font-bold truncate">{item.hanzi}</div>
                    <div className="text-[10px] text-slate-400 truncate">{item.nameVi}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Modifiers */}
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
            {MODIFIERS.map((mod) => {
              const valid = selectedFood ? mod.appliesTo.includes(selectedFood) : false;
              const active = selectedModifier === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  disabled={!valid}
                  onClick={() => onSelectModifier(active ? null : mod.id)}
                  className={`px-2 py-1 rounded-lg border text-[11px] font-medium transition inline-flex items-center gap-1 ${
                    !valid
                      ? 'opacity-35 border-slate-800 bg-slate-900/40 text-slate-500 cursor-not-allowed'
                      : active
                      ? 'bg-pink-500/25 border-pink-400 text-pink-100 cursor-pointer'
                      : 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-pink-400/50 cursor-pointer'
                  }`}
                >
                  <span>{mod.icon}</span>
                  <span className="font-hanzi">{mod.hanzi}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Repair Toolbox & Writing Quick Trigger */}
        <div className="lg:col-span-3 rounded-2xl border border-slate-700/70 bg-[#141827] p-3.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-rose-300 flex items-center gap-1.5">
                <Wrench className="w-4 h-4" /> Đồ Nghề (工具)
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {REPAIR_PARTS.map((part) => {
                const active = selectedTool === part.id;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => onSelectTool(active ? null : part.id)}
                    className={`p-2 rounded-xl border text-center transition cursor-pointer ${
                      active
                        ? 'bg-rose-500/25 border-rose-400 text-white ring-1 ring-rose-400'
                        : 'bg-slate-900/70 border-slate-700/80 text-slate-300 hover:border-rose-400/40'
                    }`}
                  >
                    <div className="text-lg leading-none">{part.icon}</div>
                    <div className="font-hanzi text-[11px] font-bold mt-1">{part.hanzi}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenWritingPractice}
            className="mt-2.5 w-full py-1.5 px-2.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/35 text-indigo-200 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            <PenTool className="w-3.5 h-3.5" /> Luyện Viết Nét (+XP)
          </button>
        </div>
      </div>

      {/* SERVE TRAY BAR */}
      <div className="rounded-2xl border border-amber-400/30 bg-gradient-to-r from-[#1a1e30] to-[#1d192a] px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-lg">
        <div className="flex items-center gap-2.5 flex-wrap text-xs">
          <span className="font-bold text-slate-300">Khay phục vụ:</span>
          {!selectedHours && !selectedFoodDef ? (
            <span className="text-slate-500 italic">Chưa chọn máy hoặc món nào...</span>
          ) : (
            <>
              {selectedHours && (
                <span className="px-2.5 py-1 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 font-semibold">
                  💻 {selectedPCId ? `Máy #${selectedPCId}` : 'Chưa chọn máy'} • {selectedHours}h
                </span>
              )}
              {selectedFoodDef && (
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-200 font-semibold">
                  {selectedFoodDef.icon} {selectedFoodDef.hanzi}
                  {selectedModDef ? ` + ${selectedModDef.icon} ${selectedModDef.hanzi}` : ''}
                </span>
              )}
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClearTray}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer"
            title="Xóa khay"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={!order || (!selectedHours && !selectedFood)}
            onClick={onServeOrder}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-extrabold text-sm inline-flex items-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.35)] transition cursor-pointer"
          >
            <Send className="w-4 h-4" /> Giao Khách (上菜 / 开机)
            <Sparkles className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
