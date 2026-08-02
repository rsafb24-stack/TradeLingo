export type LeagueTier =
  | 'Bronze'
  | 'Silver'
  | 'Gold'
  | 'Sapphire'
  | 'Ruby'
  | 'Emerald'
  | 'Amethyst'
  | 'Pearl'
  | 'Obsidian'
  | 'Diamond';

export type MascotSkinId = 'default_bull' | 'gold_bull' | 'wallst_suit' | 'cyber_bull';

export type MissionType = 
  | 'paper_trade'
  | 'complete_lesson'
  | 'perfect_lesson'
  | 'vault_review'
  | 'ai_tutor'
  | 'win_trade'
  | 'stop_loss_trade'
  | 'earn_xp';

export interface DailyMission {
  id: string;
  title: string;
  description: string;
  type: MissionType;
  target: number;
  progress: number;
  completed: boolean;
  claimed: boolean;
  gemReward: number;
  xpReward: number;
  icon: string;
}

export interface UserStats {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string; // YYYY-MM-DD
  gems: number;
  hearts: number;
  maxHearts: number;
  heartTimerEnd: number | null; // Timestamp ms
  leagueTier: LeagueTier;
  totalXp: number;
  weeklyXp: number;
  activeMascotSkin: MascotSkinId;
  inventory: string[];
  streakFreezeActive: boolean;
  completedLessons: number[]; // Array of lesson IDs
  masteredNodes: number[]; // Lesson IDs
  starsEarned: Record<number, number>; // lessonId -> star count (1-3)
  lastMissionDate?: string;
  dailyMissions?: DailyMission[];
  totalMissionsCompleted?: number;
  allMissionsBonusClaimed?: boolean;
  userId?: string;
  username?: string;
  lastLessonDate?: string;
  ownedSkins?: MascotSkinId[];
}

export interface World {
  id: number;
  number: number;
  title: string;
  description: string;
  color: string;
  bgGradient: string;
  icon: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: number;
  worldId: number;
  order: number;
  title: string;
  description: string;
  moduleType: 'theory' | 'quiz' | 'simulator' | 'checkpoint';
  estimatedMinutes: number;
  xpReward: number;
  gemReward: number;
  totalSteps: number;
  steps: LessonStep[];
}

export type StepType =
  | 'theory_card'
  | 'tap_the_pair'
  | 'chart_spotting'
  | 'order_simulator'
  | 'formula_builder'
  | 'candlestick_builder'
  | 'speed_match'
  | 'true_false';

export interface LessonStep {
  stepNumber: number;
  type: StepType;
  title?: string;
  content?: {
    heading: string;
    body: string;
    visualType?: 'candlestick' | 'orderbook' | 'chart' | 'macro' | 'risk';
    lingoTip?: string;
  };
  pairs?: {
    id: string;
    term: string;
    definition: string;
  }[];
  chartData?: {
    ticker: string;
    timeframe: string;
    candles: { o: number; h: number; l: number; c: number; label?: string }[];
    annotatedLines?: { id: string; price: number; label: string; color?: string }[];
  };
  question?: string;
  options?: { id: string; text: string; correct: boolean }[];
  explanation?: string;
  targetParameters?: {
    ticker: string;
    currentPrice: number;
    action: 'BUY' | 'SELL';
    orderType: 'LIMIT' | 'MARKET' | 'STOP_LOSS';
    targetLimitPrice?: number;
    targetStopLoss?: number;
    targetTakeProfit?: number;
    tolerancePercentage?: number;
    instruction: string;
  };
  formula?: {
    sentenceTokens: string[]; // e.g. ["To calculate Risk-to-Reward, divide your", "[SL]", "by your", "[TP]"]
    slots: { slotIndex: number; correctToken: string }[];
    tokenOptions: string[];
  };
  candleTarget?: {
    targetType: 'hammer' | 'pin_bar' | 'bearish_engulfing' | 'doji';
    instruction: string;
    hint: string;
    expectedPatternName: string;
  };
  speedMatchCards?: {
    id: string;
    statement: string;
    isBullishOrTrue: boolean;
    explanation: string;
  }[];
  trueFalseCards?: {
    id: string;
    scenario: string;
    isTrue: boolean;
    explanation: string;
  }[];
}

export interface MistakeItem {
  id: string;
  lessonId: number;
  lessonTitle: string;
  stepNumber: number;
  step: LessonStep;
  timestamp: number;
  timesFailed: number;
}

export interface AssetTicker {
  symbol: string;
  name: string;
  type: 'stock' | 'crypto' | 'forex';
  price: number;
  change24h: number;
  high24h: number;
  low24h: number;
  history: { time: string; open: number; high: number; low: number; close: number; volume: number }[];
}

export interface Position {
  id: string;
  symbol: string;
  assetType: 'stock' | 'crypto' | 'forex';
  side: 'BUY' | 'SELL';
  quantity: number;
  entryPrice: number;
  currentPrice: number;
  stopLoss?: number;
  takeProfit?: number;
  unrealizedPnl: number;
  unrealizedPnlPercent: number;
  openedAt: string;
}

export interface PaperOrder {
  id: string;
  symbol: string;
  assetType: 'stock' | 'crypto' | 'forex';
  orderType: 'MARKET' | 'LIMIT' | 'STOP_LOSS';
  side: 'BUY' | 'SELL';
  quantity: number;
  price: number;
  stopLoss?: number;
  takeProfit?: number;
  status: 'OPEN' | 'FILLED' | 'CANCELLED';
  createdAt: string;
}

export interface ClosedTrade {
  id: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  entryPrice: number;
  exitPrice: number;
  quantity: number;
  realizedPnl: number;
  realizedPnlPercent: number;
  closedAt: string;
}

export interface VirtualPortfolio {
  cashBalance: number;
  portfolioValue: number;
  positions: Position[];
  orders: PaperOrder[];
  tradeHistory: ClosedTrade[];
  analytics: {
    totalTrades: number;
    winningTrades: number;
    winRate: number;
    totalPnl: number;
    averageRiskRewardRatio: number;
    fomoAlertCount: number;
  };
}

export interface LeagueParticipant {
  id: string;
  name: string;
  avatar: string;
  xp: number;
  isCurrentUser: boolean;
  trend: 'up' | 'down' | 'same';
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  gemReward: number;
  progress: number;
  target: number;
  completed: boolean;
  icon: string;
}

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  category: 'vitality' | 'skins' | 'modules';
  gemCost: number;
  icon: string;
  skinId?: MascotSkinId;
  owned: boolean;
}
