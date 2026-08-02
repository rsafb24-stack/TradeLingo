import React, { useState } from 'react';
import { LessonStep } from '../../../types';
import { CheckCircle, AlertCircle } from 'lucide-react';

interface ChartSpottingProps {
  step: LessonStep;
  onAnswer: (isCorrect: boolean) => void;
  darkMode: boolean;
}

export const ChartSpottingStep: React.FC<ChartSpottingProps> = ({ step, onAnswer, darkMode }) => {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const chartData = step.chartData;
  const options = step.options || [];

  const handleSelect = (optionId: string) => {
    if (submitted) return;
    setSelectedOptionId(optionId);
  };

  const handleSubmit = () => {
    if (!selectedOptionId || submitted) return;
    setSubmitted(true);
    const selectedOpt = options.find(o => o.id === selectedOptionId);
    onAnswer(selectedOpt?.correct || false);
  };

  // Render SVG Candlestick Mini-Chart
  const renderChartSVG = () => {
    if (!chartData || !chartData.candles.length) return null;

    const candles = chartData.candles;
    const allLows = candles.map(c => c.l);
    const allHighs = candles.map(c => c.h);
    const minPrice = Math.min(...allLows) * 0.99;
    const maxPrice = Math.max(...allHighs) * 1.01;
    const priceRange = maxPrice - minPrice || 1;

    const svgWidth = 400;
    const svgHeight = 180;

    const getY = (price: number) => {
      return svgHeight - ((price - minPrice) / priceRange) * (svgHeight - 30) - 15;
    };

    const candleWidth = (svgWidth - 60) / candles.length;

    return (
      <div className="w-full p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-100 overflow-hidden shadow-inner">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
          <span>TICKER: <strong className="text-emerald-400">{chartData.ticker}</strong></span>
          <span>TF: {chartData.timeframe}</span>
        </div>

        <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-44 overflow-visible">
          {/* Grid lines */}
          <line x1="0" y1={svgHeight / 2} x2={svgWidth} y2={svgHeight / 2} stroke="#334155" strokeDasharray="4 4" strokeWidth="1" />

          {/* Annotated Lines (Support / Resistance / Indicators) */}
          {chartData.annotatedLines?.map((line) => {
            const lineY = getY(line.price);
            return (
              <g key={line.id}>
                <line x1="0" y1={lineY} x2={svgWidth - 60} y2={lineY} stroke={line.color || "#F59E0B"} strokeWidth="2" strokeDasharray="3 3" />
                <rect x={svgWidth - 110} y={lineY - 10} width="110" height="18" rx="4" fill={line.color || "#F59E0B"} opacity="0.9" />
                <text x={svgWidth - 55} y={lineY + 3} fill="#000" fontSize="9" fontWeight="bold" textAnchor="middle">
                  {line.label}
                </text>
              </g>
            );
          })}

          {/* Candlesticks */}
          {candles.map((candle, i) => {
            const x = 30 + i * candleWidth + candleWidth / 2;
            const isBullish = candle.c >= candle.o;
            const color = isBullish ? "#22C55E" : "#EF4444";
            const highY = getY(candle.h);
            const lowY = getY(candle.l);
            const openY = getY(candle.o);
            const closeY = getY(candle.c);
            const bodyTop = Math.min(openY, closeY);
            const bodyHeight = Math.max(Math.abs(openY - closeY), 3);

            return (
              <g key={`candle-${i}`}>
                {/* Wick */}
                <line x1={x} y1={highY} x2={x} y2={lowY} stroke={color} strokeWidth="2" />
                {/* Body */}
                <rect
                  x={x - candleWidth * 0.35}
                  y={bodyTop}
                  width={candleWidth * 0.7}
                  height={bodyHeight}
                  fill={color}
                  rx="2"
                />
                {candle.label && (
                  <text x={x} y={highY - 8} fill="#22C55E" fontSize="9" fontWeight="bold" textAnchor="middle">
                    {candle.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h3 className={`text-xl font-black mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {step.title || 'Chart Spotting Challenge'}
        </h3>
        <p className="text-sm font-semibold text-emerald-500 mb-4">{step.question}</p>
      </div>

      {/* SVG Chart Display */}
      {renderChartSVG()}

      {/* Multiple Choice Options */}
      <div className="space-y-2.5">
        {options.map((opt) => {
          const isSelected = selectedOptionId === opt.id;
          const showCorrect = submitted && opt.correct;
          const showWrong = submitted && isSelected && !opt.correct;

          return (
            <button
              key={opt.id}
              onClick={() => handleSelect(opt.id)}
              disabled={submitted}
              className={`w-full p-4 rounded-2xl border text-left font-bold text-sm transition-all duration-200 flex items-center justify-between ${
                showCorrect
                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-500'
                  : showWrong
                  ? 'bg-rose-500/20 border-rose-500 text-rose-500'
                  : isSelected
                  ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/20 scale-[1.01]'
                  : darkMode
                  ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-750'
                  : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50 shadow-sm'
              }`}
            >
              <span>{opt.text}</span>
              {showCorrect && <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />}
              {showWrong && <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Explanation Box on Submission */}
      {submitted && (
        <div className={`p-4 rounded-2xl border text-xs font-medium leading-relaxed animate-fade-in ${
          options.find(o => o.id === selectedOptionId)?.correct
            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
            : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
        }`}>
          <strong className="block mb-1 text-sm font-black">
            {options.find(o => o.id === selectedOptionId)?.correct ? "Correct! 🎉" : "Not quite! 💡"}
          </strong>
          {step.explanation}
        </div>
      )}

      {/* Submit Button */}
      {!submitted && (
        <button
          onClick={handleSubmit}
          disabled={!selectedOptionId}
          className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white font-black text-sm shadow-md shadow-emerald-500/20 transition-all"
        >
          CHECK ANSWER
        </button>
      )}
    </div>
  );
};
