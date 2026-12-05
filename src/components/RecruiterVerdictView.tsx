import React from 'react';
import { Award, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { Part7RecruiterVerdict } from '../types/roast';
import { getVerdictBadge } from '../utils/helpers';

interface RecruiterVerdictViewProps {
  verdictData: Part7RecruiterVerdict;
}

export const RecruiterVerdictView: React.FC<RecruiterVerdictViewProps> = ({ verdictData }) => {
  const badge = getVerdictBadge(verdictData.verdict);

  return (
    <section id="recruiter-verdict" className="scroll-mt-24 space-y-4">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Award className="w-4 h-4 text-orange-500" />
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Part 7: The Recruiter Verdict
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-400">
          The unfiltered executive summary of where you currently stand in a competitive candidate pool.
        </p>
      </div>

      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-xl">
        {/* Big Verdict Stamp */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6 mb-6">
          <div>
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-1">
              Final Candidate Standing:
            </span>
            <div className="inline-block">
              <span
                className={`text-xl sm:text-2xl font-black px-4 py-2 rounded-xl border ${badge.border} ${badge.bg} ${badge.text} tracking-tight inline-flex items-center gap-2`}
              >
                <span>{badge.label}</span>
              </span>
            </div>
          </div>

          <div className="text-xs text-slate-400 sm:text-right max-w-xs">
            Standard 4-tier assessment used by senior tech recruiters and hiring committees.
          </div>
        </div>

        {/* Verdict Explanation */}
        <div className="mb-6 space-y-2">
          <h3 className="text-xs uppercase tracking-wider font-semibold text-slate-400">
            Why You Received This Verdict:
          </h3>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans">
            {verdictData.verdictExplanation}
          </p>
        </div>

        {/* Evidence Needed to Upgrade */}
        <div className="p-4 sm:p-5 rounded-xl bg-slate-950 border border-slate-800/80">
          <div className="flex items-center gap-2 text-xs font-semibold text-orange-400 uppercase tracking-wider mb-2">
            <ArrowUpRight className="w-4 h-4" />
            <span>Exact Evidence Required to Upgrade to the Next Tier:</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {verdictData.evidenceToUpgrade}
          </p>
        </div>
      </div>
    </section>
  );
};
