import React from 'react';
import { useQuiz } from '../context/QuizContext';
import { Shield, Sparkles, Zap, Flame, Clock, ArrowLeft, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

interface DifficultyViewProps {
  category: string;
  onBack: () => void;
}

export const DifficultyView: React.FC<DifficultyViewProps> = ({ category, onBack }) => {
  const { startQuiz, activeTheme, isDarkMode } = useQuiz();

  const difficulties = [
    {
      level: 'easy' as const,
      title: 'Initiate Scholar',
      sub: 'Easy Mode',
      color: 'emerald-500',
      multiplier: '1.0x',
      desc: 'Ideal for beginners. Direct Single Choice and True/False options with friendly, extended timers.',
      features: ['20s timer per question', 'Single choice & Boolean focus', 'Full skip allowed', 'Standard XP rewards']
    },
    {
      level: 'medium' as const,
      title: 'Systems Analyst',
      sub: 'Medium Mode',
      color: 'indigo-500',
      multiplier: '1.5x',
      desc: 'A robust test. Multiple select cards and image questions are introduced with accelerated timer countdowns.',
      features: ['15s timer per question', 'Multiple-select options', 'Image analysis questions', '1.5x XP bonus multiplier']
    },
    {
      level: 'hard' as const,
      title: 'Principal Architect',
      sub: 'Hard Mode',
      color: 'rose-500',
      multiplier: '2.0x',
      desc: 'The ultimate gauntlet. Fill-in-the-blank text entries with urgent warning timers. Zero margins for error.',
      features: ['10s timer per question', 'Fill in the blank questions', 'Critical timer flashing', '2.0x Double XP payout']
    }
  ];

  return (
    <div className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 ${isDarkMode ? 'text-zinc-100' : 'text-slate-800'}`}>
      
      {/* Back to category */}
      <button
        onClick={onBack}
        className="inline-flex items-center space-x-1.5 text-xs font-semibold text-zinc-400 hover:text-zinc-100 cursor-pointer group mb-6"
        id="difficulty-back-btn"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
        <span>Back to categories</span>
      </button>

      {/* Selected Category Headers */}
      <div className="space-y-2 mb-10 text-center sm:text-left">
        <span className={`text-xs px-2.5 py-1 rounded-full font-mono font-bold bg-${activeTheme.primary}/10 border border-${activeTheme.primary}/20 text-${activeTheme.primary}`}>
          PATHWAY: {category.toUpperCase()}
        </span>
        <h1 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight mt-2">
          Select Difficulty
        </h1>
        <p className="text-zinc-400 text-xs">
          Your multiplier depends strictly on the difficulty tier you choose. Play safe or risk for high returns.
        </p>
      </div>

      {/* Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="difficulty-grid">
        {difficulties.map((d) => {
          return (
            <motion.div
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              onClick={() => startQuiz(category, d.level)}
              key={d.level}
              className={`p-6 rounded-[24px] bg-zinc-900/30 hover:bg-zinc-900/50 border border-white/5 hover:border-${d.color}/50 hover:shadow-[0_0_30px_rgba(99,102,241,0.04)] cursor-pointer flex flex-col justify-between space-y-6 transition-all group`}
              id={`difficulty-card-${d.level}`}
            >
              <div className="space-y-4">
                {/* Header elements */}
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-mono font-bold tracking-wider uppercase text-${d.color}`}>
                    {d.sub}
                  </span>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-extrabold bg-${d.color}/10 border border-${d.color}/20 text-${d.color}`}>
                    {d.multiplier} XP
                  </span>
                </div>

                {/* Level Title and desc */}
                <div>
                  <h3 className="font-sans font-extrabold text-lg text-zinc-100 group-hover:text-white">
                    {d.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mt-2">
                    {d.desc}
                  </p>
                </div>

                {/* Features details list */}
                <ul className="space-y-2 pt-2">
                  {d.features.map((feat, fidx) => (
                    <li key={fidx} className="flex items-center space-x-2 text-[11px] text-zinc-350">
                      <Clock className={`w-3.5 h-3.5 text-${d.color}/60`} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action launcher footer */}
              <button
                className={`w-full py-2.5 rounded-xl text-xs font-bold bg-zinc-850 group-hover:bg-${d.color} group-hover:text-zinc-950 transition-all flex items-center justify-center gap-1.5 cursor-pointer`}
              >
                <span>Launch Quiz</span>
                <Zap className="w-4 h-4" />
              </button>

            </motion.div>
          );
        })}
      </div>

    </div>
  );
};
