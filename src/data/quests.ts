import { Quest } from '../types';

export const DAILY_QUESTS: Quest[] = [
  {
    id: "q1",
    title: "Daily Streak Saver",
    description: "Complete 1 micro-lesson today to protect your flame streak.",
    xpReward: 15,
    gemReward: 10,
    progress: 0,
    target: 1,
    completed: false,
    icon: "Flame"
  },
  {
    id: "q2",
    title: "Perfect Execution",
    description: "Score 100% on any lesson without losing a single heart.",
    xpReward: 25,
    gemReward: 15,
    progress: 0,
    target: 1,
    completed: false,
    icon: "Sparkles"
  },
  {
    id: "q3",
    title: "Paper Arena Discipline",
    description: "Execute a simulated paper trade with a 1:2 Risk-to-Reward ratio.",
    xpReward: 30,
    gemReward: 20,
    progress: 0,
    target: 1,
    completed: false,
    icon: "LineChart"
  },
  {
    id: "q4",
    title: "Mistake Vault Cleaner",
    description: "Review and resolve 2 past wrong answers in the Mistake Recovery Vault.",
    xpReward: 20,
    gemReward: 10,
    progress: 0,
    target: 2,
    completed: false,
    icon: "RefreshCw"
  }
];
