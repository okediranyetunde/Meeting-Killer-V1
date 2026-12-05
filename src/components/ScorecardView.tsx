import React from 'react';
import { Gauge, CheckCircle2, AlertCircle } from 'lucide-react';
import { Part3Scorecard } from '../types/roast';
import { getScoreColor } from '../utils/helpers';

interface ScorecardViewProps {
  scorecard: Part3Scorecard;
}

export const ScorecardView: React.FC<ScorecardViewProps> = ({ scorecard }) => {
  const categories = [
    {
      name: 'First Impression',
      score: scorecard.firstImpressionScore,
      rationale: scorecard.firstImpressionRationale,
      description: 'The immediate visual & textual punch in 10 seconds'
    },
    {
      name: 'Professional Summary',
      score: scorecard.professionalSummaryScore,
      rationale: scorecard.professionalSummaryRationale,
      description: 'Value communication vs generic buzzword soup'
    },
    {
      name: 'Experience & Achievements',
      score: scorecard.experienceScore,
      rationale: scorecard.experienceRationale,
      description: 'Outcome-driven narrative vs chore-list duties'
    },
    {
      name: 'Quantifiable Impact',
      score: scorecard.quantifiableImpactScore,
      rationale: scorecard.quantifiableImpactRationale,
      description: 'Metrics, %, $, team scale, and hard evidence'
    },
    {
      name: 'ATS Compatibility',
      score: scorecard.atsCompatibilityScore,
      rationale: scorecard.atsCompatibilityRationale,
      description: 'Clean hierarchy, standard headers, bot parseability'
    },
    {
      name: 'Skills Relevance',
      score: scorecard.skillsRelevanceScore,
      rationale: scorecard.skillsRelevanceRationale,
      description: 'Curated technical alignment vs 50-item kitchen sink'
    },
    {
      name: 'Formatting & Readability',
      score: scorecard.formattingReadabilityScore,
      rationale: scorecard.formattingReadabilityRationale,
      description: 'Visual balance, typography, scan speed for humans'
    },
    {
      name: 'Target-Role Alignment',
      score: scorecard.targetRoleAlignmentScore,
      rationale: scorecard.targetRoleAlignmentRationale,
      description: 'Fit for the targeted job title and seniority level'
    }
  ];

  const overallStyle = getScoreColor(Math.round(scorecard.overallScoreOutOf100 / 10));

  return (
    <section id="scorecard" className="scroll-mt-24 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Gauge className="w-4 h-4 text-orange-500" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Part 3: Resume Scorecard
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Uninflated 1-to-10 ratings across the 8 critical recruiter dimensions.
          </p>
        </div>

        {/* Overall Score Badge */}
        <div className={`px-5 py-3 rounded-xl border ${overallStyle.border} ${overallStyle.bg} flex items-center gap-3`}>
          <div>
            <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Composite Score</p>
            <p className={`text-2xl font-black ${overallStyle.text} leading-none mt-1`}>
              {scorecard.overallScoreOutOf100}<span className="text-xs text-slate-500 font-normal">/100</span>
            </p>
          </div>
        </div>
      </div>

      {/* Grid of categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {categories.map((cat, idx) => {
          const colors = getScoreColor(cat.score);
          return (
            <div
              key={idx}
              className="rounded-xl bg-slate-900 border border-slate-800 p-4 hover:border-slate-700 transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-100">{cat.name}</h3>
                  <p className="text-[11px] text-slate-400">{cat.description}</p>
                </div>
                <div className={`w-9 h-9 rounded-lg border ${colors.border} ${colors.bg} flex items-center justify-center font-bold text-sm ${colors.text}`}>
                  {cat.score}
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden mb-2.5">
                <div
                  className={`h-full ${colors.bar} rounded-full transition-all duration-700`}
                  style={{ width: `${cat.score * 10}%` }}
                />
              </div>

              {/* Qualitative Rationale */}
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                {cat.rationale}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
