import React, { useState } from 'react';
import { QuizProvider, useQuiz } from './context/QuizContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';

// Views
import { LandingView } from './views/LandingView';
import { CategoriesView } from './views/CategoriesView';
import { DifficultyView } from './views/DifficultyView';
import { QuizView } from './views/QuizView';
import { ResultsView } from './views/ResultsView';
import { LeaderboardView } from './views/LeaderboardView';
import { DashboardView } from './views/DashboardView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';
import { NotFoundView } from './views/NotFoundView';

import { motion, AnimatePresence } from 'motion/react';

const RouterContent: React.FC = () => {
  const { currentPage, navigateTo, activeTheme, isDarkMode, currentQuiz } = useQuiz();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    navigateTo('difficulty');
  };

  const handleDifficultyBack = () => {
    setSelectedCategory(null);
    navigateTo('categories');
  };

  // Render view mapping
  const renderView = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingView key="landing" />;
      case 'categories':
        return <CategoriesView key="categories" onSelectCategory={handleCategorySelect} />;
      case 'difficulty':
        return (
          <DifficultyView 
            key="difficulty" 
            category={selectedCategory || 'Programming'} 
            onBack={handleDifficultyBack} 
          />
        );
      case 'quiz':
        return <QuizView key="quiz" />;
      case 'results':
        return <ResultsView key="results" />;
      case 'leaderboard':
        return <LeaderboardView key="leaderboard" />;
      case 'dashboard':
        return <DashboardView key="dashboard" />;
      case 'about':
        return <AboutView key="about" />;
      case 'contact':
        return <ContactView key="contact" />;
      default:
        return <NotFoundView key="404" />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-300 ${activeTheme.bg} ${activeTheme.text}`}>
      <div>
        {/* Global sticky header */}
        <Header />

        {/* Global Resume prompt if they closed active quiz session */}
        {currentQuiz && currentPage !== 'quiz' && (
          <div className="w-full bg-amber-500/10 border-b border-amber-500/25 py-2 px-4 flex items-center justify-between text-xs text-amber-500">
            <span className="font-mono tracking-wider">
              PAUSED CHALLENGE DETECTED: {currentQuiz.category.toUpperCase()} ({currentQuiz.difficulty.toUpperCase()})
            </span>
            <button
              onClick={() => navigateTo('quiz')}
              className="px-3 py-1 bg-amber-500 text-zinc-950 font-bold rounded-lg cursor-pointer"
            >
              Resume Play
            </button>
          </div>
        )}

        {/* Page views with slide-fade transition wrapper */}
        <main className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Global standard SaaS footer and Toasts alerts */}
      <Footer />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <QuizProvider>
      <RouterContent />
    </QuizProvider>
  );
}
