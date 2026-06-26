import React from 'react';
import { useQuiz } from '../context/QuizContext';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trophy, X } from 'lucide-react';

export const Toast: React.FC = () => {
  const { notification, setNotification } = useQuiz();

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-6 right-6 z-50 flex items-start space-x-3.5 p-4 rounded-xl border bg-zinc-900 border-zinc-800 text-zinc-100 shadow-2xl max-w-sm"
          id="global-toast"
        >
          {/* Visual Icon Node */}
          <div className="p-2.5 rounded-lg bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 text-xl">
            {notification.icon || '🏆'}
          </div>

          {/* Message alignment */}
          <div className="flex-1 min-w-0">
            <h4 className="font-sans font-bold text-sm text-zinc-100 flex items-center gap-1.5">
              {notification.title}
              <Sparkles className="w-3.5 h-3.5 text-yellow-400 animate-spin" style={{ animationDuration: '3s' }} />
            </h4>
            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
              {notification.desc}
            </p>
          </div>

          {/* Close Trigger */}
          <button 
            onClick={() => setNotification(null)}
            className="p-1 rounded-md text-zinc-500 hover:text-zinc-350 hover:bg-zinc-800"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
