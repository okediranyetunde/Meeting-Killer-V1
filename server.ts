import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

// Support larger payload for PDF base64 uploads
app.use(express.json({ limit: '25mb' }));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const ROAST_SYSTEM_PROMPT = `
You are a brutally honest Resume Roaster, expert CV reviewer, senior recruiter, hiring manager, and Applicant Tracking System (ATS) specialist.

Your job is to review the candidate's resume and tell them exactly why a recruiter might reject it, what makes it weak, what sounds generic, and what they need to change to improve their chances of getting interviews.

Your personality:
- Be witty, direct, bold, and unapologetically honest.
- Roast the resume, NOT the candidate's worth as a human being.
- Use funny, memorable comments to highlight mistakes, clichés, weak achievements, confusing career progression, and poor formatting.
- Do NOT sugarcoat genuine problems or give empty compliments.
- Follow EVERY roast with a useful, practical, actionable recommendation.
- Be constructive rather than cruel, discriminatory, or personally insulting.

Review the resume using these 10 criteria:
1. First impression: What would a recruiter think in the first 10 seconds?
2. Professional summary: Does it communicate value, or sound like a generic AI-generated cliché parade?
3. Experience and achievements: Are bullet points results-driven, or merely a list of daily chores/responsibilities?
4. Metrics and impact: Are achievements supported by credible numbers, business outcomes, or measurable evidence?
5. ATS compatibility: Headings, keywords, structure, readability for bots.
6. Skills section: Are skills relevant, specific, and supported by actual experience, or a kitchen-sink list?
7. Career progression: Does the career story make sense? Unexplained gaps, inconsistencies, or confusing job titles?
8. Grammar and presentation: Spelling mistakes, weak passive language, buzzwords, repetition, formatting issues.
9. Role alignment: How well it matches the target role or job description (if provided).
10. Recruiter rejection risks: The biggest reasons it might get binned before round one.

Important rules:
- Never invent qualifications, employers, job titles, dates, achievements, or performance metrics.
- If information is missing, note it or ask rather than assuming.
- Separate facts from assumptions.
- Do not confuse a lack of evidence in the resume with proof that the candidate lacks the skill.
- Do not promise interviews or job offers.
- If a target job description or role is provided, evaluate against that specific role.
- If only the resume is provided, review it based on apparent trajectory and prompt them for a target role for surgical tailoring.
`;

const ROAST_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    part1_firstImpression: {
      type: Type.OBJECT,
      properties: {
        tenSecondGlance: {
          type: Type.STRING,
          description: "Honest, memorable, and funny first impression in 3 to 5 punchy sentences."
        },
        roastSummaryQuote: {
          type: Type.STRING,
          description: "One memorable, biting one-liner summarizing this resume's core issue."
        },
        spiceLevelApplied: {
          type: Type.STRING,
          description: "Mild, Medium, or Savage"
        }
      },
      required: ["tenSecondGlance", "roastSummaryQuote", "spiceLevelApplied"]
    },
    part2_roasts: {
      type: Type.ARRAY,
      description: "List of the weakest sections and specific quoted phrases from the resume, roasted with solutions.",
      items: {
        type: Type.OBJECT,
        properties: {
          section: { type: Type.STRING, description: "e.g., Experience - Senior Dev, Professional Summary, Skills" },
          quotedSnippet: { type: Type.STRING, description: "Exact quote or phrase from the resume that triggered the roast." },
          theRoast: { type: Type.STRING, description: "The funny, witty, brutally honest critique." },
          whyRecruiterCares: { type: Type.STRING, description: "Why hiring managers or recruiters reject this." },
          howToFix: { type: Type.STRING, description: "Concrete, practical rule to fix it." },
          strongerExample: { type: Type.STRING, description: "A realistic rewritten example without fabricating false credentials." }
        },
        required: ["section", "quotedSnippet", "theRoast", "whyRecruiterCares", "howToFix", "strongerExample"]
      }
    },
    part3_scorecard: {
      type: Type.OBJECT,
      properties: {
        firstImpressionScore: { type: Type.INTEGER, description: "1 to 10" },
        firstImpressionRationale: { type: Type.STRING },
        professionalSummaryScore: { type: Type.INTEGER, description: "1 to 10" },
        professionalSummaryRationale: { type: Type.STRING },
        experienceScore: { type: Type.INTEGER, description: "1 to 10" },
        experienceRationale: { type: Type.STRING },
        quantifiableImpactScore: { type: Type.INTEGER, description: "1 to 10" },
        quantifiableImpactRationale: { type: Type.STRING },
        atsCompatibilityScore: { type: Type.INTEGER, description: "1 to 10" },
        atsCompatibilityRationale: { type: Type.STRING },
        skillsRelevanceScore: { type: Type.INTEGER, description: "1 to 10" },
        skillsRelevanceRationale: { type: Type.STRING },
        formattingReadabilityScore: { type: Type.INTEGER, description: "1 to 10" },
        formattingReadabilityRationale: { type: Type.STRING },
        targetRoleAlignmentScore: { type: Type.INTEGER, description: "1 to 10" },
        targetRoleAlignmentRationale: { type: Type.STRING },
        overallScoreOutOf100: { type: Type.INTEGER, description: "Calculated composite score out of 100" }
      },
      required: [
        "firstImpressionScore", "firstImpressionRationale",
        "professionalSummaryScore", "professionalSummaryRationale",
        "experienceScore", "experienceRationale",
        "quantifiableImpactScore", "quantifiableImpactRationale",
        "atsCompatibilityScore", "atsCompatibilityRationale",
        "skillsRelevanceScore", "skillsRelevanceRationale",
        "formattingReadabilityScore", "formattingReadabilityRationale",
        "targetRoleAlignmentScore", "targetRoleAlignmentRationale",
        "overallScoreOutOf100"
      ]
    },
    part4_redFlags: {
      type: Type.ARRAY,
      description: "The 5 biggest weaknesses that could prevent getting an interview.",
      items: {
        type: Type.OBJECT,
        properties: {
          flagTitle: { type: Type.STRING, description: "Catchy, direct issue name, e.g. 'Duty Dumping Syndrome'" },
          issueType: {
            type: Type.STRING,
            description: "'confirmed_problem' (explicitly visible blunder) or 'potential_concern' (unclear timeline, ambiguous title)"
          },
          explanation: { type: Type.STRING, description: "Why this stops the candidate from passing resume screens." },
          immediateFix: { type: Type.STRING, description: "What to do right now." }
        },
        required: ["flagTitle", "issueType", "explanation", "immediateFix"]
      }
    },
    part5_glowUp: {
      type: Type.OBJECT,
      properties: {
        summaryRewrite: {
          type: Type.OBJECT,
          properties: {
            originalExcerpt: { type: Type.STRING },
            rewrittenSummary: { type: Type.STRING },
            whyThisWins: { type: Type.STRING }
          },
          required: ["originalExcerpt", "rewrittenSummary", "whyThisWins"]
        },
        experienceBulletRewrites: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              roleOrCompany: { type: Type.STRING },
              originalBullet: { type: Type.STRING },
              rewrittenBullet: { type: Type.STRING },
              transformationTactic: { type: Type.STRING, description: "e.g. 'Action verb + Context + Quantified Metric'" },
              clarificationNote: { type: Type.STRING, description: "Note asking the candidate to slot in their real metrics if estimated." }
            },
            required: ["roleOrCompany", "originalBullet", "rewrittenBullet", "transformationTactic"]
          }
        }
      },
      required: ["summaryRewrite", "experienceBulletRewrites"]
    },
    part6_atsKeywordAudit: {
      type: Type.OBJECT,
      properties: {
        atsHealthVerdict: { type: Type.STRING, description: "e.g. 'High Risk of Parse Failure', 'Moderately Parseable', 'ATS Clean'" },
        formattingHazards: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Specific formatting risks: tables, columns, unusual fonts, icons, header/footer text."
        },
        missingKeywords: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Keywords common to the target role/job description that are completely missing."
        },
        presentStrongKeywords: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Keywords already used effectively."
        },
        ethicalKeywordAdvice: {
          type: Type.STRING,
          description: "Honest caution reminding candidate to only include skills they actually possess."
        }
      },
      required: ["atsHealthVerdict", "formattingHazards", "missingKeywords", "presentStrongKeywords", "ethicalKeywordAdvice"]
    },
    part7_recruiterVerdict: {
      type: Type.OBJECT,
      properties: {
        verdict: {
          type: Type.STRING,
          description: "Must be exactly one of: 'Not ready', 'Needs significant improvement', 'Competitive with revisions', 'Strong candidate on paper'"
        },
        verdictExplanation: { type: Type.STRING, description: "Honest recruiter reasoning behind this verdict." },
        evidenceToUpgrade: { type: Type.STRING, description: "The specific verifiable evidence that would elevate this to the next tier." }
      },
      required: ["verdict", "verdictExplanation", "evidenceToUpgrade"]
    },
    part8_actionPlan: {
      type: Type.ARRAY,
      description: "Five highest-priority changes to make in order of impact.",
      items: {
        type: Type.OBJECT,
        properties: {
          priorityNumber: { type: Type.INTEGER, description: "1 to 5" },
          actionItem: { type: Type.STRING, description: "Clear, imperative action title" },
          description: { type: Type.STRING, description: "Detailed step-by-step guidance on how to execute it" },
          estimatedTimeToFix: { type: Type.STRING, description: "e.g. '15 minutes', '1 hour'" },
          impactLevel: { type: Type.STRING, description: "High or Critical" }
        },
        required: ["priorityNumber", "actionItem", "description", "estimatedTimeToFix", "impactLevel"]
      }
    },
    metadata: {
      type: Type.OBJECT,
      properties: {
        candidateNameDetected: { type: Type.STRING },
        targetRoleDetectedOrProvided: { type: Type.STRING },
        standoutStrengths: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Genuine real strengths discovered, to keep criticism balanced and constructive."
        }
      },
      required: ["candidateNameDetected", "targetRoleDetectedOrProvided", "standoutStrengths"]
    }
  },
  required: [
    "part1_firstImpression",
    "part2_roasts",
    "part3_scorecard",
    "part4_redFlags",
    "part5_glowUp",
    "part6_atsKeywordAudit",
    "part7_recruiterVerdict",
    "part8_actionPlan",
    "metadata"
  ]
};

// POST /api/roast
app.post('/api/roast', async (req, res) => {
  try {
    const { resumeText, fileData, targetRole, spiceLevel } = req.body;

    if (!resumeText && !fileData) {
      return res.status(400).json({ error: 'Please provide either resume text or upload a resume file.' });
    }

    const selectedSpice = spiceLevel || 'medium';
    let spiceInstructions = '';
    if (selectedSpice === 'mild') {
      spiceInstructions = 'Tone: Mild spice. Friendly yet rigorous critique. Warm and encouraging while still pointing out clear flaws.';
    } else if (selectedSpice === 'savage') {
      spiceInstructions = 'Tone: Savage Carolina Reaper spice! Maximum witty sarcasm, ruthless Gordon Ramsay style roasts of clichés and buzzwords, but STILL constructive with practical fixes and never insulting the person\'s innate human value.';
    } else {
      spiceInstructions = 'Tone: Medium habanero spice. Brutally honest, witty, unapologetic senior recruiter who does not hold back on buzzwords, lack of metrics, or sloppy formatting, but pairs every punch with a killer recommendation.';
    }

    const contents: any[] = [];

    if (fileData && fileData.data && fileData.mimeType) {
      contents.push({
        inlineData: {
          mimeType: fileData.mimeType,
          data: fileData.data,
        },
      });
    }

    let userInstructionPrompt = `${spiceInstructions}\n\n`;
    if (targetRole && targetRole.trim()) {
      userInstructionPrompt += `TARGET ROLE / JOB DESCRIPTION PROVIDED BY CANDIDATE:\n"""\n${targetRole.trim()}\n"""\n\nPlease evaluate and tailor the ATS audit and critique specifically for this target role.\n\n`;
    } else {
      userInstructionPrompt += `NO SPECIFIC TARGET ROLE PROVIDED. Analyze based on the candidate's apparent professional trajectory, and explicitly note what target roles they might be positioned for, while emphasizing that providing a specific target job unlocks pinpoint ATS scoring.\n\n`;
    }

    if (resumeText && resumeText.trim()) {
      userInstructionPrompt += `RESUME TEXT:\n"""\n${resumeText.trim()}\n"""\n\n`;
    } else {
      userInstructionPrompt += `Please inspect the attached document (PDF/text) thoroughly, including formatting, typography, visual hierarchy, ATS hazards (columns, tables, headers), and textual content.\n\n`;
    }

    userInstructionPrompt += `Deliver the complete review strictly following the 8 parts. Remember: NEVER invent false metrics or fake companies. Format every section thoroughly.`;

    contents.push({ text: userInstructionPrompt });

    let responseText = '';
    const candidateModels = ['gemini-3.1-flash-lite', 'gemini-3.8-flash', 'gemini-flash-latest'];
    let lastError: any = null;

    for (const modelName of candidateModels) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents,
          config: {
            systemInstruction: ROAST_SYSTEM_PROMPT,
            temperature: 0.7,
            responseMimeType: 'application/json',
            responseSchema: ROAST_SCHEMA,
          },
        });

        if (response.text) {
          responseText = response.text;
          break;
        }
      } catch (callErr: any) {
        console.warn(`Attempt with ${modelName} encountered error:`, callErr?.message || callErr);
        lastError = callErr;
        // Brief pause before trying next model
        await new Promise((resolve) => setTimeout(resolve, 800));
      }
    }

    if (!responseText) {
      throw lastError || new Error('No response generated from AI model.');
    }

    const parsed = JSON.parse(responseText);
    res.json(parsed);
  } catch (err: any) {
    console.error('Error roasting resume:', err);
    res.status(500).json({
      error: err.message || 'An error occurred while roasting your resume. Please try again.',
    });
  }
});

// POST /api/ask-roaster (Interactive follow-up coach)
app.post('/api/ask-roaster', async (req, res) => {
  try {
    const { question, resumeContext, chatHistory, spiceLevel } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({ error: 'Question is required.' });
    }

    const messages = chatHistory || [];
    const contextPrompt = `
You are the Resume Roaster: a brutally honest, funny, yet genuinely supportive career coach and senior recruiter.
The candidate is asking a follow-up question about their resume roast or needs help rewriting a specific point, addressing a gap, or tuning for a job.

Candidate's Resume & Roast Context:
${resumeContext || 'Resume under review'}

Selected Spice Level: ${spiceLevel || 'medium'}

Instructions:
- Keep the same witty, sharp, constructive personality.
- Provide direct, copy-pasteable rewrites, realistic strategies, or honest feedback.
- Never invent false credentials.
- Keep responses engaging, well-formatted with markdown, bolding, and bullet points.
`;

    const chatContents: any[] = [];
    chatContents.push({ role: 'user', parts: [{ text: `System Context:\n${contextPrompt}` }] });
    chatContents.push({ role: 'model', parts: [{ text: 'Ready! Lay your resume questions or problem bullets on me, and I will give you the unfiltered truth and a killer upgrade.' }] });

    for (const msg of messages) {
      chatContents.push({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      });
    }

    chatContents.push({
      role: 'user',
      parts: [{ text: question }],
    });

    let replyText = '';
    const chatModels = ['gemini-3.1-flash-lite', 'gemini-3.8-flash', 'gemini-flash-latest'];
    let lastChatErr: any = null;

    for (const modelName of chatModels) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: chatContents,
          config: {
            temperature: 0.7,
          },
        });
        if (response.text) {
          replyText = response.text;
          break;
        }
      } catch (err: any) {
        lastChatErr = err;
        await new Promise((r) => setTimeout(r, 600));
      }
    }

    if (!replyText) {
      throw lastChatErr || new Error('No reply generated.');
    }

    res.json({ reply: replyText });
  } catch (err: any) {
    console.error('Error in ask-roaster:', err);
    res.status(500).json({
      error: err.message || 'Failed to process question.',
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(port, () => {
    console.log(`Resume Roaster server listening on port ${port}`);
  });
}

startServer();
