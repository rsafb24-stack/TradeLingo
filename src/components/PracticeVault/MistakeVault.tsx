import React, { useState } from 'react';
import { MistakeItem, UserStats, MissionType } from '../../types';
import { RefreshCw, Heart, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';
import { MascotAvatar } from '../Mascot/MascotAvatar';

interface VaultProps {
  mistakes: MistakeItem[];
  stats: UserStats;
  onRemoveMistake: (id: string) => void;
  onAddHeart: () => void;
  onMissionEvent?: (type: MissionType, amount?: number) => void;
  darkMode: boolean;
}

export const MistakeVault: React.FC<VaultProps> = ({
  mistakes,
  stats,
  onRemoveMistake,
  onAddHeart,
  onMissionEvent,
  darkMode
}) => {
  const [activeMistakeIdx, setActiveMistakeIdx] = useState<number | null>(null);
  const [resolvedIds, setResolvedIds] = useState<string[]>([]);

  const handleResolve = (id: string) => {
    setResolvedIds(prev => [...prev, id]);
    onRemoveMistake(id);
    onAddHeart(); // Award +1 Heart for practicing!
    onMissionEvent?.('vault_review', 1);
    setActiveMistakeIdx(null);
  };

  const currentMistake = activeMistakeIdx !== null ? mistakes[activeMistakeIdx] : null;

  return (
    <div className="w-full max-w-2xl mx-auto pb-24 pt-4 px-4 space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className={`p-6 rounded-3xl border shadow-md flex items-center justify-between gap-4 ${
        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-gradient-to-r from-emerald-500/10 to-teal-500/5 border-slate-200 text-slate-900'
      }`}>
        <div className="flex items-center gap-4">
          <MascotAvatar skin={stats.activeMascotSkin} mood="happy" size="md" />
          <div>
            <span className="text-xs font-black uppercase text-emerald-500 tracking-wider block mb-0.5">
              PRACTICE TO EARN
            </span>
            <h2 className="text-2xl font-black">Mistake Recovery Vault</h2>
            <p className="text-xs text-slate-400 font-medium">
              Review past missed questions to earn back free Hearts (❤️) and solidify your trading knowledge!
            </p>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {mistakes.length === 0 ? (
        <div className={`p-10 rounded-3xl border text-center space-y-4 shadow-sm ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <ShieldCheck className="w-16 h-16 text-emerald-500 mx-auto" />
          <h3 className="text-xl font-black">Vault is Completely Clear! 🎉</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            You don't have any unreviewed mistakes. Great job maintaining high execution accuracy in your lessons!
          </p>
        </div>
      ) : (
        /* List of Stored Mistakes */
        <div className="space-y-3">
          <span className="text-xs font-black uppercase tracking-wider text-slate-400 block px-1">
            QUESTIONS NEEDING REVIEW ({mistakes.length})
          </span>

          {mistakes.map((m, idx) => (
            <div
              key={m.id}
              className={`p-5 rounded-2xl border shadow-sm flex items-center justify-between gap-4 transition-all ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div>
                <span className="text-[10px] font-black uppercase text-emerald-500 block mb-0.5">
                  {m.lessonTitle} • STEP {m.stepNumber}
                </span>
                <h4 className="font-bold text-sm dark:text-slate-200">
                  {m.step.title || m.step.question || 'Concept Practice Challenge'}
                </h4>
              </div>

              <button
                onClick={() => handleResolve(m.id)}
                className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-xs shadow-md shadow-emerald-500/20 shrink-0 flex items-center gap-1.5 transition-transform hover:scale-105"
              >
                <Heart className="w-3.5 h-3.5 fill-white" />
                <span>PRACTICE (+1 ❤️)</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
