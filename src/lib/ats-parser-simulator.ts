/**
 * Universal Deterministic ATS Parser Simulator (Standard 55/15/15/15)
 * Adapts to ANY profession & industry:
 * - Sales, Marketing, Accounting, Finance, Legal, HR, Logistics, Medicine, Engineering, IT, Management
 *
 * 55% Hard Skills (Verified Quotes in Work Experience)
 * 15% Quantified Metrics (%, $, k, m, x, time, scale)
 * 15% Soft Skills (Communication, Negotiation, Leadership, Cross-functional)
 * 15% ATS Clean Layout (Single-column Harvard/BigTech AST)
 */

import { cleanAIMarkdownArtifacts } from "./monetization";

export interface LayoutIssue {
  id: string;
  type: "column_collision" | "broken_date" | "bad_character" | "missing_section";
  title: string;
  description: string;
  evidence: string;
  severity: "critical" | "warning";
}

export interface OrphanSkill {
  name: string;
  foundIn: string;
  reason: string;
  penalty: string;
}

export interface VerifiedSkill {
  name: string;
  quote: string;
  points: number;
}

export interface XyzImprovement {
  id: string;
  original: string;
  improved: string;
  weakKeyword: string;
  metricsAdded: string[];
  scoreBoost: number;
}

export interface AtsSimulationResult {
  score: {
    total: number;
    hardSkills: number; // max 55
    metrics: number;    // max 15
    softSkills: number; // max 15
    layout: number;     // max 15
  };
  domainName: string;
  verifiedSkills: VerifiedSkill[];
  orphanSkills: OrphanSkill[];
  missingSkills: string[];
  layoutIssues: LayoutIssue[];
  xyzImprovements: XyzImprovement[];
  rawTextStream: string;
  parsedAstJson: Record<string, unknown>;
}

interface KnownSkillPattern {
  name: string;
  synonyms: string[];
}

interface DomainKnowledge {
  domain: string;
  labelRu: string;
  labelEn: string;
  detectPatterns: string[];
  skills: KnownSkillPattern[];
}

const DOMAIN_KNOWLEDGE_BASE: DomainKnowledge[] = [
  // 1. Education & Teaching
  {
    domain: "education",
    labelRu: "Education & Teaching",
    labelEn: "Education & Teaching",
    detectPatterns: [
      "teacher", "teaching", "educator", "school", "academy", "curriculum", "lesson plan",
      "classroom", "students", "tutoring", "instructional design", "higher education"
    ],
    skills: [
      { name: "Teaching Standards & Curriculum", synonyms: ["curriculum standards", "state standards", "common core", "curriculum design"] },
      { name: "Test Preparation (SAT/ACT/GRE)", synonyms: ["sat", "act", "gre", "test prep", "standardized testing"] },
      { name: "Learning Management Systems (Canvas, Moodle)", synonyms: ["canvas", "moodle", "google classroom", "lms", "blackboard"] },
      { name: "Instructional Methods", synonyms: ["instructional methods", "teaching strategies", "active learning", "differentiated instruction"] },
      { name: "Classroom Management", synonyms: ["classroom management", "student engagement", "parent communication"] },
      { name: "Individualized Instruction", synonyms: ["individualized instruction", "personalized learning", "differentiated learning", "tutoring"] },
    ],
  },

  // 2. Theater & Performing Arts
  {
    domain: "culture",
    labelRu: "Theater & Performing Arts",
    labelEn: "Theater & Performing Arts",
    detectPatterns: [
      "actor", "actress", "theater", "theatre", "film", "stage", "role", "performance", "director",
      "casting", "screenplay", "improv"
    ],
    skills: [
      { name: "Acting & Character Transformation", synonyms: ["acting", "character work", "method acting", "stanislavski"] },
      { name: "Stage Voice & Diction", synonyms: ["stage voice", "diction", "voice training", "voiceover", "dubbing"] },
      { name: "On-Set Performance", synonyms: ["film set", "on-camera", "screen acting", "feature film", "tv series"] },
      { name: "Stage Movement & Physicality", synonyms: ["stage movement", "physical theater", "choreography", "stage combat", "fencing"] },
      { name: "Improvisation", synonyms: ["improv", "improvisation", "scene study", "partner work"] },
    ],
  },

  // 3. Finance & Accounting
  {
    domain: "accounting",
    labelRu: "Finance & Accounting",
    labelEn: "Finance & Accounting",
    detectPatterns: [
      "accountant", "accounting", "bookkeep", "gaap", "ifrs", "tax", "audit", "ledger",
      "payroll", "quickbooks", "accounts payable", "accounts receivable", "cpa"
    ],
    skills: [
      { name: "QuickBooks / NetSuite", synonyms: ["quickbooks", "netsuite", "sage", "xero", "erp accounting"] },
      { name: "GAAP / IFRS", synonyms: ["gaap", "ifrs", "us gaap", "financial reporting standards"] },
      { name: "Tax Filing & Compliance", synonyms: ["tax filing", "tax reporting", "irs", "vat", "sales tax", "corporate tax"] },
      { name: "Accounts Payable & Receivable", synonyms: ["accounts payable", "accounts receivable", "ap", "ar", "invoicing"] },
      { name: "Journal Entries & Reconciliations", synonyms: ["journal entries", "reconciliations", "general ledger", "month-end close"] },
      { name: "Financial Audit", synonyms: ["audit", "internal audit", "external audit", "sox"] },
      { name: "Payroll Processing", synonyms: ["payroll", "adp", "gusto", "compensation"] },
      { name: "Management Reporting", synonyms: ["management reporting", "budgeting", "forecasting", "cash flow", "variance analysis"] },
      { name: "Advanced Excel & Financial Modeling", synonyms: ["excel", "financial modeling", "vlookup", "pivot tables"] },
      { name: "ERP Systems (SAP / Oracle)", synonyms: ["sap", "oracle", "erp", "workday financials"] },
    ],
  },

  // 4. Sales & Commercial
  {
    domain: "sales",
    labelRu: "Sales & Commercial",
    labelEn: "Sales & Commercial",
    detectPatterns: [
      "sales", "b2b", "b2c", "account executive", "business development", "crm", "quota",
      "revenue", "pipeline", "prospect", "closing", "amocrm", "salesforce", "hubspot"
    ],
    skills: [
      { name: "B2B Sales", synonyms: ["b2b", "b2b sales", "enterprise sales", "corporate sales"] },
      { name: "Salesforce / HubSpot CRM", synonyms: ["salesforce", "hubspot", "pipedrive", "crm"] },
      { name: "Quota Attainment (KPI)", synonyms: ["quota", "sales target", "kpi", "attainment", "overachievement"] },
      { name: "C-Level Negotiations", synonyms: ["c-level", "executive negotiations", "business negotiations", "stakeholder negotiations"] },
      { name: "Cold & Warm Outreach", synonyms: ["cold calling", "cold outreach", "warm leads", "outbound"] },
      { name: "Receivables Management", synonyms: ["accounts receivable", "collections", "payment collection"] },
      { name: "Contract Negotiation & Closing", synonyms: ["contract negotiation", "closing deals", "deal negotiation"] },
      { name: "Upsell / Cross-sell", synonyms: ["upsell", "cross-sell", "average deal size", "expansion revenue"] },
      { name: "Sales Pipeline Management", synonyms: ["sales pipeline", "sales funnel", "conversion rate", "lead generation"] },
      { name: "Objection Handling", synonyms: ["objection handling", "sales scripts", "negotiation"] },
    ],
  },

  // 5. Marketing & PR
  {
    domain: "marketing",
    labelRu: "Marketing & PR",
    labelEn: "Marketing & PR",
    detectPatterns: [
      "marketing", "seo", "traffic", "ppc", "sem", "smm", "cpa", "cpl",
      "google ads", "analytics", "lead generation", "content", "brand"
    ],
    skills: [
      { name: "Google Ads & Paid Search", synonyms: ["google ads", "adwords", "ppc", "sem", "paid search"] },
      { name: "Analytics (GA4 / Looker)", synonyms: ["google analytics", "ga4", "looker", "attribution", "analytics"] },
      { name: "SEO & Organic Growth", synonyms: ["seo", "search engine optimization", "keyword research", "organic traffic"] },
      { name: "Lead Generation & CAC/CPL Reduction", synonyms: ["lead generation", "cac", "cpl", "cost per lead", "conversion"] },
      { name: "A/B Testing & Conversion Optimization", synonyms: ["a/b testing", "ab test", "split test", "conversion optimization", "cro"] },
      { name: "Paid Social & Meta Ads", synonyms: ["meta ads", "facebook ads", "paid social", "tiktok ads", "linkedin ads"] },
      { name: "Content Marketing & Social Media", synonyms: ["content marketing", "social media", "smm", "copywriting"] },
      { name: "Email Marketing & Retention", synonyms: ["email marketing", "newsletters", "retention", "ltv", "lifecycle marketing"] },
      { name: "Budget Management & ROAS", synonyms: ["ad budget", "budget management", "romi", "roas", "roi"] },
    ],
  },

  // 6. Logistics, Supply Chain & Warehousing
  {
    domain: "logistics",
    labelRu: "Logistics & Supply Chain",
    labelEn: "Logistics & Supply Chain",
    detectPatterns: [
      "logistics", "warehouse", "supply chain", "customs", "scm", "wms", "transport", "incoterms",
      "freight", "shipping", "fulfillment", "inventory"
    ],
    skills: [
      { name: "Supply Chain Management (SCM)", synonyms: ["scm", "supply chain", "supply planning", "demand planning"] },
      { name: "Warehouse Management Systems (WMS)", synonyms: ["wms", "warehouse management", "inventory control", "cycle counting"] },
      { name: "Customs & Import/Export", synonyms: ["customs clearance", "import", "export", "trade compliance", "hs codes"] },
      { name: "Transportation & Route Optimization", synonyms: ["transportation", "route optimization", "freight", "carrier management"] },
      { name: "Incoterms", synonyms: ["incoterms", "fob", "cif", "dap", "exw"] },
      { name: "Logistics Cost Optimization", synonyms: ["cost reduction", "freight rates", "landed cost"] },
      { name: "OTIF & Shipment Control", synonyms: ["otif", "on-time delivery", "shipment tracking", "fill rate"] },
    ],
  },

  // 7. Legal & Corporate Law
  {
    domain: "legal",
    labelRu: "Legal & Corporate Law",
    labelEn: "Legal & Corporate Law",
    detectPatterns: [
      "lawyer", "attorney", "legal", "contract", "litigation", "court", "counsel",
      "compliance", "paralegal", "m&a", "gdpr"
    ],
    skills: [
      { name: "Contract Drafting & Review", synonyms: ["contract drafting", "contract review", "commercial contracts", "agreements"] },
      { name: "Litigation & Dispute Resolution", synonyms: ["litigation", "disputes", "claims", "settlement", "arbitration"] },
      { name: "Court Representation", synonyms: ["court representation", "courtroom", "hearings", "appeals"] },
      { name: "Corporate Law & M&A", synonyms: ["corporate law", "m&a", "mergers", "board governance"] },
      { name: "Legal Compliance & Risk", synonyms: ["compliance", "legal risk", "due diligence", "regulatory"] },
      { name: "Regulatory Affairs", synonyms: ["regulatory", "ftc", "sec", "government agencies"] },
      { name: "Employment Law", synonyms: ["employment law", "labor law", "workplace policy", "hr compliance"] },
    ],
  },

  // 8. HR & Recruitment
  {
    domain: "hr",
    labelRu: "HR & Talent Acquisition",
    labelEn: "HR & Talent Acquisition",
    detectPatterns: [
      "hr", "recruiter", "hiring", "talent", "onboarding", "people ops",
      "huntflow", "greenhouse", "workday", "ats"
    ],
    skills: [
      { name: "Full-Cycle Recruiting", synonyms: ["full-cycle recruiting", "full cycle", "sourcing", "talent acquisition"] },
      { name: "Competency-Based Interviewing", synonyms: ["competency-based interview", "screening", "behavioral interview", "candidate assessment"] },
      { name: "ATS (Greenhouse, Workday, Lever)", synonyms: ["greenhouse", "workday", "lever", "ats", "applicant tracking"] },
      { name: "Onboarding & Employee Experience", synonyms: ["onboarding", "employee experience", "probation", "new hire"] },
      { name: "Time-to-Hire & Cost-per-Hire", synonyms: ["time-to-hire", "cost per hire", "hiring metrics", "recruiting funnel"] },
      { name: "Employer Branding & eNPS", synonyms: ["employer brand", "enps", "retention", "turnover"] },
    ],
  },

  // 9. IT & Engineering
  {
    domain: "it",
    labelRu: "IT & Software Engineering",
    labelEn: "IT & Software Engineering",
    detectPatterns: [
      "developer", "engineer", "frontend", "backend", "fullstack", "react", "python", "java",
      "sql", "devops", "qa", "architect", "software"
    ],
    skills: [
      { name: "React / Frontend Architecture", synonyms: ["react", "next.js", "frontend", "typescript", "javascript", "vue"] },
      { name: "Backend & Server Architecture", synonyms: ["node.js", "python", "go", "java", "backend", "django", "fastapi"] },
      { name: "Databases & SQL Optimization", synonyms: ["sql", "postgresql", "mysql", "mongodb", "redis", "database"] },
      { name: "Containerization (Docker / Kubernetes)", synonyms: ["docker", "kubernetes", "k8s", "containers", "helm"] },
      { name: "CI/CD Pipelines & Automation", synonyms: ["ci/cd", "cicd", "github actions", "gitlab ci", "deployment automation"] },
      { name: "REST APIs & Microservices", synonyms: ["rest api", "microservices", "graphql", "grpc"] },
      { name: "High-Load Reliability & Scalability", synonyms: ["high-load", "highload", "reliability", "performance optimization", "scalability"] },
      { name: "Automated Testing", synonyms: ["unit testing", "jest", "pytest", "testing", "e2e"] },
    ],
  },

  // 10. Industrial & Civil Engineering
  {
    domain: "engineer",
    labelRu: "Civil & Industrial Engineering",
    labelEn: "Civil & Industrial Engineering",
    detectPatterns: [
      "engineer", "civil", "structural", "autocad", "solidworks", "revit", "bim", "hvac",
      "construction", "project design", "mechanical"
    ],
    skills: [
      { name: "AutoCAD & CAD Drafting", synonyms: ["autocad", "cad", "drafting", "blueprints"] },
      { name: "Engineering Standards & Documentation", synonyms: ["engineering standards", "technical documentation", "design standards", "construction documents"] },
      { name: "Permitting & Regulatory Approval", synonyms: ["permitting", "regulatory approval", "code compliance", "inspections"] },
      { name: "3D Modeling (SolidWorks / Revit)", synonyms: ["solidworks", "revit", "3d", "bim", "digital twin"] },
      { name: "Building Codes & Safety Standards", synonyms: ["building codes", "safety standards", "osha", "compliance"] },
      { name: "Site Supervision", synonyms: ["site supervision", "commissioning", "field inspection", "project handover"] },
      { name: "Project Design Packages", synonyms: ["project design", "design packages", "shop drawings", "construction drawings"] },
      { name: "Cost Estimation", synonyms: ["cost estimation", "estimates", "bill of materials", "budget"] },
    ],
  },

  // 11. Executive & C-Level Management
  {
    domain: "executive",
    labelRu: "Executive & Operations",
    labelEn: "Executive & Operations",
    detectPatterns: [
      "director", "executive", "chief", "coo", "ceo", "operations", "p&l",
      "ebitda", "lean", "six sigma", "strategy"
    ],
    skills: [
      { name: "P&L Management & Budgeting", synonyms: ["p&l", "budgeting", "financial performance", "revenue and cost"] },
      { name: "Process Optimization (Lean / Six Sigma)", synonyms: ["lean", "kaizen", "six sigma", "process optimization"] },
      { name: "ERP Implementation (SAP, Oracle)", synonyms: ["sap", "oracle erp", "erp", "enterprise systems"] },
      { name: "EBITDA & Margin Improvement", synonyms: ["ebitda", "profitability", "cost reduction", "margin"] },
      { name: "Company-Wide KPIs", synonyms: ["kpi", "performance metrics", "incentive system"] },
      { name: "Strategic Planning & Scaling", synonyms: ["strategic planning", "scaling", "growth strategy"] },
    ],
  },
];

const UNIVERSAL_SOFT_SKILLS = [
  { name: "Cross-functional Collaboration", patterns: ["cross-functional", "collaboration", "stakeholder coordination", "team coordination"] },
  { name: "Project & Deadline Management", patterns: ["deadline", "project management", "agile", "scrum", "kanban", "prioritization"] },
  { name: "Business Communication & Presentations", patterns: ["business communication", "presentations", "executive communication", "public speaking"] },
  { name: "Results Orientation", patterns: ["kpi", "metrics", "results-driven", "target attainment", "performance"] },
  { name: "Mentorship & Knowledge Sharing", patterns: ["mentor", "mentorship", "coaching", "leadership", "training"] },
];

/**
 * Universal dynamic keyword & requirement extractor:
 * Parses the provided job posting text and extracts real skills,
 * whether it is an Accountant, Sales Rep, Marketer, Lawyer, Engineer, or Developer!
 */
export function extractDynamicJobRequirements(jobDesc: string): {
  domain: DomainKnowledge;
  skills: KnownSkillPattern[];
} {
  const normJob = (jobDesc || "").toLowerCase();

  // 1. Detect matching domain from knowledge base
  let bestDomain = DOMAIN_KNOWLEDGE_BASE[0];
  let maxScore = 0;

  for (const d of DOMAIN_KNOWLEDGE_BASE) {
    let score = 0;
    for (const pat of d.detectPatterns) {
      if (normJob.includes(pat)) {
        score += 2;
      }
    }
    if (score > maxScore) {
      maxScore = score;
      bestDomain = d;
    }
  }

  // If no predefined domain matched, derive dynamic domain from vacancy text
  if (maxScore === 0) {
    const firstLine = jobDesc.split("\n")[0]?.replace(/^[^\w]+/i, "").trim() || "Professional specialty";
    bestDomain = {
      domain: "custom",
      labelRu: firstLine.length > 35 ? firstLine.slice(0, 35) + "..." : firstLine,
      labelEn: firstLine.length > 35 ? firstLine.slice(0, 35) + "..." : firstLine,
      detectPatterns: [],
      skills: [],
    };
  }

  // 2. Extract domain-matched predefined skills
  const matchedSkills: KnownSkillPattern[] = [];
  const foundSkillNames = new Set<string>();

  for (const s of bestDomain.skills) {
    const isDirect = normJob.includes(s.name.toLowerCase());
    const isSynonym = s.synonyms.some((syn) => normJob.includes(syn));
    if (isDirect || isSynonym) {
      matchedSkills.push(s);
      foundSkillNames.add(s.name.toLowerCase());
    }
  }

  // 3. Dynamic NLP extraction of custom requirements directly from the pasted text
  // Looks for lines starting with •, -, *, or numbering after "Requirements" / "Responsibilities"
  const lines = jobDesc.split(/\r?\n/);
  let isUnderRequirementsSection = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    if (/requirements|responsibilities|qualifications|skills|stack|about you/i.test(line)) {
      isUnderRequirementsSection = true;
      continue;
    }

    if (isUnderRequirementsSection && /^[•\-\*–—\d\.]+\s+/.test(line)) {
      const cleaned = cleanAIMarkdownArtifacts(line.replace(/^[•\-\*–—\d\.]+\s+/, "")).trim();
      // Extract concise requirement phrase (2-6 words)
      if (cleaned.length > 5 && cleaned.length < 75) {
        const shortName = cleaned.split(/[,;:.]/)[0].trim();
        if (shortName.length > 3 && !foundSkillNames.has(shortName.toLowerCase())) {
          matchedSkills.push({
            name: shortName,
            synonyms: extractSkillTokens(shortName),
          });
          foundSkillNames.add(shortName.toLowerCase());
        }
      }
    }
  }

  // Ensure at least 5 skills in the pool (use domain defaults if short)
  if (matchedSkills.length < 5) {
    for (const fallbackSkill of bestDomain.skills) {
      if (!foundSkillNames.has(fallbackSkill.name.toLowerCase())) {
        matchedSkills.push(fallbackSkill);
        foundSkillNames.add(fallbackSkill.name.toLowerCase());
        if (matchedSkills.length >= 6) break;
      }
    }
  }

  return {
    domain: bestDomain,
    skills: matchedSkills,
  };
}

/**
 * Universal ATS simulation parser for ANY profession
 */
export function simulateAtsParser(
  resumeText: string,
  jobDesc: string,
  language: "ru" | "en" = "en"
): AtsSimulationResult {
  const normResume = (resumeText || "").toLowerCase();

  // Split resume into sections (Experience vs Skills/Header)
  const experienceText = extractExperienceSection(resumeText).toLowerCase();

  const skillsHeaderSplitRegex = /(?:^|\n)\s*(?:skills|key skills|technologies|tech stack)\b[\s\S]*?(?=(?:\n\s*(?:experience|education)\b|$))/i;
  const skillsHeaderText = (resumeText.match(skillsHeaderSplitRegex)?.[0] || "").toLowerCase();

  // Dynamic skill extraction for this specific profession
  const { domain, skills: pool } = extractDynamicJobRequirements(jobDesc);

  const verifiedSkills: VerifiedSkill[] = [];
  const orphanSkills: OrphanSkill[] = [];
  const missingSkills: string[] = [];

  pool.forEach((s) => {
    const isPresentInExp = isSkillPresentInText(s.name, s.synonyms, experienceText);

    const isPresentInHeaderOrList =
      isPresentInExp ||
      isSkillPresentInText(s.name, s.synonyms, skillsHeaderText) ||
      isSkillPresentInText(s.name, s.synonyms, normResume);

    if (isPresentInExp) {
      // Find quote in text using tokens
      let quoteMatch: RegExpMatchArray | null = null;
      const allTokens = extractSkillTokens(s.name);
      for (const syn of s.synonyms) {
        extractSkillTokens(syn).forEach((t) => allTokens.push(t));
      }

      for (const token of allTokens) {
        if (token.length < 2) continue;
        const escaped = escapeRegex(token);
        const tokenRegex = token.length <= 4
          ? new RegExp(`([^.\\n•]*?(?:^|[^a-zA-Z0-9])${escaped}(?:$|[^a-zA-Z0-9])[^.\\n]*)`, "i")
          : new RegExp(`([^.\\n•]*?${escaped}[^.\\n]*)`, "i");
        quoteMatch = resumeText.match(tokenRegex);
        if (quoteMatch && quoteMatch[0].trim().length > 5) break;
      }

      verifiedSkills.push({
        name: s.name,
        quote: quoteMatch ? cleanAIMarkdownArtifacts(quoteMatch[0].trim().slice(0, 120)) : `Verified in work experience`,
        points: Math.max(3, Math.round(55 / (pool.length || 1))),
      });
    } else if (isPresentInHeaderOrList) {
      // Orphan skill: listed in header/skills list, but 0 proof in experience!
      orphanSkills.push({
        name: s.name,
        foundIn: "Header / Skills list",
        reason: language === "en"
          ? "Listed only in the skills list with no proof in work experience"
          : "Listed only in the skills list with no proof in work experience",
        penalty: "0 points (requires proof in experience)",
      });
    } else {
      missingSkills.push(s.name);
    }
  });

  const hardSkillsRatio = pool.length > 0 ? verifiedSkills.length / pool.length : 0.6;
  const hardSkillsScore = Math.min(55, Math.round(hardSkillsRatio * 55));

  // 2. Quantified Metrics (15% max: %, $, k, m, x, days, units)
  const metricMatches = resumeText.match(/(?:\b\d+(?:[.,]\d+)?\s*%|\b\d+(?:[.,]\d+)?\s*(?:m|k|bn|x|usd|eur|days?|weeks?|months?|clients?|deals?|leads?|contracts?|people|units?)|\$|€)/gi) || [];
  let metricsScore = 3;
  if (metricMatches.length >= 4) metricsScore = 15;
  else if (metricMatches.length >= 2) metricsScore = 10;
  else if (metricMatches.length >= 1) metricsScore = 6;

  // 3. Soft Skills (15% max)
  const matchedSoft = UNIVERSAL_SOFT_SKILLS.filter((s) =>
    s.patterns.some((p) => normResume.includes(p))
  );
  let softSkillsScore = 4;
  if (matchedSoft.length >= 3) softSkillsScore = 15;
  else if (matchedSoft.length >= 2) softSkillsScore = 10;
  else if (matchedSoft.length >= 1) softSkillsScore = 7;

  // 4. ATS Clean Layout & Structure (15% max)
  const layoutIssues: LayoutIssue[] = [];
  let layoutScore = 15;

  // Multi-column or pipe tables detection
  if (/\|.*\|.*\|/.test(resumeText) || /\t\t+/.test(resumeText)) {
    layoutScore -= 5;
    layoutIssues.push({
      id: "tbl-cols",
      type: "column_collision",
      title: "Multi-column / Tabular layout detected",
      description: "ATS parsers read left-to-right, scrambling multi-column data into unreadable text.",
      evidence: "Tab characters \\t\\t or pipe symbols | |",
      severity: "critical",
    });
  }

  // Broken date ranges (e.g. 2021 — \n 2023)
  if (/\b\d{4}\s*[-—]\s*[\r\n]+\s*\d{4}\b/.test(resumeText)) {
    layoutScore -= 3;
    layoutIssues.push({
      id: "split-dates",
      type: "broken_date",
      title: "Broken date range",
      description: "Year and month split across lines causes ATS to calculate 0 years of experience.",
      evidence: "Line break inside a date range",
      severity: "warning",
    });
  }

  // Non-standard symbols and decorative bullets
  if (/[★✦◆■▲►✓✔→]/.test(resumeText)) {
    layoutScore -= 2;
    layoutIssues.push({
      id: "special-chars",
      type: "bad_character",
      title: "Decorative non-standard bullets",
      description: "Symbols like ★, ✦, ✔ frequently turn into encoding errors in Taleo and Workday.",
      evidence: "Decorative glyphs used instead of standard dashes or dots",
      severity: "warning",
    });
  }

  // Contacts completeness check
  const hasEmail = /[\w.-]+@[\w.-]+\.\w+/.test(resumeText);
  const hasPhone = /(?:\+7|8|\+1|\+44)[\d\s() -]{7,}/.test(resumeText);
  if (!hasEmail || !hasPhone) {
    layoutScore -= 3;
    layoutIssues.push({
      id: "missing-contacts",
      type: "missing_section",
      title: "Incomplete contact block",
      description: "Missing an explicit email or international phone number in the top header.",
      evidence: "Email or phone not found",
      severity: "critical",
    });
  }

  layoutScore = Math.max(4, Math.min(15, layoutScore));
  const totalScore = Math.min(98, Math.max(10, hardSkillsScore + metricsScore + softSkillsScore + layoutScore));

  // 5. Universal Profession-Aware XYZ Improvements
  const xyzImprovements: XyzImprovement[] = generateUniversalXyzSuggestions(resumeText, domain, language);

  // 6. AST JSON Representation
  const parsedAstJson = {
    parser_engine: "LaunchPad ATS Deterministic Engine v3.0 (Universal All-Professions)",
    detected_domain: domain.labelRu,
    compliance_standard: "Harvard & BigTech Single-Column AST",
    timestamp: "2026-ATS-AST-LIVE",
    candidate_profile: {
      email_detected: hasEmail,
      phone_detected: hasPhone,
      layout_score: `${layoutScore} / 15`,
    },
    scoring_breakdown: {
      hard_skills: `${hardSkillsScore} / 55 (Verified in work experience)`,
      quantified_metrics: `${metricsScore} / 15 (Numbers, %, $, time)`,
      soft_skills: `${softSkillsScore} / 15 (Leadership, Collab, Process)`,
      layout_and_format: `${layoutScore} / 15 (Single-column Harvard AST)`,
      total_match_score: `${totalScore} / 100`,
    },
    verified_skills_quotes: verifiedSkills.map((v) => ({
      skill: v.name,
      evidence_quote: v.quote,
      points_awarded: v.points,
    })),
    orphan_skills_penalty: orphanSkills.map((o) => ({
      skill: o.name,
      penalty_reason: o.reason,
      points_awarded: 0,
    })),
    format_anomalies: layoutIssues.map((l) => ({
      code: l.id,
      severity: l.severity,
      description: l.description,
    })),
  };

  const rawTextStream = resumeText
    .split(/\r?\n/)
    .map((line, idx) => `[T-${String(idx + 1).padStart(3, "0")}] ${line.replace(/\s+/g, " ")}`)
    .join("\n");

  return {
    score: {
      total: totalScore,
      hardSkills: hardSkillsScore,
      metrics: metricsScore,
      softSkills: softSkillsScore,
      layout: layoutScore,
    },
    domainName: domain.labelRu,
    verifiedSkills,
    orphanSkills,
    missingSkills,
    layoutIssues,
    xyzImprovements,
    rawTextStream,
    parsedAstJson,
  };
}

export function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Extracts normalized search tokens from complex skill names.
 * Handles parentheses, slashes, acronyms, and English inflections.
 * e.g. "Trade Compliance (Import/Export)" -> ["trade compliance (import/export)", "trade compliance", "import/export", "import", "export", "trade", "complianc"]
 * e.g. "NetSuite ERP (Finance)" -> ["netsuite erp (finance)", "netsuite erp", "netsuite", "finance", "erp"]
 */
export function extractSkillTokens(skillName: string): string[] {
  if (!skillName) return [];
  const tokens = new Set<string>();
  const raw = skillName.trim();
  const lower = raw.toLowerCase();

  tokens.add(lower);

  // 1. Inside parentheses
  const parenRegex = /\(([^)]+)\)/g;
  let match: RegExpExecArray | null;
  while ((match = parenRegex.exec(raw)) !== null) {
    const inside = match[1].trim().toLowerCase();
    if (inside.length >= 2) {
      tokens.add(inside);
      inside.split(/[\/,;\\]/).forEach((part) => {
        const p = part.trim();
        if (p.length >= 2) tokens.add(p);
      });
    }
  }

  // 2. Outside parentheses
  const outside = raw.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
  if (outside.length >= 2) {
    tokens.add(outside);
  }

  // 3. Slashes, pipes, colons
  raw.split(/[\/,|;\\]/).forEach((part) => {
    const clean = part.replace(/[()]/g, "").trim().toLowerCase();
    if (clean.length >= 2) tokens.add(clean);
  });

  // 4. Stems & subwords for words >= 4 letters
  const words = lower.replace(/[^\w]/gi, " ").split(/\s+/).filter(Boolean);
  for (const w of words) {
    if (w.length >= 3) {
      tokens.add(w);
    }

    if (w.length >= 6) {
      const stem = w.replace(/(?:ations?|ition|ments?|ities?|ing|ers?|ors?|ed|es|s)$/i, "");
      if (stem.length >= 4) {
        tokens.add(stem);
      }
    }
  }

  return Array.from(tokens).filter((t) => t.length >= 2);
}

/**
 * Checks if a skill is present in text using full-text and boundary-aware token matching.
 * Polymorphic: accepts either (skillName, synonyms, text) or (skillName, text).
 */
export function isSkillPresentInText(
  skillName: string,
  synonymsOrText: string[] | string = [],
  maybeText?: string
): boolean {
  let synonyms: string[] = [];
  let text = "";

  if (typeof synonymsOrText === "string") {
    text = synonymsOrText;
    synonyms = [];
  } else {
    synonyms = Array.isArray(synonymsOrText) ? synonymsOrText : [];
    text = maybeText || "";
  }

  if (!text || !skillName) return false;
  const textLower = text.toLowerCase();
  const tokens = extractSkillTokens(skillName);
  for (const syn of synonyms) {
    extractSkillTokens(syn).forEach((t) => tokens.push(t));
  }

  for (const token of tokens) {
    if (token.length < 2) continue;
    if (token.length <= 4) {
      const escaped = escapeRegex(token);
      const boundaryRegex = new RegExp(`(^|[^a-zA-Z0-9])${escaped}($|[^a-zA-Z0-9])`, "i");
      if (boundaryRegex.test(textLower)) {
        return true;
      }
    } else {
      if (textLower.includes(token)) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Compares two skill strings to check if they refer to the same skill
 */
export function isSkillMatching(s1: string, s2: string): boolean {
  if (!s1 || !s2) return false;
  const l1 = s1.trim().toLowerCase();
  const l2 = s2.trim().toLowerCase();
  if (l1 === l2) return true;

  const t1 = extractSkillTokens(s1);
  const t2 = extractSkillTokens(s2);
  const set2 = new Set(t2);

  for (const t of t1) {
    if (t.length >= 3 && set2.has(t)) {
      return true;
    }
  }
  return false;
}

/**
 * Extracts strictly the work experience section from resume text
 */
export function extractExperienceSection(resumeText: string): string {
  if (!resumeText) return "";
  const experienceSplitRegex = /(?:^|\n)\s*(?:experience|professional experience|work history|employment history)\b[\s\S]*?(?=(?:\n\s*(?:education|skills|key skills)\b|$))/i;
  const experienceMatch = resumeText.match(experienceSplitRegex);
  return experienceMatch ? experienceMatch[0] : resumeText;
}

/**
 * Inserts a bullet STRICTLY inside the Experience section
 */
export function insertBulletIntoExperience(resumeText: string, bullet: string): string {
  const cleanBullet = bullet.trim().startsWith("•") ? bullet.trim() : `• ${bullet.trim()}`;
  if (!resumeText || !resumeText.trim()) {
    return `EXPERIENCE\n${cleanBullet}`;
  }

  const lines = resumeText.split(/\r?\n/);
  const expHeaderRegex = /^(?:#+\s*)?(?:EXPERIENCE|PROFESSIONAL EXPERIENCE|WORK HISTORY|EMPLOYMENT HISTORY)/i;
  const nextSectionRegex = /^(?:#+\s*)?(?:KEY SKILLS|SKILLS|COMPETENCIES|TECH STACK|EDUCATION|COURSES|CERTIFICATIONS|SUMMARY|ABOUT ME|PROJECTS|LANGUAGES)/i;

  let expHeaderIndex = -1;
  for (let i = 0; i < lines.length; i++) {
    if (expHeaderRegex.test(lines[i].trim())) {
      expHeaderIndex = i;
      break;
    }
  }

  if (expHeaderIndex !== -1) {
    let nextSectionIndex = lines.length;
    for (let i = expHeaderIndex + 1; i < lines.length; i++) {
      if (nextSectionRegex.test(lines[i].trim())) {
        nextSectionIndex = i;
        break;
      }
    }

    let firstBulletIndex = -1;
    let lastBulletOfFirstJobIndex = -1;

    for (let i = expHeaderIndex + 1; i < nextSectionIndex; i++) {
      const line = lines[i].trim();
      if (/^[•\-*–—]/.test(line)) {
        if (firstBulletIndex === -1) firstBulletIndex = i;
        lastBulletOfFirstJobIndex = i;
      } else if (firstBulletIndex !== -1 && line.length > 0 && !/^[•\-*–—]/.test(line)) {
        break;
      }
    }

    if (lastBulletOfFirstJobIndex !== -1) {
      lines.splice(lastBulletOfFirstJobIndex + 1, 0, cleanBullet);
      return lines.join("\n");
    }

    for (let i = expHeaderIndex + 1; i < nextSectionIndex; i++) {
      if (lines[i].trim().length > 0) {
        lines.splice(i + 1, 0, cleanBullet);
        return lines.join("\n");
      }
    }

    lines.splice(expHeaderIndex + 1, 0, cleanBullet);
    return lines.join("\n");
  }

  let nextSectionIndex = -1;
  for (let i = 0; i < lines.length; i++) {
    if (nextSectionRegex.test(lines[i].trim())) {
      nextSectionIndex = i;
      break;
    }
  }

  if (nextSectionIndex !== -1) {
    lines.splice(nextSectionIndex, 0, `EXPERIENCE\n${cleanBullet}\n`);
    return lines.join("\n");
  }

  return `${resumeText.trim()}\n\nEXPERIENCE\n${cleanBullet}`;
}

/**
 * Generates a high-impact, realistic X-Y-Z work experience bullet containing the exact skill name and metrics.
 * Example for "Trade Compliance (Import/Export)":
 * • Managed 40+ international trade and customs documentation packages without penalties, accelerating shipment clearance by 25%.
 */
export function generateTailoredSkillBullet(rawSkill: string, role: string = "Specialist"): string {
  const skill = (rawSkill || "Professional standards").replace(/[«»"]/g, "").trim();
  const sLower = skill.toLowerCase();
  const rLower = (role || "").toLowerCase();

  // 1. Foreign trade / Customs
  if (sLower.includes("customs") || sLower.includes("import") || sLower.includes("export") || sLower.includes("trade compliance")) {
    return `• Managed international trade deals within ${skill}: prepared and processed 40+ customs and trade documentation packages without penalties, accelerating shipment clearance by 25%.`;
  }

  // 2. ERP & Accounting Systems
  if (sLower.includes("erp") || sLower.includes("quickbooks") || sLower.includes("netsuite") || sLower.includes("sap") || sLower.includes("oracle")) {
    return `• Automated accounting and operations workflows using ${skill}: processed 350+ key transactions, cutting period-close time by 35% and eliminating data-entry errors.`;
  }

  // 3. Accounting & Taxes
  if (sLower.includes("tax") || sLower.includes("accounting") || sLower.includes("gaap") || sLower.includes("ifrs") || sLower.includes("bookkeep") || rLower.includes("accountant")) {
    return `• Standardized accounting and controls for ${skill}: delivered 100% on-time financial reporting while reducing tax risk exposure by over $450,000.`;
  }

  // 4. Logistics, Warehousing & Incoterms
  if (sLower.includes("incoterms") || sLower.includes("scm") || sLower.includes("wms") || sLower.includes("warehouse") || sLower.includes("logistics") || sLower.includes("customs") || sLower.includes("otif")) {
    return `• Optimized logistics operations using ${skill}: coordinated 120+ shipments, reducing costs by 19% while maintaining a 98.6% on-time delivery (OTIF) rate.`;
  }

  // 5. Sales, CRM & Commercial
  if (sLower.includes("crm") || sLower.includes("b2b") || sLower.includes("sales") || sLower.includes("client") || sLower.includes("pipeline") || rLower.includes("sales")) {
    return `• Integrated ${skill} into daily sales practice: ran 60+ target negotiations, increasing deal conversion by 26% and exceeding the quarterly target by 118%.`;
  }

  // 6. Marketing, SEO & Digital
  if (sLower.includes("marketing") || sLower.includes("seo") || sLower.includes("ads") || sLower.includes("traffic") || sLower.includes("content") || rLower.includes("marketer")) {
    return `• Executed a growth and lead-generation strategy built on ${skill}: launched 20+ campaigns, reducing customer acquisition cost (CAC/CPL) by 32% while doubling inbound lead volume.`;
  }

  // 7. Engineering & CAD
  if (sLower.includes("cad") || sLower.includes("osha") || sLower.includes("code") || sLower.includes("design") || sLower.includes("engineering") || rLower.includes("engineer")) {
    return `• Designed and approved technical solutions using ${skill}: produced 15+ construction document sets in 100% compliance with standards, cutting approval time by 30%.`;
  }

  // 8. IT & Development
  if (sLower.includes("sql") || sLower.includes("python") || sLower.includes("git") || sLower.includes("api") || sLower.includes("dev") || sLower.includes("qa") || rLower.includes("developer")) {
    return `• Built and shipped architecture modules using ${skill}: refactored core services, increasing request throughput by 40% and reducing response time to 115 ms.`;
  }

  // 9. HR & Recruiting
  if (sLower.includes("hr") || sLower.includes("recruit") || sLower.includes("talent") || sLower.includes("onboarding") || rLower.includes("hr")) {
    return `• Automated recruiting and assessment workflows for ${skill}: filled 35+ hard-to-fill roles, cutting average time-to-hire from 38 to 19 days while maintaining 94% retention.`;
  }

  // 10. Universal fallback with X-Y-Z formula
  return `• Successfully implemented ${skill} into regular practice: completed 30+ key initiatives, reducing turnaround time by 28% and raising accuracy to 99.4%.`;
}

function generateUniversalXyzSuggestions(
  resumeText: string,
  domain: DomainKnowledge,
  language: "ru" | "en"
): XyzImprovement[] {
  const improvements: XyzImprovement[] = [];
  const lines = resumeText.split(/\r?\n/).filter((l) => l.trim().length > 15);

  const weakRegex = /(?:responsible for|worked on|helped with|participated in|involved in|handled|assisted with|tasked with)\s+([^.,;\n]+)/i;

  lines.forEach((line, idx) => {
    const match = line.match(weakRegex);
    if (match) {
      const topic = match[1].trim();
      const cleanedLine = cleanAIMarkdownArtifacts(line.replace(/^[•\-*—\s]+/, ""));

      let improved = "";
      let metric = "";

      if (domain.domain === "accounting") {
        improved = `Standardized ${topic}, cutting month-end close time by 35% and delivering 100% on-time tax filings with zero penalties or audit findings`;
        metric = "-35% close time, 100% on-time filing";
      } else if (domain.domain === "sales") {
        improved = `Increased sales volume through ${topic} by 28%, exceeding the quarterly KPI target at 115% and cutting the deal cycle in half`;
        metric = "+28% sales, 115% KPI";
      } else if (domain.domain === "marketing") {
        improved = `Optimized ${topic}, reducing customer acquisition cost (CPL/CAC) by 32% while growing total lead volume by 2.2x`;
        metric = "-32% CAC, 2.2x leads";
      } else if (domain.domain === "logistics") {
        improved = `Restructured ${topic}, reducing logistics costs by 19% and raising on-time delivery (OTIF) accuracy to 98.6%`;
        metric = "-19% costs, 98.6% OTIF";
      } else if (domain.domain === "legal") {
        improved = `Standardized ${topic}, cutting contract approval time by 40% and eliminating legal risk exposure of over $250,000`;
        metric = "-40% cycle time, $250k risk avoided";
      } else if (domain.domain === "hr") {
        improved = `Automated ${topic}, reducing time-to-hire for key specialists from 40 to 21 days while maintaining 94% probation retention`;
        metric = "Time-to-hire -50%, 94% retention";
      } else {
        improved = `Led the ${topic} initiative, increasing process throughput by 30% and reducing turnaround time by 4 business days`;
        metric = "+30% speed, -4 days";
      }

      improvements.push({
        id: `xyz-${idx}`,
        original: cleanedLine,
        improved: `• ${improved}`,
        weakKeyword: match[0],
        metricsAdded: [metric],
        scoreBoost: 6,
      });
    }
  });

  // If no raw pattern matched, provide domain-specific XYZ presets
  if (improvements.length === 0) {
    if (domain.domain === "accounting") {
      improvements.push({
        id: "xyz-acc-1",
        original: "Handled accounts payable documentation and prepared tax returns.",
        improved: "• Automated accounts payable processing in QuickBooks and Bill.com, cutting month-end close from 10 to 4 business days and saving $420,000 annually.",
        weakKeyword: "Handled / Prepared",
        metricsAdded: ["10 -> 4 days", "+$420k saved"],
        scoreBoost: 7,
      });
    } else if (domain.domain === "sales") {
      improvements.push({
        id: "xyz-sal-1",
        original: "Worked with clients in the CRM and met the sales target.",
        improved: "• Built a Salesforce pipeline with automated triggers, raising lead-to-paid conversion by 24% and exceeding the revenue target at 122%.",
        weakKeyword: "Worked with clients",
        metricsAdded: ["+24% conversion", "122% of target"],
        scoreBoost: 7,
      });
    } else {
      improvements.push({
        id: "xyz-gen-1",
        original: "Responsible for operational tasks and department coordination.",
        improved: "• Streamlined key departmental operating procedures, boosting overall productivity by 32% and reducing operational errors to 0.4%.",
        weakKeyword: "Responsible for",
        metricsAdded: ["+32% productivity", "0.4% error rate"],
        scoreBoost: 6,
      });
    }
  }

  return improvements;
}
