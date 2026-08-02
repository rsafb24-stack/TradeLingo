import React, { useState } from 'react';
import { LessonStep } from '../../../types';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface CandlestickBuilderProps {
  step: LessonStep;
  onAnswer: (isCorrect: boolean) => void;
  darkMode: boolean;
}

export const CandlestickBuilderStep: React.FC<CandlestickBuilderProps> = ({ step, onAnswer, darkMode }) => {
  const target = step.candleTarget;
  if (!target) return null;

  const [open, setOpen] = useState(130);
  const [high, setHigh] = useState(150);
  const [low, setLow] = useState(100);
  const [close, setClose] = useState(145);

  const [submitted, setSubmitted] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const isBullish = close >= open;

  const handleSubmit = () => {
    if (submitted) return;

    let success = false;

    if (target.targetType === 'hammer') {
      // Bullish candle with Close > Open, High near Close, and Low significantly below Open
      const bodySize = Math.abs(close - open);
      const lowerWick = Math.min(open, close) - low;
      const upperWick = high - Math.max(open, close);
      if (close > open && lowerWick >= bodySize * 1.8 && upperWick <= bodySize * 1.5) {
        success = true;
      }
    } else if (target.targetType === 'pin_bar') {
      const bodySize = Math.max(Math.abs(close - open), 1);
      const lowerWick = Math.min(open, close) - low;
      if (lowerWick >= bodySize * 2) {
        success = true;
      }
    } else if (target.targetType === 'bearish_engulfing') {
      // High upper wick, close near low
      const upperWick = high - Math.max(open, close);
      const bodySize = Math.max(Math.abs(close - open), 1);
      if (upperWick >= bodySize * 2) {
        success = true;
      }
    } else {
      // Default: Close > Open
      if (close > open) success = true;
    }

    setSubmitted(true);
    setIsSuccess(success);
    onAnswer(success);
  };

  // Render Live Candlestick SVG
  const renderCandleSVG = () => {
    const minVal = Math.min(open, high, low, close, 80);
    const maxVal = Math.max(open, high, low, close, 180);
    const range = maxVal - minVal || 1;
    const svgH = 180;

    const getY = (val: number) => svgH - ((val - minVal) / range) * (svgH - 30) - 15;

    const highY = getY(high);
    const lowY = getY(low);
    const openY = getY(open);
    const closeY = getY(close);

    const bodyTop = Math.min(openY, closeY);
    const bodyH = Math.max(Math.abs(openY - closeY), 4);
    const color = isBullish ? '#22C55E' : '#EF4444';

    return (
      <div className="p-4 rounded-3xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center shadow-inner">
        <span className="text-xs font-mono font-bold text-slate-400 mb-2">LIVE CANDLE PREVIEW</span>
        <svg viewBox="0 0 120 180" className="w-28 h-44 overflow-visible">
          {/* Wick */}
          <line x1="60" y1={highY} x2="60" y2={lowY} stroke={color} strokeWidth="3" />
          {/* Real Body */}
          <rect x="35" y={bodyTop} width="50" height={bodyH} fill={color} rx="3" />
        </svg>

        <div className="flex gap-3 text-[11px] font-mono mt-2 text-slate-300">
          <span>O: <strong className="text-slate-100">${open}</strong></span>
          <span>H: <strong className="text-slate-100">${high}</strong></span>
          <span>L: <strong className="text-slate-100">${low}</strong></span>
          <span>C: <strong className="text-slate-100">${close}</strong></span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h3 className={`text-xl font-black mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {step.title || 'Candlestick Build-a-Card'}
        </h3>
        <p className="text-xs text-slate-500 font-medium">{target.instruction}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
        {/* Live SVG Preview */}
        {renderCandleSVG()}

        {/* Sliders Control Panel */}
        <div className="space-y-3 text-xs font-bold">
          <div>
            <div className="flex justify-between text-slate-400 mb-1">
              <span>HIGH (Upper Wick Tip)</span>
              <span className="font-mono text-emerald-400">${high}</span>
            </div>
            <input
              type="range" min="90" max="180" value={high}
              onChange={(e) => setHigh(Math.max(parseInt(e.target.value), Math.max(open, close)))}
              disabled={submitted} className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-slate-400 mb-1">
              <span>OPEN Price</span>
              <span className="font-mono text-cyan-400">${open}</span>
            </div>
            <input
              type="range" min="90" max="180" value={open}
              onChange={(e) => setOpen(parseInt(e.target.value))}
              disabled={submitted} className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-slate-400 mb-1">
              <span>CLOSE Price</span>
              <span className="font-mono text-cyan-400">${close}</span>
            </div>
            <input
              type="range" min="90" max="180" value={close}
              onChange={(e) => setClose(parseInt(e.target.value))}
              disabled={submitted} className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-slate-400 mb-1">
              <span>LOW (Lower Wick Tip)</span>
              <span className="font-mono text-rose-400">${low}</span>
            </div>
            <input
              type="range" min="80" max="180" value={low}
              onChange={(e) => setLow(Math.min(parseInt(e.target.value), Math.min(open, close)))}
              disabled={submitted} className="w-full accent-rose-500 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {!submitted && (
        <button
          onClick={handleSubmit}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-sm shadow-md shadow-emerald-500/20"
        >
          VALIDATE CANDLE SHAPE
        </button>
      )}

      {submitted && (
        <div className={`p-4 rounded-2xl border text-xs font-medium flex items-start gap-3 animate-fade-in ${
          isSuccess
            ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
            : 'bg-rose-500/10 border-rose-500/40 text-rose-400'
        }`}>
          {isSuccess ? <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" /> : <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />}
          <div>
            <span className="font-black text-sm block mb-0.5">
              {isSuccess ? `Constructed ${target.expectedPatternName}! 🕯️` : "Candle Pattern Misaligned! 💡"}
            </span>
            <p>{isSuccess ? "Great job! You shaped the candle anatomy perfectly." : target.hint}</p>
          </div>
        </div>
      )}
    </div>
  );
};
