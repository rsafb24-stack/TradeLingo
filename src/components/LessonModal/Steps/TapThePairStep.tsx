import React, { useState } from 'react';
import { LessonStep } from '../../../types';
import { Check, X } from 'lucide-react';

interface TapThePairProps {
  step: LessonStep;
  onAnswer: (isCorrect: boolean) => void;
  darkMode: boolean;
}

export const TapThePairStep: React.FC<TapThePairProps> = ({ step, onAnswer, darkMode }) => {
  const pairs = step.pairs || [];

  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [selectedDefId, setSelectedDefId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [errorIds, setErrorIds] = useState<string[]>([]);

  // Shuffle definitions once for variety
  const [shuffledDefs] = useState(() => {
    return [...pairs].sort(() => Math.random() - 0.5);
  });

  const handleTermClick = (id: string) => {
    if (matchedIds.includes(id)) return;
    setSelectedTermId(id);
    if (selectedDefId) {
      checkMatch(id, selectedDefId);
    }
  };

  const handleDefClick = (id: string) => {
    if (matchedIds.includes(id)) return;
    setSelectedDefId(id);
    if (selectedTermId) {
      checkMatch(selectedTermId, id);
    }
  };

  const checkMatch = (termId: string, defId: string) => {
    if (termId === defId) {
      // Correct Match!
      const nextMatched = [...matchedIds, termId];
      setMatchedIds(nextMatched);
      setSelectedTermId(null);
      setSelectedDefId(null);

      if (nextMatched.length === pairs.length) {
        onAnswer(true);
      }
    } else {
      // Wrong Match!
      setErrorIds([termId, defId]);
      setTimeout(() => {
        setErrorIds([]);
        setSelectedTermId(null);
        setSelectedDefId(null);
      }, 800);
      onAnswer(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h3 className={`text-xl font-black mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {step.title || 'Tap the Matching Pairs'}
        </h3>
        <p className="text-xs text-slate-500">Tap a term on the left, then tap its matching definition on the right.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Terms Column */}
        <div className="space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">TERMS</span>
          {pairs.map((pair) => {
            const isMatched = matchedIds.includes(pair.id);
            const isSelected = selectedTermId === pair.id;
            const isError = errorIds.includes(pair.id);

            return (
              <button
                key={`term-${pair.id}`}
                onClick={() => handleTermClick(pair.id)}
                disabled={isMatched}
                className={`w-full p-4 rounded-2xl border text-left font-bold text-sm transition-all duration-200 flex items-center justify-between ${
                  isMatched
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-500 opacity-60 cursor-default'
                    : isError
                    ? 'bg-rose-500/20 border-rose-500 text-rose-500 animate-shake'
                    : isSelected
                    ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/20 scale-[1.02]'
                    : darkMode
                    ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-750'
                    : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50 shadow-sm'
                }`}
              >
                <span>{pair.term}</span>
                {isMatched && <Check className="w-4 h-4 text-emerald-500" />}
                {isError && <X className="w-4 h-4 text-rose-500" />}
              </button>
            );
          })}
        </div>

        {/* Definitions Column */}
        <div className="space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">DEFINITIONS</span>
          {shuffledDefs.map((pair) => {
            const isMatched = matchedIds.includes(pair.id);
            const isSelected = selectedDefId === pair.id;
            const isError = errorIds.includes(pair.id);

            return (
              <button
                key={`def-${pair.id}`}
                onClick={() => handleDefClick(pair.id)}
                disabled={isMatched}
                className={`w-full p-4 rounded-2xl border text-left font-medium text-xs leading-relaxed transition-all duration-200 flex items-center justify-between ${
                  isMatched
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-500 opacity-60 cursor-default'
                    : isError
                    ? 'bg-rose-500/20 border-rose-500 text-rose-500 animate-shake'
                    : isSelected
                    ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/20 scale-[1.02]'
                    : darkMode
                    ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-750'
                    : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50 shadow-sm'
                }`}
              >
                <span>{pair.definition}</span>
                {isMatched && <Check className="w-4 h-4 text-emerald-500 shrink-0 ml-2" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
