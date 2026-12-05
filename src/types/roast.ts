export interface Part1FirstImpression {
  tenSecondGlance: string;
  roastSummaryQuote: string;
  spiceLevelApplied: string;
}

export interface Part2RoastItem {
  section: string;
  quotedSnippet: string;
  theRoast: string;
  whyRecruiterCares: string;
  howToFix: string;
  strongerExample: string;
}

export interface Part3Scorecard {
  firstImpressionScore: number;
  firstImpressionRationale: string;
  professionalSummaryScore: number;
  professionalSummaryRationale: string;
  experienceScore: number;
  experienceRationale: string;
  quantifiableImpactScore: number;
  quantifiableImpactRationale: string;
  atsCompatibilityScore: number;
  atsCompatibilityRationale: string;
  skillsRelevanceScore: number;
  skillsRelevanceRationale: string;
  formattingReadabilityScore: number;
  formattingReadabilityRationale: string;
  targetRoleAlignmentScore: number;
  targetRoleAlignmentRationale: string;
  overallScoreOutOf100: number;
}

export interface Part4RedFlag {
  flagTitle: string;
  issueType: 'confirmed_problem' | 'potential_concern';
  explanation: string;
  immediateFix: string;
}

export interface Part5GlowUp {
  summaryRewrite: {
    originalExcerpt: string;
    rewrittenSummary: string;
    whyThisWins: string;
  };
  experienceBulletRewrites: Array<{
    roleOrCompany: string;
    originalBullet: string;
    rewrittenBullet: string;
    transformationTactic: string;
    clarificationNote?: string;
  }>;
}

export interface Part6AtsAudit {
  atsHealthVerdict: string;
  formattingHazards: string[];
  missingKeywords: string[];
  presentStrongKeywords: string[];
  ethicalKeywordAdvice: string;
}

export interface Part7RecruiterVerdict {
  verdict: 'Not ready' | 'Needs significant improvement' | 'Competitive with revisions' | 'Strong candidate on paper';
  verdictExplanation: string;
  evidenceToUpgrade: string;
}

export interface Part8ActionItem {
  priorityNumber: number;
  actionItem: string;
  description: string;
  estimatedTimeToFix: string;
  impactLevel: 'High' | 'Critical';
}

export interface RoastResult {
  part1_firstImpression: Part1FirstImpression;
  part2_roasts: Part2RoastItem[];
  part3_scorecard: Part3Scorecard;
  part4_redFlags: Part4RedFlag[];
  part5_glowUp: Part5GlowUp;
  part6_atsKeywordAudit: Part6AtsAudit;
  part7_recruiterVerdict: Part7RecruiterVerdict;
  part8_actionPlan: Part8ActionItem[];
  metadata: {
    candidateNameDetected: string;
    targetRoleDetectedOrProvided: string;
    standoutStrengths: string[];
  };
}
