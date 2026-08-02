import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { UserStats, VirtualPortfolio, Lesson, MistakeItem, ShopItem, MascotSkinId, DailyMission, MissionType } from './types';
import { HeaderBar } from './components/HeaderBar';
import { Navigation } from './components/Navigation';
import { SkillTree } from './components/SkillTree/SkillTree';
import { PaperArena } from './components/PaperArena/PaperArena';
import { LeagueLeaderboard } from './components/Leagues/LeagueLeaderboard';
import { MistakeVault } from './components/PracticeVault/MistakeVault';
import { ShopModal } from './components/Shop/ShopModal';
import { LessonModal } from './components/LessonModal/LessonModal';
import { AITutorModal } from './components/AITutor/AITutorModal';
import { DailyMissionsModal } from './components/Missions/DailyMissionsModal';
import { getOrGenerateDailyMissions, getTodayDateString, updateMissionsProgress } from './utils/dailyMissions';
import { Heart, Gem, Target, Sparkles, CheckCircle2 } from 'lucide-react';

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const todayStr = getTodayDateString();

  // Gamification User Stats
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('tradelingo_stats');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {
      userId: "u_local_1",
      username: "AlphaTrader",
      hearts: 5,
      maxHearts: 5,
      gems: 180,
      currentStreak: 4,
      lastLessonDate: new Date().toDateString(),
      streakFreezeActive: true,
      weeklyXp: 380,
      totalXp: 1250,
      leagueTier: "Gold",
      completedLessons: [101],
      starsEarned: { 101: 3 },
      activeMascotSkin: "default_bull",
      ownedSkins: ["default_bull"],
      totalMissionsCompleted: 0
    };
  });

  // Daily Missions State
  const [missions, setMissions] = useState<DailyMission[]>(() => {
    const saved = localStorage.getItem('tradelingo_stats');
    let existingDate = '';
    let existingMissions: DailyMission[] | undefined = undefined;

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        existingDate = parsed.lastMissionDate;
        existingMissions = parsed.dailyMissions;
      } catch (e) {}
    }

    const { missions: loadedMissions } = getOrGenerateDailyMissions(todayStr, existingMissions, existingDate);
    return loadedMissions;
  });

  const [isMissionsModalOpen, setIsMissionsModalOpen] = useState(false);
  const [missionToast, setMissionToast] = useState<{ title: string; reward: string } | null>(null);

  // Paper Portfolio State
  const [portfolio, setPortfolio] = useState<VirtualPortfolio>(() => {
    const saved = localStorage.getItem('tradelingo_portfolio');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {
      cashBalance: 100000,
      portfolioValue: 100000,
      positions: [],
      orders: [],
      tradeHistory: [],
      analytics: {
        totalPnl: 0,
        winRate: 0,
        totalTrades: 0,
        winningTrades: 0,
        averageRR: 2.1
      }
    };
  });

  // Mistake Recovery Vault State
  const [mistakes, setMistakes] = useState<MistakeItem[]>(() => {
    const saved = localStorage.getItem('tradelingo_mistakes');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [];
  });

  // Save state to localStorage
  useEffect(() => {
    localStorage.setItem('tradelingo_stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem('tradelingo_portfolio', JSON.stringify(portfolio));
  }, [portfolio]);

  useEffect(() => {
    localStorage.setItem('tradelingo_mistakes', JSON.stringify(mistakes));
  }, [mistakes]);

  // View & Modal states
  const [activeTab, setActiveTab] = useState<'skillTree' | 'arena' | 'leagues' | 'vault' | 'shop'>('skillTree');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isHeartModalOpen, setIsHeartModalOpen] = useState(false);
  const [isAITutorOpen, setIsAITutorOpen] = useState(false);

  // Lesson Handler
  const handleLessonComplete = (xpEarned: number, gemsEarned: number, lessonId: number) => {
    setStats(prev => {
      const isAlreadyComplete = prev.completedLessons.includes(lessonId);
      const newCompleted = isAlreadyComplete ? prev.completedLessons : [...prev.completedLessons, lessonId];
      return {
        ...prev,
        weeklyXp: prev.weeklyXp + xpEarned,
        totalXp: prev.totalXp + xpEarned,
        gems: prev.gems + gemsEarned,
        currentStreak: prev.currentStreak + 1,
        completedLessons: newCompleted,
        starsEarned: { ...prev.starsEarned, [lessonId]: 3 }
      };
    });
  };

  // Heart deduction handler
  const handleDeductHeart = () => {
    setStats(prev => ({
      ...prev,
      hearts: Math.max(0, prev.hearts - 1)
    }));
  };

  // Add mistake handler
  const handleAddMistake = (item: MistakeItem) => {
    setMistakes(prev => [item, ...prev]);
  };

  // Remove mistake handler
  const handleRemoveMistake = (id: string) => {
    setMistakes(prev => prev.filter(m => m.id !== id));
  };

  // Add heart handler (Vault practice reward)
  const handleAddHeart = () => {
    setStats(prev => ({
      ...prev,
      hearts: Math.min(prev.maxHearts, prev.hearts + 1)
    }));
  };

  // Shop Buy Handler
  const handleBuyShopItem = (item: ShopItem) => {
    if (stats.gems < item.gemCost) return;

    setStats(prev => {
      let newHearts = prev.hearts;
      let newStreakFreeze = prev.streakFreezeActive;
      let newOwnedSkins = [...prev.ownedSkins];

      if (item.id === 'heart_refill') {
        newHearts = prev.maxHearts;
      } else if (item.id === 'streak_freeze') {
        newStreakFreeze = true;
      } else if (item.category === 'skins' && item.skinId) {
        if (!newOwnedSkins.includes(item.skinId as MascotSkinId)) {
          newOwnedSkins.push(item.skinId as MascotSkinId);
        }
      }

      return {
        ...prev,
        gems: prev.gems - item.gemCost,
        hearts: newHearts,
        streakFreezeActive: newStreakFreeze,
        ownedSkins: newOwnedSkins
      };
    });
  };

  // Keep stats in sync with daily missions
  useEffect(() => {
    setStats(prev => ({
      ...prev,
      lastMissionDate: todayStr,
      dailyMissions: missions
    }));
  }, [missions, todayStr]);

  // Mission Event Handler
  const handleMissionEvent = (type: MissionType, amount = 1) => {
    setMissions(prevMissions => {
      const { updatedMissions, newlyCompleted } = updateMissionsProgress(prevMissions, type, amount);

      if (newlyCompleted.length > 0) {
        const first = newlyCompleted[0];
        setMissionToast({
          title: first.title,
          reward: `+${first.gemReward} Gems`
        });
        setTimeout(() => setMissionToast(null), 4500);

        try {
          confetti({
            particleCount: 60,
            spread: 50,
            origin: { y: 0.8 }
          });
        } catch (e) {}
      }

      return updatedMissions;
    });
  };

  // Claim Mission Reward
  const handleClaimMission = (missionId: string) => {
    const targetMission = missions.find(m => m.id === missionId);
    if (!targetMission || !targetMission.completed || targetMission.claimed) return;

    setMissions(prev => prev.map(m => m.id === missionId ? { ...m, claimed: true } : m));

    setStats(prev => ({
      ...prev,
      gems: prev.gems + targetMission.gemReward,
      totalXp: prev.totalXp + targetMission.xpReward,
      weeklyXp: prev.weeklyXp + targetMission.xpReward,
      totalMissionsCompleted: (prev.totalMissionsCompleted || 0) + 1
    }));

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {}
  };

  // Claim All-3-Missions Clean Sweep Bonus
  const handleClaimBonus = () => {
    if (stats.allMissionsBonusClaimed) return;

    setStats(prev => ({
      ...prev,
      gems: prev.gems + 50,
      allMissionsBonusClaimed: true
    }));

    try {
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.5 }
      });
    } catch (e) {}
  };

  // Equip Skin Handler
  const handleEquipSkin = (skinId: MascotSkinId) => {
    setStats(prev => ({
      ...prev,
      activeMascotSkin: skinId
    }));
  };

  const unclaimedMissionsCount = missions.filter(m => m.completed && !m.claimed).length;

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Daily Mission Completion Toast */}
      {missionToast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 animate-bounce">
          <div className="bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 px-4 py-2.5 rounded-2xl shadow-2xl flex items-center gap-2 border border-amber-300 font-black text-xs sm:text-sm">
            <Target className="w-5 h-5 fill-slate-950 text-slate-950" />
            <span>Mission Completed: <strong>{missionToast.title}</strong> ({missionToast.reward})!</span>
          </div>
        </div>
      )}

      {/* Top Header Bar */}
      <HeaderBar
        stats={stats}
        onOpenShop={() => setIsShopOpen(true)}
        onOpenHeartModal={() => setIsHeartModalOpen(true)}
        onOpenAITutor={() => setIsAITutorOpen(true)}
        onOpenMissions={() => setIsMissionsModalOpen(true)}
        unclaimedMissionsCount={unclaimedMissionsCount}
        onSelectTab={(tab) => setActiveTab(tab)}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(prev => !prev)}
      />

      {/* Responsive Main Layout Container */}
      <div className="flex">
        {/* Sidebar for Desktop / Bottom Bar for Mobile */}
        <Navigation
          activeTab={activeTab}
          onSelectTab={(tab) => setActiveTab(tab)}
          onOpenAITutor={() => setIsAITutorOpen(true)}
          darkMode={darkMode}
          mistakesCount={mistakes.length}
        />

        {/* Main Content Area */}
        <main className="flex-1 md:ml-60 transition-all">
          {activeTab === 'skillTree' && (
            <SkillTree
              stats={stats}
              missions={missions}
              onStartLesson={(lesson) => setActiveLesson(lesson)}
              onOpenMissionsModal={() => setIsMissionsModalOpen(true)}
              onClaimMission={handleClaimMission}
              darkMode={darkMode}
              onOpenAITutor={() => setIsAITutorOpen(true)}
            />
          )}

          {activeTab === 'arena' && (
            <PaperArena
              portfolio={portfolio}
              onUpdatePortfolio={(p) => setPortfolio(p)}
              onMissionEvent={handleMissionEvent}
              darkMode={darkMode}
              onOpenAITutor={() => setIsAITutorOpen(true)}
            />
          )}

          {activeTab === 'leagues' && (
            <LeagueLeaderboard
              stats={stats}
              darkMode={darkMode}
            />
          )}

          {activeTab === 'vault' && (
            <MistakeVault
              mistakes={mistakes}
              stats={stats}
              onRemoveMistake={handleRemoveMistake}
              onAddHeart={handleAddHeart}
              onMissionEvent={handleMissionEvent}
              darkMode={darkMode}
            />
          )}

          {activeTab === 'shop' && (
            <div className="max-w-2xl mx-auto py-8 px-4">
              <button
                onClick={() => setIsShopOpen(true)}
                className="w-full py-4 rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-lg shadow-xl"
              >
                OPEN LINGO GEM SHOP 🛍️
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Active Micro-Lesson Execution Modal */}
      {activeLesson && (
        <LessonModal
          lesson={activeLesson}
          stats={stats}
          onClose={() => setActiveLesson(null)}
          onLessonComplete={handleLessonComplete}
          onDeductHeart={handleDeductHeart}
          onAddMistake={handleAddMistake}
          onOpenShop={() => {
            setActiveLesson(null);
            setIsShopOpen(true);
          }}
          onMissionEvent={handleMissionEvent}
          darkMode={darkMode}
        />
      )}

      {/* Daily Missions Modal */}
      {isMissionsModalOpen && (
        <DailyMissionsModal
          stats={stats}
          missions={missions}
          onClose={() => setIsMissionsModalOpen(false)}
          onClaimMission={handleClaimMission}
          onClaimBonus={handleClaimBonus}
          onNavigateTab={(tab) => setActiveTab(tab)}
          onOpenAITutor={() => {
            setIsMissionsModalOpen(false);
            setIsAITutorOpen(true);
          }}
          darkMode={darkMode}
        />
      )}

      {/* Lingo Shop Modal */}
      {isShopOpen && (
        <ShopModal
          stats={stats}
          onClose={() => setIsShopOpen(false)}
          onBuyItem={handleBuyShopItem}
          onEquipSkin={handleEquipSkin}
          darkMode={darkMode}
        />
      )}

      {/* Heart Refill Modal */}
      {isHeartModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
          <div className={`w-full max-w-sm rounded-3xl border p-6 text-center space-y-4 ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <Heart className="w-12 h-12 text-rose-500 fill-rose-500 mx-auto animate-bounce" />
            <h3 className="text-xl font-black">Hearts Vitality</h3>
            <p className="text-xs text-slate-400">
              You currently have <strong className="text-rose-500">{stats.hearts}/{stats.maxHearts} Hearts</strong>. Refill instantly with 50 Gems or practice past mistakes in the Vault to earn free hearts!
            </p>

            <div className="space-y-2 pt-2">
              <button
                onClick={() => {
                  setIsHeartModalOpen(false);
                  setIsShopOpen(true);
                }}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black text-xs shadow-md"
              >
                REFILL IN SHOP (50 GEMS)
              </button>
              <button
                onClick={() => {
                  setIsHeartModalOpen(false);
                  setActiveTab('vault');
                }}
                className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs shadow-md"
              >
                GO TO PRACTICE VAULT (+1 ❤️)
              </button>
              <button
                onClick={() => setIsHeartModalOpen(false)}
                className="w-full py-2 rounded-2xl font-bold text-xs text-slate-400 hover:text-slate-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Ask Lingo AI Trade Tutor Modal */}
      {isAITutorOpen && (
        <AITutorModal
          onClose={() => setIsAITutorOpen(false)}
          darkMode={darkMode}
        />
      )}
    </div>
  );
}

export default App;
