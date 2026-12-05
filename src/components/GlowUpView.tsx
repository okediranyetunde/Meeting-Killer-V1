import React, { useState } from 'react';
import { Sparkles, Copy, Check, ArrowRight, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Part5GlowUp } from '../types/roast';

interface GlowUpViewProps {
  glowUp: Part5GlowUp;
}

export const GlowUpView: React.FC<GlowUpViewProps> = ({ glowUp }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyAll = () => {
    let fullText = `=== PROFESSIONAL SUMMARY ===\n${glowUp.summaryRewrite.rewrittenSummary}\n\n=== REWRITTEN BULLET POINTS ===\n`;
    glowUp.experienceBulletRewrites.forEach((b, i) => {
      fullText += `[${b.roleOrCompany}]\n• ${b.rewrittenBullet}\n\n`;
    });

    navigator.clipboard.writeText(fullText);
    setCopiedId('all');

    // Fire celebratory confetti!
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.7 }
    });

    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <section id="glow-up" className="scroll-mt-24 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Part 5: The Glow-Up
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Professional, achievement-oriented rewrites of your summary and weakest bullets.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyAll}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-emerald-300 bg-emerald-950/40 hover:bg-emerald-900/60 border border-emerald-500/40 transition-all cursor-pointer shadow-sm active:scale-95"
        >
          {copiedId === 'all' ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Copied All Rewrites! 🎉</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-emerald-400" />
              <span>Copy All Rewrites</span>
            </>
          )}
        </button>
      </div>

      {/* 1. Summary Glow-Up */}
      <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-lg">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
            1. Professional Summary Glow-Up
          </span>
          <button
            type="button"
            onClick={() => handleCopy(glowUp.summaryRewrite.rewrittenSummary, 'summary')}
            className="flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 px-2.5 py-1 rounded-md transition-colors cursor-pointer"
          >
            {copiedId === 'summary' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Summary</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          {/* Before */}
          <div className="p-4 rounded-xl bg-slate-950 border border-rose-950/50">
            <span className="text-[11px] font-mono font-semibold text-rose-400 uppercase tracking-wider block mb-2">
              Before (What recruiters saw)
            </span>
            <p className="text-xs sm:text-sm text-slate-400 italic leading-relaxed">
              "{glowUp.summaryRewrite.originalExcerpt}"
            </p>
          </div>

          {/* After */}
          <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30">
            <span className="text-[11px] font-mono font-semibold text-emerald-400 uppercase tracking-wider block mb-2">
              After (High-Impact Pitch)
            </span>
            <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed">
              {glowUp.summaryRewrite.rewrittenSummary}
            </p>
          </div>
        </div>

        {/* Why this wins */}
        <div className="pt-3 border-t border-slate-800/80 flex items-start gap-2 text-xs">
          <span className="font-semibold text-emerald-400 whitespace-nowrap">Why this wins:</span>
          <span className="text-slate-300 leading-relaxed">{glowUp.summaryRewrite.whyThisWins}</span>
        </div>
      </div>

      {/* 2. Experience Bullets Glow-Up */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
          2. Weakest Experience Bullets Rebuilt
        </h3>

        {glowUp.experienceBulletRewrites.map((bullet, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-slate-900 border border-slate-800 p-5 hover:border-slate-700 transition-all"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/70 pb-3 mb-3">
              <span className="text-xs font-semibold text-slate-300">
                {bullet.roleOrCompany}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(bullet.rewrittenBullet, `bullet-${idx}`)}
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white bg-slate-800/70 px-2 py-1 rounded transition-colors cursor-pointer"
              >
                {copiedId === `bullet-${idx}` ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy Bullet</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
              {/* Original chore */}
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">Original chore list:</span>
                <p className="text-xs text-slate-400 line-through decoration-rose-500/50 leading-relaxed">
                  {bullet.originalBullet}
                </p>
              </div>

              {/* Rewritten impact */}
              <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/30">
                <span className="text-[10px] font-mono text-emerald-400 uppercase block mb-1">Achievement rewritten:</span>
                <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed">
                  • {bullet.rewrittenBullet}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 pt-2 border-t border-slate-800/60">
              <span className="text-emerald-400 font-medium">
                Tactic: {bullet.transformationTactic}
              </span>
              {bullet.clarificationNote && (
                <span className="text-[11px] text-amber-400/90 italic">
                  Note: {bullet.clarificationNote}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
