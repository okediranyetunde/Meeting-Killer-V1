import React from 'react';
import { Bot, AlertTriangle, CheckCircle2, ShieldCheck, Tag } from 'lucide-react';
import { Part6AtsAudit } from '../types/roast';

interface AtsAuditViewProps {
  atsAudit: Part6AtsAudit;
}

export const AtsAuditView: React.FC<AtsAuditViewProps> = ({ atsAudit }) => {
  return (
    <section id="ats-audit" className="scroll-mt-24 space-y-4">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Bot className="w-4 h-4 text-orange-500" />
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Part 6: ATS & Keyword Audit
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-400">
          Ensure applicant tracking systems and recruiter boolean searches parse your qualifications cleanly.
        </p>
      </div>

      {/* Health Verdict Card */}
      <div className="p-4 sm:p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
            Overall ATS Parse Health:
          </span>
          <span className="text-lg font-bold text-white mt-0.5 block">
            {atsAudit.atsHealthVerdict}
          </span>
        </div>
        <div className="text-xs text-slate-400 max-w-md">
          Applicant Tracking Systems scan standard sections, chronological flow, and exact keyword matches without graphic obstructions.
        </div>
      </div>

      {/* Formatting Hazards */}
      {atsAudit.formattingHazards && atsAudit.formattingHazards.length > 0 && (
        <div className="p-4 sm:p-5 rounded-xl bg-amber-950/20 border border-amber-900/50">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2">
            <AlertTriangle className="w-4 h-4" />
            <span>ATS Layout & Formatting Hazards Detected:</span>
          </div>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {atsAudit.formattingHazards.map((hazard, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">•</span>
                <span>{hazard}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Keywords Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Missing Keywords */}
        <div className="p-4 sm:p-5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="flex items-center gap-2 text-xs font-semibold text-rose-400 uppercase tracking-wider mb-3">
            <Tag className="w-3.5 h-3.5" />
            <span>High-Priority Missing Keywords:</span>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {atsAudit.missingKeywords && atsAudit.missingKeywords.length > 0 ? (
              atsAudit.missingKeywords.map((kw, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-rose-500/10 text-rose-300 border border-rose-500/20"
                >
                  {kw}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-500">No critical missing keywords identified.</span>
            )}
          </div>
          <p className="text-[11px] text-slate-400">
            Integrate these naturally into experience bullet points if you have worked with them.
          </p>
        </div>

        {/* Present Strong Keywords */}
        <div className="p-4 sm:p-5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-3">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Strong Keywords Already Present:</span>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {atsAudit.presentStrongKeywords && atsAudit.presentStrongKeywords.length > 0 ? (
              atsAudit.presentStrongKeywords.map((kw, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                >
                  {kw}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-500">Few industry-specific keywords detected.</span>
            )}
          </div>
          <p className="text-[11px] text-slate-400">
            These terms successfully pass initial automated parsing screens.
          </p>
        </div>
      </div>

      {/* Ethical Keyword Advice */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-400 leading-relaxed">
          <strong className="text-slate-200">Ethical ATS Rule: </strong>
          {atsAudit.ethicalKeywordAdvice}
        </div>
      </div>
    </section>
  );
};
