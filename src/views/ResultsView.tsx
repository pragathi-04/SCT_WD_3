import React, { useState } from 'react';
import { useQuiz } from '../context/QuizContext';
import { CircularProgress } from '../components/CircularProgress';
import { ConfettiEffect } from '../components/ConfettiEffect';
import { 
  Trophy, RotateCcw, HelpCircle, Share2, Printer, 
  Award, Clock, CheckCircle2, XCircle, ArrowRight, 
  FileText, Copy, ExternalLink, ChevronDown, Check 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { quizQuestions } from '../data/questions';

export const ResultsView: React.FC = () => {
  const { lastResult, completedQuizzes, navigateTo, startQuiz, activeTheme, isDarkMode } = useQuiz();

  // If no last result exists, pull the latest from completed history
  const result = lastResult || completedQuizzes[0];

  if (!result) {
    return (
      <div className="max-w-md mx-auto py-20 text-center space-y-4">
        <h2 className="text-xl font-bold">No results found</h2>
        <button onClick={() => navigateTo('categories')} className="px-4 py-2 bg-indigo-600 rounded-lg text-white">
          Start a Quiz
        </button>
      </div>
    );
  }

  const { category, difficulty, correctAnswers, wrongAnswers, skippedAnswers, totalQuestions, score, accuracy, timeTaken } = result;

  const [reviewOpen, setReviewOpen] = useState(false);
  const [showCert, setShowCert] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Retrieve matching questions to review wrong/skipped ones
  // To avoid session loss, we can locate them from quizQuestions database
  const wrongQuestionsList = quizQuestions.filter(q => q.category === category);

  // Score Confetti threshold
  const triggerConfetti = accuracy >= 80;

  // Performance mapping
  const getPerformanceDetails = () => {
    if (accuracy === 100) return { label: 'Absolute Genius', subtitle: 'PERFECT SCORE!', desc: 'You breached maximum boundaries. Exceptional work!', color: 'text-yellow-500', border: 'border-yellow-500/30' };
    if (accuracy >= 80) return { label: 'Excellent Performance', subtitle: 'OUTSTANDING WORK!', desc: 'Outstanding precision and speedy execution.', color: 'text-emerald-500', border: 'border-emerald-500/30' };
    if (accuracy >= 60) return { label: 'Good Job', subtitle: 'SOLID SCORE', desc: 'A very respectable passing grade. Keep pushing!', color: 'text-indigo-500', border: 'border-indigo-500/30' };
    return { label: 'Needs Improvement', subtitle: 'RETRY ENCOURAGED', desc: 'Take a brief review and jump straight back in!', color: 'text-red-500', border: 'border-red-500/30' };
  };

  const perf = getPerformanceDetails();

  const copyResultLink = () => {
    const text = `I just scored ${accuracy}% on the ${category} (${difficulty}) QuizVerse AI challenge! Beat my score of ${score} XP!`;
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 print:p-0 ${isDarkMode ? 'text-zinc-100' : 'text-slate-800'}`}>
      
      {/* Confetti celebration node */}
      <ConfettiEffect active={triggerConfetti} />

      {/* Main Results layout */}
      <div className="space-y-10 print:hidden" id="results-dashboard-layout">
        
        {/* Header Summary Card */}
        <div className={`p-8 rounded-[24px] bg-zinc-900/35 border ${perf.border} flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-xl`}>
          {/* Subtle grid pattern background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808007_1px,transparent_1px),linear-gradient(to_bottom,#80808007_1px,transparent_1px)] bg-[size:10px_10px]" />

          <div className="space-y-4 text-center md:text-left relative z-10 flex-1">
            <span className={`text-[10px] font-mono font-extrabold tracking-widest uppercase px-2.5 py-1 bg-zinc-800 rounded-md ${perf.color}`}>
              {perf.subtitle}
            </span>
            <h1 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight leading-none">
              {perf.label}
            </h1>
            <p className="text-xs text-zinc-400 max-w-sm">
              {perf.desc} Your results have been compiled securely and pushed to the local leaderboard rankings.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1 text-xs">
              <span className="px-2 py-0.5 bg-zinc-800/80 rounded border border-zinc-700 text-zinc-300 font-mono">
                {category}
              </span>
              <span className="px-2 py-0.5 bg-zinc-800/80 rounded border border-zinc-700 text-zinc-300 font-mono">
                {difficulty.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Large Accuracy Progress meter */}
          <div className="shrink-0 relative z-10 flex flex-col items-center">
            <CircularProgress 
              value={accuracy} 
              size={140} 
              strokeWidth={11} 
              primaryColorClass={`stroke-${accuracy >= 80 ? 'emerald-500' : (accuracy >= 60 ? 'indigo-500' : 'red-500')}`}
              trailColorClass="stroke-zinc-850"
            >
              <div className="flex flex-col items-center leading-none">
                <span className="text-3xl font-extrabold font-mono text-zinc-100">{accuracy}%</span>
                <span className="text-[9px] text-zinc-400 uppercase tracking-widest font-mono mt-1">Accuracy</span>
              </div>
            </CircularProgress>
          </div>
        </div>

        {/* Numeric stats metrics cards grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="results-bento">
          
          <div className="p-5 rounded-[20px] bg-zinc-900/15 border border-white/5 flex items-center space-x-3.5 hover:border-white/10 transition-all duration-300">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500">CORRECT</span>
              <span className="text-lg font-bold font-mono block text-zinc-200">{correctAnswers} / {totalQuestions}</span>
            </div>
          </div>

          <div className="p-5 rounded-[20px] bg-zinc-900/15 border border-white/5 flex items-center space-x-3.5 hover:border-white/10 transition-all duration-300">
            <div className="p-2 rounded-xl bg-red-500/10 text-red-500">
              <XCircle className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500">INCORRECT</span>
              <span className="text-lg font-bold font-mono block text-zinc-200">{wrongAnswers}</span>
            </div>
          </div>

          <div className="p-5 rounded-[20px] bg-zinc-900/15 border border-white/5 flex items-center space-x-3.5 hover:border-white/10 transition-all duration-300">
            <div className="p-2 rounded-xl bg-zinc-500/10 text-zinc-400">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500">SKIPPED</span>
              <span className="text-lg font-bold font-mono block text-zinc-200">{skippedAnswers}</span>
            </div>
          </div>

          <div className="p-5 rounded-[20px] bg-zinc-900/15 border border-white/5 flex items-center space-x-3.5 hover:border-white/10 transition-all duration-300">
            <div className="p-2 rounded-xl bg-yellow-500/10 text-yellow-500">
              <Clock className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500">TIME TAKEN</span>
              <span className="text-lg font-bold font-mono block text-zinc-200">{timeTaken}s</span>
            </div>
          </div>

        </div>

        {/* Score and Rank summary */}
        <div className="p-6 rounded-2xl bg-zinc-900/10 border border-zinc-900/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-tr from-yellow-500 to-amber-500 rounded-xl text-zinc-950">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-sans font-bold text-sm text-zinc-200">Earned +{score} XP</h4>
              <p className="text-xs text-zinc-400">Your total level progress has been updated.</p>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            {/* Print Certificate trigger */}
            <button
              onClick={() => setShowCert(true)}
              className="w-full sm:w-auto px-4.5 py-2.5 rounded-xl bg-zinc-500/10 hover:bg-zinc-500/15 border border-zinc-500/20 text-zinc-250 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Award className="w-4.5 h-4.5 text-yellow-500" />
              <span>Print Certificate</span>
            </button>

            <button
              onClick={copyResultLink}
              className="w-full sm:w-auto px-4.5 py-2.5 bg-zinc-500/10 hover:bg-zinc-500/15 border border-zinc-500/20 rounded-xl text-zinc-250 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              {isCopied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              <span>{isCopied ? 'COPIED LINK' : 'SHARE OUTCOME'}</span>
            </button>
          </div>
        </div>

        {/* Action button rows */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4">
          <button
            onClick={() => startQuiz(category, difficulty)}
            className="w-full sm:w-auto px-6 py-3 bg-zinc-850 hover:bg-zinc-800 rounded-xl text-xs font-bold text-zinc-300 flex items-center justify-center gap-1.5 cursor-pointer"
            id="retry-quiz-btn"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retry Same Setup</span>
          </button>

          <button
            onClick={() => navigateTo('categories')}
            className={`w-full sm:w-auto px-6 py-3 bg-${activeTheme.primary} hover:opacity-90 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer`}
          >
            <span>Launch New Quiz</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Review list accordion section */}
        <div className="border border-zinc-850 rounded-2xl overflow-hidden bg-zinc-900/10">
          <button
            onClick={() => setReviewOpen(!reviewOpen)}
            className="w-full p-5 flex items-center justify-between text-left font-sans font-bold text-sm text-zinc-200 hover:bg-zinc-850 transition-colors cursor-pointer"
          >
            <div className="flex items-center space-x-2">
              <FileText className="w-4.5 h-4.5 text-indigo-400" />
              <span>Diagnostic Review & Explanations</span>
            </div>
            <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform ${reviewOpen ? 'rotate-180' : ''}`} />
          </button>

          {reviewOpen && (
            <div className="p-5 border-t border-zinc-850 space-y-6">
              <p className="text-xs text-zinc-400">
                Inspect question references to correct conceptual errors:
              </p>

              <div className="space-y-4">
                {wrongQuestionsList.map((q, idx) => {
                  return (
                    <div key={q.id} className="p-4 rounded-xl bg-zinc-900/35 border border-zinc-850/80 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-zinc-500 font-bold">MODULE {idx + 1}</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 font-mono uppercase">{q.type}</span>
                      </div>
                      <h4 className="font-sans font-bold text-sm text-zinc-200">{q.question}</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs">
                        <div className="p-2 rounded bg-red-500/5 border border-red-500/10 text-red-400">
                          <span className="font-mono text-[9px] uppercase font-bold block text-red-500/60">Correct Target:</span>
                          <span className="font-semibold block mt-1">
                            {Array.isArray(q.correctAnswer) ? q.correctAnswer.join(' & ') : q.correctAnswer}
                          </span>
                        </div>
                        {q.explanation && (
                          <div className="p-2 rounded bg-zinc-800/40 text-zinc-400 leading-relaxed text-[11px] col-span-1 sm:col-span-2 mt-1">
                            <span className="font-mono text-[9px] uppercase font-bold block text-zinc-500">EXPLANATION:</span>
                            <span className="block mt-1">{q.explanation}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Printable Certificate overlay */}
      <AnimatePresence>
        {showCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex flex-col justify-between p-6 overflow-y-auto"
            id="certificate-overlay"
          >
            {/* Top Close trigger row */}
            <div className="flex items-center justify-between max-w-4xl mx-auto w-full pb-4 border-b border-zinc-800 print:hidden">
              <span className="text-xs text-zinc-400 font-mono uppercase">QuizVerse Credential Panel</span>
              <div className="flex items-center space-x-3">
                <button
                  onClick={triggerPrint}
                  className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-zinc-950 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>PRINT CREDENTIAL</span>
                </button>
                <button
                  onClick={() => setShowCert(false)}
                  className="px-4 py-2 bg-zinc-800 hover:bg-zinc-755 text-zinc-300 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Close View
                </button>
              </div>
            </div>

            {/* Certificate frame block */}
            <div className="my-auto flex items-center justify-center py-6">
              <div 
                className="w-full max-w-4xl bg-white text-slate-800 border-12 border-double border-amber-600/60 p-12 sm:p-16 rounded shadow-2xl relative flex flex-col items-center justify-center text-center overflow-hidden"
                id="printable-certificate-card"
              >
                {/* Vintage visual watermarks */}
                <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-amber-600/30" />
                <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-amber-600/30" />
                <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-amber-600/30" />
                <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-amber-600/30" />
                
                {/* Decorative central vector block */}
                <div className="p-4 rounded-full bg-amber-500/10 text-amber-600 border-2 border-amber-500/20 w-fit mb-6">
                  <Award className="w-12 h-12" />
                </div>

                <span className="text-xs uppercase font-mono tracking-[0.3em] text-amber-600 font-bold block mb-4">
                  QuizVerse AI Certification
                </span>
                
                <h1 className="font-serif font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
                  Certificate of Achievement
                </h1>

                <div className="w-32 h-0.5 bg-amber-500/40 my-6" />

                <p className="text-xs italic text-slate-500 max-w-md leading-relaxed">
                  This credential proudly certifies that
                </p>

                <h2 className="text-xl sm:text-2xl font-sans font-black text-slate-900 tracking-tight uppercase mt-4 mb-4">
                  {localStorage.getItem('quiz_username') || 'Anonymous Scholar'}
                </h2>

                <p className="text-xs text-slate-600 max-w-lg leading-relaxed">
                  has completed the rigorous, multi-tiered testing rounds for the category
                </p>

                <h3 className="text-base font-sans font-bold text-amber-700 tracking-wide mt-2 mb-2">
                  {category} ({difficulty.toUpperCase()} DIFFICULTY)
                </h3>

                <p className="text-xs text-slate-600 max-w-lg leading-relaxed">
                  securing an absolute precision rating of <span className="font-black">{accuracy}%</span> with a total score payload of <span className="font-black">{score} XP</span>.
                </p>

                {/* Signing footprints */}
                <div className="grid grid-cols-2 gap-12 w-full max-w-md pt-12 mt-6 border-t border-slate-200 text-xs">
                  <div className="flex flex-col items-center">
                    <span className="font-serif font-bold text-slate-800 italic">Antigravity AI Agent</span>
                    <div className="w-24 h-px bg-slate-300 my-2" />
                    <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">CREATOR ALIGNMENT</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="font-mono text-slate-800 font-bold">{new Date().toLocaleDateString()}</span>
                    <div className="w-24 h-px bg-slate-300 my-2" />
                    <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">DATE EXECUTED</span>
                  </div>
                </div>

                {/* Badge overlay */}
                <div className="absolute -bottom-10 -right-10 opacity-5 text-[150px] font-black text-slate-400 pointer-events-none uppercase">
                  VERIFIED
                </div>

              </div>
            </div>

            <div className="text-center text-[10px] text-zinc-500 font-mono tracking-wider print:hidden">
              Tip: Ensure "Background Graphics" is active inside your print dialog settings to preserve vectors.
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
