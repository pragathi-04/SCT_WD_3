import React from 'react';
import { useQuiz } from '../context/QuizContext';
import { ArrowLeft, AlertTriangle } from 'lucide-react';

export const NotFoundView: React.FC = () => {
  const { navigateTo, activeTheme } = useQuiz();

  return (
    <div className="max-w-md mx-auto py-24 px-4 text-center space-y-6">
      {/* Icon node */}
      <div className="p-4 bg-red-500/10 text-red-500 border border-red-500/20 w-fit rounded-full mx-auto">
        <AlertTriangle className="w-10 h-10 animate-bounce" />
      </div>

      <div className="space-y-2">
        <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-black">ERROR CODE 404</span>
        <h1 className="font-sans font-extrabold text-3xl text-zinc-100">Bypassed Boundaries</h1>
        <p className="text-xs text-zinc-400 leading-relaxed max-w-sm mx-auto">
          The quadrant or routing state you requested does not map to any loaded QuizVerse coordinates.
        </p>
      </div>

      <button
        onClick={() => navigateTo('landing')}
        className={`px-5 py-3 rounded-xl bg-zinc-850 hover:bg-zinc-800 text-zinc-300 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer`}
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Safety</span>
      </button>
    </div>
  );
};
