import React from 'react';
import { Monitor, Wrench, Volume2, Lock, Zap } from 'lucide-react';
import { CUSTOMER_ARCHETYPES } from '../data/curriculum';
import { PCStation, RepairPartId } from '../types/game';
import { CharacterAvatar } from './CharacterAvatar';

interface CafeFloorProps {
  pcs: PCStation[];
  selectedTool: RepairPartId | null;
  selectingPCForOrder: boolean;
  selectedPCId: number | null;
  hidePinyin: boolean;
  onSelectPC: (pcId: number) => void;
  onRepairPC: (pcId: number) => void;
  onSpeakRepair: (pc: PCStation) => void;
  onOpenShop: () => void;
}

export const CafeFloor: React.FC<CafeFloorProps> = ({
  pcs,
  selectedTool,
  selectingPCForOrder,
  selectedPCId,
  hidePinyin,
  onSelectPC,
  onRepairPC,
  onSpeakRepair,
  onOpenShop,
}) => {
  return (
    <div className="relative rounded-2xl border border-amber-500/20 bg-gradient-to-b from-[#171b2e] via-[#121626] to-[#0e111d] p-4 shadow-2xl overflow-hidden">
      {/* Decorative Chinatown Neon Header Strip */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-700/50">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.25)]">
            <span className="text-base">🏮</span>
            <span className="font-hanzi font-black text-red-400 tracking-wider text-sm">
              网吧区
            </span>
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-100">Phòng Máy Net Cỏ</h2>
            <p className="text-[11px] text-slate-400">
              {selectedTool
                ? '🔧 Đang cầm đồ nghề — Click vào máy đang hỏng để sửa!'
                : selectingPCForOrder
                ? '💻 Click chọn 1 máy trống để mở máy cho khách!'
                : 'Quan sát máy trống & xử lý sự cố khách báo bằng tiếng Trung'}
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
            ● Trống
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/25">
            ● Đang chơi
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/25">
            ● Báo hỏng
          </span>
        </div>
      </div>

      {/* 6 PC Stations Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {pcs.map((pc) => {
          if (!pc.unlocked) {
            return (
              <button
                key={pc.id}
                onClick={onOpenShop}
                className="group relative h-36 rounded-xl border border-dashed border-slate-700/80 bg-slate-900/40 hover:bg-slate-800/50 hover:border-amber-500/40 transition-all flex flex-col items-center justify-center gap-1.5 text-slate-500 hover:text-amber-300 cursor-pointer"
              >
                <Lock className="w-5 h-5 opacity-70 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold">Máy #{pc.id} (Chưa mở)</span>
                <span className="text-[11px] text-slate-500 group-hover:text-amber-200/80">
                  Mở khóa trong Cửa hàng 🛠️
                </span>
              </button>
            );
          }

          const isSelected = selectedPCId === pc.id;
          const isBroken = pc.status === 'broken';
          const isOccupied = pc.status === 'occupied';
          const isEmpty = pc.status === 'empty';
          const arch = pc.occupantId ? CUSTOMER_ARCHETYPES[pc.occupantId] : null;
          const pct = pc.totalTime > 0 ? Math.max(0, (pc.timeLeft / pc.totalTime) * 100) : 0;

          const handleClick = () => {
            if (isBroken) {
              if (selectedTool) {
                onRepairPC(pc.id);
              } else {
                onSpeakRepair(pc);
              }
            } else if (isEmpty) {
              onSelectPC(pc.id);
            }
          };

          return (
            <div
              key={pc.id}
              onClick={handleClick}
              className={`relative h-36 rounded-xl border p-3 transition-all cursor-pointer flex flex-col justify-between overflow-hidden ${
                isBroken
                  ? selectedTool
                    ? 'border-amber-400 bg-rose-950/50 animate-glow ring-2 ring-amber-400/60'
                    : 'border-rose-500/80 bg-rose-950/35 shadow-[0_0_20px_rgba(244,63,94,0.2)]'
                  : isSelected
                  ? 'border-amber-400 bg-amber-500/15 ring-2 ring-amber-400/50 shadow-lg'
                  : isEmpty
                  ? selectingPCForOrder
                    ? 'border-emerald-400/70 bg-emerald-950/25 hover:bg-emerald-900/35 hover:scale-[1.02]'
                    : 'border-slate-700/70 bg-slate-900/60 hover:border-slate-500'
                  : 'border-cyan-500/35 bg-cyan-950/20'
              }`}
            >
              {/* Top Row: PC number & tier */}
              <div className="flex items-center justify-between z-10">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[11px] font-mono-num font-bold ${
                      isBroken
                        ? 'bg-rose-500 text-white'
                        : isSelected
                        ? 'bg-amber-400 text-slate-950'
                        : isOccupied
                        ? 'bg-cyan-500/25 text-cyan-200'
                        : 'bg-emerald-500/20 text-emerald-300'
                    }`}
                  >
                    #{pc.id} • {pc.id}号机
                  </span>
                  {pc.tier === 'gaming' && (
                    <span title="PC Gaming RGB" className="text-amber-400">
                      <Zap className="w-3.5 h-3.5 fill-amber-400" />
                    </span>
                  )}
                </div>

                {isBroken && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSpeakRepair(pc);
                    }}
                    className="p-1 rounded-full bg-rose-500/30 hover:bg-rose-500/50 text-rose-100 transition"
                    title="Nghe lại báo lỗi"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Center Visual: Monitor + Seated Customer */}
              <div className="flex items-center justify-center gap-2 my-1 z-10">
                {isEmpty ? (
                  <div className="flex flex-col items-center text-slate-400">
                    <div
                      className={`w-12 h-9 rounded-md border-2 flex items-center justify-center ${
                        pc.tier === 'gaming'
                          ? 'border-purple-400/60 bg-purple-950/40'
                          : 'border-slate-600 bg-slate-800/80'
                      }`}
                    >
                      <Monitor className="w-4 h-4 opacity-60" />
                    </div>
                    <span className="text-[11px] font-medium mt-1 text-emerald-300/90">
                      {isSelected ? '✓ Đã chọn máy' : 'Sẵn sàng (空闲)'}
                    </span>
                  </div>
                ) : isBroken && pc.brokenSpeech ? (
                  <div className="w-full flex items-center gap-2">
                    {arch && <CharacterAvatar id={arch.id} mood="angry" size={44} />}
                    <div className="flex-1 min-w-0">
                      <div className="font-hanzi text-xs font-bold text-rose-200 truncate">
                        {pc.brokenSpeech.hanzi.replace('老板！', '')}
                      </div>
                      {!hidePinyin && (
                        <div className="text-[10px] text-rose-300/80 truncate">
                          {pc.brokenSpeech.pinyin.replace('Lǎobǎn! ', '')}
                        </div>
                      )}
                      <div className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-amber-300">
                        <Wrench className="w-3 h-3" />
                        {selectedTool ? 'Click để sửa ngay!' : 'Chọn đồ nghề bên dưới'}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full flex items-center gap-2.5">
                    {arch && (
                      <div className="relative">
                        <CharacterAvatar id={arch.id} mood="happy" size={46} />
                        <span className="absolute -bottom-0.5 -right-0.5 text-xs">🎮</span>
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-cyan-100 truncate">
                          {arch?.nameVi} ({arch?.nameZh})
                        </span>
                        <span className="font-mono-num text-cyan-300 text-[10px]">
                          {Math.ceil(pc.timeLeft)}s
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-800 rounded-full mt-1.5 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1 animate-flicker">
                        Đang cày game...
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Subtle Desk Base */}
              <div className="h-1 w-full rounded-full bg-slate-800/90" />
            </div>
          );
        })}
      </div>
    </div>
  );
};
