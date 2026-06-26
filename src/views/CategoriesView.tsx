import React, { useState } from 'react';
import { useQuiz } from '../context/QuizContext';
import { 
  Code, Palette, Terminal, Coffee, Cpu, Brain, Lock, 
  Cloud, Database, Film, Disc, Eye, Globe, Hourglass, 
  Rocket, Newspaper, BookOpen, ChevronRight, Search 
} from 'lucide-react';
import { motion } from 'motion/react';

interface CategoryItem {
  name: string;
  group: 'Programming' | 'AI & Tech' | 'General Knowledge';
  description: string;
  icon: any;
  qCount: number;
  badgeColor: string;
}

const CATEGORY_LIST: CategoryItem[] = [
  // Programming
  { name: 'HTML', group: 'Programming', description: 'Semantic tags, canvas layout, attributes, and accessibility structures.', icon: Code, qCount: 6, badgeColor: 'bg-orange-500/10 text-orange-400 border-orange-500/20' },
  { name: 'CSS', group: 'Programming', description: 'Flexbox, CSS grid systems, modern selectors, and box models.', icon: Palette, qCount: 6, badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
  { name: 'JavaScript', group: 'Programming', description: 'Asynchronous closures, prototypical array operations, and coercion rules.', icon: Terminal, qCount: 6, badgeColor: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' },
  { name: 'React', group: 'Programming', description: 'Hooks lifecycles, virtual DOM ref, prop drilling, and state optimization.', icon: Cpu, qCount: 6, badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' },
  { name: 'Java', group: 'Programming', description: 'OOP encasement modifiers, garbage collection, heap, and thread lists.', icon: Coffee, qCount: 6, badgeColor: 'bg-red-500/10 text-red-400 border-red-500/20' },
  { name: 'Python', group: 'Programming', description: 'List comprehensions, dunder init, lambda functions, and error traps.', icon: Terminal, qCount: 6, badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  { name: 'C++', group: 'Programming', description: 'Pointer operations, standard template libraries (STL), memory, and RAII.', icon: Cpu, qCount: 6, badgeColor: 'bg-pink-500/10 text-pink-400 border-pink-500/20' },
  
  // AI
  { name: 'Machine Learning', group: 'AI & Tech', description: 'Neural net weights, gradient backpropagation, activation, and optimization.', icon: Brain, qCount: 6, badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20' },
  { name: 'Cyber Security', group: 'AI & Tech', description: 'Phishing blockades, CIA triad structures, symmetric cryptography, and injection vectors.', icon: Lock, qCount: 6, badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' },
  { name: 'Cloud Computing', group: 'AI & Tech', description: 'SaaS/IaaS structures, auto-scaling elasticity, and container schedules.', icon: Cloud, qCount: 6, badgeColor: 'bg-sky-500/10 text-sky-400 border-sky-500/20' },
  { name: 'Data Science', group: 'AI & Tech', description: 'Standard deviation spreads, median math, tabular CSV formats, and centroids.', icon: Database, qCount: 6, badgeColor: 'bg-teal-500/10 text-teal-400 border-teal-500/20' },
  
  // GK
  { name: 'Movies', group: 'General Knowledge', description: 'Director filmographies, Academy winners, composers, and pop culture.', icon: Film, qCount: 6, badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/20' },
  { name: 'Sports', group: 'General Knowledge', description: 'Soccer players, Olympic gold metals, hoop dimensions, and Grand Slams.', icon: Disc, qCount: 6, badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
  { name: 'Science', group: 'General Knowledge', description: 'Matter states, chemical elements, light wave speeds, and cellular organelles.', icon: Eye, qCount: 6, badgeColor: 'bg-green-500/10 text-green-400 border-green-500/20' },
  { name: 'History', group: 'General Knowledge', description: 'Roman empires, Titanic records, Berlin Wall opening dates, and Julius Caesar.', icon: Hourglass, qCount: 6, badgeColor: 'bg-amber-800/10 text-amber-500 border-amber-850/20' },
  { name: 'Geography', group: 'General Knowledge', description: 'Desert records, border outlines, capital territories, and river channels.', icon: Globe, qCount: 6, badgeColor: 'bg-sky-700/10 text-sky-400 border-sky-700/20' },
  { name: 'Space', group: 'General Knowledge', description: 'Red Planet landmarks, black hole event horizons, gas giants, and nebulae.', icon: Rocket, qCount: 6, badgeColor: 'bg-violet-500/10 text-violet-400 border-violet-500/20' },
  { name: 'Current Affairs', group: 'General Knowledge', description: 'Treaty extensions, space flight tests, LLM creations, and global events.', icon: Newspaper, qCount: 6, badgeColor: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20' }
];

export const CategoriesView: React.FC<{ onSelectCategory: (cat: string) => void }> = ({ onSelectCategory }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const { activeTheme, isDarkMode } = useQuiz();

  const filteredCategories = CATEGORY_LIST.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const groups: ('Programming' | 'AI & Tech' | 'General Knowledge')[] = [
    'Programming', 'AI & Tech', 'General Knowledge'
  ];

  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 ${isDarkMode ? 'text-zinc-100' : 'text-slate-800'}`}>
      
      {/* Search Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-8 border-b border-zinc-900/50 gap-4 mb-10">
        <div>
          <h1 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight">
            Quiz Categories
          </h1>
          <p className="text-zinc-400 text-xs mt-1">
            Pick a learning path and test your limits on different difficulties.
          </p>
        </div>

        {/* Search input field */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search programming, AI, geography..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-zinc-900/40 border border-zinc-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-all"
            id="category-search-input"
          />
        </div>
      </div>

      {/* Categories Group Display */}
      <div className="space-y-12">
        {groups.map((grp) => {
          const catInGrp = filteredCategories.filter(c => c.group === grp);
          if (catInGrp.length === 0) return null;

          return (
            <div key={grp} className="space-y-5">
              <div className="flex items-center space-x-2">
                <div className={`w-1.5 h-6 rounded-full bg-${activeTheme.primary}`} />
                <h2 className="font-sans font-extrabold text-base tracking-tight text-zinc-350">
                  {grp}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {catInGrp.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <motion.div
                      whileHover={{ y: -4, scale: 1.01 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      onClick={() => onSelectCategory(cat.name)}
                      key={cat.name}
                      className="p-5 rounded-[24px] bg-zinc-900/30 hover:bg-zinc-900/50 border border-white/5 hover:border-indigo-500/20 hover:shadow-[0_0_30px_rgba(99,102,241,0.06)] transition-all cursor-pointer flex flex-col justify-between space-y-4 shadow-xs"
                      id={`category-card-${cat.name.toLowerCase().replace(/[^a-z0-9]/g, '')}`}
                    >
                      <div>
                        {/* Header and custom Badge */}
                        <div className="flex items-center justify-between">
                          <div className={`p-2 rounded-xl bg-${activeTheme.primary}/10 text-${activeTheme.primary} border border-${activeTheme.primary}/20`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className={`text-[9px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded-full border ${cat.badgeColor}`}>
                            {cat.qCount} modules
                          </span>
                        </div>

                        {/* Title and descriptions */}
                        <h3 className="font-sans font-bold text-base mt-4 text-zinc-100 group-hover:text-white">
                          {cat.name}
                        </h3>
                        <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                          {cat.description}
                        </p>
                      </div>

                      {/* Action Trigger */}
                      <div className="flex items-center justify-between pt-2 border-t border-zinc-900/50 text-[11px] font-semibold text-zinc-500 group-hover:text-zinc-300">
                        <span>Select Difficulty</span>
                        <ChevronRight className="w-4 h-4 text-zinc-500" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
