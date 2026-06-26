import React, { useState } from 'react';
import { useQuiz } from '../context/QuizContext';
import { quizQuestions } from '../data/questions';
import { 
  Trophy, BookOpen, Flame, Coins, ShieldAlert, Award, 
  Trash2, ArrowRight, Eye, Bookmark, History, Target,
  Calendar, Check, AlertCircle, BookmarkCheck 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const DashboardView: React.FC = () => {
  const { 
    stats, completedQuizzes, achievements, bookmarkedQuestions, 
    toggleBookmark, activeTheme, isDarkMode, startQuiz 
  } = useQuiz();

  const [activeTab, setActiveTab] = useState<'overview' | 'bookmarks' | 'achievements'>('overview');
  const [selectedBookmarkId, setSelectedBookmarkId] = useState<string | null>(null);

  // Map bookmarked questions to objects
  const bookmarkedObjs = quizQuestions.filter(q => bookmarkedQuestions.includes(q.id));

  // Position of levels
  const levelXpFloor = Math.pow(stats.level - 1, 2) * 100;
  const levelXpCeil = Math.pow(stats.level, 2) * 100;
  const levelTotalNeeded = levelXpCeil - levelXpFloor;
  const levelCurrentProgress = stats.totalXp - levelXpFloor;
  const levelProgressPercent = Math.min(Math.max(Math.round((levelCurrentProgress / levelTotalNeeded) * 100), 0), 100);

  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 ${isDarkMode ? 'text-zinc-100' : 'text-slate-800'}`}>
      
      {/* Top Welcome Title Row */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-6 border-b border-zinc-900/40 mb-10 gap-4">
        <div>
          <h1 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight">
            Competitor Profile
          </h1>
          <p className="text-zinc-400 text-xs mt-1">
            Review detailed metrics, unlocked achievements, and bookmarked study cards.
          </p>
        </div>

        {/* Level summary bar */}
        <div className="w-full md:w-80 p-4 rounded-2xl bg-zinc-900/35 border border-zinc-850">
          <div className="flex items-center justify-between text-xs font-mono mb-2">
            <span className="text-zinc-400">Level Progression</span>
            <span className="font-extrabold text-yellow-500">LV {stats.level}</span>
          </div>
          <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden mb-1.5">
            <div 
              className={`h-full bg-gradient-to-r from-yellow-500 to-${activeTheme.primary} rounded-full`}
              style={{ width: `${levelProgressPercent}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-zinc-500">
            <span>{stats.totalXp} Total XP</span>
            <span>{levelXpCeil} XP for Level {stats.level + 1}</span>
          </div>
        </div>
      </div>

      {/* Tabs navigation list */}
      <div className="flex space-x-1.5 p-1 bg-zinc-900/30 border border-zinc-850/60 rounded-xl w-full sm:w-fit mb-8">
        {[
          { id: 'overview' as const, label: 'Analytics Overview', icon: Target },
          { id: 'bookmarks' as const, label: `Bookmarks (${bookmarkedQuestions.length})`, icon: Bookmark },
          { id: 'achievements' as const, label: 'Achievements', icon: Award }
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 sm:flex-initial flex items-center justify-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                active 
                  ? `bg-${activeTheme.primary}/10 text-${activeTheme.primary} border border-${activeTheme.primary}/20` 
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* RENDER CONTENT BASED ON TABS */}
      <AnimatePresence mode="wait">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-10"
            id="tab-content-overview"
          >
            {/* Stats grid bento */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="p-5 rounded-[24px] bg-zinc-900/20 border border-white/5 hover:border-white/10 hover:shadow-[0_0_30px_rgba(99,102,241,0.05)] transition-all duration-300">
                <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 block">QUIZZES PLAYED</span>
                <span className="text-2xl font-sans font-black text-zinc-100 block mt-2">{stats.quizzesPlayed}</span>
                <span className="text-[10px] text-zinc-400 mt-1 block">Cumulative plays</span>
              </div>

              <div className="p-5 rounded-[24px] bg-zinc-900/20 border border-white/5 hover:border-white/10 hover:shadow-[0_0_30px_rgba(99,102,241,0.05)] transition-all duration-300">
                <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 block">AVG ACCURACY</span>
                <span className="text-2xl font-sans font-black text-indigo-400 block mt-2">{stats.averageAccuracy}%</span>
                <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden mt-1.5">
                  <div className="h-full bg-indigo-500" style={{ width: `${stats.averageAccuracy}%` }} />
                </div>
              </div>

              <div className="p-5 rounded-[24px] bg-zinc-900/20 border border-white/5 hover:border-white/10 hover:shadow-[0_0_30px_rgba(99,102,241,0.05)] transition-all duration-300">
                <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 block">HIGHEST PAYLOAD</span>
                <span className="text-2xl font-sans font-black text-yellow-500 block mt-2">+{stats.highestScore} XP</span>
                <span className="text-[10px] text-zinc-400 mt-1 block">Single quiz record</span>
              </div>

              <div className="p-5 rounded-[24px] bg-zinc-900/20 border border-white/5 hover:border-white/10 hover:shadow-[0_0_30px_rgba(99,102,241,0.05)] transition-all duration-300">
                <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 block">FAVORITE CATEGORY</span>
                <span className="text-base sm:text-lg font-sans font-black text-emerald-400 block truncate mt-2">
                  {stats.favoriteCategory}
                </span>
                <span className="text-[10px] text-zinc-400 mt-1 block">Most played theme</span>
              </div>

            </div>

            {/* Recent Played Quizzes and Streak protector details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Side: Recent played history (width 7) */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center space-x-2 pb-2 border-b border-zinc-900/40">
                  <History className="w-4.5 h-4.5 text-zinc-400" />
                  <h3 className="font-sans font-extrabold text-base">Recent Quizzes Played</h3>
                </div>

                {completedQuizzes.length === 0 ? (
                  <div className="p-8 rounded-2xl bg-zinc-900/10 border border-zinc-850/60 text-center space-y-3">
                    <span className="text-3xl block leading-none">📋</span>
                    <h4 className="font-sans font-bold text-sm text-zinc-300">Your history is currently empty</h4>
                    <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                      Complete a quiz module from our categories and review your performance diagnostics here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3" id="recent-quizzes-list">
                    {completedQuizzes.slice(0, 5).map((q, qIdx) => (
                      <div 
                        key={q.id + qIdx}
                        className="p-4 rounded-xl bg-zinc-900/10 border border-zinc-850/60 flex items-center justify-between text-xs sm:text-sm"
                      >
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-zinc-100">{q.category}</span>
                            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 border border-zinc-750 text-zinc-400 uppercase">
                              {q.difficulty}
                            </span>
                          </div>
                          <span className="text-[10px] text-zinc-500 font-mono tracking-wide mt-1 block">
                            {new Date(q.date).toLocaleDateString()} — {q.timeTaken}s duration
                          </span>
                        </div>

                        <div className="flex items-center space-x-5 text-right font-mono">
                          <div>
                            <span className="text-[9px] text-zinc-500 block uppercase font-sans">Accuracy</span>
                            <span className="font-bold text-indigo-400">{q.accuracy}%</span>
                          </div>
                          <div>
                            <span className="text-[9px] text-zinc-500 block uppercase font-sans">Score</span>
                            <span className="font-extrabold text-yellow-500">+{q.score} XP</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Side: Quick categories promo / streak widget (width 4) */}
              <div className="lg:col-span-4 space-y-4">
                <div className="flex items-center space-x-2 pb-2 border-b border-zinc-900/40">
                  <Flame className="w-4.5 h-4.5 text-orange-500" />
                  <h3 className="font-sans font-extrabold text-base">Streak Integrity</h3>
                </div>

                <div className="p-5 rounded-2xl bg-zinc-900/35 border border-zinc-850 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-400 uppercase font-mono">STREAK HEALTH</span>
                    <span className="text-xs text-orange-500 font-bold">{stats.streak} Days 🔥</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    You have active streak multipliers active! Play at least 1 quiz session every 24 hours to secure consecutive check-in bonuses.
                  </p>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 7 }).map((_, i) => {
                      // Fake checkmarks for streak tracking visual
                      const active = i < stats.streak;
                      return (
                        <div 
                          key={i} 
                          className={`flex-1 h-1.5 rounded-full ${active ? 'bg-orange-500 animate-pulse' : 'bg-zinc-800'}`} 
                          title={`Day ${i + 1}`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        )}

        {/* BOOKMARKS TAB */}
        {activeTab === 'bookmarks' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
            id="tab-content-bookmarks"
          >
            {bookmarkedObjs.length === 0 ? (
              <div className="p-12 rounded-2xl bg-zinc-900/10 border border-zinc-850/60 text-center space-y-4">
                <span className="text-4xl block leading-none">🔖</span>
                <h3 className="font-sans font-bold text-base text-zinc-200">No bookmarked questions saved</h3>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto leading-relaxed">
                  During an active quiz session, click the bookmark icon to pin challenging modules. They will populate here so you can revise their concepts or explanations offline!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="bookmarks-study-list">
                {bookmarkedObjs.map((q) => {
                  const isOpen = selectedBookmarkId === q.id;
                  return (
                    <div 
                      key={q.id}
                      className="p-5 rounded-2xl bg-zinc-900/20 border border-zinc-850 hover:border-zinc-800 transition-all flex flex-col justify-between space-y-4"
                    >
                      <div>
                        {/* Header elements */}
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-850 border border-zinc-800 text-zinc-400 font-bold uppercase">
                            {q.category}
                          </span>
                          <button 
                            onClick={() => toggleBookmark(q.id)}
                            className="p-1.5 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                            title="Remove bookmark"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Title */}
                        <h4 className="font-sans font-bold text-sm text-zinc-200 leading-snug mt-3">
                          {q.question}
                        </h4>

                        {/* Options rendered small if open */}
                        {isOpen && q.options && (
                          <div className="mt-4 space-y-1.5 pl-3 border-l border-zinc-800">
                            {q.options.map((opt, oIdx) => {
                              const isCorrect = opt === q.correctAnswer || (Array.isArray(q.correctAnswer) && q.correctAnswer.includes(opt));
                              return (
                                <div key={opt} className={`text-xs p-1.5 rounded flex items-center space-x-2 ${isCorrect ? 'bg-green-500/10 text-green-400' : 'text-zinc-500'}`}>
                                  <span className="font-mono text-[10px] font-bold">{String.fromCharCode(65 + oIdx)}.</span>
                                  <span>{opt}</span>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {isOpen && q.explanation && (
                          <div className="mt-4 p-3 rounded bg-zinc-800/40 text-zinc-400 text-[11px] leading-relaxed">
                            <span className="font-mono text-[9px] uppercase font-bold text-indigo-400 block">EXPLANATION:</span>
                            <span className="block mt-1">{q.explanation}</span>
                          </div>
                        )}
                      </div>

                      {/* Action trigger to toggle view */}
                      <button
                        onClick={() => setSelectedBookmarkId(isOpen ? null : q.id)}
                        className="w-full py-2 bg-zinc-850 hover:bg-zinc-800 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer"
                      >
                        {isOpen ? 'Close Study Card' : 'Reveal Solution & Answer'}
                      </button>

                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}

        {/* ACHIEVEMENTS TAB */}
        {activeTab === 'achievements' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            id="tab-content-achievements"
          >
            {achievements.map((ach) => {
              const pct = Math.min(Math.round((ach.progress / ach.requirementValue) * 100), 100);
              return (
                <div 
                  key={ach.id}
                  className={`p-5 rounded-2xl border flex flex-col justify-between space-y-4 transition-all ${
                    ach.unlocked 
                      ? 'bg-zinc-900/35 border-yellow-500/20 shadow-md shadow-yellow-500/2' 
                      : 'bg-zinc-900/10 border-zinc-850/60 opacity-70'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    {/* Large Badge icon */}
                    <div className={`p-3.5 rounded-xl text-2xl leading-none ${
                      ach.unlocked 
                        ? 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-500' 
                        : 'bg-zinc-800 text-zinc-500'
                    }`}>
                      {ach.icon}
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-sans font-bold text-sm text-zinc-100 flex items-center gap-1.5">
                        {ach.title}
                        {ach.unlocked && (
                          <span className="text-[9px] px-1.5 py-0.2 rounded bg-yellow-500/10 text-yellow-500 font-extrabold font-mono">
                            CLAIMED
                          </span>
                        )}
                      </h4>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {ach.description}
                      </p>
                    </div>
                  </div>

                  {/* Progress block bar */}
                  <div className="space-y-1.5 pt-2 border-t border-zinc-900/50">
                    <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                      <span>Progress</span>
                      <span>{ach.progress} / {ach.requirementValue}</span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div className={`h-full bg-yellow-500`} style={{ width: `${pct}%` }} />
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-zinc-400 font-mono pt-1">
                      <span>Rewards:</span>
                      <span className="text-yellow-500 font-bold">+{ach.xpReward} XP / +{ach.coinsReward} Coins</span>
                    </div>
                  </div>

                </div>
              );
            })}
          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
};
