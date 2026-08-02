import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Lesson, UserStats, MistakeItem, MissionType } from '../../types';
import { TheoryCardStep } from './Steps/TheoryCardStep';
import { TapThePairStep } from './Steps/TapThePairStep';
import { ChartSpottingStep } from './Steps/ChartSpottingStep';
import { OrderSimulatorStep } from './Steps/OrderSimulatorStep';
import { FormulaBuilderStep } from './Steps/FormulaBuilderStep';
import { CandlestickBuilderStep } from './Steps/CandlestickBuilderStep';
import { SpeedMatchStep } from './Steps/SpeedMatchStep';
import { TrueFalseStep } from './Steps/TrueFalseStep';
import { MascotAvatar } from '../Mascot/MascotAvatar';
import { Heart, X, Sparkles, Gem, ArrowRight, ShieldAlert } from 'lucide-react';

interface LessonModalProps {
  lesson: Lesson;
  stats: UserStats;
  onClose: () => void;
  onLessonComplete: (xpEarned: number, gemsEarned: number, lessonId: number) => void;
  onDeductHeart: () => void;
  onAddMistake: (item: MistakeItem) => void;
  onOpenShop: () => void;
  onMissionEvent?: (type: MissionType, amount?: number) => void;
  darkMode: boolean;
}

export const LessonModal: React.FC<LessonModalProps> = ({
  lesson,
  stats,
  onClose,
  onLessonComplete,
  onDeductHeart,
  onAddMistake,
  onOpenShop,
  onMissionEvent,
  darkMode
}) => {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [mascotMood, setMascotMood] = useState<'idle' | 'happy' | 'thinking' | 'celebrate' | 'oops'>('idle');
  const [isCompleted, setIsCompleted] = useState(false);
  const [hasLostHeartInLesson, setHasLostHeartInLesson] = useState(false);
  const [showDepletedModal, setShowDepletedModal] = useState(false);

  const steps = lesson.steps;
  const currentStep = steps[currentStepIdx];
  const progressPercent = Math.round(((currentStepIdx + 1) / steps.length) * 100);

  const handleStepAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setMascotMood('happy');
    } else {
      setMascotMood('oops');
      setHasLostHeartInLesson(true);

      // Deduct heart
      onDeductHeart();

      // Record in Mistake Recovery Vault for spaced repetition
      if (currentStep) {
        onAddMistake({
          id: `m_${lesson.id}_${currentStep.stepNumber}_${Date.now()}`,
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          stepNumber: currentStep.stepNumber,
          step: currentStep,
          timestamp: Date.now(),
          timesFailed: 1
        });
      }

      // Check if hearts depleted
      if (stats.hearts <= 1) {
        setShowDepletedModal(true);
      }
    }
  };

  const handleNextStep = () => {
    setMascotMood('idle');
    if (currentStepIdx + 1 < steps.length) {
      setCurrentStepIdx(prev => prev + 1);
    } else {
      // Lesson Complete!
      setIsCompleted(true);
      setMascotMood('celebrate');

      // Confetti burst
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      const bonusXp = !hasLostHeartInLesson ? 5 : 0;
      const totalXp = lesson.xpReward + bonusXp;
      const totalGems = lesson.gemReward;

      // Trigger daily missions events
      onMissionEvent?.('complete_lesson', 1);
      onMissionEvent?.('earn_xp', totalXp);
      if (!hasLostHeartInLesson) {
        onMissionEvent?.('perfect_lesson', 1);
      }

      onLessonComplete(totalXp, totalGems, lesson.id);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className={`w-full max-w-xl rounded-3xl border shadow-2xl overflow-hidden flex flex-col my-auto transition-colors ${
        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Top Lesson Header */}
        <div className="px-6 py-4 border-b flex items-center justify-between gap-4 dark:border-slate-800">
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 font-bold p-1 rounded-lg"
            title="Exit Lesson"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Progress Bar */}
          <div className="flex-1 max-w-xs">
            <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Hearts Counter */}
          <div className="flex items-center gap-1 font-black text-rose-500 text-sm">
            <Heart className="w-5 h-5 fill-rose-500" />
            <span>{stats.hearts}</span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 flex-1 overflow-y-auto max-h-[70vh]">
          {!isCompleted ? (
            <div className="space-y-6">
              {/* Step Mascot Banner */}
              <div className="flex items-center gap-3">
                <MascotAvatar skin={stats.activeMascotSkin} mood={mascotMood} size="sm" />
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-emerald-500">
                    STEP {currentStepIdx + 1} OF {steps.length}
                  </span>
                  <p className="text-xs font-bold text-slate-400">
                    {currentStep?.type.replace('_', ' ').toUpperCase()}
                  </p>
                </div>
              </div>

              {/* Step Content Renderers */}
              {currentStep?.type === 'theory_card' && (
                <TheoryCardStep step={currentStep} darkMode={darkMode} />
              )}
              {currentStep?.type === 'tap_the_pair' && (
                <TapThePairStep step={currentStep} onAnswer={handleStepAnswer} darkMode={darkMode} />
              )}
              {currentStep?.type === 'chart_spotting' && (
                <ChartSpottingStep step={currentStep} onAnswer={handleStepAnswer} darkMode={darkMode} />
              )}
              {currentStep?.type === 'order_simulator' && (
                <OrderSimulatorStep step={currentStep} onAnswer={handleStepAnswer} darkMode={darkMode} />
              )}
              {currentStep?.type === 'formula_builder' && (
                <FormulaBuilderStep step={currentStep} onAnswer={handleStepAnswer} darkMode={darkMode} />
              )}
              {currentStep?.type === 'candlestick_builder' && (
                <CandlestickBuilderStep step={currentStep} onAnswer={handleStepAnswer} darkMode={darkMode} />
              )}
              {currentStep?.type === 'speed_match' && (
                <SpeedMatchStep step={currentStep} onAnswer={handleStepAnswer} darkMode={darkMode} />
              )}
              {currentStep?.type === 'true_false' && (
                <TrueFalseStep step={currentStep} onAnswer={handleStepAnswer} darkMode={darkMode} />
              )}
            </div>
          ) : (
            /* Lesson Victory Screen */
            <div className="py-8 text-center space-y-6 animate-fade-in">
              <MascotAvatar skin={stats.activeMascotSkin} mood="celebrate" size="xl" className="mx-auto" />

              <div>
                <span className="text-xs font-black uppercase text-amber-500 tracking-widest block mb-1">
                  LESSON COMPLETE!
                </span>
                <h2 className="text-3xl font-black">{lesson.title}</h2>
              </div>

              {/* Rewards Summary */}
              <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto">
                <div className={`p-4 rounded-2xl border text-center ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                  <Sparkles className="w-6 h-6 text-amber-400 mx-auto mb-1" />
                  <span className="text-xs text-slate-400 font-bold block">XP EARNED</span>
                  <span className="text-xl font-black text-amber-500">+{lesson.xpReward + (!hasLostHeartInLesson ? 5 : 0)} XP</span>
                  {!hasLostHeartInLesson && <span className="text-[10px] text-emerald-400 font-bold block">+5 Perfect Bonus</span>}
                </div>

                <div className={`p-4 rounded-2xl border text-center ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                  <Gem className="w-6 h-6 text-cyan-400 mx-auto mb-1" />
                  <span className="text-xs text-slate-400 font-bold block">GEMS REWARD</span>
                  <span className="text-xl font-black text-cyan-400">+{lesson.gemReward} Gems</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer / Next Action */}
        <div className="px-6 py-4 border-t dark:border-slate-800 flex justify-end">
          {!isCompleted ? (
            <button
              onClick={handleNextStep}
              className="py-3.5 px-8 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-sm shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition-transform hover:scale-[1.02]"
            >
              <span>CONTINUE</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-base shadow-xl shadow-emerald-500/30 transition-transform hover:scale-[1.02]"
            >
              CLAIM REWARDS & RETURN
            </button>
          )}
        </div>
      </div>

      {/* Depleted Hearts Modal Overlay */}
      {showDepletedModal && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className={`w-full max-w-sm rounded-3xl border p-6 text-center space-y-4 ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <ShieldAlert className="w-12 h-12 text-rose-500 mx-auto animate-bounce" />
            <h3 className="text-xl font-black">Out of Hearts!</h3>
            <p className="text-xs text-slate-400">
              You ran out of lives during this lesson. Refill your hearts with 50 Gems or practice in the Mistake Vault to earn free hearts!
            </p>

            <div className="space-y-2 pt-2">
              <button
                onClick={() => {
                  setShowDepletedModal(false);
                  onOpenShop();
                }}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black text-xs shadow-md"
              >
                REFILL HEARTS IN SHOP (50 GEMS)
              </button>
              <button
                onClick={() => {
                  setShowDepletedModal(false);
                  onClose();
                }}
                className="w-full py-2.5 rounded-2xl font-bold text-xs text-slate-400 hover:text-slate-200"
              >
                Exit Lesson
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
