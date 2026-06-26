import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Question, QuizSession, CompletedQuiz, UserStats, 
  LeaderboardEntry, Achievement, ThemeConfig 
} from '../types';
import { quizQuestions } from '../data/questions';
import { playSound } from '../utils/sound';

// Define Theme Presets
export const THEME_PRESETS: ThemeConfig[] = [
  {
    id: 'bento-obsidian',
    name: 'Bento Obsidian',
    primary: 'indigo-500', // Indigo highlights
    bg: 'bg-zinc-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.15),rgba(255,255,255,0))] font-sans',
    card: 'bg-zinc-900/65 backdrop-blur-xl border border-white/5 shadow-xl shadow-indigo-500/1',
    text: 'text-zinc-100',
    border: 'border-white/5',
    cost: 0 // Free
  },
  {
    id: 'stripe-light',
    name: 'Stripe Indigo',
    primary: 'violet-600',
    bg: 'bg-slate-50',
    card: 'bg-white border-slate-200/80 shadow-xs',
    text: 'text-slate-800',
    border: 'border-slate-200',
    cost: 0 // Free
  },
  {
    id: 'linear-purple',
    name: 'Linear Cosmic',
    primary: 'purple-500',
    bg: 'bg-slate-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(168,85,247,0.15),rgba(255,255,255,0))]',
    card: 'bg-zinc-900/65 backdrop-blur-xl border border-purple-500/20 shadow-lg shadow-purple-500/5',
    text: 'text-slate-100',
    border: 'border-purple-500/20',
    cost: 100 // Unlocked with 100 coins
  },
  {
    id: 'notion-warm',
    name: 'Notion Editorial',
    primary: 'amber-700',
    bg: 'bg-[#faf9f6]', // Warm cream
    card: 'bg-white border-[#e3e1db] shadow-xs',
    text: 'text-[#1a1a1a]',
    border: 'border-[#e3e1db]',
    cost: 50 // Unlocked with 50 coins
  }
];

// Initial Achievements List
const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-quiz',
    title: 'First Orbit',
    description: 'Complete your first ever QuizVerse challenge.',
    icon: '🚀',
    requirementType: 'plays',
    requirementValue: 1,
    xpReward: 100,
    coinsReward: 15,
    unlocked: false,
    progress: 0
  },
  {
    id: 'five-plays',
    title: 'Knowledge Scholar',
    description: 'Play a total of 5 quizzes in any category.',
    icon: '📚',
    requirementType: 'plays',
    requirementValue: 5,
    xpReward: 250,
    coinsReward: 40,
    unlocked: false,
    progress: 0
  },
  {
    id: 'perfect-score',
    title: 'Absolute Genius',
    description: 'Score a perfect 100% on any medium or hard difficulty quiz.',
    icon: '💯',
    requirementType: 'perfect',
    requirementValue: 1,
    xpReward: 300,
    coinsReward: 50,
    unlocked: false,
    progress: 0
  },
  {
    id: 'fast-finisher',
    title: 'Lightning Reflex',
    description: 'Complete any quiz in under 45 seconds with >80% accuracy.',
    icon: '⚡',
    requirementType: 'speed',
    requirementValue: 1,
    xpReward: 200,
    coinsReward: 30,
    unlocked: false,
    progress: 0
  },
  {
    id: 'streak-master',
    title: 'Consistent Fire',
    description: 'Reach a quiz streak of 3 consecutive days.',
    icon: '🔥',
    requirementType: 'streak',
    requirementValue: 3,
    xpReward: 150,
    coinsReward: 25,
    unlocked: false,
    progress: 0
  }
];

// Default Statistics
const DEFAULT_STATS: UserStats = {
  quizzesPlayed: 0,
  totalXp: 0,
  level: 1,
  coins: 10, // Start with a few coins to buy a theme
  streak: 1, // Start on day 1
  lastPlayedDate: null,
  highestScore: 0,
  averageAccuracy: 0,
  favoriteCategory: 'Programming',
  unlockedThemes: ['bento-obsidian', 'stripe-light']
};

interface QuizContextType {
  currentPage: string;
  navigateTo: (page: string) => void;
  
  // Theme & Settings
  isDarkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  activeTheme: ThemeConfig;
  setThemeById: (id: string) => void;
  unlockTheme: (id: string) => boolean;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  timerEnabled: boolean;
  setTimerEnabled: (enabled: boolean) => void;
  animationsEnabled: boolean;
  setAnimationsEnabled: (enabled: boolean) => void;
  
  // Data State
  stats: UserStats;
  completedQuizzes: CompletedQuiz[];
  leaderboard: LeaderboardEntry[];
  achievements: Achievement[];
  bookmarkedQuestions: string[];
  toggleBookmark: (questionId: string) => void;
  
  // Active Quiz State
  currentQuiz: QuizSession | null;
  startQuiz: (category: string, difficulty: 'easy' | 'medium' | 'hard') => void;
  answerQuestion: (questionId: string, answer: string | string[]) => void;
  flagQuestion: (questionId: string) => void;
  skipQuestion: (questionId: string) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  submitQuiz: () => CompletedQuiz | null;
  resumeActiveQuiz: () => void;
  abandonQuiz: () => void;
  
  // Selected Results for detail review
  lastResult: CompletedQuiz | null;
  setLastResult: (res: CompletedQuiz | null) => void;
  
  // Toast notifications for Achievements/Unlocked Themes
  notification: { title: string; desc: string; icon: string } | null;
  setNotification: (notif: { title: string; desc: string; icon: string } | null) => void;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const QuizProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation State
  const [currentPage, setCurrentPage] = useState<string>('landing');
  
  // UI Customizations
  const [isDarkMode, setDarkModeState] = useState<boolean>(true);
  const [selectedThemeId, setSelectedThemeId] = useState<string>('bento-obsidian');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [timerEnabled, setTimerEnabled] = useState<boolean>(true);
  const [animationsEnabled, setAnimationsEnabled] = useState<boolean>(true);
  
  // Game & User Progress
  const [stats, setStats] = useState<UserStats>(DEFAULT_STATS);
  const [completedQuizzes, setCompletedQuizzes] = useState<CompletedQuiz[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<string[]>([]);
  const [notification, setNotification] = useState<{ title: string; desc: string; icon: string } | null>(null);
  
  // Active Quiz session
  const [currentQuiz, setCurrentQuiz] = useState<QuizSession | null>(null);
  const [lastResult, setLastResult] = useState<CompletedQuiz | null>(null);

  // Load from LocalStorage on mount
  useEffect(() => {
    try {
      const savedStats = localStorage.getItem('quiz_stats');
      const savedQuizzes = localStorage.getItem('quiz_history');
      const savedLeaderboard = localStorage.getItem('quiz_leaderboard');
      const savedAchievements = localStorage.getItem('quiz_achievements');
      const savedBookmarks = localStorage.getItem('quiz_bookmarks');
      const savedTheme = localStorage.getItem('quiz_theme_id');
      const savedDarkMode = localStorage.getItem('quiz_dark_mode');
      const savedSound = localStorage.getItem('quiz_sound_enabled');
      const savedTimer = localStorage.getItem('quiz_timer_enabled');
      const savedAnimations = localStorage.getItem('quiz_animations_enabled');
      const savedActiveSession = localStorage.getItem('quiz_active_session');

      if (savedStats) setStats(JSON.parse(savedStats));
      if (savedQuizzes) setCompletedQuizzes(JSON.parse(savedQuizzes));
      if (savedLeaderboard) setLeaderboard(JSON.parse(savedLeaderboard));
      if (savedAchievements) setAchievements(JSON.parse(savedAchievements));
      if (savedBookmarks) setBookmarkedQuestions(JSON.parse(savedBookmarks));
      if (savedTheme) setSelectedThemeId(savedTheme);
      if (savedDarkMode) setDarkModeState(JSON.parse(savedDarkMode));
      if (savedSound) setSoundEnabled(JSON.parse(savedSound));
      if (savedTimer) setTimerEnabled(JSON.parse(savedTimer));
      if (savedAnimations) setAnimationsEnabled(JSON.parse(savedAnimations));
      if (savedActiveSession) setCurrentQuiz(JSON.parse(savedActiveSession));
    } catch (e) {
      console.error('Error loading data from LocalStorage:', e);
    }
  }, []);

  // Save changes to LocalStorage when states update
  useEffect(() => {
    localStorage.setItem('quiz_stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem('quiz_history', JSON.stringify(completedQuizzes));
  }, [completedQuizzes]);

  useEffect(() => {
    localStorage.setItem('quiz_leaderboard', JSON.stringify(leaderboard));
  }, [leaderboard]);

  useEffect(() => {
    localStorage.setItem('quiz_achievements', JSON.stringify(achievements));
  }, [achievements]);

  useEffect(() => {
    localStorage.setItem('quiz_bookmarks', JSON.stringify(bookmarkedQuestions));
  }, [bookmarkedQuestions]);

  useEffect(() => {
    localStorage.setItem('quiz_active_session', currentQuiz ? JSON.stringify(currentQuiz) : '');
  }, [currentQuiz]);

  // Adjust HTML root class for Dark Mode
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('quiz_dark_mode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const activeTheme = THEME_PRESETS.find(t => t.id === selectedThemeId) || THEME_PRESETS[0];

  const navigateTo = (page: string) => {
    setCurrentPage(page);
    playSound('click', soundEnabled);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setDarkMode = (dark: boolean) => {
    setDarkModeState(dark);
    localStorage.setItem('quiz_dark_mode', JSON.stringify(dark));
    playSound('click', soundEnabled);
  };

  const setThemeById = (id: string) => {
    if (stats.unlockedThemes.includes(id)) {
      setSelectedThemeId(id);
      localStorage.setItem('quiz_theme_id', id);
      playSound('theme', soundEnabled);
      
      // Auto toggle dark mode matching theme preset
      if (id === 'stripe-light' || id === 'notion-warm') {
        setDarkModeState(false);
      } else {
        setDarkModeState(true);
      }
    }
  };

  const unlockTheme = (id: string): boolean => {
    const theme = THEME_PRESETS.find(t => t.id === id);
    if (!theme) return false;

    if (stats.coins >= theme.cost && !stats.unlockedThemes.includes(id)) {
      setStats(prev => ({
        ...prev,
        coins: prev.coins - theme.cost,
        unlockedThemes: [...prev.unlockedThemes, id]
      }));
      playSound('achievement', soundEnabled);
      showToast('Theme Unlocked! 🎨', `You purchased ${theme.name}!`, '✨');
      return true;
    }
    return false;
  };

  const toggleBookmark = (questionId: string) => {
    setBookmarkedQuestions(prev => {
      const next = prev.includes(questionId) 
        ? prev.filter(id => id !== questionId) 
        : [...prev, questionId];
      playSound('click', soundEnabled);
      return next;
    });
  };

  // Toast trigger
  const showToast = (title: string, desc: string, icon: string) => {
    setNotification({ title, desc, icon });
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  // Achievements Progress Tracker
  const updateAchievementsProgress = (
    type: 'plays' | 'wins' | 'perfect' | 'speed' | 'streak',
    currentVal: number,
    additionalCheck?: { accuracy?: number; time?: number; difficulty?: string }
  ) => {
    setAchievements(prev => {
      return prev.map(ach => {
        if (ach.unlocked) return ach;

        let match = false;
        let newProgress = ach.progress;

        if (ach.requirementType === type) {
          if (type === 'plays') {
            newProgress = currentVal;
            if (newProgress >= ach.requirementValue) match = true;
          } else if (type === 'streak') {
            newProgress = currentVal;
            if (newProgress >= ach.requirementValue) match = true;
          } else if (type === 'perfect') {
            // Must have got 100% on a medium or hard difficulty
            if (additionalCheck?.accuracy === 100 && (additionalCheck?.difficulty === 'medium' || additionalCheck?.difficulty === 'hard')) {
              newProgress = 1;
              match = true;
            }
          } else if (type === 'speed') {
            // Must be completed in <45s with >80% accuracy
            if (additionalCheck && additionalCheck.time !== undefined && additionalCheck.accuracy !== undefined) {
              if (additionalCheck.time < 45 && additionalCheck.accuracy > 80) {
                newProgress = 1;
                match = true;
              }
            }
          }
        }

        if (match && !ach.unlocked) {
          // Gained! Trigger Toast + Add Rewards
          setTimeout(() => {
            playSound('achievement', soundEnabled);
            showToast('Achievement Earned! 🏆', `${ach.title}: ${ach.description}`, ach.icon);
            setStats(s => ({
              ...s,
              totalXp: s.totalXp + ach.xpReward,
              coins: s.coins + ach.coinsReward
            }));
          }, 600);

          return { ...ach, progress: ach.requirementValue, unlocked: true };
        }

        return { ...ach, progress: newProgress };
      });
    });
  };

  // Start Active Quiz Session
  const startQuiz = (category: string, difficulty: 'easy' | 'medium' | 'hard') => {
    // Gather up to 10 questions for this category & difficulty
    // Let's grab all matching questions first, then fallback to others if needed to hit exactly 10 questions!
    let matching = quizQuestions.filter(q => q.category === category && q.difficulty === difficulty);
    if (matching.length < 10) {
      // Add questions from same category but other difficulties
      const otherDiff = quizQuestions.filter(q => q.category === category && q.difficulty !== difficulty);
      matching = [...matching, ...otherDiff];
    }
    if (matching.length < 10) {
      // Add questions from generic GK or Programming
      const gk = quizQuestions.filter(q => q.category === 'General Knowledge' || q.category === 'HTML');
      matching = [...matching, ...gk];
    }

    // Slice to exactly 10 questions, shuffle options if desired
    let selectedQuestions = matching.slice(0, 10).map(q => {
      if (q.options) {
        // Random Option Order
        const optionsShuffled = [...q.options].sort(() => Math.random() - 0.5);
        return { ...q, options: optionsShuffled };
      }
      return q;
    });

    // Shuffle Question order
    selectedQuestions = selectedQuestions.sort(() => Math.random() - 0.5);

    const session: QuizSession = {
      id: `session_${Date.now()}`,
      category,
      difficulty,
      questions: selectedQuestions,
      currentQuestionIndex: 0,
      answers: {},
      flaggedQuestions: [],
      timeSpent: {},
      timeLeft: selectedQuestions.length * 20, // 20s per question
      startTime: Date.now()
    };

    setCurrentQuiz(session);
    setLastResult(null);
    navigateTo('quiz');
  };

  const answerQuestion = (questionId: string, answer: string | string[]) => {
    if (!currentQuiz) return;
    
    setCurrentQuiz(prev => {
      if (!prev) return null;
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [questionId]: answer
        }
      };
    });
    playSound('click', soundEnabled);
  };

  const flagQuestion = (questionId: string) => {
    if (!currentQuiz) return;
    setCurrentQuiz(prev => {
      if (!prev) return null;
      const alreadyFlagged = prev.flaggedQuestions.includes(questionId);
      const flaggedQuestions = alreadyFlagged
        ? prev.flaggedQuestions.filter(id => id !== questionId)
        : [...prev.flaggedQuestions, questionId];
      return { ...prev, flaggedQuestions };
    });
    playSound('click', soundEnabled);
  };

  const skipQuestion = (questionId: string) => {
    if (!currentQuiz) return;
    // Advance index
    nextQuestion();
  };

  const nextQuestion = () => {
    if (!currentQuiz) return;
    setCurrentQuiz(prev => {
      if (!prev) return null;
      const nextIndex = Math.min(prev.currentQuestionIndex + 1, prev.questions.length - 1);
      return { ...prev, currentQuestionIndex: nextIndex };
    });
    playSound('click', soundEnabled);
  };

  const prevQuestion = () => {
    if (!currentQuiz) return;
    setCurrentQuiz(prev => {
      if (!prev) return null;
      const prevIndex = Math.max(prev.currentQuestionIndex - 1, 0);
      return { ...prev, currentQuestionIndex: prevIndex };
    });
    playSound('click', soundEnabled);
  };

  // Submit active quiz, compute stats, trigger achievements
  const submitQuiz = (): CompletedQuiz | null => {
    if (!currentQuiz) return null;

    const timeTaken = Math.round((Date.now() - currentQuiz.startTime) / 1000);
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    currentQuiz.questions.forEach(q => {
      const userAnswer = currentQuiz.answers[q.id];
      if (userAnswer === undefined || userAnswer === null || (Array.isArray(userAnswer) && userAnswer.length === 0) || (typeof userAnswer === 'string' && userAnswer.trim() === '')) {
        skipped++;
      } else {
        if (q.type === 'multiple' && Array.isArray(q.correctAnswer) && Array.isArray(userAnswer)) {
          // All correct answers must match
          const isCorrect = 
            q.correctAnswer.length === userAnswer.length &&
            q.correctAnswer.every(val => userAnswer.includes(val));
          if (isCorrect) correct++; else wrong++;
        } else if (q.type === 'text') {
          // Case insensitive match
          const cleanUser = String(userAnswer).trim().toLowerCase();
          const cleanCorrect = String(q.correctAnswer).trim().toLowerCase();
          if (cleanUser === cleanCorrect) correct++; else wrong++;
        } else {
          // Single, boolean, image
          if (userAnswer === q.correctAnswer) correct++; else wrong++;
        }
      }
    });

    const accuracy = Math.round((correct / currentQuiz.questions.length) * 100);
    // Base score = correct * 20 XP, plus a difficulty multiplier
    const mult = currentQuiz.difficulty === 'easy' ? 1 : (currentQuiz.difficulty === 'medium' ? 1.5 : 2);
    const xpEarned = Math.round(correct * 15 * mult);
    const coinsEarned = Math.round(correct * 2 + (accuracy === 100 ? 10 : 0));

    const completed: CompletedQuiz = {
      id: `completed_${Date.now()}`,
      category: currentQuiz.category,
      difficulty: currentQuiz.difficulty,
      totalQuestions: currentQuiz.questions.length,
      correctAnswers: correct,
      wrongAnswers: wrong,
      skippedAnswers: skipped,
      score: xpEarned,
      accuracy,
      timeTaken,
      date: new Date().toISOString()
    };

    // Update global user statistics
    setStats(prev => {
      const newQuizzesPlayed = prev.quizzesPlayed + 1;
      const newTotalXp = prev.totalXp + xpEarned;
      const newCoins = prev.coins + coinsEarned;
      const newLevel = Math.floor(Math.sqrt(newTotalXp / 100)) + 1;
      const isLevelUp = newLevel > prev.level;
      
      // Calculate new streak
      let currentStreak = prev.streak;
      if (prev.lastPlayedDate) {
        const lastDate = new Date(prev.lastPlayedDate);
        const today = new Date();
        const diffTime = Math.abs(today.getTime() - lastDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          currentStreak += 1;
        } else if (diffDays > 1) {
          currentStreak = 1; // Reset streak
        }
      } else {
        currentStreak = 1;
      }

      const favMap: Record<string, number> = {};
      const allHistory = [...completedQuizzes, completed];
      allHistory.forEach(q => {
        favMap[q.category] = (favMap[q.category] || 0) + 1;
      });
      let favCat = prev.favoriteCategory;
      let maxPlays = 0;
      Object.keys(favMap).forEach(cat => {
        if (favMap[cat] > maxPlays) {
          maxPlays = favMap[cat];
          favCat = cat;
        }
      });

      const totalAccuracySum = allHistory.reduce((acc, q) => acc + q.accuracy, 0);
      const newAvgAccuracy = Math.round(totalAccuracySum / allHistory.length);

      if (isLevelUp) {
        setTimeout(() => {
          playSound('levelUp', soundEnabled);
          showToast('Level Up! 🎉', `Welcome to Level ${newLevel}! Here is 20 bonus Coins!`, '💎');
        }, 1200);
      }

      return {
        ...prev,
        quizzesPlayed: newQuizzesPlayed,
        totalXp: newTotalXp,
        coins: newCoins + (isLevelUp ? 20 : 0),
        level: newLevel,
        streak: currentStreak,
        lastPlayedDate: new Date().toISOString(),
        highestScore: Math.max(prev.highestScore, xpEarned),
        averageAccuracy: newAvgAccuracy,
        favoriteCategory: favCat
      };
    });

    // Add to completed history list
    setCompletedQuizzes(prev => [completed, ...prev]);

    // Check achievement progressions
    const updatedHistoryCount = completedQuizzes.length + 1;
    updateAchievementsProgress('plays', updatedHistoryCount);
    updateAchievementsProgress('perfect', 1, { accuracy, difficulty: completed.difficulty });
    updateAchievementsProgress('speed', 1, { accuracy, time: timeTaken });
    updateAchievementsProgress('streak', stats.streak);

    // Save score to leaderboard
    const newLeaderboardEntry: LeaderboardEntry = {
      name: localStorage.getItem('quiz_username') || 'Anonymous Player',
      score: xpEarned,
      accuracy,
      time: timeTaken,
      date: new Date().toLocaleDateString()
    };
    setLeaderboard(prev => {
      const combined = [...prev, newLeaderboardEntry];
      // Sort by score (desc), then accuracy (desc), then time (asc)
      return combined
        .sort((a, b) => b.score - a.score || b.accuracy - a.accuracy || a.time - b.time)
        .slice(0, 10); // Keep top 10
    });

    // Clean up current session
    setCurrentQuiz(null);
    setLastResult(completed);
    navigateTo('results');
    
    if (accuracy >= 80) {
      playSound('correct', soundEnabled);
    } else {
      playSound('wrong', soundEnabled);
    }

    return completed;
  };

  const resumeActiveQuiz = () => {
    if (currentQuiz) {
      navigateTo('quiz');
    }
  };

  const abandonQuiz = () => {
    setCurrentQuiz(null);
    navigateTo('categories');
  };

  return (
    <QuizContext.Provider value={{
      currentPage, navigateTo,
      isDarkMode, setDarkMode,
      activeTheme, setThemeById, unlockTheme,
      soundEnabled, setSoundEnabled: (v) => { setSoundEnabled(v); localStorage.setItem('quiz_sound_enabled', JSON.stringify(v)); },
      timerEnabled, setTimerEnabled: (v) => { setTimerEnabled(v); localStorage.setItem('quiz_timer_enabled', JSON.stringify(v)); },
      animationsEnabled, setAnimationsEnabled: (v) => { setAnimationsEnabled(v); localStorage.setItem('quiz_animations_enabled', JSON.stringify(v)); },
      
      stats, completedQuizzes, leaderboard, achievements,
      bookmarkedQuestions, toggleBookmark,
      currentQuiz, startQuiz, answerQuestion, flagQuestion, skipQuestion, nextQuestion, prevQuestion, submitQuiz, resumeActiveQuiz, abandonQuiz,
      lastResult, setLastResult,
      notification, setNotification
    }}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) throw new Error('useQuiz must be used within a QuizProvider');
  return context;
};
