import React, { useState, useEffect } from 'react';
import { LessonStep } from '../../../types';
import { Timer, ArrowRight, ArrowLeft } from 'lucide-react';

interface SpeedMatchProps {
  step: LessonStep;
  onAnswer: (isCorrect: boolean) => void;
  darkMode: boolean;
}

export const SpeedMatchStep: React.FC<SpeedMatchProps> = ({ step, onAnswer, darkMode }) => {
  const cards = step.speedMatchCards || [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [finished, setFinished] = useState(false);

  // 30s Countdown Timer
  useEffect(() => {
    if (finished || timeLeft <= 0) {
      if (!finished && timeLeft <= 0) {
        handleFinish();
      }
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, finished]);

  const handleFinish = () => {
    setFinished(true);
    const passed = correctCount >= Math.ceil(cards.length * 0.5);
    onAnswer(passed);
  };

  const handleChoice = (isBullishOrTrueChoice: boolean) => {
    if (finished || currentIndex >= cards.length) return;

    const currentCard = cards[currentIndex];
    let nextCorrect = correctCount;
    if (currentCard.isBullishOrTrue === isBullishOrTrueChoice) {
      nextCorrect += 1;
      setCorrectCount(nextCorrect);
    }

    if (currentIndex + 1 >= cards.length) {
      setFinished(true);
      const passed = nextCorrect >= Math.ceil(cards.length * 0.5);
      onAnswer(passed);
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const currentCard = cards[currentIndex];

  return (
    <div className="space-y-6 animate-fade-in text-center">
      <div className="flex items-center justify-between">
        <div>
          <h3 className={`text-xl font-black ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {step.title || '30s Speed Match Arcade'}
          </h3>
          <span className="text-xs text-slate-400 font-bold">Card {currentIndex + 1} of {cards.length}</span>
        </div>

        {/* Timer Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-500 font-black text-sm animate-pulse">
          <Timer className="w-4 h-4" />
          <span>{timeLeft}s</span>
        </div>
      </div>

      {/* Arcade Card Display */}
      {!finished && currentCard && (
        <div className={`p-8 rounded-3xl border shadow-xl my-4 min-h-[160px] flex flex-col items-center justify-center transition-all ${
          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
        }`}>
          <p className="text-base sm:text-lg font-black leading-relaxed max-w-md">
            "{currentCard.statement}"
          </p>
        </div>
      )}

      {/* Controls */}
      {!finished && (
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => handleChoice(false)}
            className="py-4 px-6 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-black text-base shadow-lg shadow-rose-500/25 flex items-center justify-center gap-2 transition-transform hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>BEARISH / FALSE</span>
          </button>

          <button
            onClick={() => handleChoice(true)}
            className="py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-base shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition-transform hover:scale-105 active:scale-95"
          >
            <span>BULLISH / TRUE</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Finished Summary */}
      {finished && (
        <div className={`p-6 rounded-3xl border space-y-3 ${
          correctCount >= Math.ceil(cards.length * 0.5)
            ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
            : 'bg-rose-500/10 border-rose-500/40 text-rose-400'
        }`}>
          <span className="text-2xl block font-black">
            {correctCount >= Math.ceil(cards.length * 0.5) ? "Speed Round Passed! ⚡" : "Out of Time / Low Score! 💡"}
          </span>
          <p className="text-sm font-bold">
            You scored {correctCount} out of {cards.length} correct in the 30-second arcade round!
          </p>
        </div>
      )}
    </div>
  );
};
