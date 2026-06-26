import React, { useState } from 'react';
import { useQuiz } from '../context/QuizContext';
import { 
  Zap, Award, Cpu, BookOpen, Shield, BarChart2, 
  ArrowRight, Sparkles, Star, Flame, ChevronRight, 
  HelpCircle, Calendar, Shuffle, Trophy 
} from 'lucide-react';
import { motion } from 'motion/react';

interface FAQItem {
  q: string;
  a: string;
}

const FAQS: FAQItem[] = [
  {
    q: "How do I earn Coins and Level Up?",
    a: "You earn experience points (XP) for every correct answer you submit, with multipliers for higher difficulties. You also receive Coins for finishing quizzes, maintaining streaks, and leveling up. Levels are unlocked automatically as your cumulative XP grows!"
  },
  {
    q: "Can I pause a quiz and resume it later?",
    a: "Absolutely! QuizVerse AI auto-saves your progress in real-time. If you close the tab or navigate away during a session, you can jump straight back where you left off from any page using the top-bar indicator."
  },
  {
    q: "What types of questions are available?",
    a: "We support a rich set of 5 question styles: Single Choice, Multiple Select (where multiple items are required), Fill in the Blank, True/False, and rich Image-based identification rounds."
  },
  {
    q: "Are the sound effects synthesized?",
    a: "Yes! Using advanced Web Audio API synthesis, all sounds are generated in real-time directly inside your browser context. This guarantees offline capability and zero lag."
  }
];

export const LandingView: React.FC = () => {
  const { navigateTo, stats, startQuiz, activeTheme, isDarkMode } = useQuiz();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  const startRandomChallenge = () => {
    const categories = [
      'HTML', 'CSS', 'JavaScript', 'React', 'Java', 'Python', 'C++',
      'Machine Learning', 'Cyber Security', 'Cloud Computing', 'Data Science',
      'Movies', 'Sports', 'Science', 'History', 'Geography', 'Space', 'Current Affairs'
    ];
    const randCat = categories[Math.floor(Math.random() * categories.length)];
    const difficulties: ('easy' | 'medium' | 'hard')[] = ['easy', 'medium', 'hard'];
    const randDiff = difficulties[Math.floor(Math.random() * difficulties.length)];
    startQuiz(randCat, randDiff);
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'text-zinc-100' : 'text-slate-800'}`}>
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 md:pt-28 md:pb-32 px-4 sm:px-6 lg:px-8">
        {/* Glowing Background Blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className={`absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl`} />
          <div className={`absolute top-1/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl`} />
          {/* Subtle Grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-${activeTheme.primary}/10 border border-${activeTheme.primary}/20 text-${activeTheme.primary}`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>SaaS Interactive Learning Suite</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="font-sans font-extrabold tracking-tight text-5xl sm:text-6xl md:text-7xl"
          >
            Challenge Your <br />
            <span className={`text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-${activeTheme.primary}`}>
              Engine Brain.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed"
          >
            Play highly optimized quizzes across Programming, AI, and General Knowledge. Earn XP, collect Coins, level up your profile, and claim your spot on the leaderboard.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => navigateTo('categories')}
              className={`w-full sm:w-auto px-8 py-4 bg-${activeTheme.primary} hover:opacity-90 active:scale-98 text-white text-sm font-semibold rounded-xl flex items-center justify-center space-x-2.5 shadow-lg shadow-${activeTheme.primary}/20 cursor-pointer`}
              id="hero-start-quiz"
            >
              <span>Explore Categories</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigateTo('leaderboard')}
              className="w-full sm:w-auto px-8 py-4 bg-zinc-500/10 hover:bg-zinc-500/15 border border-zinc-500/20 text-zinc-300 text-sm font-semibold rounded-xl flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Trophy className="w-4 h-4 text-yellow-500" />
              <span>Leaderboard</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Bento Grid Features / Challenge Row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Daily Challenge Card */}
          <div className="p-6 rounded-[24px] bg-zinc-900/45 backdrop-blur-xl border border-white/5 hover:border-orange-500/30 hover:shadow-[0_0_40px_rgba(249,115,22,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-500">
                <Calendar className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono tracking-wider text-orange-400 uppercase font-semibold">DAILY BONUS</span>
            </div>
            <div>
              <h3 className="font-sans font-bold text-lg">Daily Challenge</h3>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                Take today's curated JavaScript & Science mix to keep your streak burning and claim 50 bonus Coins!
              </p>
            </div>
            <button
              onClick={() => startQuiz('JavaScript', 'medium')}
              className="w-full py-2.5 rounded-xl bg-orange-500 text-white hover:bg-orange-600 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-orange-500/10"
            >
              <span>Launch Daily Mix</span>
              <ChevronRight className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Randomizer launcher Card */}
          <div className="p-6 rounded-[24px] bg-zinc-900/45 backdrop-blur-xl border border-white/5 hover:border-indigo-500/30 hover:shadow-[0_0_40px_rgba(99,102,241,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <Shuffle className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono tracking-wider text-indigo-400 uppercase font-semibold">UNRESTRICTED</span>
            </div>
            <div>
              <h3 className="font-sans font-bold text-lg">Random Challenge</h3>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                Skip the selection paralysis! Pull random questions from any of our 18 categories on a surprise difficulty.
              </p>
            </div>
            <button
              onClick={startRandomChallenge}
              className="w-full py-2.5 rounded-xl bg-indigo-500 text-white hover:bg-indigo-600 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-indigo-500/10"
            >
              <span>Surprise Me!</span>
              <ChevronRight className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Streak summary Card */}
          <div className="p-6 rounded-[24px] bg-zinc-900/45 backdrop-blur-xl border border-white/5 hover:border-red-500/30 hover:shadow-[0_0_40px_rgba(239,68,68,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500">
                <Flame className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono tracking-wider text-red-400 uppercase font-semibold">streak statistics</span>
            </div>
            <div>
              <h3 className="font-sans font-bold text-lg">{stats.streak} Day Burning Streak</h3>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                Play daily to secure multiplying coin payouts. Don't let the timer drop below 24 hours or your progress resets!
              </p>
            </div>
            <div className="flex items-center space-x-2 text-xs font-mono text-zinc-500">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
              <span>ACTIVE STREAK PROTECTOR</span>
            </div>
          </div>

        </div>
      </section>

      {/* Feature grid with animated items */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24" id="features">
        <div className="text-center space-y-3 mb-14">
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl">
            Engineered for Elite Play
          </h2>
          <p className="text-zinc-400 text-sm max-w-lg mx-auto">
            Everything you need in a modern quiz engine, stripped of clunky, slow interfaces.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {/* Card 1 */}
          <motion.div variants={itemVariants} className="p-6 rounded-2xl bg-zinc-900/20 border border-zinc-850 hover:border-zinc-800 transition-all group">
            <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 w-fit group-hover:scale-105 transition-transform">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="font-sans font-bold text-base mt-4 text-zinc-100">Lightning Fast UI</h4>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Synthesized Audio Engine coupled with Framer Motion, enabling immediate transitions without buffering.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div variants={itemVariants} className="p-6 rounded-2xl bg-zinc-900/20 border border-zinc-850 hover:border-zinc-800 transition-all group">
            <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 w-fit group-hover:scale-105 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
            <h4 className="font-sans font-bold text-base mt-4 text-zinc-100">100+ Curated Questions</h4>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Durable pool spanning HTML, Python, React, Space, History, and current affairs. Completely free of placeholders.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div variants={itemVariants} className="p-6 rounded-2xl bg-zinc-900/20 border border-zinc-850 hover:border-zinc-800 transition-all group">
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20 w-fit group-hover:scale-105 transition-transform">
              <Cpu className="w-5 h-5" />
            </div>
            <h4 className="font-sans font-bold text-base mt-4 text-zinc-100">18 Diverse Categories</h4>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Switch fluidly between programming tracks, AI foundations, and classical general knowledge queries.
            </p>
          </motion.div>

          {/* Card 4 */}
          <motion.div variants={itemVariants} className="p-6 rounded-2xl bg-zinc-900/20 border border-zinc-850 hover:border-zinc-800 transition-all group">
            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 w-fit group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5" />
            </div>
            <h4 className="font-sans font-bold text-base mt-4 text-zinc-100">State Persistence</h4>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Auto-saves current sessions. Never worry about accidental browser refreshes wiping out a perfect score streak.
            </p>
          </motion.div>

          {/* Card 5 */}
          <motion.div variants={itemVariants} className="p-6 rounded-2xl bg-zinc-900/20 border border-zinc-850 hover:border-zinc-800 transition-all group">
            <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 w-fit group-hover:scale-105 transition-transform">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="font-sans font-bold text-base mt-4 text-zinc-100">Levels & Achievements</h4>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Earn XP to boost your level, secure badges, and spend Coins in our custom shop to unlock premium styling themes.
            </p>
          </motion.div>

          {/* Card 6 */}
          <motion.div variants={itemVariants} className="p-6 rounded-2xl bg-zinc-900/20 border border-zinc-850 hover:border-zinc-800 transition-all group">
            <div className="p-3 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/20 w-fit group-hover:scale-105 transition-transform">
              <BarChart2 className="w-5 h-5" />
            </div>
            <h4 className="font-sans font-bold text-base mt-4 text-zinc-100">Score Analytics</h4>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Track detailed diagnostic results: accuracy meters, time averages, category rankings, and bookmarks.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-zinc-900/80">
        <div className="text-center mb-12 space-y-2">
          <h2 className="font-sans font-extrabold text-2xl sm:text-3xl">What Competitors Say</h2>
          <p className="text-xs text-zinc-400">Trusted by software engineers and high-performers alike.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-zinc-900/10 border border-zinc-850 space-y-4">
            <div className="flex items-center space-x-1 text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />)}
            </div>
            <p className="text-xs italic text-zinc-300 leading-relaxed">
              "The interface is gorgeous. I love the synthesized sound effects when I get questions correct. This is the first app I\'ve seen that treats trivia like a high-end SaaS product."
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center font-mono font-bold text-xs text-white">JD</div>
              <div>
                <h5 className="text-xs font-bold text-zinc-200">Jane Doe</h5>
                <span className="text-[10px] text-zinc-500">Principal Engineer</span>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900/10 border border-zinc-850 space-y-4">
            <div className="flex items-center space-x-1 text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />)}
            </div>
            <p className="text-xs italic text-zinc-300 leading-relaxed">
              "I unlocked the Vercel theme using coins I earned from scoring a 100% on the React Hard quiz. The attention to typography, micro-interactions, and visual spacing is stellar."
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center font-mono font-bold text-xs text-white">AS</div>
              <div>
                <h5 className="text-xs font-bold text-zinc-200">Alex Smith</h5>
                <span className="text-[10px] text-zinc-500">Tech Lead at Linear</span>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900/10 border border-zinc-850 space-y-4 col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-1 text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />)}
            </div>
            <p className="text-xs italic text-zinc-300 leading-relaxed">
              "Finally, a quiz application that supports multiple select, boolean, and text fill questions on a responsive, accessible dashboard. No advertisements, just premium code."
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center font-mono font-bold text-xs text-white">MK</div>
              <div>
                <h5 className="text-xs font-bold text-zinc-200">Michael King</h5>
                <span className="text-[10px] text-zinc-500">CS Graduate Student</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accordion FAQ section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-zinc-900/80">
        <div className="text-center mb-10">
          <h2 className="font-sans font-extrabold text-2xl sm:text-3xl">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div 
              key={idx}
              className="border border-zinc-850 rounded-xl overflow-hidden bg-zinc-900/10"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-5 py-4 flex items-center justify-between text-left font-sans font-bold text-sm text-zinc-100 hover:bg-zinc-850 transition-colors"
              >
                <span>{faq.q}</span>
                <HelpCircle className="w-4 h-4 text-zinc-400" />
              </button>
              
              {openFaq === idx && (
                <div className="px-5 pb-4 pt-1 text-xs text-zinc-400 leading-relaxed border-t border-zinc-850">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
