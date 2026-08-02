import { LeagueParticipant, LeagueTier } from '../types';

export const LEAGUE_TIERS: { tier: LeagueTier; color: string; badge: string; minXpToPromote: number }[] = [
  { tier: "Bronze", color: "#B45309", badge: "🥉", minXpToPromote: 100 },
  { tier: "Silver", color: "#9CA3AF", badge: "🥈", minXpToPromote: 250 },
  { tier: "Gold", color: "#F59E0B", badge: "🥇", minXpToPromote: 450 },
  { tier: "Sapphire", color: "#2563EB", badge: "💎", minXpToPromote: 700 },
  { tier: "Ruby", color: "#DC2626", badge: "🔻", minXpToPromote: 1000 },
  { tier: "Emerald", color: "#059669", badge: "❇️", minXpToPromote: 1400 },
  { tier: "Amethyst", color: "#7C3AED", badge: "🔮", minXpToPromote: 1900 },
  { tier: "Pearl", color: "#F3E8FF", badge: "🦪", minXpToPromote: 2500 },
  { tier: "Obsidian", color: "#1F2937", badge: "⬛", minXpToPromote: 3200 },
  { tier: "Diamond", color: "#06B6D4", badge: "👑", minXpToPromote: 4000 },
];

export const MOCK_POD_USERS: Omit<LeagueParticipant, 'isCurrentUser'>[] = [
  { id: "u1", name: "Satoshi_Trader", avatar: "⚡", xp: 480, trend: "up" },
  { id: "u2", name: "Bullish_Elena", avatar: "🐂", xp: 450, trend: "up" },
  { id: "u3", name: "CryptoSamurai", avatar: "🥷", xp: 410, trend: "up" },
  { id: "u4", name: "AlphaWolf_FX", avatar: "🐺", xp: 390, trend: "same" },
  { id: "u5", name: "QuantumQuant", avatar: "🧬", xp: 360, trend: "up" },
  { id: "u6", name: "OptionsQueen", avatar: "👑", xp: 330, trend: "down" },
  { id: "u7", name: "PivotMaster", avatar: "📐", xp: 310, trend: "same" },
  { id: "u8", name: "MacroMarcus", avatar: "🌍", xp: 290, trend: "down" },
  { id: "u9", name: "CandleCoder", avatar: "📊", xp: 260, trend: "up" },
  { id: "u10", name: "HedgerHank", avatar: "🛡️", xp: 240, trend: "same" },
  { id: "u11", name: "WallSt_Wiz", avatar: "💼", xp: 210, trend: "down" },
  { id: "u12", name: "PipSurfer", avatar: "🏄", xp: 190, trend: "same" },
  { id: "u13", name: "RSI_Rider", avatar: "📈", xp: 170, trend: "down" },
  { id: "u14", name: "MarginManny", avatar: "⚖️", xp: 140, trend: "down" },
  { id: "u15", name: "SwingTrader99", avatar: "🎯", xp: 110, trend: "down" },
];
