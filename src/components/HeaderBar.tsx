import React from 'react';
import { UserStats } from '../types';
import { LEAGUE_TIERS } from '../data/leagues';
import { Flame, Heart, Gem, Trophy, Bot, Moon, Sun, ShoppingBag, Target } from 'lucide-react';

interface HeaderBarProps {
  stats: UserStats;
  onOpenShop: () => void;
  onOpenHeartModal: () => void;
  onOpenAITutor: () => void;
  onOpenMissions: () => void;
  unclaimedMissionsCount?: number;
  onSelectTab: (tab: 'skillTree' | 'arena' | 'leagues' | 'vault' | 'shop') => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  stats,
  onOpenShop,
  onOpenHeartModal,
  onOpenAITutor,
  onOpenMissions,
  unclaimedMissionsCount = 0,
  onSelectTab,
  darkMode,
  onToggleDarkMode
}) => {
  const currentLeague = LEAGUE_TIERS.find(l => l.tier === stats.leagueTier) || LEAGUE_TIERS[0];

  return (
    <header className={`sticky top-0 z-40 w-full backdrop-blur-md border-b px-4 py-2.5 transition-colors ${
      darkMode 
        ? 'bg-slate-900/90 border-slate-800 text-slate-100' 
        : 'bg-white/90 border-slate-200 text-slate-800'
    }`}>
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
        {/* Logo & Brand */}
        <div 
          onClick={() => onSelectTab('skillTree')} 
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-xl font-black text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            🐂
          </div>
          <div className="hidden sm:flex flex-col leading-none">
            <div className="flex items-center gap-0.5">
              <span className="text-lg font-black tracking-tight text-emerald-500">Trade</span>
              <span className={`text-lg font-black tracking-tight ${darkMode ? 'text-white' : 'text-slate-800'}`}>Lingo</span>
            </div>
            <span className="text-[10px] font-semibold text-slate-400 tracking-wide">www.tradelingo.com</span>
          </div>
        </div>

        {/* Stats & Currencies Bar */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Daily Missions Trigger */}
          <button
            onClick={onOpenMissions}
            className="relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-bold bg-teal-500/10 text-teal-400 border border-teal-500/30 hover:bg-teal-500/20 transition-all"
            title="Daily Trading Missions"
          >
            <Target className="w-4 h-4 text-teal-400" />
            <span className="hidden xs:inline">Missions</span>
            {unclaimedMissionsCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-amber-400 text-slate-950 font-black text-[10px] flex items-center justify-center animate-bounce">
                {unclaimedMissionsCount}
              </span>
            )}
          </button>

          {/* Streak Flame */}
          <button 
            onClick={() => onSelectTab('skillTree')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-bold transition-all ${
              stats.currentStreak > 0 
                ? 'bg-amber-500/10 text-amber-500 border border-amber-500/30 hover:bg-amber-500/20' 
                : 'bg-slate-500/10 text-slate-400 border border-slate-500/20'
            }`}
            title="Daily Learning Streak"
          >
            <Flame className={`w-4 h-4 ${stats.currentStreak > 0 ? 'text-amber-500 fill-amber-500 animate-pulse' : ''}`} />
            <span>{stats.currentStreak}d</span>
            {stats.streakFreezeActive && (
              <span className="text-[10px] bg-cyan-500/20 text-cyan-400 px-1 rounded">🛡️</span>
            )}
          </button>

          {/* Hearts */}
          <button 
            onClick={onOpenHeartModal}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-bold bg-rose-500/10 text-rose-500 border border-rose-500/30 hover:bg-rose-500/20 transition-all"
            title="Hearts Vitality (Click to Refill)"
          >
            <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
            <span>{stats.hearts}/{stats.maxHearts}</span>
          </button>

          {/* Gems */}
          <button 
            onClick={onOpenShop}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-bold bg-amber-400/10 text-amber-500 border border-amber-400/30 hover:bg-amber-400/20 transition-all"
            title="Virtual Gems Wallet (Click to open Shop)"
          >
            <Gem className="w-4 h-4 fill-amber-400 text-amber-500" />
            <span>{stats.gems}</span>
          </button>

          {/* League Tier Badge */}
          <button 
            onClick={() => onSelectTab('leagues')}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 hover:bg-indigo-500/20 transition-all"
            title="Weekly League Rankings"
          >
            <span className="text-sm">{currentLeague.badge}</span>
            <span>{stats.leagueTier}</span>
          </button>

          {/* AI Coach Trigger Button */}
          <button
            onClick={onOpenAITutor}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/20 hover:scale-105 active:scale-95 transition-all"
            title="Ask Lingo AI Trade Tutor"
          >
            <Bot className="w-4 h-4" />
            <span className="hidden md:inline">Ask Lingo AI</span>
          </button>

          {/* Shop Icon */}
          <button
            onClick={onOpenShop}
            className={`p-2 rounded-xl transition-colors ${
              darkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-600'
            }`}
            title="Lingo Shop"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            className={`p-2 rounded-xl transition-colors ${
              darkMode ? 'hover:bg-slate-800 text-amber-400' : 'hover:bg-slate-100 text-slate-600'
            }`}
            title="Toggle Dark/Light Mode"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
