import { AssetTicker } from '../types';

export const INITIAL_TICKERS: AssetTicker[] = [
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    type: "stock",
    price: 182.50,
    change24h: 1.85,
    high24h: 184.20,
    low24h: 179.80,
    history: [
      { time: "09:30", open: 180.00, high: 181.20, low: 179.80, close: 180.50, volume: 120000 },
      { time: "10:30", open: 180.50, high: 182.40, low: 180.10, close: 181.80, volume: 154000 },
      { time: "11:30", open: 181.80, high: 183.10, low: 181.50, close: 182.20, volume: 98000 },
      { time: "12:30", open: 182.20, high: 182.90, low: 181.90, close: 182.00, volume: 85000 },
      { time: "13:30", open: 182.00, high: 183.80, low: 181.80, close: 183.40, volume: 110000 },
      { time: "14:30", open: 183.40, high: 184.20, low: 182.40, close: 182.50, volume: 135000 }
    ]
  },
  {
    symbol: "NVDA",
    name: "NVIDIA Corp.",
    type: "stock",
    price: 128.40,
    change24h: 3.42,
    high24h: 131.00,
    low24h: 124.50,
    history: [
      { time: "09:30", open: 124.50, high: 126.00, low: 124.00, close: 125.80, volume: 320000 },
      { time: "10:30", open: 125.80, high: 128.50, low: 125.50, close: 127.90, volume: 410000 },
      { time: "11:30", open: 127.90, high: 129.20, low: 127.00, close: 128.10, volume: 290000 },
      { time: "12:30", open: 128.10, high: 130.00, low: 127.80, close: 129.50, volume: 350000 },
      { time: "13:30", open: 129.50, high: 131.00, low: 128.20, close: 128.40, volume: 380000 }
    ]
  },
  {
    symbol: "TSLA",
    name: "Tesla Inc.",
    type: "stock",
    price: 238.90,
    change24h: -1.25,
    high24h: 244.50,
    low24h: 235.00,
    history: [
      { time: "09:30", open: 242.00, high: 244.50, low: 240.00, close: 241.20, volume: 210000 },
      { time: "10:30", open: 241.20, high: 242.00, low: 237.50, close: 238.00, volume: 260000 },
      { time: "11:30", open: 238.00, high: 239.80, low: 235.00, close: 236.40, volume: 190000 },
      { time: "12:30", open: 236.40, high: 240.00, low: 236.00, close: 238.90, volume: 220000 }
    ]
  },
  {
    symbol: "BTC/USD",
    name: "Bitcoin / USD",
    type: "crypto",
    price: 65420.00,
    change24h: 4.15,
    high24h: 66100.00,
    low24h: 62800.00,
    history: [
      { time: "00:00", open: 62800, high: 63500, low: 62500, close: 63200, volume: 1520 },
      { time: "04:00", open: 63200, high: 64800, low: 63100, close: 64500, volume: 2100 },
      { time: "08:00", open: 64500, high: 65200, low: 64200, close: 64900, volume: 1850 },
      { time: "12:00", open: 64900, high: 66100, low: 64700, close: 65800, volume: 2900 },
      { time: "16:00", open: 65800, high: 66000, low: 65100, close: 65420, volume: 2300 }
    ]
  },
  {
    symbol: "ETH/USD",
    name: "Ethereum / USD",
    type: "crypto",
    price: 3340.00,
    change24h: 2.80,
    high24h: 3390.00,
    low24h: 3210.00,
    history: [
      { time: "00:00", open: 3220, high: 3260, low: 3210, close: 3240, volume: 8400 },
      { time: "04:00", open: 3240, high: 3310, low: 3230, close: 3300, volume: 11200 },
      { time: "08:00", open: 3300, high: 3350, low: 3280, close: 3320, volume: 9500 },
      { time: "12:00", open: 3320, high: 3390, low: 3310, close: 3340, volume: 14000 }
    ]
  },
  {
    symbol: "EUR/USD",
    name: "Euro / US Dollar",
    type: "forex",
    price: 1.0854,
    change24h: 0.22,
    high24h: 1.0870,
    low24h: 1.0820,
    history: [
      { time: "00:00", open: 1.0830, high: 1.0845, low: 1.0820, close: 1.0840, volume: 45000 },
      { time: "04:00", open: 1.0840, high: 1.0865, low: 1.0838, close: 1.0860, volume: 62000 },
      { time: "08:00", open: 1.0860, high: 1.0870, low: 1.0850, close: 1.0854, volume: 53000 }
    ]
  }
];

// Helper to compute Simple Moving Average
export function calculateSMA(data: number[], period: number): (number | null)[] {
  return data.map((_, idx, arr) => {
    if (idx < period - 1) return null;
    const slice = arr.slice(idx - period + 1, idx + 1);
    const sum = slice.reduce((acc, val) => acc + val, 0);
    return sum / period;
  });
}

// Helper to compute RSI (Relative Strength Index)
export function calculateRSI(closes: number[], period = 14): number {
  if (closes.length < 2) return 50;
  let gains = 0;
  let losses = 0;
  for (let i = 1; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff >= 0) gains += diff;
    else losses += Math.abs(diff);
  }
  const avgGain = gains / (closes.length - 1);
  const avgLoss = losses / (closes.length - 1);
  if (avgLoss === 0) return 100;
  const rs = avgGain / avgLoss;
  return Math.round(100 - (100 / (1 + rs)));
}
