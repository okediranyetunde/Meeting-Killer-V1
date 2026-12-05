import React from 'react';
import { AlertOctagon, HelpCircle, ArrowRight } from 'lucide-react';
import { Part4RedFlag } from '../types/roast';

interface RedFlagsViewProps {
  redFlags: Part4RedFlag[];
}

export const RedFlagsView: React.FC<RedFlagsViewProps> = ({ redFlags }) => {
  return (
    <section id="red-flags" className="scroll-mt-24 space-y-4">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <AlertOctagon className="w-4 h-4 text-rose-500" />
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Part 4: The 5 Biggest Red Flags
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-400">
          The dealbreakers stopping you from shortlisting. Clearly distinguishing confirmed flaws from potential recruiter concerns.
        </p>
      </div>

      <div className="space-y-3">
        {redFlags.map((flag, idx) => {
          const isConfirmed = flag.issueType === 'confirmed_problem';
          return (
            <div
              key={idx}
              className={`rounded-xl border p-5 transition-all ${
                isConfirmed
                  ? 'bg-rose-950/20 border-rose-900/50 hover:border-rose-700/60'
                  : 'bg-amber-950/20 border-amber-900/50 hover:border-amber-700/60'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                      isConfirmed
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}
                  >
                    #{idx + 1} {isConfirmed ? 'CONFIRMED BLUNDER' : 'POTENTIAL RECRUITER CONCERN'}
                  </span>
                  <h3 className="text-base font-bold text-slate-100">{flag.flagTitle}</h3>
                </div>

                <div className="text-[11px] text-slate-400 flex items-center gap-1">
                  {isConfirmed ? (
                    <span className="text-rose-400">Explicitly visible flaw</span>
                  ) : (
                    <span className="text-amber-400">Ambiguity / Timeline uncertainty</span>
                  )}
                </div>
              </div>

              {/* Explanation */}
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans mb-3">
                {flag.explanation}
              </p>

              {/* Immediate Fix */}
              <div className="pt-2 border-t border-slate-800/80 flex items-start gap-2 text-xs">
                <span className="font-semibold text-emerald-400 whitespace-nowrap flex items-center gap-1 mt-0.5">
                  <ArrowRight className="w-3.5 h-3.5" /> What to fix:
                </span>
                <span className="text-slate-300 leading-relaxed">{flag.immediateFix}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
