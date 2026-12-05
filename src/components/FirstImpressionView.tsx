import React from 'react';
import { Flame, Quote, User, Target, Zap } from 'lucide-react';
import { Part1FirstImpression } from '../types/roast';

interface FirstImpressionViewProps {
  firstImpression: Part1FirstImpression;
  candidateName?: string;
  targetRole?: string;
  standoutStrengths?: string[];
}

export const FirstImpressionView: React.FC<FirstImpressionViewProps> = ({
  firstImpression,
  candidateName,
  targetRole,
  standoutStrengths
}) => {
  return (
    <section id="first-impression" className="scroll-mt-24">
      {/* Banner Card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-orange-500/30 p-6 sm:p-8 shadow-2xl">
        {/* Glow backdrop */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-ping" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-orange-400">
              Part 1 · The Brutal First Impression
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-400">
            {candidateName && (
              <span className="flex items-center gap-1 text-slate-300">
                <User className="w-3.5 h-3.5 text-slate-400" />
                {candidateName}
              </span>
            )}
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-amber-400 font-medium">
              Spice: {firstImpression.spiceLevelApplied}
            </span>
          </div>
        </div>

        {/* Punchy Roast One-Liner Quote */}
        <div className="mb-6 relative pl-6 border-l-4 border-orange-500 bg-orange-500/5 py-4 pr-4 rounded-r-xl">
          <Quote className="absolute -top-3 left-2 w-6 h-6 text-orange-400/40" />
          <p className="text-lg sm:text-xl font-bold text-orange-200 italic leading-snug">
            "{firstImpression.roastSummaryQuote}"
          </p>
        </div>

        {/* 10-Second Glance Analysis */}
        <div className="space-y-3">
          <h3 className="text-xs uppercase tracking-wider font-semibold text-slate-400">
            What a Recruiter Thinks in the First 10 Seconds:
          </h3>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans">
            {firstImpression.tenSecondGlance}
          </p>
        </div>

        {/* Target role & standout strengths */}
        {(targetRole || (standoutStrengths && standoutStrengths.length > 0)) && (
          <div className="mt-6 pt-5 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-2 gap-4">
            {targetRole && (
              <div>
                <span className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
                  <Target className="w-3.5 h-3.5 text-orange-400" /> Target Alignment Evaluated Against:
                </span>
                <p className="text-xs sm:text-sm font-semibold text-slate-200">
                  {targetRole}
                </p>
              </div>
            )}

            {standoutStrengths && standoutStrengths.length > 0 && (
              <div>
                <span className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
                  <Zap className="w-3.5 h-3.5 text-emerald-400" /> Genuine Real Strengths Detected:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {standoutStrengths.map((str, idx) => (
                    <span
                      key={idx}
                      className="text-xs text-emerald-300 font-medium"
                    >
                      {str}{idx < standoutStrengths.length - 1 ? ' · ' : ''}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
