import { RoastResult } from '../types/roast';

export function getScoreColor(score: number): { text: string; bg: string; border: string; bar: string } {
  if (score >= 8) {
    return {
      text: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/30',
      bar: 'bg-emerald-500'
    };
  }
  if (score >= 6) {
    return {
      text: 'text-amber-400',
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/30',
      bar: 'bg-amber-500'
    };
  }
  return {
    text: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/30',
    bar: 'bg-rose-500'
  };
}

export function getVerdictBadge(verdict: string): { label: string; bg: string; text: string; border: string } {
  switch (verdict) {
    case 'Strong candidate on paper':
      return {
        label: 'Strong Candidate on Paper',
        bg: 'bg-emerald-950/60',
        text: 'text-emerald-300',
        border: 'border-emerald-500/50'
      };
    case 'Competitive with revisions':
      return {
        label: 'Competitive with Revisions',
        bg: 'bg-amber-950/60',
        text: 'text-amber-300',
        border: 'border-amber-500/50'
      };
    case 'Needs significant improvement':
      return {
        label: 'Needs Significant Improvement',
        bg: 'bg-orange-950/60',
        text: 'text-orange-300',
        border: 'border-orange-500/50'
      };
    case 'Not ready':
    default:
      return {
        label: 'Not Ready for Prime Time',
        bg: 'bg-rose-950/60',
        text: 'text-rose-300',
        border: 'border-rose-500/50'
      };
  }
}

export function exportRoastToMarkdown(result: RoastResult): string {
  const {
    part1_firstImpression,
    part2_roasts,
    part3_scorecard,
    part4_redFlags,
    part5_glowUp,
    part6_atsKeywordAudit,
    part7_recruiterVerdict,
    part8_actionPlan,
    metadata
  } = result;

  return `# The Resume Roaster Review 🔥
**Candidate:** ${metadata.candidateNameDetected || 'Anonymous'}
**Target Role:** ${metadata.targetRoleDetectedOrProvided || 'General Review'}
**Overall Score:** ${part3_scorecard.overallScoreOutOf100}/100
**Recruiter Verdict:** ${part7_recruiterVerdict.verdict}

---

## Part 1: The Brutal First Impression
> "${part1_firstImpression.roastSummaryQuote}"

${part1_firstImpression.tenSecondGlance}

---

## Part 2: Resume Roast & Critical Breakdown
${part2_roasts
  .map(
    (r, i) => `### ${i + 1}. ${r.section}
**Quoted Phrase:** \`${r.quotedSnippet}\`
**The Roast:** ${r.theRoast}
**Why Recruiters Care:** ${r.whyRecruiterCares}
**How to Fix:** ${r.howToFix}
**Stronger Example:** ${r.strongerExample}
`
  )
  .join('\n')}

---

## Part 3: Resume Scorecard
- First Impression: ${part3_scorecard.firstImpressionScore}/10 (${part3_scorecard.firstImpressionRationale})
- Professional Summary: ${part3_scorecard.professionalSummaryScore}/10 (${part3_scorecard.professionalSummaryRationale})
- Experience & Achievements: ${part3_scorecard.experienceScore}/10 (${part3_scorecard.experienceRationale})
- Quantifiable Impact: ${part3_scorecard.quantifiableImpactScore}/10 (${part3_scorecard.quantifiableImpactRationale})
- ATS Compatibility: ${part3_scorecard.atsCompatibilityScore}/10 (${part3_scorecard.atsCompatibilityRationale})
- Skills Relevance: ${part3_scorecard.skillsRelevanceScore}/10 (${part3_scorecard.skillsRelevanceRationale})
- Formatting & Readability: ${part3_scorecard.formattingReadabilityScore}/10 (${part3_scorecard.formattingReadabilityRationale})
- Target-Role Alignment: ${part3_scorecard.targetRoleAlignmentScore}/10 (${part3_scorecard.targetRoleAlignmentRationale})

---

## Part 4: The 5 Biggest Red Flags
${part4_redFlags
  .map(
    (rf, i) => `### ${i + 1}. [${rf.issueType === 'confirmed_problem' ? 'CONFIRMED' : 'POTENTIAL'}] ${rf.flagTitle}
${rf.explanation}
**Immediate Fix:** ${rf.immediateFix}
`
  )
  .join('\n')}

---

## Part 5: The Glow-Up Rewrites

### Professional Summary Rewrite:
**Original:**
${part5_glowUp.summaryRewrite.originalExcerpt}

**Rewritten:**
${part5_glowUp.summaryRewrite.rewrittenSummary}

**Why This Wins:** ${part5_glowUp.summaryRewrite.whyThisWins}

### Experience Bullets Rewrites:
${part5_glowUp.experienceBulletRewrites
  .map(
    (b, i) => `#### Rewrite ${i + 1} (${b.roleOrCompany})
- **Original:** ${b.originalBullet}
- **Rewritten:** ${b.rewrittenBullet}
- **Strategy:** ${b.transformationTactic}
${b.clarificationNote ? `- **Note:** ${b.clarificationNote}` : ''}
`
  )
  .join('\n')}

---

## Part 6: ATS & Keyword Audit
**ATS Health Status:** ${part6_atsKeywordAudit.atsHealthVerdict}

**Formatting Hazards:**
${part6_atsKeywordAudit.formattingHazards.map((h) => `- ${h}`).join('\n')}

**Missing Keywords:**
${part6_atsKeywordAudit.missingKeywords.map((k) => `- ${k}`).join('\n')}

**Strong Keywords Present:**
${part6_atsKeywordAudit.presentStrongKeywords.map((k) => `- ${k}`).join('\n')}

**Ethical Keyword Guidance:**
${part6_atsKeywordAudit.ethicalKeywordAdvice}

---

## Part 7: Recruiter Verdict
**Verdict:** ${part7_recruiterVerdict.verdict}
${part7_recruiterVerdict.verdictExplanation}

**Evidence Needed to Upgrade:**
${part7_recruiterVerdict.evidenceToUpgrade}

---

## Part 8: Action Plan (Top 5 Priorities)
${part8_actionPlan
  .map(
    (a) => `${a.priorityNumber}. **${a.actionItem}** [Impact: ${a.impactLevel} | Est: ${a.estimatedTimeToFix}]
   ${a.description}`
  )
  .join('\n\n')}

---
*Generated by The Resume Roaster 🔥*
`;
}
