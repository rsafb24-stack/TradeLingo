import React from 'react';
import { MascotSkinId } from '../../types';

interface MascotProps {
  skin?: MascotSkinId;
  mood?: 'idle' | 'happy' | 'thinking' | 'celebrate' | 'oops';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const MascotAvatar: React.FC<MascotProps> = ({
  skin = 'default_bull',
  mood = 'idle',
  size = 'md',
  className = ''
}) => {
  const sizeClasses = {
    sm: 'w-10 h-10 text-xl',
    md: 'w-16 h-16 text-3xl',
    lg: 'w-24 h-24 text-5xl',
    xl: 'w-32 h-32 text-6xl'
  };

  const getSkinTheme = () => {
    switch (skin) {
      case 'gold_bull':
        return {
          bg: 'bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 shadow-amber-500/30 ring-2 ring-amber-300',
          emoji: '🐂✨',
          label: '24K Gold Bull'
        };
      case 'wallst_suit':
        return {
          bg: 'bg-gradient-to-tr from-slate-800 to-slate-900 shadow-slate-900/40 ring-2 ring-emerald-500',
          emoji: '💼🐂',
          label: 'Wall St Bull'
        };
      case 'cyber_bull':
        return {
          bg: 'bg-gradient-to-tr from-cyan-500 via-purple-600 to-fuchsia-500 shadow-cyan-500/40 ring-2 ring-cyan-300',
          emoji: '🤖🐂',
          label: 'Cyber Algo Bull'
        };
      case 'default_bull':
      default:
        return {
          bg: 'bg-gradient-to-tr from-emerald-500 to-teal-600 shadow-emerald-500/30 ring-2 ring-emerald-300',
          emoji: '🐂',
          label: 'Lingo the Bull'
        };
    }
  };

  const theme = getSkinTheme();

  const getMoodAnimation = () => {
    switch (mood) {
      case 'happy':
        return 'animate-bounce';
      case 'celebrate':
        return 'animate-pulse scale-110 duration-300';
      case 'thinking':
        return 'animate-spin-slow';
      case 'oops':
        return 'animate-shake';
      case 'idle':
      default:
        return 'hover:scale-105 transition-transform duration-200';
    }
  };

  return (
    <div
      className={`relative rounded-2xl flex items-center justify-center shadow-lg cursor-pointer ${theme.bg} ${sizeClasses[size]} ${getMoodAnimation()} ${className}`}
      title={theme.label}
    >
      <span className="select-none filter drop-shadow">{theme.emoji}</span>
      {mood === 'celebrate' && (
        <span className="absolute -top-1 -right-1 text-sm animate-ping">⭐</span>
      )}
      {mood === 'happy' && (
        <span className="absolute -top-1 -right-1 text-xs">🔥</span>
      )}
    </div>
  );
};
