import React from 'react';
import { useQuiz } from '../context/QuizContext';
import { Trophy, Clock, Target, Star, ArrowRight, ShieldCheck, Flame, User, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';

export const LeaderboardView: React.FC = () => {
  const { leaderboard, stats, isDarkMode, activeTheme } = useQuiz();

  // If leaderboard is empty, seed some interesting default items for premium SaaS look!
  const defaultEntries = [
    { name: 'VercelMaster', score: 180, accuracy: 100, time: 24, date: '2026-06-25' },
    { name: 'LinearSleek', score: 150, accuracy: 100, time: 38, date: '2026-06-25' },
    { name: 'StripeCoder', score: 135, accuracy: 90, time: 42, date: '2026-06-24' },
    { name: 'StumpedPython', score: 120, accuracy: 80, time: 48, date: '2026-06-24' },
    { name: 'HTMLNinja', score: 90, accuracy: 80, time: 35, date: '2026-06-23' }
  ];

  const displayList = leaderboard.length > 0 ? leaderboard : defaultEntries;

  // Split into Top 3 and others
  const topThree = displayList.slice(0, 3);
  const remaining = displayList.slice(3, 10);

  // Position podium helpers
  const podiumOrder = [
    topThree[1] ? { ...topThree[1], pos: 2, icon: '🥈', h: 'h-32', border: 'border-slate-400' } : null,
    topThree[0] ? { ...topThree[0], pos: 1, icon: '🥇', h: 'h-40', border: 'border-yellow-500' } : null,
    topThree[2] ? { ...topThree[2], pos: 3, icon: '🥉', h: 'h-24', border: 'border-amber-700' } : null
  ].filter(Boolean);

  return (
    <div className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 ${isDarkMode ? 'text-zinc-100' : 'text-slate-800'}`}>
      
      {/* Title */}
      <div className="text-center space-y-3 mb-12">
        <span className={`text-xs px-2.5 py-1 rounded-full font-mono font-bold bg-${activeTheme.primary}/10 border border-${activeTheme.primary}/20 text-${activeTheme.primary}`}>
          GLOBAL COMPETITIVE RANKING
        </span>
        <h1 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight">
          QuizVerse Champions
        </h1>
        <p className="text-zinc-400 text-xs max-w-sm mx-auto">
          Top 10 players sorted by maximum XP score, accuracy ratios, and completion times.
        </p>
      </div>

      {/* Top 3 Podium visualization */}
      {topThree.length > 0 && (
        <div className="flex flex-col sm:flex-row items-end justify-center gap-4 sm:gap-6 pb-12 border-b border-zinc-900/40 mb-10" id="podium-container">
          {podiumOrder.map((player) => {
            if (!player) return null;
            return (
              <motion.div
                key={player.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', delay: player.pos * 0.1 }}
                className={`w-full sm:w-44 p-5 rounded-2xl bg-zinc-900/30 border ${player.border}/20 shadow-md text-center flex flex-col justify-between items-center relative overflow-hidden group hover:bg-zinc-900/45 transition-all`}
                id={`podium-card-${player.pos}`}
              >
                {/* Floating shine decoration */}
                <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-zinc-400/10 to-transparent" />

                <div className="space-y-2">
                  <span className="text-3xl block leading-none">{player.icon}</span>
                  <h3 className="font-sans font-extrabold text-sm truncate max-w-[140px]">{player.name}</h3>
                  <div className="flex items-center justify-center space-x-1.5 text-[11px] text-zinc-400">
                    <Target className="w-3.5 h-3.5 text-zinc-500" />
                    <span>{player.accuracy}% accuracy</span>
                  </div>
                </div>

                <div className={`mt-4 w-full pt-3 border-t border-zinc-900 flex items-center justify-between text-xs`}>
                  <div className="text-left">
                    <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-500">SCORE</span>
                    <span className="font-mono font-bold block text-yellow-500">{player.score} XP</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-500">TIME</span>
                    <span className="font-mono block text-zinc-300">{player.time}s</span>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      )}

      {/* Ranks 4 to 10 Listing table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-zinc-900/40 text-xs font-mono text-zinc-500 uppercase">
          <span>Competitive Standings</span>
          <div className="flex items-center space-x-6">
            <span>Accuracy</span>
            <span>Duration</span>
            <span>Outcome</span>
          </div>
        </div>

        <div className="space-y-2.5" id="leaderboard-standings-list">
          {displayList.map((entry, idx) => {
            const isSelf = entry.name === localStorage.getItem('quiz_username');
            const rank = idx + 1;
            
            // Skip top 3 render if already on podium in desktop view (still rendering in list is clean for tables!)
            return (
              <div 
                key={entry.name + idx}
                className={`p-4 rounded-xl border flex items-center justify-between transition-all ${
                  isSelf 
                    ? `border-${activeTheme.primary} bg-${activeTheme.primary}/5` 
                    : 'border-zinc-850/80 bg-zinc-900/10 hover:bg-zinc-900/20'
                }`}
                id={`ranking-row-${rank}`}
              >
                
                {/* Left Side: Rank indicator + Avatar + Name */}
                <div className="flex items-center space-x-4">
                  <div className="w-6 text-center font-mono font-extrabold text-sm text-zinc-500">
                    #{rank}
                  </div>
                  
                  <div className="p-2 bg-zinc-800 rounded-lg text-zinc-400">
                    <User className="w-4 h-4" />
                  </div>

                  <div>
                    <h4 className="font-sans font-bold text-xs sm:text-sm text-zinc-100 flex items-center gap-1.5">
                      {entry.name}
                      {isSelf && (
                        <span className={`text-[9px] px-1.5 py-0.5 rounded bg-${activeTheme.primary}/20 text-${activeTheme.primary} font-bold font-mono`}>
                          YOU
                        </span>
                      )}
                    </h4>
                    <span className="text-[10px] text-zinc-500 font-mono tracking-wide">{entry.date}</span>
                  </div>
                </div>

                {/* Right Side metrics alignments */}
                <div className="flex items-center space-x-8 text-xs sm:text-sm font-mono text-zinc-300">
                  <div className="text-center hidden sm:block">
                    <span className="text-[9px] text-zinc-500 block uppercase font-sans">Accuracy</span>
                    <span className="font-bold">{entry.accuracy}%</span>
                  </div>
                  <div className="text-center hidden sm:block">
                    <span className="text-[9px] text-zinc-500 block uppercase font-sans">Time</span>
                    <span>{entry.time}s</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-zinc-500 block uppercase font-sans hidden sm:block">Payload</span>
                    <span className="font-extrabold text-yellow-500 block">{entry.score} XP</span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
