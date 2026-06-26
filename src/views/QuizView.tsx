import React, { useState, useEffect, useRef } from 'react';
import { useQuiz } from '../context/QuizContext';
import { CircularProgress } from '../components/CircularProgress';
import { 
  ArrowLeft, ArrowRight, Bookmark, HelpCircle, 
  Flag, Check, AlertTriangle, Play, Pause, LogOut, Info 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { playSound } from '../utils/sound';

export const QuizView: React.FC = () => {
  const {
    currentQuiz, answerQuestion, flagQuestion, nextQuestion, 
    prevQuestion, submitQuiz, abandonQuiz, toggleBookmark, 
    bookmarkedQuestions, timerEnabled, soundEnabled, activeTheme, isDarkMode
  } = useQuiz();

  if (!currentQuiz) return null;

  const { questions, currentQuestionIndex, answers, flaggedQuestions, difficulty, category } = currentQuiz;
  const currentQuestion = questions[currentQuestionIndex];
  
  // Timer setup
  const totalDuration = difficulty === 'easy' ? 200 : (difficulty === 'medium' ? 150 : 100);
  const [timeLeft, setTimeLeft] = useState(() => {
    // If resuming, calculate how much time remains based on saved session
    return currentQuiz.timeLeft;
  });
  
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Sync timeLeft back to context so if user leaves, they resume with correct time
  useEffect(() => {
    if (currentQuiz) {
      currentQuiz.timeLeft = timeLeft;
    }
  }, [timeLeft, currentQuiz]);

  // Main countdown loop
  useEffect(() => {
    if (!timerEnabled || isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          // Trigger automatic submit on timeout
          setTimeout(() => {
            submitQuiz();
          }, 100);
          return 0;
        }
        
        // Tick sound on last 10 seconds
        if (prev <= 11) {
          playSound('tick', soundEnabled);
        }
        
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, timerEnabled, soundEnabled]);

  const progressPercent = Math.round((currentQuestionIndex / questions.length) * 100);
  const timerPercent = Math.round((timeLeft / totalDuration) * 100);
  
  // Format remaining time (MM:SS)
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Determine timer color class based on urgency
  const getTimerColors = () => {
    if (timeLeft <= 15) return { text: 'text-red-500', stroke: 'stroke-red-500 animate-pulse' };
    if (timeLeft <= totalDuration * 0.35) return { text: 'text-amber-500', stroke: 'stroke-amber-500' };
    return { text: `text-${activeTheme.primary}`, stroke: `stroke-${activeTheme.primary}` };
  };

  const timerColors = getTimerColors();

  // Handle single/boolean option selection
  const handleSingleSelect = (option: string) => {
    answerQuestion(currentQuestion.id, option);
  };

  // Handle multiple-select option toggle
  const handleMultipleSelect = (option: string) => {
    const currentSelection = (answers[currentQuestion.id] as string[]) || [];
    const updated = currentSelection.includes(option)
      ? currentSelection.filter(o => o !== option)
      : [...currentSelection, option];
    answerQuestion(currentQuestion.id, updated);
  };

  // Handle text fill-in-the-blank input
  const handleTextInput = (val: string) => {
    answerQuestion(currentQuestion.id, val);
  };

  const isSelected = (option: string) => {
    const ans = answers[currentQuestion.id];
    if (Array.isArray(ans)) {
      return ans.includes(option);
    }
    return ans === option;
  };

  const isFlagged = flaggedQuestions.includes(currentQuestion.id);
  const isBookmarked = bookmarkedQuestions.includes(currentQuestion.id);

  return (
    <div className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 ${isDarkMode ? 'text-zinc-100' : 'text-slate-800'}`}>
      
      {/* Top Meta info Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between pb-6 border-b border-zinc-900/40 mb-8 gap-4">
        
        {/* Left Side: Category / Question counter */}
        <div className="flex items-center space-x-3 text-center sm:text-left">
          <button
            onClick={abandonQuiz}
            className="p-2 rounded-xl bg-zinc-500/10 hover:bg-zinc-500/15 border border-zinc-500/20 text-zinc-400 hover:text-zinc-100 transition-all cursor-pointer"
            title="Quit and lose progress"
          >
            <LogOut className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center justify-center sm:justify-start space-x-2">
              <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold uppercase font-mono tracking-wide bg-indigo-500/15 text-indigo-400 border border-indigo-500/25`}>
                {category}
              </span>
              <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold uppercase font-mono tracking-wide bg-zinc-800 text-zinc-400 border border-zinc-700`}>
                {difficulty}
              </span>
            </div>
            <h2 className="font-sans font-extrabold text-sm mt-1.5 text-zinc-300">
              Question {currentQuestionIndex + 1} of {questions.length}
            </h2>
          </div>
        </div>

        {/* Center/Right: Bookmarks & Pause triggers */}
        <div className="flex items-center space-x-3">
          {/* Pause Timer toggle */}
          {timerEnabled && (
            <button
              onClick={() => setIsPaused(!isPaused)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                isPaused 
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-500' 
                  : 'bg-zinc-500/10 border-zinc-500/20 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{isPaused ? 'RESUME PLAY' : 'PAUSE'}</span>
            </button>
          )}

          {/* Quick Bookmark Toggle */}
          <button
            onClick={() => toggleBookmark(currentQuestion.id)}
            className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center transition-all cursor-pointer ${
              isBookmarked
                ? 'bg-yellow-500/15 border-yellow-500/30 text-yellow-500'
                : 'bg-zinc-500/10 border-zinc-500/20 text-zinc-400 hover:text-zinc-200'
            }`}
            title={isBookmarked ? 'Bookmarked' : 'Add bookmark'}
          >
            <Bookmark className="w-4 h-4 fill-current" />
          </button>

          {/* Flag for review Toggle */}
          <button
            onClick={() => flagQuestion(currentQuestion.id)}
            className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              isFlagged
                ? 'bg-red-500/15 border-red-500/30 text-red-500'
                : 'bg-zinc-500/10 border-zinc-500/20 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-current' : ''}`} />
            <span>{isFlagged ? 'FLAGGED' : 'FLAG'}</span>
          </button>
        </div>

        {/* Right side: Circular countdown clock */}
        {timerEnabled && (
          <div className="flex items-center space-x-3 bg-zinc-900/10 border border-zinc-900/40 p-2 rounded-xl">
            <CircularProgress 
              value={timerPercent} 
              size={56} 
              strokeWidth={5} 
              primaryColorClass={timerColors.stroke}
              trailColorClass="stroke-zinc-800"
            >
              <span className={`text-[11px] font-bold font-mono ${timerColors.text}`}>
                {timeLeft}s
              </span>
            </CircularProgress>
            <div className="hidden md:block pr-1.5">
              <span className="text-[9px] uppercase font-mono tracking-widest text-zinc-500 block leading-none">TIME LEFT</span>
              <span className="text-xs font-bold font-mono text-zinc-300 block mt-1">{formatTime(timeLeft)}</span>
            </div>
          </div>
        )}
      </div>

      {/* Progress timeline bar */}
      <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden mb-8 flex gap-0.5">
        {questions.map((q, idx) => {
          const isAnswered = answers[q.id] !== undefined && answers[q.id] !== '';
          const hasFlag = flaggedQuestions.includes(q.id);
          const isCurrent = idx === currentQuestionIndex;
          
          let color = 'bg-zinc-800';
          if (isCurrent) color = `bg-${activeTheme.primary}`;
          else if (hasFlag) color = 'bg-red-500 animate-pulse';
          else if (isAnswered) color = 'bg-zinc-400';

          return (
            <div 
              key={q.id} 
              className={`h-full flex-1 rounded-full ${color} transition-all duration-300`} 
              title={`Question ${idx + 1}`}
            />
          );
        })}
      </div>

      {/* Pause Mode overlay */}
      <AnimatePresence>
        {isPaused && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-black/85 flex items-center justify-center p-4 backdrop-blur-md"
            id="quiz-pause-overlay"
          >
            <div className="p-8 rounded-2xl bg-zinc-900 border border-zinc-800 text-center max-w-sm space-y-6 shadow-2xl">
              <div className="p-4 bg-amber-500/10 text-amber-500 border border-amber-500/20 w-fit rounded-full mx-auto">
                <Pause className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-sans font-extrabold text-lg text-zinc-100">Quiz Paused</h3>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  Your clock is fully halted. Take your time, and resume whenever you are ready.
                </p>
              </div>
              <button
                onClick={() => setIsPaused(false)}
                className={`w-full py-3 rounded-xl bg-${activeTheme.primary} hover:opacity-90 text-white font-bold text-xs cursor-pointer`}
              >
                Resume Challenge
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Question + Option Panels Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="quiz-main-layout">
        
        {/* Left: Question Card (Width 5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-[24px] bg-zinc-900/35 backdrop-blur-xl border border-white/5 space-y-4">
            <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase block leading-none">
              Active Question
            </span>
            <h3 className="font-sans font-bold text-lg sm:text-xl text-zinc-100 leading-snug">
              {currentQuestion.question}
            </h3>

            {/* If question type has an image, render it */}
            {currentQuestion.image && (
              <div className="rounded-xl overflow-hidden border border-zinc-800 max-h-48 shadow-sm">
                <img 
                  src={currentQuestion.image} 
                  alt="Question Visual Context" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            {/* Instruction tooltip badge */}
            <div className="flex items-start space-x-2.5 p-3 rounded-xl bg-zinc-500/5 border border-zinc-500/10 text-[11px] text-zinc-400 leading-relaxed">
              <Info className="w-4.5 h-4.5 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                {currentQuestion.type === 'single' && 'Select the single best matching answer.'}
                {currentQuestion.type === 'multiple' && 'Select all that apply. Multiple answers required.'}
                {currentQuestion.type === 'boolean' && 'Read statement and declare true or false.'}
                {currentQuestion.type === 'text' && 'Fill in the exact name or term. Case-insensitive.'}
                {currentQuestion.type === 'image' && 'Inspect the image reference and select an option.'}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Options Choices Panel (Width 7) */}
        <div className="lg:col-span-7 space-y-5 flex flex-col justify-between">
          <div className="space-y-3.5">
            
            {/* RENDER BOOLEAN TYPE */}
            {currentQuestion.type === 'boolean' && currentQuestion.options && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentQuestion.options.map((opt) => {
                  const active = isSelected(opt);
                  return (
                    <button
                      onClick={() => handleSingleSelect(opt)}
                      key={opt}
                      className={`p-5 rounded-[20px] border text-sm font-bold text-left transition-all ${
                        active
                          ? `bg-${activeTheme.primary}/10 border-${activeTheme.primary} text-${activeTheme.primary}`
                          : 'bg-zinc-900/10 border-white/5 hover:border-white/10'
                      }`}
                      id={`opt-${opt.toLowerCase()}`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{opt}</span>
                        {active && <Check className="w-4 h-4" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* RENDER SINGLE / IMAGE / MULTIPLE OPTION LISTS */}
            {(currentQuestion.type === 'single' || currentQuestion.type === 'image' || currentQuestion.type === 'multiple') && currentQuestion.options && (
              <div className="space-y-3">
                {currentQuestion.options.map((opt, oIdx) => {
                  const active = isSelected(opt);
                  const letter = String.fromCharCode(65 + oIdx); // A, B, C, D
                  const trigger = currentQuestion.type === 'multiple' ? handleMultipleSelect : handleSingleSelect;
                  
                  return (
                    <button
                      onClick={() => trigger(opt)}
                      key={opt}
                      className={`w-full p-4.5 rounded-[20px] border text-xs sm:text-sm font-medium text-left flex items-center justify-between transition-all cursor-pointer ${
                        active
                          ? `bg-${activeTheme.primary}/10 border-${activeTheme.primary} text-${activeTheme.primary}`
                          : 'bg-zinc-900/10 border-white/5 hover:border-white/10'
                      }`}
                      id={`opt-list-${letter}`}
                    >
                      <div className="flex items-center space-x-3.5">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold font-mono border ${
                          active
                            ? `bg-${activeTheme.primary}/20 border-${activeTheme.primary}/40 text-${activeTheme.primary}`
                            : 'bg-zinc-900/50 border-zinc-800 text-zinc-400'
                        }`}>
                          {letter}
                        </div>
                        <span>{opt}</span>
                      </div>
                      
                      <div className={`w-4.5 h-4.5 rounded-${currentQuestion.type === 'multiple' ? 'md' : 'full'} border flex items-center justify-center ${
                        active ? `bg-${activeTheme.primary} border-transparent text-white` : 'border-zinc-800'
                      }`}>
                        {active && <Check className="w-3 h-3" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* RENDER TEXT FILL IN THE BLANK ENTRY */}
            {currentQuestion.type === 'text' && (
              <div className="space-y-3">
                <span className="text-xs text-zinc-400">Type your answer below:</span>
                <input
                  type="text"
                  value={(answers[currentQuestion.id] as string) || ''}
                  onChange={(e) => handleTextInput(e.target.value)}
                  placeholder="Type term..."
                  className="w-full bg-zinc-900/30 border border-white/5 rounded-[20px] px-5 py-4 text-sm text-zinc-100 focus:outline-none focus:border-indigo-500 transition-colors"
                  id="text-answer-input"
                />
                <span className="text-[10px] text-zinc-500 font-mono block">
                  Double check spelling. Avoid spaces inside terms.
                </span>
              </div>
            )}

          </div>

          {/* Core Controls Action footer buttons row */}
          <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-zinc-900/50 gap-4 mt-6">
            
            {/* Previous trigger */}
            <button
              disabled={currentQuestionIndex === 0}
              onClick={prevQuestion}
              className="w-full sm:w-auto px-4.5 py-3 rounded-xl bg-zinc-500/10 hover:bg-zinc-500/15 border border-zinc-500/20 disabled:opacity-40 disabled:cursor-not-allowed text-zinc-350 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              id="quiz-prev-btn"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>PREVIOUS</span>
            </button>

            {/* Skip / Next/ Submit Quiz actions */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              {/* Skip option */}
              <button
                onClick={() => flagQuestion(currentQuestion.id)}
                className="w-full sm:w-auto px-4.5 py-3 rounded-xl bg-zinc-500/10 hover:bg-zinc-500/15 border border-zinc-500/20 text-zinc-350 text-xs font-bold cursor-pointer"
              >
                SKIP QUESTION
              </button>

              {currentQuestionIndex === questions.length - 1 ? (
                <button
                  onClick={submitQuiz}
                  className={`w-full sm:w-auto px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer`}
                  id="quiz-submit-btn"
                >
                  <span>SUBMIT QUIZ</span>
                  <Check className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={nextQuestion}
                  className={`w-full sm:w-auto px-6 py-3 rounded-xl bg-${activeTheme.primary} hover:opacity-90 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer`}
                  id="quiz-next-btn"
                >
                  <span>NEXT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
