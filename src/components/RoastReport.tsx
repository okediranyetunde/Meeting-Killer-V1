import React, { useState } from 'react';
import {
  Flame,
  FileDown,
  Printer,
  Copy,
  Check,
  MessageSquare,
  Sparkles,
  Gauge,
  AlertOctagon,
  Bot,
  Award,
  CheckSquare,
  ChevronRight
} from 'lucide-react';
import { RoastResult } from '../types/roast';
import { exportRoastToMarkdown } from '../utils/helpers';
import { FirstImpressionView } from './FirstImpressionView';
import { RoastBreakdown } from './RoastBreakdown';
import { ScorecardView } from './ScorecardView';
import { RedFlagsView } from './RedFlagsView';
import { GlowUpView } from './GlowUpView';
import { AtsAuditView } from './AtsAuditView';
import { RecruiterVerdictView } from './RecruiterVerdictView';
import { ActionPlanView } from './ActionPlanView';
import { AskRoasterChat } from './AskRoasterChat';

interface RoastReportProps {
  result: RoastResult;
  rawResumeText?: string;
}

export const RoastReport: React.FC<RoastReportProps> = ({ result, rawResumeText }) => {
  const [activeNav, setActiveNav] = useState('first-impression');
  const [copiedReport, setCopiedReport] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const navItems = [
    { id: 'first-impression', label: '1. First Impression', icon: Flame },
    { id: 'roast-breakdown', label: '2. The Roast', icon: Flame },
    { id: 'scorecard', label: '3. Scorecard', icon: Gauge },
    { id: 'red-flags', label: '4. Red Flags', icon: AlertOctagon },
    { id: 'glow-up', label: '5. The Glow-Up', icon: Sparkles },
    { id: 'ats-audit', label: '6. ATS Audit', icon: Bot },
    { id: 'recruiter-verdict', label: '7. Verdict', icon: Award },
    { id: 'action-plan', label: '8. Action Plan', icon: CheckSquare }
  ];

  const handleScrollTo = (id: string) => {
    setActiveNav(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyReport = () => {
    const md = exportRoastToMarkdown(result);
    navigator.clipboard.writeText(md);
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 2500);
  };

  const handleDownloadMarkdown = () => {
    const md = exportRoastToMarkdown(result);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Resume-Roast-${result.metadata.candidateNameDetected || 'Review'}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const resumeContextForChat = `
Candidate Name: ${result.metadata.candidateNameDetected}
Target Role: ${result.metadata.targetRoleDetectedOrProvided}
Summary of Strengths: ${result.metadata.standoutStrengths?.join(', ')}
First Impression: ${result.part1_firstImpression.roastSummaryQuote}
Overall Score: ${result.part3_scorecard.overallScoreOutOf100}/100
Verdict: ${result.part7_recruiterVerdict.verdict}
Weakest bullets roasted: ${result.part2_roasts.map((r) => r.quotedSnippet).join(' | ')}
Resume Excerpt: ${rawResumeText ? rawResumeText.slice(0, 800) : 'Supplied as document'}
`;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Action Bar Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 backdrop-blur-md">
        <div>
          <span className="text-xs font-mono text-orange-400 font-semibold uppercase tracking-wider block">
            CV Review Report Generated
          </span>
          <h1 className="text-lg sm:text-xl font-bold text-white">
            {result.metadata.candidateNameDetected || 'Candidate'} · {result.part7_recruiterVerdict.verdict}
          </h1>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyReport}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700/60 transition-colors cursor-pointer"
          >
            {copiedReport ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedReport ? 'Report Copied!' : 'Copy Markdown'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700/60 transition-colors cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Download .MD</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700/60 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / PDF</span>
          </button>

          <button
            type="button"
            onClick={() => setIsChatOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 shadow-md shadow-orange-500/20 transition-all cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Ask Follow-Up</span>
          </button>
        </div>
      </div>

      {/* Sticky Section Tabs Navigation */}
      <div className="sticky top-16 z-30 mb-8 py-2 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 -mx-4 px-4 sm:-mx-6 sm:px-6 overflow-x-auto scrollbar-none flex items-center gap-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleScrollTo(item.id)}
            className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeNav === item.id
                ? 'bg-orange-500 text-white shadow-sm'
                : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* The 8 Parts Stack */}
      <div className="space-y-12">
        {/* Part 1 */}
        <FirstImpressionView
          firstImpression={result.part1_firstImpression}
          candidateName={result.metadata.candidateNameDetected}
          targetRole={result.metadata.targetRoleDetectedOrProvided}
          standoutStrengths={result.metadata.standoutStrengths}
        />

        {/* Part 2 */}
        <RoastBreakdown roasts={result.part2_roasts} />

        {/* Part 3 */}
        <ScorecardView scorecard={result.part3_scorecard} />

        {/* Part 4 */}
        <RedFlagsView redFlags={result.part4_redFlags} />

        {/* Part 5 */}
        <GlowUpView glowUp={result.part5_glowUp} />

        {/* Part 6 */}
        <AtsAuditView atsAudit={result.part6_atsKeywordAudit} />

        {/* Part 7 */}
        <RecruiterVerdictView verdictData={result.part7_recruiterVerdict} />

        {/* Part 8 */}
        <ActionPlanView actionPlan={result.part8_actionPlan} />
      </div>

      {/* Bottom Floating Coach Trigger */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsChatOpen(true)}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-orange-500 to-rose-600 text-white font-bold text-xs shadow-2xl shadow-orange-500/40 hover:scale-105 active:scale-95 transition-all cursor-pointer border border-orange-400/30"
        >
          <Flame className="w-4 h-4 text-white" />
          <span>Need help rewriting a bullet? Ask Roaster</span>
        </button>
      </div>

      {/* Interactive Follow-up Drawer */}
      <AskRoasterChat
        resumeContext={resumeContextForChat}
        spiceLevel={result.part1_firstImpression.spiceLevelApplied}
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />
    </div>
  );
};
