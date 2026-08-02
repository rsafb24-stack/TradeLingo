import { DailyMission, MissionType, UserStats } from '../types';

export const MISSION_POOL: Omit<DailyMission, 'progress' | 'completed' | 'claimed'>[] = [
  {
    id: 'm_paper_trades',
    title: 'Paper Trader',
    description: 'Execute 2 paper trades in the Paper Arena',
    type: 'paper_trade',
    target: 2,
    gemReward: 25,
    xpReward: 20,
    icon: 'LineChart'
  },
  {
    id: 'm_complete_lesson',
    title: 'Knowledge Builder',
    description: 'Complete 1 micro-lesson in the Learn Tree',
    type: 'complete_lesson',
    target: 1,
    gemReward: 20,
    xpReward: 15,
    icon: 'BookOpen'
  },
  {
    id: 'm_perfect_lesson',
    title: 'Flawless Execution',
    description: 'Score 100% on a lesson without losing any hearts',
    type: 'perfect_lesson',
    target: 1,
    gemReward: 30,
    xpReward: 25,
    icon: 'Sparkles'
  },
  {
    id: 'm_vault_review',
    title: 'Vault Cleaner',
    description: 'Review and resolve 2 wrong answers in Practice Vault',
    type: 'vault_review',
    target: 2,
    gemReward: 20,
    xpReward: 15,
    icon: 'RefreshCw'
  },
  {
    id: 'm_ai_tutor',
    title: 'Ask the Coach',
    description: 'Ask Lingo AI Tutor a question about trading concepts',
    type: 'ai_tutor',
    target: 1,
    gemReward: 15,
    xpReward: 10,
    icon: 'Bot'
  },
  {
    id: 'm_win_trade',
    title: 'In the Green',
    description: 'Close a paper position with positive realized P&L',
    type: 'win_trade',
    target: 1,
    gemReward: 35,
    xpReward: 30,
    icon: 'Trophy'
  },
  {
    id: 'm_stop_loss',
    title: 'Risk Guard',
    description: 'Execute a paper order with a Stop-Loss configured',
    type: 'stop_loss_trade',
    target: 1,
    gemReward: 25,
    xpReward: 20,
    icon: 'ShieldCheck'
  },
  {
    id: 'm_earn_xp',
    title: 'XP Stacker',
    description: 'Earn 50 XP today across lessons and paper trading',
    type: 'earn_xp',
    target: 50,
    gemReward: 25,
    xpReward: 20,
    icon: 'Zap'
  }
];

// Simple hash for deterministic daily seed from YYYY-MM-DD
function getDailySeed(dateStr: string): number {
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash << 5) - hash + dateStr.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

// Get today's YYYY-MM-DD string
export function getTodayDateString(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Calculate remaining time until midnight reset
export function getTimeUntilReset(): string {
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const diffMs = tomorrow.getTime() - now.getTime();
  
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  
  return `${hours}h ${minutes}m`;
}

// Generate or retrieve 3 daily missions for given date
export function getOrGenerateDailyMissions(
  todayStr: string,
  existingMissions?: DailyMission[],
  existingDate?: string
): { missions: DailyMission[]; isNewDay: boolean } {
  if (existingDate === todayStr && existingMissions && existingMissions.length === 3) {
    return { missions: existingMissions, isNewDay: false };
  }

  // Pick 3 deterministic distinct items from MISSION_POOL based on date seed
  const seed = getDailySeed(todayStr);
  const poolCopy = [...MISSION_POOL];
  const selected: DailyMission[] = [];

  for (let i = 0; i < 3; i++) {
    const index = (seed + i * 3) % poolCopy.length;
    const template = poolCopy.splice(index, 1)[0];
    selected.push({
      ...template,
      id: `${template.id}_${todayStr}`,
      progress: 0,
      completed: false,
      claimed: false
    });
  }

  return { missions: selected, isNewDay: true };
}

// Helper to update progress for matching mission types
export function updateMissionsProgress(
  missions: DailyMission[],
  eventType: MissionType,
  amount: number = 1
): { updatedMissions: DailyMission[]; newlyCompleted: DailyMission[] } {
  const newlyCompleted: DailyMission[] = [];

  const updatedMissions = missions.map(m => {
    if (m.type !== eventType || m.completed) return m;

    const newProgress = Math.min(m.target, m.progress + amount);
    const isNowCompleted = newProgress >= m.target;

    if (isNowCompleted && !m.completed) {
      const completedMission = { ...m, progress: newProgress, completed: true };
      newlyCompleted.push(completedMission);
      return completedMission;
    }

    return {
      ...m,
      progress: newProgress
    };
  });

  return { updatedMissions, newlyCompleted };
}
