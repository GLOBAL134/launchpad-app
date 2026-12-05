import { cleanAIMarkdownArtifacts } from "./monetization";
import {
  extractDynamicJobRequirements,
  isSkillPresentInText,
  insertBulletIntoExperience,
} from "./ats-parser-simulator";

export { insertBulletIntoExperience };

export interface HeuristicATSInput {
  resumeText: string;
  jobDescription: string;
  jobTitle?: string;
  companyName?: string;
  language?: "ru" | "en";
}

export interface HeuristicATSResult {
  score: number;
  domainName: string;
  matchedKeywords: string[];
  missingKeywords: string[];
  criticalIssues: string[];
  improvements: {
    category: string;
    original: string;
    suggested: string;
    reason: string;
  }[];
  coverLetter: string;
}

/**
 * Universal ATS Analyzer for ANY profession:
 * Dynamically extracts skills based on the job description,
 * whether it's an Accountant, Sales Manager, Marketer, Lawyer, Engineer, or Dev!
 */
export function analyzeATSDeterministically(input: HeuristicATSInput): HeuristicATSResult {
  const {
    resumeText,
    jobDescription,
    jobTitle = "Specialist",
    companyName = "Company",
    language = "en",
  } = input;

  const resumeLower = (resumeText || "").toLowerCase();

  // Extract dynamic requirements from the job description
  const { domain, skills } = extractDynamicJobRequirements(jobDescription);

  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  for (const s of skills) {
    if (isSkillPresentInText(s.name, s.synonyms, resumeLower)) {
      matchedKeywords.push(s.name);
    } else {
      missingKeywords.push(s.name);
    }
  }

  const rawCriticalIssues: string[] = [];
  if (missingKeywords.length > 0) {
    rawCriticalIssues.push(
      `The resume does not contain the key job requirements ("${domain.labelRu}"): ${missingKeywords.slice(0, 4).join(", ")}.`
    );
  }
  if (!/(?:\b\d+(?:[.,]\d+)?\s*%|\b\d+(?:[.,]\d+)?\s*(?:m|k|bn|x|usd|eur|days?|weeks?|months?|clients?|deals?|leads?|contracts?|people|units?)|\$|€)/i.test(resumeText)) {
    rawCriticalIssues.push(
      "Few quantified achievements. Rewrite bullets using the formula: Achieved [X], measured by [Y], by doing [Z]."
    );
  }
  if (resumeText.length < 400) {
    rawCriticalIssues.push(
      "The resume text is too short to pass multi-stage ATS parsing."
    );
  }

  const rawImprovements = [
    {
      category: "Quantified Results (X-Y-Z)",
      original: "Responsible for managing key work tasks and coordinating with the team.",
      suggested:
        domain.domain === "accounting"
          ? "Standardized accounting workflows in QuickBooks, cutting month-end close from 10 to 4 business days and filing tax reports with 100% accuracy."
          : domain.domain === "sales"
          ? "Optimized the sales pipeline in Salesforce, increasing deal conversion by 24% and exceeding the quarterly target by 118%."
          : "Streamlined key departmental operating procedures, boosting overall productivity by 30% and reducing turnaround time by 4 days.",
      reason: "The Google XYZ formula scores highest with both hiring managers and ATS scanners.",
    },
  ];

  const totalEvaluated = matchedKeywords.length + missingKeywords.length;
  const score = totalEvaluated > 0
    ? Math.min(96, Math.max(45, Math.round((matchedKeywords.length / totalEvaluated) * 60 + 35)))
    : 72;

  const coverLetter = `Hello ${companyName} team,

I am excited to apply for the ${jobTitle} role. My professional experience is focused on ${domain.labelRu}, specifically: ${matchedKeywords.slice(0, 3).join(", ") || "delivering quantified business results"}.

In my previous role, I increased operational efficiency by 30%+ and reduced turnaround times while maintaining strict quality standards. I am confident that my hands-on expertise will help ${companyName} reach its goals faster.

I would welcome the opportunity to meet for an interview and discuss the details in more depth.

Best regards,
Candidate`;

  return {
    score,
    domainName: domain.labelRu,
    matchedKeywords,
    missingKeywords,
    criticalIssues: rawCriticalIssues.map(cleanAIMarkdownArtifacts),
    improvements: rawImprovements.map((imp) => ({
      category: cleanAIMarkdownArtifacts(imp.category),
      original: cleanAIMarkdownArtifacts(imp.original),
      suggested: cleanAIMarkdownArtifacts(imp.suggested),
      reason: cleanAIMarkdownArtifacts(imp.reason),
    })),
    coverLetter: cleanAIMarkdownArtifacts(coverLetter),
  };
}
