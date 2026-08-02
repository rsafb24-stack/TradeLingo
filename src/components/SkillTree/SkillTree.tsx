import React, { useState } from 'react';
import { World, Lesson, UserStats, DailyMission } from '../../types';
import { WORLDS_DATA } from '../../data/curriculum';
import { Star, Lock, Trophy, Play, CheckCircle2, Award, Sparkles } from 'lucide-react';
import { MascotAvatar } from '../Mascot/MascotAvatar';
import { DailyMissionsCard } from '../Missions/DailyMissionsCard';

interface SkillTreeProps {
  stats: UserStats;
  missions?: DailyMission[];
  onStartLesson: (lesson: Lesson) => void;
  onOpenMissionsModal?: () => void;
  onClaimMission?: (missionId: string) => void;
  darkMode: boolean;
  onOpenAITutor: () => void;
}

export const SkillTree: React.FC<SkillTreeProps> = ({
  stats,
  missions = [],
  onStartLesson,
  onOpenMissionsModal,
  onClaimMission,
  darkMode,
  onOpenAITutor
}) => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  // Helper to determine node status
  const getNodeStatus = (lesson: Lesson): 'completed' | 'active' | 'locked' => {
    if (stats.completedLessons.includes(lesson.id)) return 'completed';
    
    // Check if previous lesson in curriculum is completed or if it's the very first lesson
    const allLessonsFlat = WORLDS_DATA.flatMap(w => w.lessons);
    const currentIndex = allLessonsFlat.findIndex(l => l.id === lesson.id);
    
    if (currentIndex === 0) return 'active';
    const previousLesson = allLessonsFlat[currentIndex - 1];
    
    if (previousLesson && stats.completedLessons.includes(previousLesson.id)) {
      return 'active';
    }
    
    return 'locked';
  };

  return (
    <div className="w-full max-w-2xl mx-auto pb-24 pt-4 px-4">
      {/* Welcome & Mascot Coach Header */}
      <div className={`p-4 sm:p-5 rounded-3xl border mb-6 flex items-center justify-between gap-4 shadow-sm transition-colors ${
        darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-white border-slate-200'
      }`}>
        <div className="flex items-center gap-3 sm:gap-4">
          <MascotAvatar skin={stats.activeMascotSkin} mood="happy" size="md" />
          <div>
            <h2 className={`font-black text-lg sm:text-xl ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Ready to Master Markets?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Complete micro-lessons, build your 5-day streak, and unlock virtual capital!
            </p>
          </div>
        </div>
        <button
          onClick={onOpenAITutor}
          className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 text-xs font-bold transition-all border border-emerald-500/30"
        >
          <Sparkles className="w-4 h-4 text-emerald-500" />
          <span>Ask Lingo AI</span>
        </button>
      </div>

      {/* Daily Missions Inline Card */}
      {missions.length > 0 && onOpenMissionsModal && onClaimMission && (
        <DailyMissionsCard
          stats={stats}
          missions={missions}
          onOpenModal={onOpenMissionsModal}
          onClaimMission={onClaimMission}
          darkMode={darkMode}
        />
      )}

      {/* World Nodes Path */}
      <div className="space-y-12">
        {WORLDS_DATA.map((world) => (
          <div key={world.id} className="relative">
            {/* World Section Header Banner */}
            <div className={`sticky top-16 z-20 p-4 rounded-2xl border shadow-md flex items-center justify-between mb-8 backdrop-blur-md bg-gradient-to-r ${world.bgGradient} text-white`}>
              <div>
                <span className="text-[10px] font-black tracking-widest uppercase opacity-80">WORLD {world.number}</span>
                <h3 className="text-lg font-black">{world.title}</h3>
                <p className="text-xs opacity-90">{world.description}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-xl font-black">
                {world.number === 1 && "🏛️"}
                {world.number === 2 && "📊"}
                {world.number === 3 && "📈"}
                {world.number === 4 && "🛡️"}
                {world.number === 5 && "👑"}
              </div>
            </div>

            {/* Vertical Nodes Path */}
            <div className="flex flex-col items-center gap-8 relative py-4">
              {world.lessons.map((lesson, idx) => {
                const status = getNodeStatus(lesson);
                const isCheckpoint = lesson.moduleType === 'checkpoint';
                const stars = stats.starsEarned[lesson.id] || 0;

                // Alternate horizontal offsets for Duolingo-style serpentine path
                const offsets = ['translate-x-0', 'translate-x-8', 'translate-x-0', '-translate-x-8'];
                const currentOffset = offsets[idx % offsets.length];

                return (
                  <div key={lesson.id} className={`relative flex flex-col items-center ${currentOffset}`}>
                    {/* Connecting line to next node */}
                    {idx < world.lessons.length - 1 && (
                      <div className={`absolute top-16 w-1 h-12 -z-10 rounded-full ${
                        status === 'completed' ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-800'
                      }`} />
                    )}

                    {/* Node Button */}
                    <button
                      onClick={() => setSelectedLesson(lesson)}
                      disabled={status === 'locked'}
                      className={`relative w-20 h-20 rounded-3xl flex items-center justify-center font-black transition-all duration-300 transform ${
                        status === 'completed'
                          ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-lg shadow-emerald-500/30 hover:scale-110 active:scale-95'
                          : status === 'active'
                          ? 'bg-gradient-to-tr from-emerald-400 to-emerald-600 text-white shadow-xl shadow-emerald-500/50 scale-105 ring-4 ring-emerald-400/50 animate-bounce-slow'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed border-2 border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {status === 'completed' ? (
                        <div className="flex flex-col items-center">
                          <CheckCircle2 className="w-8 h-8 text-white" />
                          <div className="flex gap-0.5 mt-0.5">
                            {[1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                className={`w-3 h-3 ${s <= (stars || 3) ? 'fill-amber-300 text-amber-300' : 'text-white/40'}`}
                              />
                            ))}
                          </div>
                        </div>
                      ) : status === 'active' ? (
                        <div className="flex flex-col items-center">
                          {isCheckpoint ? <Trophy className="w-8 h-8 text-amber-300 animate-pulse" /> : <Play className="w-8 h-8 fill-white ml-0.5" />}
                          <span className="text-[10px] font-bold mt-0.5 tracking-tight uppercase">START</span>
                        </div>
                      ) : (
                        <Lock className="w-6 h-6 text-slate-400 dark:text-slate-600" />
                      )}

                      {/* Active Node Pulse Ring */}
                      {status === 'active' && (
                        <span className="absolute inset-0 rounded-3xl border-2 border-emerald-400 animate-ping opacity-75 pointer-events-none" />
                      )}
                    </button>

                    {/* Node Label Below */}
                    <div className="mt-2 text-center max-w-[140px]">
                      <span className={`text-xs font-black block line-clamp-1 ${
                        status === 'locked' ? 'text-slate-400' : darkMode ? 'text-slate-200' : 'text-slate-800'
                      }`}>
                        {lesson.title}
                      </span>
                      {isCheckpoint && (
                        <span className="text-[10px] font-black uppercase text-amber-500 tracking-wider">Exam Checkpoint</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Lesson Preview Modal */}
      {selectedLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className={`w-full max-w-md rounded-3xl border p-6 shadow-2xl transition-colors ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-black uppercase text-emerald-500 tracking-wider">
                WORLD {selectedLesson.worldId} • LESSON {selectedLesson.order}
              </span>
              <button
                onClick={() => setSelectedLesson(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <h3 className="text-xl font-black mb-2">{selectedLesson.title}</h3>
            <p className="text-sm text-slate-500 mb-6">{selectedLesson.description}</p>

            {/* Lesson Metadata Cards */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              <div className={`p-3 rounded-2xl text-center border ${darkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="text-xs text-slate-400 block font-bold">EST. TIME</span>
                <span className="text-sm font-black text-emerald-500">{selectedLesson.estimatedMinutes} Mins</span>
              </div>
              <div className={`p-3 rounded-2xl text-center border ${darkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="text-xs text-slate-400 block font-bold">REWARD</span>
                <span className="text-sm font-black text-amber-500">+{selectedLesson.xpReward} XP</span>
              </div>
              <div className={`p-3 rounded-2xl text-center border ${darkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="text-xs text-slate-400 block font-bold">BONUS</span>
                <span className="text-sm font-black text-cyan-500">+{selectedLesson.gemReward} Gems</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <button
                onClick={() => {
                  const lessonToStart = selectedLesson;
                  setSelectedLesson(null);
                  onStartLesson(lessonToStart);
                }}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-base shadow-lg shadow-emerald-500/30 flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] active:scale-98"
              >
                <Play className="w-5 h-5 fill-white" />
                <span>START LESSON</span>
              </button>
              <button
                onClick={() => setSelectedLesson(null)}
                className={`w-full py-2.5 rounded-2xl font-bold text-sm ${
                  darkMode ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
