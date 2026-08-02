import React from 'react';
import { Compass, LineChart, Trophy, RefreshCw, ShoppingBag, Bot } from 'lucide-react';

interface NavigationProps {
  activeTab: 'skillTree' | 'arena' | 'leagues' | 'vault' | 'shop';
  onSelectTab: (tab: 'skillTree' | 'arena' | 'leagues' | 'vault' | 'shop') => void;
  onOpenAITutor: () => void;
  darkMode: boolean;
  mistakesCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  onSelectTab,
  onOpenAITutor,
  darkMode,
  mistakesCount
}) => {
  const navItems = [
    { id: 'skillTree' as const, label: 'Learn Tree', icon: Compass },
    { id: 'arena' as const, label: 'Paper Arena', icon: LineChart },
    { id: 'leagues' as const, label: 'Leagues', icon: Trophy },
    { id: 'vault' as const, label: 'Practice Vault', icon: RefreshCw, badge: mistakesCount },
    { id: 'shop' as const, label: 'Lingo Shop', icon: ShoppingBag },
  ];

  return (
    <>
      {/* Mobile Bottom Navigation Bar */}
      <nav className={`md:hidden fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-md px-2 py-1.5 flex items-center justify-around transition-colors ${
        darkMode ? 'bg-slate-900/95 border-slate-800' : 'bg-white/95 border-slate-200'
      }`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`relative flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
                isActive
                  ? 'text-emerald-500 font-bold scale-105'
                  : darkMode ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="text-[10px] tracking-tight">{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute top-0 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-black flex items-center justify-center animate-pulse">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Desktop Left Sidebar */}
      <aside className={`hidden md:flex flex-col w-60 fixed left-0 top-14 bottom-0 z-30 border-r p-4 transition-colors ${
        darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-slate-50/80 border-slate-200 text-slate-800'
      }`}>
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-2">Main Navigation</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold text-sm transition-all ${
                  isActive
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25 scale-[1.02]'
                    : darkMode
                    ? 'hover:bg-slate-800 text-slate-300'
                    : 'hover:bg-white text-slate-600 shadow-sm'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-emerald-500'}`} />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-xs font-black">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* AI Tutor Prominent Banner in Sidebar */}
        <div className="mt-auto pt-4">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-indigo-500/10 border border-emerald-500/20 text-center relative overflow-hidden">
            <div className="text-3xl mb-1">🐂💬</div>
            <h4 className="font-bold text-sm text-emerald-500 mb-1">Stuck on a Chart?</h4>
            <p className="text-xs text-slate-400 mb-3">Ask Lingo AI for instant market pattern explanations.</p>
            <button
              onClick={onOpenAITutor}
              className="w-full py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-md shadow-emerald-500/20 flex items-center justify-center gap-1.5 transition-transform hover:scale-[1.02]"
            >
              <Bot className="w-4 h-4" />
              Ask Lingo AI Coach
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
