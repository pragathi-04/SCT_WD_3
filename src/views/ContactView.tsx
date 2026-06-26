import React, { useState } from 'react';
import { useQuiz } from '../context/QuizContext';
import { Mail, Landmark, MessageSquare, Send, CheckCircle2, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ContactView: React.FC = () => {
  const { isDarkMode, activeTheme } = useQuiz();

  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;

    setIsSending(true);
    // Simulate API flight latency
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      setEmail('');
      setSubject('');
      setMessage('');
    }, 1500);
  };

  return (
    <div className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 ${isDarkMode ? 'text-zinc-100' : 'text-slate-800'}`}>
      
      {/* Header */}
      <div className="space-y-3 mb-10 text-center sm:text-left">
        <span className={`text-xs px-2.5 py-1 rounded-full font-mono font-bold bg-${activeTheme.primary}/10 border border-${activeTheme.primary}/20 text-${activeTheme.primary}`}>
          HELP DESK & INQUIRIES
        </span>
        <h1 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight mt-2">
          Contact Support
        </h1>
        <p className="text-zinc-400 text-xs">
          Have feedback, question revisions, or theme collaboration proposals? We are here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Side: Contact Form (width 7) */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!isSent ? (
              <motion.form 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit} 
                className="space-y-4"
                id="contact-form"
              >
                
                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400 font-mono uppercase block">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-zinc-900/30 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400 font-mono uppercase block">Subject</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Question correction, API request, licensing..."
                    className="w-full bg-zinc-900/30 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>

                {/* Message Body */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400 font-mono uppercase block">Message</label>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message here..."
                    className="w-full bg-zinc-900/30 border border-zinc-850 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-all resize-none"
                  />
                </div>

                {/* Trigger */}
                <button
                  type="submit"
                  disabled={isSending || !email || !message}
                  className={`w-full py-3.5 bg-${activeTheme.primary} hover:opacity-90 disabled:opacity-40 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer`}
                  id="contact-submit-btn"
                >
                  <Send className="w-4 h-4 animate-pulse" />
                  <span>{isSending ? 'TRANSMITTING...' : 'SEND INQUIRY'}</span>
                </button>

              </motion.form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 rounded-2xl bg-zinc-900/35 border border-green-500/20 text-center space-y-4"
                id="contact-success"
              >
                <div className="p-3 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full w-fit mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-sans font-extrabold text-lg text-zinc-100">Message Transmitted</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mt-2">
                    Your transmission has bypassed security filters and was logged successfully. Our agent partners will respond within 24 working hours.
                  </p>
                </div>
                <button
                  onClick={() => setIsSent(false)}
                  className="px-5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-755 text-xs font-bold text-zinc-300 cursor-pointer"
                >
                  Send another message
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Office Info (width 5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-zinc-900/10 border border-zinc-900/40 space-y-4">
            <h3 className="font-sans font-extrabold text-sm text-zinc-200 flex items-center gap-2">
              <Mail className="w-4.5 h-4.5 text-indigo-400" />
              <span>Developer Helpdesk</span>
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              QuizVerse AI is maintained by an open-source steering committee. If you discover bugs or typo discrepancies in our question JSON records, please lodge them directly.
            </p>
            <div className="text-xs font-mono text-zinc-500 pt-2 border-t border-zinc-900 flex flex-col space-y-1">
              <span>SUPPORT: support@quizverseai.co</span>
              <span>GITHUB: github.com/quizverse-labs</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/10 border border-zinc-900/40 space-y-3">
            <h3 className="font-sans font-extrabold text-sm text-zinc-200 flex items-center gap-2">
              <HelpCircle className="w-4.5 h-4.5 text-orange-400" />
              <span>Fastest Resolutions</span>
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              If your sound effects are silent, double check your system volume levels and ensure "Audio Synthesizer" is checked green inside the settings menu.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
