import React from 'react';
import { Flame, Sparkles, RotateCcw, FileText } from 'lucide-react';

interface NavbarProps {
  onReset?: () => void;
  hasResult?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onReset, hasResult }) => {
  return (
    <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-rose-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
            <Flame className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-slate-100 tracking-tight">The Resume Roaster</span>
              <span className="text-xs text-orange-400 font-mono font-medium">ATS & CV Specialist</span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Brutal honesty · Witty humor · Actionable career glow-up
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {hasResult && onReset && (
            <button
              onClick={onReset}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Roast Another CV</span>
            </button>
          )}

          <div className="hidden md:flex items-center gap-2 text-xs text-slate-400 pl-2 border-l border-slate-800">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
            <span>Gemini 3.8 Flash Powered</span>
          </div>
        </div>
      </div>
    </header>
  );
};
