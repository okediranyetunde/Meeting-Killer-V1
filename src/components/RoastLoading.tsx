import React, { useState, useEffect } from 'react';
import { Flame, Clock, Bot, Sparkles, FileSearch, CheckCircle2 } from 'lucide-react';

const LOADING_JOKES = [
  "Scanning for 'hardworking team player with a passion for synergy'...",
  "Calculating how many hiring managers yawned at your professional summary...",
  "Testing if ATS bots choke on your 3-column table layout...",
  "Translating 'responsible for attending meetings' into actual business value...",
  "Verifying if listing 47 programming languages convinced anyone...",
  "Checking if your bullet points have any numbers or just hopes and dreams...",
  "Preparing the burn cream for your experience section...",
  "Drafting the glow-up rewrites that will actually land interviews...",
];

export const RoastLoading: React.FC = () => {
  const [jokeIndex, setJokeIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setJokeIndex((prev) => (prev + 1) % LOADING_JOKES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      {/* Animated Fire Icon */}
      <div className="relative w-24 h-24 mx-auto mb-8">
        <div className="absolute inset-0 rounded-full bg-orange-500/20 animate-ping"></div>
        <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-tr from-orange-600 via-rose-500 to-amber-400 flex items-center justify-center shadow-2xl shadow-orange-500/40">
          <Flame className="w-12 h-12 text-white animate-bounce" />
        </div>
      </div>

      <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
        Firing Up the Roaster...
      </h2>
      <p className="text-sm text-orange-400 font-medium mt-2">
        Senior recruiter & ATS algorithm examining your CV
      </p>

      {/* Rotating Wit Box */}
      <div className="mt-8 p-4 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-sm font-mono min-h-[64px] flex items-center justify-center shadow-inner">
        <span className="text-slate-500 mr-2">&gt;</span>
        <span className="animate-fade-in">{LOADING_JOKES[jokeIndex]}</span>
      </div>

      {/* Step Indicators */}
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
        <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800/80">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 mb-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Parsing</span>
          </div>
          <p className="text-[11px] text-slate-400">10-sec first glance scan</p>
        </div>

        <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800/80">
          <div className="flex items-center gap-2 text-xs font-semibold text-orange-400 mb-1">
            <Flame className="w-3.5 h-3.5" />
            <span>Roasting</span>
          </div>
          <p className="text-[11px] text-slate-400">Exposing clichés & gaps</p>
        </div>

        <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800/80">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 mb-1">
            <FileSearch className="w-3.5 h-3.5" />
            <span>Scoring</span>
          </div>
          <p className="text-[11px] text-slate-400">8-factor criteria audit</p>
        </div>

        <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800/80">
          <div className="flex items-center gap-2 text-xs font-semibold text-rose-400 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Glow-Up</span>
          </div>
          <p className="text-[11px] text-slate-400">Writing killer rewrites</p>
        </div>
      </div>
    </div>
  );
};
