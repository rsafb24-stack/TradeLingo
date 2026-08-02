import React, { useState } from 'react';
import { LessonStep } from '../../../types';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface OrderSimulatorProps {
  step: LessonStep;
  onAnswer: (isCorrect: boolean) => void;
  darkMode: boolean;
}

export const OrderSimulatorStep: React.FC<OrderSimulatorProps> = ({ step, onAnswer, darkMode }) => {
  const params = step.targetParameters;
  if (!params) return null;

  const [limitPrice, setLimitPrice] = useState<number>(params.currentPrice);
  const [stopLoss, setStopLoss] = useState<number>(params.currentPrice * 0.95);
  const [takeProfit, setTakeProfit] = useState<number>(params.currentPrice * 1.08);
  const [submitted, setSubmitted] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = () => {
    if (submitted) return;

    let success = true;
    const tolerance = (params.tolerancePercentage || 1) / 100;

    if (params.targetLimitPrice) {
      if (Math.abs(limitPrice - params.targetLimitPrice) / params.targetLimitPrice > tolerance) {
        success = false;
      }
    }

    if (params.targetStopLoss) {
      if (Math.abs(stopLoss - params.targetStopLoss) / params.targetStopLoss > tolerance) {
        success = false;
      }
    }

    if (params.targetTakeProfit) {
      if (Math.abs(takeProfit - params.targetTakeProfit) / params.targetTakeProfit > tolerance) {
        success = false;
      }
    }

    setSubmitted(true);
    setIsSuccess(success);
    onAnswer(success);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h3 className={`text-xl font-black mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {step.title || 'Order Execution Simulator'}
        </h3>
        <p className="text-xs text-slate-500 font-medium leading-relaxed">{params.instruction}</p>
      </div>

      {/* Simulated Brokerage Ticket */}
      <div className={`p-5 rounded-3xl border shadow-lg space-y-5 ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
          <div>
            <span className="text-xs font-bold text-slate-400 block">TICKER</span>
            <span className="text-lg font-black text-emerald-500">{params.ticker}</span>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-slate-400 block">CURRENT PRICE</span>
            <span className="text-lg font-black dark:text-white">${params.currentPrice.toFixed(2)}</span>
          </div>
        </div>

        {/* Input Sliders */}
        <div className="space-y-4 text-xs font-bold">
          {/* Limit Price Input */}
          <div className="space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-400">Target Limit Price</span>
              <span className="text-emerald-500 font-mono text-sm">${limitPrice.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={params.currentPrice * 0.8}
              max={params.currentPrice * 1.2}
              step="0.5"
              value={limitPrice}
              onChange={(e) => setLimitPrice(parseFloat(e.target.value))}
              disabled={submitted}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          {/* Stop Loss Input */}
          <div className="space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-400">Protective Stop-Loss</span>
              <span className="text-rose-500 font-mono text-sm">${stopLoss.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={params.currentPrice * 0.7}
              max={params.currentPrice}
              step="0.5"
              value={stopLoss}
              onChange={(e) => setStopLoss(parseFloat(e.target.value))}
              disabled={submitted}
              className="w-full accent-rose-500 cursor-pointer"
            />
          </div>

          {/* Take Profit Input */}
          {params.targetTakeProfit && (
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Target Take-Profit</span>
                <span className="text-cyan-500 font-mono text-sm">${takeProfit.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={params.currentPrice}
                max={params.currentPrice * 1.3}
                step="0.5"
                value={takeProfit}
                onChange={(e) => setTakeProfit(parseFloat(e.target.value))}
                disabled={submitted}
                className="w-full accent-cyan-500 cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* Order Ticket Execution Button */}
        {!submitted && (
          <button
            onClick={handleSubmit}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-sm shadow-lg shadow-emerald-500/25 transition-transform hover:scale-[1.02]"
          >
            EXECUTE SIMULATED ORDER
          </button>
        )}
      </div>

      {/* Result Feedback */}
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
              {isSuccess ? "Order Validated! 🎯" : "Order Parameter Misalignment! 💡"}
            </span>
            <p>
              {isSuccess
                ? "Target Limit Price and protective Stop-Loss set accurately. Capital risk is shielded!"
                : `Target parameters were Limit Price: $${params.targetLimitPrice?.toFixed(2)}, Stop Loss: $${params.targetStopLoss?.toFixed(2)}. Adjust your sliders and try again!`}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
