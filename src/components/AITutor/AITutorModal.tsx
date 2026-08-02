import React, { useState } from 'react';
import { Bot, Sparkles, Send, User, X, Loader2 } from 'lucide-react';
import { MascotAvatar } from '../Mascot/MascotAvatar';
import { MissionType } from '../../types';

interface TutorProps {
  onClose: () => void;
  onMissionEvent?: (type: MissionType, amount?: number) => void;
  darkMode: boolean;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'lingo';
  text: string;
}

export const AITutorModal: React.FC<TutorProps> = ({ onClose, onMissionEvent, darkMode }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'lingo',
      text: "Hello! I'm **Lingo**, your AI Financial Mastery Coach 🐂. Ask me anything about stock charts, candlestick patterns, crypto DeFi, risk management, or macro economics!"
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const quickPrompts = [
    "Explain Order Books like I'm 10",
    "What is RSI divergence?",
    "How does Stop-Loss protect capital?",
    "Explain Call & Put Options simply"
  ];

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || input;
    if (!textToSend.trim() || loading) return;

    onMissionEvent?.('ai_tutor', 1);

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: textToSend
    };

    setMessages(prev => [...prev, userMsg]);
    if (!queryText) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: textToSend })
      });

      const data = await res.json();
      const botMsg: ChatMessage = {
        id: `b_${Date.now()}`,
        sender: 'lingo',
        text: data.reply || "I'm having trouble connecting right now, but remember: always manage your risk!"
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: `b_err_${Date.now()}`,
          sender: 'lingo',
          text: "Market volatility interrupted our connection! Please try asking again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md animate-fade-in">
      <div className={`w-full max-w-2xl h-[85vh] rounded-3xl border shadow-2xl overflow-hidden flex flex-col transition-colors ${
        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Header */}
        <div className="px-6 py-4 border-b dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MascotAvatar skin="default_bull" size="sm" mood="happy" />
            <div>
              <h3 className="font-black text-base flex items-center gap-1.5">
                <span>Ask Lingo AI Coach</span>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">
                  Gemini 3.6
                </span>
              </h3>
              <p className="text-xs text-slate-400 font-medium">Socratic Financial & Trading Tutor</p>
            </div>
          </div>

          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 font-bold p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="p-6 flex-1 overflow-y-auto space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'lingo' && (
                <MascotAvatar skin="default_bull" size="sm" mood="idle" className="shrink-0 mt-1" />
              )}

              <div className={`p-4 rounded-3xl max-w-md text-xs sm:text-sm font-medium leading-relaxed shadow-sm ${
                m.sender === 'user'
                  ? 'bg-emerald-500 text-white rounded-tr-none'
                  : darkMode
                  ? 'bg-slate-800 border border-slate-700 text-slate-100 rounded-tl-none'
                  : 'bg-slate-100 border border-slate-200 text-slate-800 rounded-tl-none'
              }`}>
                {m.text}
              </div>

              {m.sender === 'user' && (
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-500 font-bold text-xs shrink-0 mt-1">
                  You
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 justify-start items-center">
              <MascotAvatar skin="default_bull" size="sm" mood="thinking" />
              <div className="p-4 rounded-3xl bg-slate-800 border border-slate-700 text-emerald-400 flex items-center gap-2 text-xs font-bold">
                <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                <span>Lingo is formulating a Socratic explanation...</span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Prompts Chips */}
        <div className="px-6 py-2 border-t dark:border-slate-800 flex gap-2 overflow-x-auto scrollbar-none">
          {quickPrompts.map((p, i) => (
            <button
              key={i}
              onClick={() => handleSend(p)}
              disabled={loading}
              className={`px-3 py-1.5 rounded-full border text-[11px] font-bold shrink-0 transition-all ${
                darkMode ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-750' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t dark:border-slate-800 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask Lingo about candlestick patterns, RSI, options..."
            disabled={loading}
            className="flex-1 p-3.5 rounded-2xl border dark:bg-slate-800 dark:border-slate-700 text-xs sm:text-sm font-medium"
          />
          <button
            onClick={() => handleSend()}
            disabled={loading || !input.trim()}
            className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 disabled:opacity-40 text-white font-bold shadow-md shadow-emerald-500/20"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
