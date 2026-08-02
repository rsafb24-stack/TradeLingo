import React from 'react';
import { DailyMission, UserStats } from '../../types';
import { getTimeUntilReset } from '../../utils/dailyMissions';
import { Target, Gem, CheckCircle2, Clock, Sparkles, ChevronRight } from 'lucide-react';

interface DailyMissionsCardProps {
  stats: UserStats;
  missions: DailyMission[];
  onOpenModal: () => void;
  onClaimMission: (missionId: string) => void;
  darkMode: boolean;
}

export const DailyMissionsCard: React.FC<DailyMissionsCardProps> = ({
  stats,
  missions,
  onOpenModal,
  onClaimMission,
  darkMode
}) => {
  const completedCount = missions.filter(m => m.completed).length;
  const claimableCount = missions.filter(m => m.completed && !m.claimed).length;

  return (
    <div className={`p-4 sm:p-5 rounded-3xl border mb-6 transition-all ${
      darkMode 
        ? 'bg-slate-900/80 border-slate-800 text-white' 
        : 'bg-white border-slate-200 text-slate-900 shadow-sm'
    }`}>
      {/* Header Row */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
            <Target className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-black text-sm tracking-tight">Daily Missions</h3>
              {claimableCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 font-black text-[10px] animate-pulse">
                  {claimableCount} CLAIMABLE
                </span>
              )}
            </div>
            <span className="text-[11px] text-slate-400 flex items-center gap-1 font-medium">
              <Clock className="w-3 h-3 text-emerald-400" />
              Resets in {getTimeUntilReset()}
            </span>
          </div>
        </div>

        <button
          onClick={onOpenModal}
          className="flex items-center gap-1 text-xs font-bold text-emerald-500 hover:text-emerald-400 transition-colors"
        >
          <span>View All ({completedCount}/3)</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Mission Bar Items */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {missions.map((m) => {
          const progressPct = Math.min(100, Math.round((m.progress / m.target) * 100));

          return (
            <div
              key={m.id}
              onClick={m.completed && !m.claimed ? () => onClaimMission(m.id) : onOpenModal}
              className={`p-3 rounded-2xl border cursor-pointer transition-all ${
                m.claimed
                  ? darkMode ? 'bg-slate-900/40 border-slate-800/60 opacity-60' : 'bg-slate-50 border-slate-200/80 opacity-70'
                  : m.completed
                  ? 'bg-gradient-to-r from-amber-500/15 via-amber-400/10 to-transparent border-amber-500/50 shadow-md shadow-amber-500/10 hover:scale-[1.02]'
                  : darkMode ? 'bg-slate-800/40 border-slate-800/80 hover:bg-slate-800/80' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-xs truncate max-w-[140px]">{m.title}</span>
                {m.claimed ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                ) : m.completed ? (
                  <span className="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 font-black text-[10px] flex items-center gap-1">
                    <Gem className="w-2.5 h-2.5 fill-slate-950" />
                    +{m.gemReward}
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-slate-400">
                    {m.progress}/{m.target}
                  </span>
                )}
              </div>

              {/* Progress Bar */}
              <div className="w-full h-1.5 rounded-full bg-slate-800/60 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    m.completed ? 'bg-amber-400' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
