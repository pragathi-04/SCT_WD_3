import React, { useState } from 'react';
import { useQuiz, THEME_PRESETS } from '../context/QuizContext';
import { 
  Brain, Trophy, Flame, Coins, Settings, User, 
  Volume2, VolumeX, Bookmark, Home, LayoutDashboard, 
  Menu, X, Sparkles, Zap, Eye, Check, Sun, Moon 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Header: React.FC = () => {
  const {
    currentPage, navigateTo, stats, isDarkMode, setDarkMode,
    activeTheme, setThemeById, unlockTheme, soundEnabled, setSoundEnabled,
    timerEnabled, setTimerEnabled, animationsEnabled, setAnimationsEnabled,
    bookmarkedQuestions
  } = useQuiz();

  const [isOpenSettings, setIsOpenSettings] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [usernameInput, setUsernameInput] = useState(() => {
    return localStorage.getItem('quiz_username') || 'Anonymous Player';
  });
  const [isEditingUsername, setIsEditingUsername] = useState(false);

  const activeLevelProgress = stats.totalXp % 100;

  const handleUsernameSave = () => {
    const trimmed = usernameInput.trim().slice(0, 18);
    const finalName = trimmed || 'Anonymous Player';
    setUsernameInput(finalName);
    localStorage.setItem('quiz_username', finalName);
    setIsEditingUsername(false);
  };

  const navItems = [
    { id: 'landing', label: 'Home', icon: Home },
    { id: 'categories', label: 'Categories', icon: Brain },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ];

  const handleNav = (id: string) => {
    navigateTo(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className={`sticky top-0 z-40 w-full backdrop-blur-md border-b bg-opacity-70 ${isDarkMode ? 'bg-zinc-950/85 border-zinc-900 text-zinc-100' : 'bg-white/85 border-slate-200 text-slate-800'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => handleNav('landing')} 
            className="flex items-center space-x-2.5 cursor-pointer group"
            id="header-logo"
          >
            <div className={`p-2 rounded-xl bg-${activeTheme.primary}/10 text-${activeTheme.primary} border border-${activeTheme.primary}/20 group-hover:scale-105 transition-transform duration-200`}>
              <Brain className="w-5 h-5 animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-bold tracking-tight text-lg leading-tight flex items-center gap-1.5">
                QuizVerse <span className={`text-xs px-1.5 py-0.5 rounded-md bg-${activeTheme.primary}/10 text-${activeTheme.primary} font-mono font-medium border border-${activeTheme.primary}/20`}>AI</span>
              </span>
              <span className="text-[10px] text-zinc-400 font-mono tracking-wider uppercase">interactive</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1" id="desktop-nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? `bg-${activeTheme.primary}/10 text-${activeTheme.primary}` 
                      : 'hover:bg-zinc-500/10 text-zinc-400 hover:text-zinc-200'
                  }`}
                  id={`nav-${item.id}`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User Metrics & Quick Actions */}
          <div className="flex items-center space-x-3" id="user-metrics">
            {/* XP Level Badge */}
            <div className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-zinc-500/10 border border-zinc-500/20 text-xs">
              <span className="text-zinc-400 font-mono">LV</span>
              <span className="font-bold text-yellow-500">{stats.level}</span>
              <div className="w-12 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full`}
                  style={{ width: `${activeLevelProgress}%` }}
                />
              </div>
            </div>

            {/* Daily Streak */}
            <div className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs font-bold" title="Daily streak">
              <Flame className="w-4 h-4 animate-bounce" />
              <span>{stats.streak}d</span>
            </div>

            {/* Coins */}
            <div className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-xs font-bold" title="Your coin balance">
              <Coins className="w-4 h-4" />
              <span>{stats.coins}</span>
            </div>

            {/* Bookmarks */}
            {bookmarkedQuestions.length > 0 && (
              <button 
                onClick={() => handleNav('dashboard')} 
                className="p-2 rounded-xl bg-zinc-500/10 text-zinc-400 hover:text-zinc-200 border border-zinc-500/20 relative"
                title="View bookmarks"
              >
                <Bookmark className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {bookmarkedQuestions.length}
                </span>
              </button>
            )}

            {/* Settings trigger */}
            <button 
              onClick={() => setIsOpenSettings(true)}
              className="p-2 rounded-xl bg-zinc-500/10 text-zinc-400 hover:text-zinc-200 border border-zinc-500/20 transition-all duration-200 hover:rotate-45"
              id="settings-trigger"
            >
              <Settings className="w-4.5 h-4.5" />
            </button>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-zinc-500/10 text-zinc-400 hover:text-zinc-200 border border-zinc-500/20"
            >
              {mobileMenuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className={`md:hidden border-t overflow-hidden ${isDarkMode ? 'bg-zinc-950 border-zinc-900 text-zinc-100' : 'bg-white border-slate-200 text-slate-800'}`}
              id="mobile-nav"
            >
              <div className="px-4 py-3 space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNav(item.id)}
                      className={`flex items-center space-x-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                        isActive 
                          ? `bg-${activeTheme.primary}/10 text-${activeTheme.primary}` 
                          : 'hover:bg-zinc-500/10 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <Icon className="w-4.5 h-4.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
                <div className="pt-2 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
                  <span>Level {stats.level} ({stats.totalXp} XP)</span>
                  <span>{stats.streak} Day Streak 🔥</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Settings Side Panel */}
      <AnimatePresence>
        {isOpenSettings && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpenSettings(false)}
              className="fixed inset-0 bg-black z-50 pointer-events-auto"
            />

            {/* Sliding Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed top-0 right-0 h-full w-full sm:max-w-md z-50 shadow-2xl p-6 overflow-y-auto flex flex-col justify-between ${
                isDarkMode ? 'bg-zinc-900 border-l border-zinc-850 text-zinc-100' : 'bg-white border-l border-slate-200 text-slate-800'
              }`}
              id="settings-panel"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                  <div className="flex items-center space-x-2">
                    <Settings className={`w-5 h-5 text-${activeTheme.primary}`} />
                    <h2 className="font-sans font-bold text-lg">System Preferences</h2>
                  </div>
                  <button 
                    onClick={() => setIsOpenSettings(false)}
                    className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Profile Edit */}
                <div className="py-5 border-b border-zinc-800">
                  <span className="text-xs font-semibold uppercase text-zinc-400 tracking-wider">Leaderboard Profile</span>
                  <div className="mt-2.5">
                    {isEditingUsername ? (
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={usernameInput}
                          onChange={(e) => setUsernameInput(e.target.value)}
                          maxLength={18}
                          className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-indigo-500"
                        />
                        <button
                          onClick={handleUsernameSave}
                          className={`p-2 bg-${activeTheme.primary} hover:opacity-90 rounded-lg text-white`}
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-500/5 border border-zinc-500/10">
                        <div className="flex items-center space-x-2.5">
                          <div className="p-2 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-lg text-white">
                            <User className="w-4 h-4" />
                          </div>
                          <span className="text-sm font-medium">{usernameInput}</span>
                        </div>
                        <button
                          onClick={() => setIsEditingUsername(true)}
                          className="text-xs font-semibold hover:underline text-zinc-400 hover:text-zinc-100"
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Gameplay Settings */}
                <div className="py-5 border-b border-zinc-800 space-y-4">
                  <span className="text-xs font-semibold uppercase text-zinc-400 tracking-wider">Gameplay Tweaks</span>
                  
                  {/* Theme Mode selector */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">Appearance</span>
                      <span className="text-xs text-zinc-400">Toggle light/dark visual frames</span>
                    </div>
                    <button
                      onClick={() => setDarkMode(!isDarkMode)}
                      className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-755 border border-zinc-700 text-zinc-300"
                    >
                      {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Sound Toggle */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">Audio Synthesizer</span>
                      <span className="text-xs text-zinc-400">Play responsive retro retro-chic beeps</span>
                    </div>
                    <button
                      onClick={() => setSoundEnabled(!soundEnabled)}
                      className={`p-2 rounded-xl border transition-colors ${
                        soundEnabled 
                          ? `bg-${activeTheme.primary}/10 border-${activeTheme.primary}/30 text-${activeTheme.primary}` 
                          : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                      }`}
                    >
                      {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Timer Toggle */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">Countdown Timers</span>
                      <span className="text-xs text-zinc-400">Auto-submit when quiz clock expires</span>
                    </div>
                    <button
                      onClick={() => setTimerEnabled(!timerEnabled)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        timerEnabled 
                          ? `bg-${activeTheme.primary}/10 border-${activeTheme.primary}/30 text-${activeTheme.primary}` 
                          : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                      }`}
                    >
                      {timerEnabled ? 'ENABLED' : 'DISABLED'}
                    </button>
                  </div>

                  {/* Animations Toggle */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">Fluid Transitions</span>
                      <span className="text-xs text-zinc-400">Animate lists and entering slides</span>
                    </div>
                    <button
                      onClick={() => setAnimationsEnabled(!animationsEnabled)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        animationsEnabled 
                          ? `bg-${activeTheme.primary}/10 border-${activeTheme.primary}/30 text-${activeTheme.primary}` 
                          : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                      }`}
                    >
                      {animationsEnabled ? 'ON' : 'OFF'}
                    </button>
                  </div>
                </div>

                {/* Theme presets store */}
                <div className="py-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold uppercase text-zinc-400 tracking-wider">Themes Showcase</span>
                    <span className="text-xs text-yellow-500 font-bold flex items-center gap-1">
                      <Coins className="w-3.5 h-3.5" />
                      {stats.coins} Coins
                    </span>
                  </div>

                  <div className="space-y-3">
                    {THEME_PRESETS.map((t) => {
                      const isUnlocked = stats.unlockedThemes.includes(t.id);
                      const isActive = activeTheme.id === t.id;
                      return (
                        <div 
                          key={t.id}
                          className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                            isActive 
                              ? `border-${t.primary} bg-${t.primary}/5` 
                              : 'border-zinc-800 bg-zinc-950/20'
                          }`}
                        >
                          <div className="flex flex-col">
                            <span className="text-sm font-medium flex items-center gap-1.5">
                              {t.name}
                              {isActive && <Sparkles className="w-3 h-3 text-yellow-500" />}
                            </span>
                            <span className="text-xs text-zinc-400">
                              {t.cost === 0 ? 'Free Default' : `Cost: ${t.cost} Coins`}
                            </span>
                          </div>

                          {isUnlocked ? (
                            <button
                              disabled={isActive}
                              onClick={() => setThemeById(t.id)}
                              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                                isActive
                                  ? `bg-${t.primary}/20 text-${t.primary} cursor-default`
                                  : 'bg-zinc-800 hover:bg-zinc-755 text-zinc-200'
                              }`}
                            >
                              {isActive ? 'ACTIVE' : 'APPLY'}
                            </button>
                          ) : (
                            <button
                              disabled={stats.coins < t.cost}
                              onClick={() => unlockTheme(t.id)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-1 transition-all ${
                                stats.coins >= t.cost
                                  ? 'bg-yellow-500 hover:bg-yellow-600 text-zinc-950'
                                  : 'bg-zinc-850 text-zinc-500 cursor-not-allowed'
                              }`}
                            >
                              <Coins className="w-3.5 h-3.5" />
                              UNLOCK
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Version details */}
              <div className="pt-4 border-t border-zinc-800 text-center">
                <span className="text-[10px] text-zinc-500 font-mono tracking-wide">
                  QuizVerse AI v1.4.0 — Google AI Studio Build
                </span>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
