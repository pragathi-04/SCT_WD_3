import React from 'react';
import { useQuiz } from '../context/QuizContext';
import { Brain, Flame, Github, Twitter, Linkedin, Heart, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo, activeTheme, isDarkMode } = useQuiz();

  return (
    <footer className={`border-t py-12 ${isDarkMode ? 'bg-zinc-950 border-zinc-900 text-zinc-400' : 'bg-slate-50 border-slate-200 text-slate-500'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Description */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigateTo('landing')}>
              <div className={`p-1.5 rounded-lg bg-${activeTheme.primary}/10 text-${activeTheme.primary}`}>
                <Brain className="w-5 h-5" />
              </div>
              <span className={`font-sans font-bold text-base leading-tight text-${isDarkMode ? 'zinc-100' : 'slate-800'}`}>
                QuizVerse AI
              </span>
            </div>
            <p className="text-xs leading-relaxed max-w-sm">
              The ultimate SaaS-grade quiz engine loaded with rich analytics, leveling paths, custom audio feedback synthesizers, and real-time streaks. Created to offer premium study resources for engineers and curious minds.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a href="#" className="hover:text-zinc-200 transition-colors"><Github className="w-4 h-4" /></a>
              <a href="#" className="hover:text-zinc-200 transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="hover:text-zinc-200 transition-colors"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Platforms Link Map */}
          <div>
            <h3 className={`font-sans font-semibold text-xs uppercase tracking-wider mb-4 ${isDarkMode ? 'text-zinc-200' : 'text-slate-800'}`}>
              Navigate QuizVerse
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => navigateTo('landing')} className="hover:underline hover:text-zinc-200">
                  Landing Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('categories')} className="hover:underline hover:text-zinc-200">
                  Quiz Categories
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('leaderboard')} className="hover:underline hover:text-zinc-200">
                  Global Leaderboard
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('dashboard')} className="hover:underline hover:text-zinc-200">
                  Your Stats Dashboard
                </button>
              </li>
            </ul>
          </div>

          {/* Legal / Resources */}
          <div>
            <h3 className={`font-sans font-semibold text-xs uppercase tracking-wider mb-4 ${isDarkMode ? 'text-zinc-200' : 'text-slate-800'}`}>
              Core Resources
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => navigateTo('about')} className="hover:underline hover:text-zinc-200">
                  About the Project
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:underline hover:text-zinc-200">
                  Contact Support
                </button>
              </li>
              <li className="flex items-center gap-1">
                <a href="https://ai.studio" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-zinc-200 flex items-center gap-0.5">
                  Google AI Studio <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright alignment */}
        <div className="mt-10 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500">
          <span>&copy; {new Date().getFullYear()} QuizVerse AI. All rights reserved.</span>
          <div className="flex items-center space-x-1 mt-2 sm:mt-0">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-red-500 animate-pulse fill-red-500" />
            <span>by Google AI Studio Coding Partner.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
