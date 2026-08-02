import React, { useState } from 'react';
import { LessonStep } from '../../../types';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface FormulaBuilderProps {
  step: LessonStep;
  onAnswer: (isCorrect: boolean) => void;
  darkMode: boolean;
}

export const FormulaBuilderStep: React.FC<FormulaBuilderProps> = ({ step, onAnswer, darkMode }) => {
  const formula = step.formula;
  if (!formula) return null;

  const [filledSlots, setFilledSlots] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSelectToken = (token: string) => {
    if (submitted) return;
    // Find first empty slot
    const emptySlot = formula.slots.find(s => !filledSlots[s.slotIndex]);
    if (emptySlot) {
      setFilledSlots(prev => ({ ...prev, [emptySlot.slotIndex]: token }));
    }
  };

  const handleClearSlot = (slotIdx: number) => {
    if (submitted) return;
    setFilledSlots(prev => {
      const copy = { ...prev };
      delete copy[slotIdx];
      return copy;
    });
  };

  const handleSubmit = () => {
    if (submitted) return;
    let correct = true;
    for (const slot of formula.slots) {
      if (filledSlots[slot.slotIndex] !== slot.correctToken) {
        correct = false;
        break;
      }
    }
    setSubmitted(true);
    setIsSuccess(correct);
    onAnswer(correct);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h3 className={`text-xl font-black mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {step.title || 'Fill-in-the-Blank Formula Builder'}
        </h3>
        <p className="text-xs text-slate-500">Tap the token chips below to complete the financial rule sentence.</p>
      </div>

      {/* Sentence Box */}
      <div className={`p-6 rounded-3xl border shadow-md leading-loose text-base font-medium flex flex-wrap items-center gap-2 ${
        darkMode ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
      }`}>
        {formula.sentenceTokens.map((token, i) => {
          const slot = formula.slots.find(s => s.slotIndex === i);
          if (slot) {
            const filledValue = filledSlots[i];
            return (
              <button
                key={`slot-${i}`}
                onClick={() => handleClearSlot(i)}
                disabled={submitted}
                className={`px-3 py-1.5 rounded-xl font-bold text-xs border border-dashed transition-all ${
                  filledValue
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                    : 'bg-slate-800/20 border-slate-500 text-slate-400 min-w-[100px] text-center'
                }`}
              >
                {filledValue || '[ Tap Chip ]'}
              </button>
            );
          }
          return <span key={`tok-${i}`}>{token}</span>;
        })}
      </div>

      {/* Available Token Chips */}
      <div className="space-y-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">AVAILABLE TOKENS</span>
        <div className="flex flex-wrap gap-2">
          {formula.tokenOptions.map((tok, idx) => {
            const isUsed = Object.values(filledSlots).includes(tok);
            return (
              <button
                key={`opt-${idx}`}
                onClick={() => handleSelectToken(tok)}
                disabled={isUsed || submitted}
                className={`px-4 py-2.5 rounded-2xl font-bold text-xs border transition-all ${
                  isUsed
                    ? 'opacity-40 border-slate-700 bg-slate-800 text-slate-500 cursor-not-allowed'
                    : 'bg-emerald-500 hover:bg-emerald-600 border-emerald-400 text-white shadow-sm hover:scale-105 active:scale-95'
                }`}
              >
                {tok}
              </button>
            );
          })}
        </div>
      </div>

      {/* Check Answer Button */}
      {!submitted && (
        <button
          onClick={handleSubmit}
          disabled={Object.keys(filledSlots).length < formula.slots.length}
          className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white font-black text-sm shadow-md shadow-emerald-500/20 transition-all"
        >
          CHECK FORMULA
        </button>
      )}

      {/* Submission Feedback */}
      {submitted && (
        <div className={`p-4 rounded-2xl border text-xs font-medium flex items-start gap-3 animate-fade-in ${
          isSuccess
            ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
            : 'bg-rose-500/10 border-rose-500/40 text-rose-400'
        }`}>
          {isSuccess ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
          )}
          <div>
            <span className="font-black text-sm block mb-0.5">
              {isSuccess ? "Formula Correct! 🎯" : "Check Your Tokens! 💡"}
            </span>
            <p>
              {isSuccess
                ? "You constructed the financial rule correctly!"
                : "One or more token chips were placed in the wrong slot."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
