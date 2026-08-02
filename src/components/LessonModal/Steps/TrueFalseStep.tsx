import React, { useState } from 'react';
import { LessonStep } from '../../../types';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface TrueFalseProps {
  step: LessonStep;
  onAnswer: (isCorrect: boolean) => void;
  darkMode: boolean;
}

export const TrueFalseStep: React.FC<TrueFalseProps> = ({ step, onAnswer, darkMode }) => {
  const cards = step.trueFalseCards || [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<boolean | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const currentCard = cards[currentIndex];
  if (!currentCard) return null;

  const handleChoice = (isTrueChoice: boolean) => {
    if (submitted) return;
    setSelectedChoice(isTrueChoice);
    setSubmitted(true);
    const isCorrect = currentCard.isTrue === isTrueChoice;
    onAnswer(isCorrect);
  };

  const handleNext = () => {
    if (currentIndex + 1 < cards.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedChoice(null);
      setSubmitted(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h3 className={`text-xl font-black mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {step.title || 'True/False Macro Check'}
        </h3>
        <span className="text-xs text-slate-400 font-bold">Scenario {currentIndex + 1} of {cards.length}</span>
      </div>

      {/* Scenario Card */}
      <div className={`p-6 rounded-3xl border shadow-md space-y-4 ${
        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        <p className="text-base font-bold leading-relaxed">{currentCard.scenario}</p>
      </div>

      {/* True or False Buttons */}
      {!submitted && (
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => handleChoice(true)}
            className="py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm shadow-md shadow-emerald-500/20 transition-transform hover:scale-105 active:scale-95"
          >
            TRUE
          </button>
          <button
            onClick={() => handleChoice(false)}
            className="py-4 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-black text-sm shadow-md shadow-rose-500/20 transition-transform hover:scale-105 active:scale-95"
          >
            FALSE
          </button>
        </div>
      )}

      {/* Result Explanation */}
      {submitted && (
        <div className="space-y-4 animate-fade-in">
          <div className={`p-4 rounded-2xl border text-xs font-medium flex items-start gap-3 ${
            selectedChoice === currentCard.isTrue
              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
              : 'bg-rose-500/10 border-rose-500/40 text-rose-400'
          }`}>
            {selectedChoice === currentCard.isTrue ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
            )}
            <div>
              <span className="font-black text-sm block mb-0.5">
                {selectedChoice === currentCard.isTrue ? "Correct Analysis! 🎯" : "Incorrect! 💡"}
              </span>
              <p>{currentCard.explanation}</p>
            </div>
          </div>

          {currentIndex + 1 < cards.length && (
            <button
              onClick={handleNext}
              className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs shadow-md"
            >
              NEXT SCENARIO
            </button>
          )}
        </div>
      )}
    </div>
  );
};
