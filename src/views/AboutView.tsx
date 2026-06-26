import React from 'react';
import { useQuiz } from '../context/QuizContext';
import { ShieldAlert, Cpu, Database, Flame, Github, ArrowRight, Brain } from 'lucide-react';
import { motion } from 'motion/react';

export const AboutView: React.FC = () => {
  const { isDarkMode, activeTheme, navigateTo } = useQuiz();

  return (
    <div className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 ${isDarkMode ? 'text-zinc-100' : 'text-slate-800'}`}>
      
      {/* Title */}
      <div className="space-y-3 mb-10 text-center sm:text-left">
        <span className={`text-xs px-2.5 py-1 rounded-full font-mono font-bold bg-${activeTheme.primary}/10 border border-${activeTheme.primary}/20 text-${activeTheme.primary}`}>
          ENGINEERING LABS
        </span>
        <h1 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight mt-2">
          About QuizVerse AI
        </h1>
        <p className="text-zinc-400 text-xs">
          A high-performance interactive training engine built from the ground up for software engineering professionals.
        </p>
      </div>

      {/* Main text columns */}
      <div className="space-y-8 leading-relaxed text-sm text-zinc-350">
        
        {/* Core Description block */}
        <p>
          QuizVerse AI is a showcase of high-end frontend architecture, proving that browser trivia can feel like a sleek, cohesive SaaS product. Developed utilizing React 19, Tailwind CSS, and optimized Framer Motion loops, the application is designed for rapid iteration, ultra-low input latency, and full responsive stability.
        </p>

        {/* Tech architecture columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4" id="about-tech-stack">
          
          <div className="p-5 rounded-2xl bg-zinc-900/25 border border-zinc-850/60 space-y-3">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 w-fit">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-sans font-bold text-sm text-zinc-200">Web Audio Synthesis</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              No slow mp3 networks. Sound effects are synthesized on-the-fly inside the browser\'s core AudioContext, utilizing sine and sawtooth oscillator waves with exponential ramp filters.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900/25 border border-zinc-850/60 space-y-3">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 w-fit">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="font-sans font-bold text-sm text-zinc-200">Durable Local Storage</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              All stats, levels, streaks, unlocked theme purchases, bookmarks, and high-score leaderboards are automatically written and reloaded from the browser\'s local key-value indexes.
            </p>
          </div>

        </div>

        {/* Gamification math block */}
        <div className="p-6 rounded-2xl bg-zinc-900/35 border border-zinc-850">
          <h3 className="font-sans font-extrabold text-sm text-zinc-200 mb-3">Level Scaling Algorithm</h3>
          <p className="text-xs text-zinc-400 leading-relaxed mb-4">
            User experience points translate to profiles using a non-linear scaling curve, ensuring consistent early wins while protecting high-level exclusivity:
          </p>
          <div className="p-3 bg-zinc-950/40 rounded-xl text-center font-mono font-bold text-yellow-500 tracking-wider">
            Level = Math.floor(Math.sqrt(Total_XP / 100)) + 1
          </div>
        </div>

        {/* Call to action footer block */}
        <div className="pt-6 border-t border-zinc-900/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2 text-xs font-mono text-zinc-500">
            <Flame className="w-4.5 h-4.5 text-orange-500 animate-pulse" />
            <span>PROJECT DEPLOYED & SIGNED OFF</span>
          </div>

          <button
            onClick={() => navigateTo('categories')}
            className={`px-5 py-2.5 rounded-xl bg-${activeTheme.primary} hover:opacity-90 text-white text-xs font-bold flex items-center gap-1 cursor-pointer`}
          >
            <span>Play QuizVerse</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
