import React from 'react';
import { CustomerArchetypeId, CustomerMood } from '../types/game';

interface CharacterAvatarProps {
  id: CustomerArchetypeId | 'boss';
  mood?: CustomerMood;
  size?: number;
  className?: string;
}

const BG_MAP: Record<CustomerArchetypeId | 'boss', string> = {
  boss: 'bg-amber-100 border-amber-400',
  xiaoming: 'bg-sky-100 border-sky-400',
  lijie: 'bg-pink-100 border-pink-400',
  qiangge: 'bg-orange-100 border-orange-400',
  meimei: 'bg-purple-100 border-purple-400',
  wangshu: 'bg-emerald-100 border-emerald-400',
};

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  id,
  mood = 'neutral',
  size = 64,
  className = '',
}) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`relative rounded-full border-2 overflow-hidden shrink-0 flex items-start justify-center shadow-md ${BG_MAP[id]} ${className}`}
    >
      <img
        src={`/sprites/${id}.png`}
        alt={id}
        draggable={false}
        className="w-[82%] h-auto object-contain object-top pt-1 select-none"
      />
      {mood === 'excited' && (
        <span className="absolute top-0.5 right-0.5 text-xs pointer-events-none">✨</span>
      )}
      {mood === 'angry' && (
        <span className="absolute top-0.5 right-0.5 text-xs pointer-events-none">💢</span>
      )}
    </div>
  );
};
