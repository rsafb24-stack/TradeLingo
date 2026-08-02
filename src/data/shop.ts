import { ShopItem } from '../types';

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: "heart_refill",
    name: "Full Heart Refill",
    description: "Instantly refill your Hearts to maximum (5/5) so you can keep learning without waiting.",
    category: "vitality",
    gemCost: 50,
    icon: "HeartHandshake",
    owned: false
  },
  {
    id: "streak_freeze",
    name: "Streak Freeze Shield",
    description: "Protect your daily lesson streak if you miss a day of trading lessons.",
    category: "vitality",
    gemCost: 200,
    icon: "ShieldCheck",
    owned: false
  },
  {
    id: "skin_gold_bull",
    name: "Solid Gold Bull Lingo",
    description: "Transform Lingo the Mascot into a shimmering 24k Gold Wall Street Bull!",
    category: "skins",
    gemCost: 350,
    icon: "Crown",
    skinId: "gold_bull",
    owned: false
  },
  {
    id: "skin_wallst_suit",
    name: "Wall Street Executive Suit",
    description: "Dress Lingo in a tailored pinstripe suit with a slick red tie.",
    category: "skins",
    gemCost: 250,
    icon: "Briefcase",
    skinId: "wallst_suit",
    owned: false
  },
  {
    id: "skin_cyber_bull",
    name: "Cyberpunk Algo Bull",
    description: "Futuristic neon-lit algorithmic trading mascot skin.",
    category: "skins",
    gemCost: 500,
    icon: "Zap",
    skinId: "cyber_bull",
    owned: false
  },
  {
    id: "module_crypto_deepdive",
    name: "Bonus Module: Crypto DeFi & Staking",
    description: "Unlock advanced micro-lessons on Decentralized Finance, Yield Farming, and Liquidity Pools.",
    category: "modules",
    gemCost: 300,
    icon: "Coins",
    owned: false
  }
];
