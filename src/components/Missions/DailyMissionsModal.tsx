import React, { useState, useEffect } from 'react';
import { DailyMission, UserStats } from '../../types';
import { getTimeUntilReset } from '../../utils/dailyMissions';
import {
  Target,
  Gem,
  CheckCircle2,
  Clock,
  Sparkles,
  Gift,
  X,
  LineChart,
  BookOpen,
  RefreshCw,
  Bot,
  Trophy,
  ShieldCheck,
  Zap,
  ArrowRight
} from 'lucide-react';

interface DailyMissionsModalProps {
  stats: UserStats;
  missions: DailyMission[];
  onClose: () => void;
  onClaimMission: (missionId: string) => void;
  onClaimBonus: () => void;
  onNavigateTab: (tab: 'skillTree' | 'arena' | 'leagues' | 'vault' | 'shop') => void;
  onOpenAITutor: () => void;
  darkMode: boolean;
}

export const DailyMissionsModal: React.FC<DailyMissionsModalProps> = ({
  stats,
  missions,
  onClose,
  onClaimMission,
  onClaimBonus,
  onNavigateTab,
  onOpenAITutor,
  darkMode
}) => {
  const [timeLeft, setTimeLeft] = useState(getTimeUntilReset());
  const [claimedAnim, setClaimedAnim] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeUntilReset());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Helper to render icon for mission
  const renderMissionIcon = (iconName: string) => {
    switch (iconName) {
      case 'LineChart': return <LineChart className="w-5 h-5 text-emerald-500" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5 text-indigo-500" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-amber-500" />;
      case 'RefreshCw': return <RefreshCw className="w-5 h-5 text-cyan-500" />;
      case 'Bot': return <Bot className="w-5 h-5 text-teal-500" />;
      case 'Trophy': return <Trophy className="w-5 h-5 text-yellow-500" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-blue-500" />;
      case 'Zap': return <Zap className="w-5 h-5 text-amber-400" />;
      default: return <Target className="w-5 h-5 text-emerald-500" />;
    }
  };

  const allCompleted = missions.every(m => m.completed);
  const allClaimed = missions.every(m => m.claimed);
  const bonusClaimed = !!stats.allMissionsBonusClaimed;

  const handleClaim = (mId: string) => {
    setClaimedAnim(mId);
    onClaimMission(mId);
    setTimeout(() => setClaimedAnim(null), 1000);
  };

  const getShortcutAction = (type: string) => {
    switch (type) {
      case 'paper_trade':
      case 'win_trade':
      case 'stop_loss_trade':
        return { label: 'Go to Arena', action: () => { onClose(); onNavigateTab('arena'); } };
      case 'complete_lesson':
      case 'perfect_lesson':
        return { label: 'Go to Learn Tree', action: () => { onClose(); onNavigateTab('skillTree'); } };
      case 'vault_review':
        return { label: 'Go to Vault', action: () => { onClose(); onNavigateTab('vault'); } };
      case 'ai_tutor':
        return { label: 'Ask Lingo AI', action: () => { onClose(); onOpenAITutor(); } };
      default:
        return { label: 'Go to Tree', action: () => { onClose(); onNavigateTab('skillTree'); } };
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className={`w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden flex flex-col my-auto transition-colors ${
        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800/60 flex items-center justify-between bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-transparent">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tight">Daily Missions</h2>
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Resets in <strong className="text-slate-200">{timeLeft}</strong></span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-800/60 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          {/* Mission Items */}
          <div className="space-y-3">
            {missions.map((mission) => {
              const progressPct = Math.min(100, Math.round((mission.progress / mission.target) * 100));
              const isAnimating = claimedAnim === mission.id;
              const shortcut = getShortcutAction(mission.type);

              return (
                <div
                  key={mission.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    mission.claimed
                      ? darkMode
                        ? 'bg-slate-900/50 border-slate-800/80 opacity-75'
                        : 'bg-slate-50 border-slate-200 opacity-80'
                      : mission.completed
                      ? 'bg-gradient-to-r from-amber-500/10 via-amber-400/5 to-transparent border-amber-500/40 shadow-lg shadow-amber-500/10'
                      : darkMode
                      ? 'bg-slate-800/50 border-slate-800'
                      : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-start gap-3">
                      <div className={`p-2.5 rounded-xl border mt-0.5 ${
                        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
                      }`}>
                        {renderMissionIcon(mission.icon)}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm">{mission.title}</h4>
                        <p className="text-xs text-slate-400 leading-snug">{mission.description}</p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="flex items-center gap-1 text-xs font-black text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                            <Gem className="w-3 h-3 fill-amber-400" />
                            +{mission.gemReward} Gems
                          </span>
                          <span className="flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                            +{mission.xpReward} XP
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Button / Badge */}
                    <div className="flex-shrink-0">
                      {mission.claimed ? (
                        <div className="flex items-center gap-1 text-xs font-bold text-slate-400 bg-slate-800/60 px-3 py-1.5 rounded-xl border border-slate-700/50">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          <span>Claimed</span>
                        </div>
                      ) : mission.completed ? (
                        <button
                          onClick={() => handleClaim(mission.id)}
                          className={`px-3.5 py-2 rounded-xl font-black text-xs text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-md shadow-amber-500/20 transition-transform active:scale-95 flex items-center gap-1.5 ${
                            isAnimating ? 'animate-bounce' : ''
                          }`}
                        >
                          <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
                          CLAIM
                        </button>
                      ) : (
                        <button
                          onClick={shortcut.action}
                          className="px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-500 hover:bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-1 transition-all"
                        >
                          <span>{shortcut.label}</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-3 space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
                      <span>Progress</span>
                      <span>{mission.progress} / {mission.target}</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          mission.completed ? 'bg-gradient-to-r from-amber-400 to-amber-500' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Daily Clean Sweep Bonus Card */}
          <div className={`p-4 rounded-2xl border ${
            bonusClaimed
              ? darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-100 border-slate-200'
              : allCompleted
              ? 'bg-gradient-to-r from-amber-500/20 via-yellow-500/10 to-amber-500/20 border-amber-500/50'
              : darkMode ? 'bg-slate-800/40 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xl shadow-inner ${
                  bonusClaimed ? 'bg-slate-800' : 'bg-gradient-to-tr from-amber-400 to-amber-500 text-slate-950'
                }`}>
                  <Gift className={`w-6 h-6 ${bonusClaimed ? 'text-slate-500' : 'text-slate-950'}`} />
                </div>
                <div>
                  <h4 className="font-black text-sm">Clean Sweep Bonus</h4>
                  <p className="text-xs text-slate-400">
                    Complete all 3 missions to unlock <strong className="text-amber-400">+50 Gems</strong>
                  </p>
                </div>
              </div>

              {bonusClaimed ? (
                <span className="text-xs font-bold text-slate-400 bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700/50">
                  Bonus Claimed ✓
                </span>
              ) : allClaimed ? (
                <button
                  onClick={onClaimBonus}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 transition-transform flex items-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4 fill-slate-950" />
                  CLAIM +50 GEMS
                </button>
              ) : (
                <span className="text-xs font-bold text-slate-500 bg-slate-800/50 px-3 py-1.5 rounded-xl border border-slate-800">
                  {missions.filter(m => m.completed).length}/3 Complete
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
