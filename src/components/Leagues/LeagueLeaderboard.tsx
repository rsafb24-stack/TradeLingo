import React, { useState, useEffect } from 'react';
import { UserStats, LeagueParticipant } from '../../types';
import { LEAGUE_TIERS, MOCK_POD_USERS } from '../../data/leagues';
import { Trophy, ArrowUp, ArrowDown, Timer, Sparkles, Shield, Flame } from 'lucide-react';

interface LeagueProps {
  stats: UserStats;
  darkMode: boolean;
}

export const LeagueLeaderboard: React.FC<LeagueProps> = ({ stats, darkMode }) => {
  const currentTierInfo = LEAGUE_TIERS.find(l => l.tier === stats.leagueTier) || LEAGUE_TIERS[0];

  // Combine currentUser into 30 pod list
  const [podUsers, setPodUsers] = useState<LeagueParticipant[]>([]);

  useEffect(() => {
    const currentUserPodItem: LeagueParticipant = {
      id: "curr_user",
      name: "You (Trader)",
      avatar: "🐂",
      xp: stats.weeklyXp,
      isCurrentUser: true,
      trend: "up"
    };

    const fullList = [currentUserPodItem, ...MOCK_POD_USERS.map(u => ({ ...u, isCurrentUser: false }))];
    // Sort by XP descending
    fullList.sort((a, b) => b.xp - a.xp);
    setPodUsers(fullList);
  }, [stats.weeklyXp]);

  const currentUserRank = podUsers.findIndex(u => u.isCurrentUser) + 1;

  return (
    <div className="w-full max-w-3xl mx-auto pb-24 pt-4 px-4 space-y-8 animate-fade-in">
      {/* League Header Banner */}
      <div className={`p-6 rounded-3xl border shadow-lg relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6 ${
        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-gradient-to-r from-amber-500/10 via-yellow-500/5 to-white border-slate-200 text-slate-900'
      }`}>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-3xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-4xl shadow-inner">
            {currentTierInfo.badge}
          </div>
          <div>
            <span className="text-xs font-black uppercase text-amber-500 tracking-wider block mb-0.5">
              CURRENT WEEKLY LEAGUE
            </span>
            <h2 className="text-2xl font-black">{stats.leagueTier} League Pod</h2>
            <p className="text-xs text-slate-400 font-medium">
              Top 10 players are promoted to the next league tier on Sunday midnight!
            </p>
          </div>
        </div>

        {/* Weekly Reset Countdown */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-500 font-black text-xs shrink-0">
          <Timer className="w-4 h-4 animate-spin-slow" />
          <span>Reset in 2d 14h</span>
        </div>
      </div>

      {/* League Tiers Row Selector */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {LEAGUE_TIERS.map((tier) => {
          const isCurrent = tier.tier === stats.leagueTier;
          return (
            <div
              key={tier.tier}
              className={`px-4 py-2 rounded-2xl border text-xs font-black shrink-0 flex items-center gap-1.5 transition-all ${
                isCurrent
                  ? 'bg-amber-500 border-amber-500 text-slate-950 shadow-md scale-105'
                  : 'bg-slate-800/40 border-slate-700 text-slate-400 opacity-60'
              }`}
            >
              <span>{tier.badge}</span>
              <span>{tier.tier}</span>
            </div>
          );
        })}
      </div>

      {/* User Rank Card */}
      <div className={`p-4 rounded-2xl border flex items-center justify-between ${
        darkMode ? 'bg-emerald-950/40 border-emerald-800/50 text-emerald-200' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
      }`}>
        <div className="flex items-center gap-3">
          <span className="font-black text-lg text-emerald-500">#{currentUserRank}</span>
          <div>
            <span className="font-black text-sm block">Your Weekly Pod Rank</span>
            <span className="text-xs opacity-80">Accumulated {stats.weeklyXp} XP this week</span>
          </div>
        </div>
        {currentUserRank <= 10 && (
          <span className="text-xs font-black px-3 py-1 rounded-full bg-emerald-500 text-white shadow-sm">
            PROMOTION ZONE 🚀
          </span>
        )}
      </div>

      {/* Leaderboard Table */}
      <div className={`rounded-3xl border shadow-xl overflow-hidden ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="p-4 border-b dark:border-slate-800 flex items-center justify-between">
          <h4 className="font-black text-sm text-slate-400 uppercase tracking-wider">
            POD PARTICIPANTS (30 PLAYERS)
          </h4>
          <span className="text-xs font-bold text-amber-500">TOP 10 PROMOTE</span>
        </div>

        <div className="divide-y dark:divide-slate-800">
          {podUsers.map((user, idx) => {
            const rank = idx + 1;
            const isPromoteZone = rank <= 10;
            const isDemoteZone = rank >= 26;

            return (
              <div
                key={user.id}
                className={`px-5 py-3.5 flex items-center justify-between transition-colors ${
                  user.isCurrentUser
                    ? 'bg-emerald-500/15 font-black ring-2 ring-emerald-500/50 z-10'
                    : isPromoteZone
                    ? 'bg-emerald-500/5'
                    : isDemoteZone
                    ? 'bg-rose-500/5'
                    : 'hover:bg-slate-500/5'
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Rank Number */}
                  <span className={`w-6 text-center font-black text-sm ${
                    rank === 1 ? 'text-amber-400 text-base' : rank === 2 ? 'text-slate-300' : rank === 3 ? 'text-amber-600' : 'text-slate-400'
                  }`}>
                    {rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : `#${rank}`}
                  </span>

                  {/* Avatar & Name */}
                  <span className="text-xl">{user.avatar}</span>
                  <div>
                    <span className={`font-bold text-sm block ${
                      user.isCurrentUser ? 'text-emerald-500 font-black' : darkMode ? 'text-slate-200' : 'text-slate-800'
                    }`}>
                      {user.name}
                    </span>
                    {isPromoteZone && rank <= 10 && (
                      <span className="text-[10px] font-bold text-emerald-500">Promotion Zone</span>
                    )}
                    {isDemoteZone && (
                      <span className="text-[10px] font-bold text-rose-500">Demotion Risk</span>
                    )}
                  </div>
                </div>

                {/* XP Count */}
                <div className="flex items-center gap-2">
                  <span className="font-black text-sm text-amber-500">{user.xp} XP</span>
                  {user.trend === 'up' && <ArrowUp className="w-3.5 h-3.5 text-emerald-500" />}
                  {user.trend === 'down' && <ArrowDown className="w-3.5 h-3.5 text-rose-500" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
