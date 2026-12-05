import React, { useState } from 'react';
import { Flame, AlertTriangle, ArrowRight, CheckCircle2, Copy, Check } from 'lucide-react';
import { Part2RoastItem } from '../types/roast';

interface RoastBreakdownProps {
  roasts: Part2RoastItem[];
}

export const RoastBreakdown: React.FC<RoastBreakdownProps> = ({ roasts }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopyExample = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section id="roast-breakdown" className="scroll-mt-24 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Flame className="w-4 h-4 text-orange-500" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Part 2: The Resume Roast
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Direct dissection of weak phrases, clichés, and vague bullet points with instant fixes.
          </p>
        </div>
        <span className="text-xs text-slate-400 font-mono">
          {roasts.length} Critical Issues Found
        </span>
      </div>

      <div className="space-y-4">
        {roasts.map((item, index) => (
          <div
            key={index}
            className="rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all p-5 sm:p-6 shadow-md"
          >
            {/* Header: Section & index */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-orange-500/10 text-orange-400 font-mono font-bold text-xs flex items-center justify-center">
                  #{index + 1}
                </span>
                <span className="text-xs font-semibold text-slate-300">
                  {item.section}
                </span>
              </div>
            </div>

            {/* Quoted Snippet */}
            <div className="mb-4 p-3 rounded-lg bg-slate-950 border border-rose-950/60 font-mono text-xs text-rose-300 flex items-start gap-2">
              <span className="text-rose-500 font-bold select-none">"</span>
              <span className="leading-relaxed">{item.quotedSnippet}</span>
              <span className="text-rose-500 font-bold select-none">"</span>
            </div>

            {/* Roast Commentary */}
            <div className="mb-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-orange-400 uppercase tracking-wider mb-1.5">
                <Flame className="w-3.5 h-3.5" />
                <span>The Roast:</span>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed font-sans pl-1">
                {item.theRoast}
              </p>
            </div>

            {/* Why Recruiter Cares + How to Fix Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
              <div className="p-3.5 rounded-lg bg-slate-950/70 border border-slate-800">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-400 mb-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Why a Recruiter Rejects This:</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.whyRecruiterCares}
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-950/70 border border-slate-800">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Practical Solution:</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.howToFix}
                </p>
              </div>
            </div>

            {/* Stronger Example Box */}
            <div className="p-3.5 rounded-lg bg-emerald-950/20 border border-emerald-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5" /> Stronger Rewritten Example:
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyExample(item.strongerExample, index)}
                  className="flex items-center gap-1 text-[11px] font-medium text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                >
                  {copiedIndex === index ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-100 font-medium font-sans leading-relaxed">
                {item.strongerExample}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
