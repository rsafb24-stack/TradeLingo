import React from 'react';
import { LessonStep } from '../../../types';
import { MascotAvatar } from '../../Mascot/MascotAvatar';

interface StepProps {
  step: LessonStep;
  darkMode: boolean;
}

export const TheoryCardStep: React.FC<StepProps> = ({ step, darkMode }) => {
  const content = step.content;
  if (!content) return null;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Heading */}
      <h3 className={`text-2xl font-black ${darkMode ? 'text-white' : 'text-slate-900'}`}>
        {content.heading}
      </h3>

      {/* Main Body Card */}
      <div className={`p-6 rounded-3xl border shadow-sm space-y-4 ${
        darkMode ? 'bg-slate-800/80 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
      }`}>
        <p className="text-base leading-relaxed font-medium">{content.body}</p>

        {/* Visual Asset Illustration */}
        {content.visualType === 'candlestick' && (
          <div className="p-4 rounded-2xl bg-slate-900 flex items-center justify-center gap-8 my-4 border border-slate-800">
            <div className="flex flex-col items-center">
              <span className="text-xs font-bold text-emerald-400 mb-1">Bullish Candle</span>
              <div className="w-1 h-4 bg-emerald-500" />
              <div className="w-8 h-12 bg-emerald-500 rounded-sm flex items-center justify-center text-[10px] font-black text-slate-950">
                BODY
              </div>
              <div className="w-1 h-6 bg-emerald-500" />
            </div>
            <div className="flex flex-col items-center">
              <span className="text-xs font-bold text-rose-400 mb-1">Bearish Candle</span>
              <div className="w-1 h-6 bg-rose-500" />
              <div className="w-8 h-12 bg-rose-500 rounded-sm flex items-center justify-center text-[10px] font-black text-white">
                BODY
              </div>
              <div className="w-1 h-4 bg-rose-500" />
            </div>
          </div>
        )}

        {content.visualType === 'orderbook' && (
          <div className="p-4 rounded-2xl bg-slate-900 grid grid-cols-2 gap-4 border border-slate-800 text-xs">
            <div className="space-y-1">
              <span className="font-bold text-rose-400 block border-b border-rose-500/30 pb-1">ASK ORDERS (Sellers)</span>
              <div className="flex justify-between text-slate-300"><span>$183.20</span><span>150 shs</span></div>
              <div className="flex justify-between text-slate-300"><span>$183.00</span><span>320 shs</span></div>
            </div>
            <div className="space-y-1">
              <span className="font-bold text-emerald-400 block border-b border-emerald-500/30 pb-1">BID ORDERS (Buyers)</span>
              <div className="flex justify-between text-slate-300"><span>$182.80</span><span>280 shs</span></div>
              <div className="flex justify-between text-slate-300"><span>$182.50</span><span>400 shs</span></div>
            </div>
          </div>
        )}
      </div>

      {/* Mascot Coach Tip Box */}
      {content.lingoTip && (
        <div className={`p-4 rounded-2xl border flex items-start gap-3 ${
          darkMode ? 'bg-emerald-950/40 border-emerald-800/50 text-emerald-200' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
        }`}>
          <MascotAvatar skin="default_bull" mood="happy" size="sm" className="shrink-0" />
          <div>
            <span className="text-xs font-black uppercase text-emerald-500 block mb-0.5">Lingo's Pro Tip</span>
            <p className="text-xs font-medium">{content.lingoTip}</p>
          </div>
        </div>
      )}
    </div>
  );
};
