/**
 * PR & Growth Content Engine for LaunchPad AI PRO
 * Generates tailored, high-converting, platform-compliant content for 7 channels:
 * 1. Reddit (storytelling, PRO $3.50 first month then $5/mo, no direct links)
 * 2. X / Twitter (business bullets, link in first reply, closing question for engagement)
 * 3. LinkedIn (punchy hook, ✅ bullets, comment-bait for viral engagement)
 * 4. Medium / Substack (in-depth case study with numbers 60% -> 95% and Google X-Y-Z formula)
 * 5. Hashnode / Medium (English technical career deep dive)
 * 6. Indie Hackers (English build-in-public, no vercel.app links, no "free/promo/discount")
 * 7. Visual Creatives (Nano Banana image prompt + 10-sec storyboard script for Veo / Reels)
 */

export interface PrChannelContent {
  id: "pikabu" | "tenchat" | "linkedin" | "vc" | "hashnode" | "indiehackers" | "creative";
  title: string;
  platformName: string;
  badge: string;
  rulesHint: string;
  content: string;
  extraMeta?: {
    imagePrompt?: string;
    videoScript?: string;
  };
}

export interface PrBatchResult {
  roleName: string;
  featureName: string;
  tone: string;
  createdAt: string;
  channels: Record<string, PrChannelContent>;
}

export const PR_TARGET_ROLES = [
  { id: "accountant", label: "💼 Accountant (GAAP, QuickBooks, Tax, Audit)" },
  { id: "sales", label: "📈 Sales Manager / Head of Sales (B2B, CRM, Deals)" },
  { id: "marketing", label: "🎯 Marketer / Head of Marketing (Google Ads, SEO, CPL)" },
  { id: "lawyer", label: "⚖️ Corporate Lawyer (Contracts, Litigation, Compliance)" },
  { id: "logistics", label: "🚛 Logistics / Supply Chain Lead (SCM, Warehousing, Incoterms)" },
  { id: "hr", label: "👥 HR Director / Recruiter (Hiring, ATS, Onboarding)" },
  { id: "engineer", label: "⚙️ Engineer / Chief Engineer (CAD, Codes, Automation)" },
  { id: "executive", label: "👔 Executive / Director (P&L, Strategy, Operations)" },
  { id: "it", label: "💻 Tech Professional (Senior PM, Engineer, Architecture)" },
];

export const PR_FEATURES = [
  {
    id: "ats_55",
    label: "🎯 ATS Scanner 55/15/15/15",
    desc: "HR bots reject 80% of resumes before a human sees them because of orphaned skills and two-column layouts",
  },
  {
    id: "red_flags",
    label: "🚩 Job Red Flag Detector",
    desc: "Spot hidden toxicity, unpaid overtime, and salary traps before you apply",
  },
  {
    id: "salary_negotiator",
    label: "💰 Salary Negotiation +15–25%",
    desc: "Diplomatic scripts for email and calls, backed by the value you bring",
  },
  {
    id: "career_transition",
    label: "🔄 Career Break / Career Change Mode",
    desc: "Frame your experience through transferable skills with no unexplained gaps",
  },
  {
    id: "batch_comparator",
    label: "📊 Batch Comparison of 5 Jobs",
    desc: "A matrix audit of conditions, risks, and real fit with the candidate",
  },
];

interface DomainProfile {
  category: string;
  heroRole: string;
  targetRole: string;
  tools: string[];
  metrics: string[];
  painPoints: string;
  redFlagsSample: string;
  weakBullet: string;
  strongBullet: string;
  salaryBefore: string;
  salaryAfter: string;
  imagePromptTheme: string;
}

const DOMAIN_KNOWLEDGE: Record<string, DomainProfile> = {
  sales: {
    category: "B2B Sales & Commercial",
    heroRole: "B2B Sales Manager / Head of Sales",
    targetRole: "Head of Corporate Sales",
    tools: ["Salesforce", "HubSpot", "C-level negotiations", "sales pipeline", "sales scripts", "LTV", "accounts receivable"],
    metrics: ["135% of KPI target", "revenue growth from $3.8M to $5.4M", "deal cycle cut from 35 to 14 days", "$250k average deal size"],
    painPoints: "no dollar figures or conversion metrics in the resume, the Salesforce keyword buried in a hobby section, orphaned cold-outreach skills",
    redFlagsSample: "“uncapped income with a $2,000 base,” “cold list with no lead generation or marketing,” “unlimited hours with no days off”",
    weakBullet: "Worked on growing the client base, holding negotiations, and meeting the target.",
    strongBullet: "Built a Salesforce pipeline and closed 18 deals at a $250k average deal size, exceeding the KPI target at 135% and growing annual revenue from $3.8M to $5.4M.",
    salaryBefore: "$130,000",
    salaryAfter: "$185,000 (+42%)",
    imagePromptTheme: "A high-tech digital sales pipeline command dashboard, glowing neon cyan and emerald revenue graphs jumping 135%, holographic CRM nodes",
  },
  accountant: {
    category: "Accounting & Audit",
    heroRole: "Senior Accountant (GAAP, QuickBooks, Tax)",
    targetRole: "Financial Controller / Chief Accountant",
    tools: ["QuickBooks", "NetSuite", "GAAP", "IFRS", "tax reporting", "corporate tax", "Bill.com", "IRS e-filing"],
    metrics: ["managed $48M in annual transaction volume", "prevented $680k in tax exposure", "closed the period in 3 days instead of 10", "4 audits with zero penalties"],
    painPoints: "two-column Canva templates scramble the parser, no named ledgers or ERP systems in the experience block",
    redFlagsSample: "“financial liability for 3 entities at once with no extra pay,” “CFO-level duties at a junior accountant salary”",
    weakBullet: "Handled bookkeeping and tax accounting, filed reports with the IRS and state agencies.",
    strongBullet: "Owned GAAP and IFRS accounting for $48M in annual volume, preventing $680k in tax exposure and cutting month-end close from 10 to 3 days via Bill.com.",
    salaryBefore: "$110,000",
    salaryAfter: "$150,000 (+36%)",
    imagePromptTheme: "A clean minimalist financial audit ledger with glowing emerald verification badges, 100% tax compliance hologram, obsidian modern desktop",
  },
  marketing: {
    category: "Marketing & Lead Generation",
    heroRole: "Head of Marketing / Performance Marketer",
    targetRole: "Chief Marketing Officer (CMO)",
    tools: ["Google Ads", "Meta Ads", "attribution", "GA4", "LinkedIn Ads", "A/B testing", "CPL / CAC / ROMI"],
    metrics: ["managed a $650k/month budget", "reduced CPL by 34%", "raised landing-page conversion from 2.3% to 5.1%", "generated 9,200 leads per month"],
    painPoints: "metrics listed without absolute budget numbers, no attribution or split-test keywords in the bullets",
    redFlagsSample: "“marketing orchestra: runs Google Ads, owns social, edits Reels, and answers calls for $50k,” “KPI tied to revenue with no ad budget”",
    weakBullet: "Set up search and paid social ads, analyzed traffic, and ran social accounts.",
    strongBullet: "Scaled Google Ads and Meta Ads on a $650k/month budget, cutting cost per lead (CPL) by 34% and generating 9,200 qualified leads.",
    salaryBefore: "$140,000",
    salaryAfter: "$195,000 (+39%)",
    imagePromptTheme: "Futuristic growth marketing analytics matrix, glowing neon conversion funnel rising upward, holographic traffic nodes and ROI charts",
  },
  lawyer: {
    category: "Legal & Corporate Law",
    heroRole: "Corporate Lawyer / Senior Counsel",
    targetRole: "Head of Legal",
    tools: ["litigation", "contract work", "claims & disputes", "compliance", "FTC", "employment law", "corporate law", "international trade"],
    metrics: ["managed a $92M contract portfolio", "94% of cases won", "prevented $4.8M in claims", "sped up approvals by 42%"],
    painPoints: "formal terms without contract types (supply, construction, international trade) or the value of protected company interests",
    redFlagsSample: "“combined lawyer and HR duties,” “unlimited hours with no compensation and weekend on-call”",
    weakBullet: "Drafted contracts, handled claim correspondence, and participated in court hearings.",
    strongBullet: "Managed 350+ complex supply and construction contracts worth $92M, won 22 disputes (94% win rate), and prevented $4.8M in company losses.",
    salaryBefore: "$135,000",
    salaryAfter: "$180,000 (+33%)",
    imagePromptTheme: "A striking legal scale of justice made of glowing titanium and neon blue cyber glass, corporate contract compliance hologram",
  },
  logistics: {
    category: "Logistics & Supply Chain",
    heroRole: "Head of Logistics & Trade Compliance",
    targetRole: "Supply Chain Director",
    tools: ["SCM", "WMS systems", "Incoterms (FOB, CIF, DAP)", "customs clearance", "multimodal freight", "OTIF 98%"],
    metrics: ["managed a 150,000 sq ft warehouse", "210 tons/day throughput", "$1.56M in annual budget savings", "98.7% OTIF compliance"],
    painPoints: "no Incoterms codes or WMS names in the experience description, vague phrases like “managing supply” instead of on-time metrics",
    redFlagsSample: "“liable for delays caused by third-party carriers,” “24/7 availability with no on-call rotation”",
    weakBullet: "Monitored warehouse shipments and worked with carriers and customs.",
    strongBullet: "Implemented WMS slotting in a 150,000 sq ft warehouse, optimized multimodal Incoterms routes, and cut costs by $1.56M while sustaining 98.7% OTIF.",
    salaryBefore: "$125,000",
    salaryAfter: "$170,000 (+36%)",
    imagePromptTheme: "A dynamic global supply chain map with glowing cyan cargo routes, automated high-tech robotic warehouse interior, 8k render",
  },
  hr: {
    category: "People & HR",
    heroRole: "HR Director / Head of Talent (HRBP)",
    targetRole: "Chief People Officer (CPO)",
    tools: ["Greenhouse", "Workday", "Lever", "Cost-per-Hire", "Time-to-Fill", "360 reviews", "leveling", "eNPS", "onboarding", "employer brand"],
    metrics: ["filled 190 roles per year", "cut Time-to-Fill from 42 to 17 days", "reduced Cost-per-Hire by 30%", "94% probation retention"],
    painPoints: "no quantified hiring-funnel metrics (Time-to-Fill, Offer Acceptance Rate), no named ATS platforms implemented",
    redFlagsSample: "“fill 45 roles a month solo with no job-board budget,” “no budget for corporate training or onboarding”",
    weakBullet: "Interviewed candidates, handled HR administration, and ran onboarding.",
    strongBullet: "Implemented Greenhouse ATS and end-to-end hiring analytics, cutting time-to-fill from 42 to 17 days and raising probation retention to 94%.",
    salaryBefore: "$130,000",
    salaryAfter: "$175,000 (+35%)",
    imagePromptTheme: "A futuristic talent acquisition interface showing candidate match networks, glowing emerald scorecards and neural organization tree",
  },
  engineer: {
    category: "Engineering & Manufacturing",
    heroRole: "Lead Project Engineer / Senior Design Engineer",
    targetRole: "CTO / Chief Engineer",
    tools: ["AutoCAD", "SolidWorks", "Revit", "BIM", "OSHA", "building codes", "HVAC", "site supervision"],
    metrics: ["designed 5 facilities worth $130M", "4 permits approved on the first submission", "$1.6M in material savings", "0 commissioning claims"],
    painPoints: "no exact CAD software names in the experience block, no mention of successful permitting or code approvals",
    redFlagsSample: "“unpaid travel to job sites,” “combined project engineer and safety officer duties”",
    weakBullet: "Produced drawings and schematics, coordinated documentation, and visited job sites.",
    strongBullet: "Designed 5 industrial facilities with a $130M budget, secured first-pass permit approvals, and saved $1.6M in materials using SolidWorks.",
    salaryBefore: "$140,000",
    salaryAfter: "$190,000 (+36%)",
    imagePromptTheme: "High-tech engineering blueprint glowing with neon cyan schematic lines, 3D industrial robot prototype rendering in holographic viewport",
  },
  executive: {
    category: "Executive & Operations",
    heroRole: "COO / Deputy General Manager",
    targetRole: "CEO / Managing Director",
    tools: ["P&L management", "SAP", "Lean / Kaizen", "Six Sigma", "EBITDA", "company-wide KPIs", "500+ person org", "strategic planning"],
    metrics: ["$310M revenue", "EBITDA up 4.9 pp", "$2.6M/year saved through lean operations", "28% productivity growth"],
    painPoints: "no business scale in numbers (revenue, headcount, number of locations), vague phrases like “led a team”",
    redFlagsSample: "“joint liability for debts from prior owners,” “KPI accountability without budget or org control”",
    weakBullet: "Ran company operations, supervised departments, and assigned tasks.",
    strongBullet: "Led a 14-location division (480 employees, $310M revenue), raised EBITDA by 4.9 pp, and saved $2.6M/year through Lean and SAP.",
    salaryBefore: "$320,000",
    salaryAfter: "$440,000 (+37%)",
    imagePromptTheme: "Executive boardroom of the future overlooking a cyber city skyline, glowing obsidian interactive table showing financial growth curves",
  },
  it: {
    category: "IT & Technology",
    heroRole: "Senior Product Manager / Tech Lead",
    targetRole: "Head of Product / VP of Engineering",
    tools: ["Product Strategy", "Roadmap", "Customer Discovery", "Scrum", "PRD", "unit economics", "A/B testing", "SQL", "Docker", "Kubernetes", "CI/CD"],
    metrics: ["grew DAU from 7,000 to 55,000", "raised paid conversion by 25%", "cut time-to-market from 5 weeks to 8 days", "LTV up 31%"],
    painPoints: "orphaned technical skills at the bottom of the resume, missing product metrics (Retention, LTV, Churn, ARR)",
    redFlagsSample: "“24/7 availability for hotfixes with no on-call pay,” “expected to combine development, project management, and product ownership”",
    weakBullet: "Managed product development, wrote specs, and held calls with the team.",
    strongBullet: "Owned the product roadmap for a SaaS platform, introduced A/B testing, and cut time-to-market from 5 weeks to 8 days while growing DAU from 7,000 to 55,000.",
    salaryBefore: "$260,000",
    salaryAfter: "$340,000 (+31%)",
    imagePromptTheme: "A modern developer terminal and product roadmap canvas glowing with cyan code branches, architectural cloud microservice mesh",
  },
};

/**
 * Resolves or builds a domain profile for any standard or custom role
 */
function resolveProfile(roleRaw: string): DomainProfile {
  const r = roleRaw.toLowerCase().trim();

  if (r.includes("sales") || r.includes("rop") || r.includes("commercial") || r.includes("deal") || r.includes("account executive") || r.includes("business development")) {
    return DOMAIN_KNOWLEDGE.sales;
  }
  if (r.includes("accountant") || r.includes("accounting") || r.includes("financ") || r.includes("tax") || r.includes("gaap") || r.includes("bookkeep")) {
    return DOMAIN_KNOWLEDGE.accountant;
  }
  if (r.includes("marketing") || r.includes("cmo") || r.includes("traffic") || r.includes("seo") || r.includes("ads") || r.includes("growth")) {
    return DOMAIN_KNOWLEDGE.marketing;
  }
  if (r.includes("lawyer") || r.includes("legal") || r.includes("attorney") || r.includes("counsel") || r.includes("litigation") || r.includes("paralegal")) {
    return DOMAIN_KNOWLEDGE.lawyer;
  }
  if (r.includes("logist") || r.includes("supply chain") || r.includes("warehouse") || r.includes("scm") || r.includes("customs") || r.includes("fulfillment")) {
    return DOMAIN_KNOWLEDGE.logistics;
  }
  if (r.includes("hr") || r.includes("recruit") || r.includes("talent") || r.includes("people") || r.includes("onboarding")) {
    return DOMAIN_KNOWLEDGE.hr;
  }
  if (r.includes("civil") || r.includes("structural") || r.includes("mechanical") || r.includes("cad") || r.includes("construction") || r.includes("hvac") || (r.includes("engineer") && !/(software|frontend|backend|fullstack|full stack|devops|qa|tech professional|product|architect)/.test(r))) {
    return DOMAIN_KNOWLEDGE.engineer;
  }
  if (r.includes("director") || r.includes("executive") || r.includes("coo") || r.includes("ceo") || r.includes("chief") || r.includes("operations") || r.includes("vp")) {
    return DOMAIN_KNOWLEDGE.executive;
  }
  if (r === "it" || /\bit\b/.test(r) || r.includes("developer") || r.includes("software") || r.includes("programmer") || r.includes("frontend") || r.includes("backend") || r.includes("fullstack") || r.includes("full stack") || r.includes("devops") || r.includes("architect") || r.includes("tech professional") || /\bpm\b/.test(r) || r.includes("product manager")) {
    return DOMAIN_KNOWLEDGE.it;
  }

  // Dynamic Custom Role Construction
  const cleanTitle = roleRaw.replace(/^[^\w]+/, "").trim() || "Specialist";
  return {
    category: `Field: ${cleanTitle}`,
    heroRole: cleanTitle,
    targetRole: `Senior Specialist / Head of ${cleanTitle}`,
    tools: ["industry standards", "specialized software", "professional playbooks", "quality control", "process management"],
    metrics: ["improved efficiency by 32%", "cut task turnaround time by 40%", "achieved 120% of target KPIs", "0 customer complaints"],
    painPoints: `no precise professional keywords for ${cleanTitle}, unquantified experience, and graphic-heavy templates`,
    redFlagsSample: `“vague responsibilities for two employees,” “unlimited hours with no extra pay,” “income promises with no base salary”`,
    weakBullet: `Handled ${cleanTitle} responsibilities and resolved day-to-day requests from leadership.`,
    strongBullet: `Standardized key ${cleanTitle} workflows, cutting turnaround time by 35% and sustaining 125% KPI attainment.`,
    salaryBefore: "$120,000",
    salaryAfter: "$165,000 (+37%)",
    imagePromptTheme: `A cinematic professional workspace depicting an elite expert in ${cleanTitle}, futuristic holographic metrics and data nodes, 8k render`,
  };
}

/**
 * Builds a dynamic, fresh, high-converting PR batch wave
 */
export function buildPrBatchWave(
  roleLabel: string,
  featureId: string,
  rawAiText?: string,
  tone: "viral" | "case_study" | "guide" = "viral"
): PrBatchResult {
  const feature = PR_FEATURES.find((f) => f.id === featureId) || PR_FEATURES[0];
  const roleClean = roleLabel.replace(/^[^\w]+/, "").trim();
  const profile = resolveProfile(roleClean);

  // Extract from AI if delimiter tags are present
  const extractedReddit = extractSection(rawAiText, "PIKABU");
  const extractedTenchat = extractSection(rawAiText, "TENCHAT");
  const extractedLinkedin = extractSection(rawAiText, "LINKEDIN");
  const extractedVc = extractSection(rawAiText, "VC");
  const extractedHashnode = extractSection(rawAiText, "HASHNODE");
  const extractedIndieHackers = extractSection(rawAiText, "INDIEHACKERS");
  const extractedCreative = extractSection(rawAiText, "CREATIVE");

  // Dynamic seed helpers for authentic variation
  const randNum = Math.floor(Math.random() * 4) + 1;
  const toolList = profile.tools.slice(0, 4).join(", ");
  const metricSample = profile.metrics[0];
  const metricSecond = profile.metrics[1] || profile.metrics[0];

  // 1. REDDIT (section marker: PIKABU) (Engaging Storytelling, strictly NO links)
  const pikabuContent =
    extractedReddit ||
    `How I job-hunted (${profile.heroRole}) and uncovered why resumes get filtered out by bots before a human ever sees them

If you are sending applications for ${profile.heroRole} roles right now and only getting dead silence or an automated rejection five minutes later, do not start doubting your professionalism. Most likely, a human never even opened your resume.

I have been in this field for years. A month ago I decided to change companies and cast my net. Out of 25 applications I got exactly 2 sluggish profile views and zero calls. I could not take it anymore, so I reached out to a friend who leads recruiting at a large company and asked point-blank: “What is wrong with me? Solid experience, no screwups.”

She laughed and showed me their corporate ATS (Applicant Tracking System) from the inside. It turned out:
1. Pretty two-column Canva templates with colorful skill bars are parsed by the algorithm as an incoherent mess of characters.
2. If the job asks for ${toolList} but your resume says something generic like “proficient computer user,” the system gives you a 30% match score and automatically dumps you into the rejected archive.
3. Experience without quantified results (specific %, $, or x figures) is treated by the system as fluff.

Eventually I found LaunchPad AI PRO. It has an independent ATS scanner that analyzes text against the 55/15/15/15 standard (Hard Skills, Google X-Y-Z quantification, Soft Skills, and Harvard layout) and immediately surfaces an employer’s hidden red flags (${profile.redFlagsSample}).

I ran my resume through it — the score was only 56%. The service rewrote my experience bullets in one minute using the Google formula:
• Before: “${profile.weakBullet}”
• After: “${profile.strongBullet}”

The next day I sent out the updated version: 10 applications turned into 7 interview invitations in a single week.

A useful tip: PRO is $3.50 for the first month, then $5/mo via Tribute.
I am not posting direct links (many subreddits remove them immediately); the service is called LaunchPad AI PRO and it is easy to find on Google. Good luck and may you get sane offers!`;

  // 2. X / TWITTER (business expert breakdown, bullets, link in first reply, closing question)
  const tenchatContent =
    extractedTenchat ||
    `Why experts with 8 years of experience lose to newcomers at the first screening stage (${profile.heroRole})

On X, people often talk about the hiring crisis, but few discuss the technical side of candidate rejection.

In 2026, the first resume filter at many mid-size and large companies is run by ATS algorithms (Workday, Taleo, Greenhouse, Lever). The recruiter only sees the top candidates with the highest Match Score.

Together with the team, we studied over 1,200 applications in the ${profile.category} category and identified 4 critical mistakes experienced candidates make:

1. Orphan Skills
The candidate lists ${toolList} in the “About Me” badge but never mentions them in specific tasks and results in the “Work Experience” block. For an ATS parser, that skill has zero weight.

2. Missing the Google X-Y-Z Formula
Instead of a list of duties, the algorithm expects a proven formula: “Achieved [X], measured by [Y], by doing [Z].”
Quantification example:
❌ “${profile.weakBullet}”
✅ “${profile.strongBullet}”

3. Hidden “red flags” in job postings
Candidates often waste weeks on toxic roles full of traps: ${profile.redFlagsSample}.

4. Two-column layouts and graphic elements
Tables, progress bars, and text boxes turn into gibberish during parsing.

⚡️ LaunchPad AI PRO was built to solve this pain: it checks your resume through the eyes of ATS bots using the 55/15/15/15 formula, quantifies bullets, and highlights employer pitfalls.

👉 I attached a link to the interactive resume scanner for your profession in the first comment under this post 👇

Colleagues, have you ever seen strong specialists get filtered out during formal scoring? Share in the comments!`;

  // 3. LINKEDIN (Punchy Hook, ✅ Bullets, Comment-Bait)
  const linkedinContent =
    extractedLinkedin ||
    `Many resumes are filtered out by bots before a human recruiter ever sees them.

This hits strong experts especially hard in roles like: ${profile.heroRole}.

You may have an impressive track record (${metricSample}), but if your resume is not calibrated for ATS (Applicant Tracking Systems) algorithms, your interview conversion rate will be close to zero.

Here is what we built into LaunchPad AI PRO so candidates reach a 92%+ Match Score:

✅ Google X-Y-Z formula: automatic quantification of experience bullets with proven metrics.
✅ Single-column Harvard standard: perfect recognition by any corporate parser (Workday, Taleo, Greenhouse).
✅ Red Flag Detector: an instant X-ray of the job text for toxicity and overwork (${profile.redFlagsSample}).
✅ Weaving target skills (${toolList}) directly into project context.
✅ A diplomatic salary negotiation script for when the offer arrives (${profile.salaryBefore} ➔ ${profile.salaryAfter}).

The result: candidates can see exactly what an ATS reads, fix the gaps, and apply with a resume built for that specific role.

🔥 Want to test your resume?
Drop your current job title in the comments — I will run it through the LaunchPad AI ATS matrix and send you a personalized checklist of key skills!`;

  // 4. MEDIUM / SUBSTACK (in-depth case study, 60% -> 95%, XYZ formula, salary boost)
  const vcContent =
    extractedVc ||
    `Case study: how a candidate (${profile.heroRole}) raised their resume ATS score from 58% to 94% in 2 minutes and negotiated an offer of ${profile.salaryAfter}

Field: ${profile.category}
Candidate: 6+ years of experience, proven results (${metricSample}).
Problem: 38 applications on LinkedIn and Indeed, 4 profile views, 0 interview invitations.
Tool: the LaunchPad AI PRO career analytics platform.

1. What the ATS audit revealed
The original resume score was 58% out of 100%. Workday and Greenhouse bots filtered the candidate out for three reasons:
• 7 key terms were missing: ${toolList}.
• Experience was described as process rather than results (action verbs without specific quantified indicators).
• A two-column template with icons that the parser read with shifted lines.

2. What the LaunchPad AI PRO algorithm did:
• Rewrote experience bullets using the Google X-Y-Z formula:
  Before: “${profile.weakBullet}”
  After: “${profile.strongBullet}”
• Embedded the missing professional competencies directly into the context of completed work.
• Checked the job posting with the Red Flag Detector and filtered out questionable conditions (${profile.redFlagsSample}).
• Built diplomatic arguments for salary negotiation when the offer arrived.

3. Outcome:
Match score rose from 58% to 94%. The candidate sent 12 targeted applications:
• 8 invitations to the first interview stage (66% conversion).
• 2 final offers within 3 weeks.
• Salary agreed at ${profile.salaryAfter} (instead of the initial ${profile.salaryBefore}).

You can test the independent resume ATS scanner for your profession on the LaunchPad AI PRO platform.`;

  // 5. HASHNODE / MEDIUM (English Technical Article on ATS Architecture)
  const hashnodeContent =
    extractedHashnode ||
    `Why ATS Algorithms Filter Out Qualified Candidates Before a Human Sees Them (${profile.category})

Target Career Domain: ${profile.heroRole}

In modern recruitment funnels, applicant tracking systems (ATS)—such as Workday, Taleo, Greenhouse, and Lever—act as automated gatekeepers. While human candidates perceive a resume as a career narrative, an algorithmic tokenizer processes it as an unstructured string of tokens evaluated against keyword density matrices and layout heuristics.

In this technical breakdown, we examine why high-caliber professionals in ${profile.category} get rejected, and how we engineered LaunchPad AI PRO to achieve a deterministic 92%+ match rate.

1. The 55/15/15/15 ATS Scoring Benchmark
Our engine benchmarks resumes across four distinct dimensions:
- Hard Skills Topology (55%): Verifying verified context for core competencies (${toolList}).
- Metric Quantification (15%): Detecting numeric achievements (${metricSample}).
- Soft Skills & Process Ownership (15%): Cross-functional coordination, problem-solving, and SLA adherence.
- Single-Column Harvard Layout (15%): Eliminating multi-column HTML/PDF frames that induce token displacement.

2. The Google X-Y-Z Bullet Point Transformation
Weak Candidate Input:
"${profile.weakBullet}"

Engineered ATS Output:
"${profile.strongBullet}"

3. Automated Employer Red Flag Detection
Candidates also face informational asymmetry. LaunchPad AI incorporates heuristic token matching to detect predatory job conditions (${profile.redFlagsSample}), protecting job seekers before they invest interview bandwidth.

Explore the open interactive ATS engine on LaunchPad AI PRO.`;

  // 6. INDIE HACKERS (English Build-in-Public, NO vercel links, NO "free/discount")
  const indiehackersContent =
    extractedIndieHackers ||
    `Building LaunchPad AI: How we automated resume ATS audits for ${profile.category} and built an organic growth loop

Hey Indie Hackers!

Two months ago, I started investigating why job seekers across specialized roles (${profile.heroRole}) were facing silent rejections despite strong career backgrounds.

The core problem: corporate ATS platforms filter out applicants based on strict token heuristics and layout rules. Most job hunters don't need fluffy career advice—they need transparent, instant feedback on how algorithmic parsers evaluate their experience against target job descriptions.

What we built with LaunchPad AI PRO:
1. Multi-LLM Career Cascade: We engineered a fallback pipeline combining Llama 3.3 70B and Gemini Flash to rewrite resume bullets according to Google's X-Y-Z framework in under 2 seconds.
2. 55/15/15/15 Heuristic Simulator: Evaluates resumes across Hard Skills (${toolList}), Metric Quantification (${metricSample}), Leadership, and Layout Integrity.
3. Employer Red Flag Scanner: Automatically flags predatory job listings (${profile.redFlagsSample}) so candidates avoid toxic environments.
4. Client-Side HTML5 Canvas Scorecards: Users can generate verified social proof badges exportable to LinkedIn.

Our Growth Loop:
When candidates optimize their resume score from ~58% to 92%+, they unlock bonus evaluation scans by sharing their verified score badge with peers. This peer-to-peer viral mechanism drives qualified candidate referrals without paid acquisition spend.

Tech stack: Next.js 16 App Router, Turbopack, Tailwind v4, client-side PDF/DOCX extractors.

Happy to answer questions about prompt engineering, keyword extraction algorithms, and building tools for job seekers!`;

  // 7. VISUAL CREATIVES (Nano Banana Prompt + 10s Video Script)
  const creativeContent =
    extractedCreative ||
    `[NANO BANANA / MIDJOURNEY IMAGE PROMPT]
${profile.imagePromptTheme}, sleek obsidian glass holographic user interface analyzing a resume for "${profile.heroRole}", glowing neon cyan and emerald green match score rings displaying "94% ATS MATCH", futuristic cybernetic data nodes, cinematic studio lighting, photorealistic 8k octane render, hyper-detailed commercial tech aesthetics --ar 16:9 --style raw

[10-SECOND VIRAL VIDEO SCRIPT (Reels / Shorts / TikTok / Google Vids / Veo)]
• 0:00 - 0:03 (HOOK)
  - Visual: Close-up of a frustrated job seeker (${profile.heroRole}) staring at a screen with a generic rejection: “Unfortunately, we chose another candidate.”
  - On-screen text: “Why is your resume rejected in 2 minutes?”
  - Voiceover: “Think a human reads your resume? No — a bot scanner rejects you before a person ever sees it!”

• 0:03 - 0:07 (PAIN & DEMO)
  - Visual: Screen recording of LaunchPad AI PRO. A resume is uploaded. Red missing skills (${toolList}) are instantly woven into the experience, and the score jumps from 58% to 94%.
  - On-screen text: “Google X-Y-Z formula + beating ATS filters”
  - Voiceover: “Upload your resume to LaunchPad AI — the neural network quantifies your bullets in a minute and gets you past the bots!”

• 0:07 - 0:10 (CTA / CALL TO ACTION)
  - Visual: Clean export into Harvard ATS format + a badge with "$3.50 first month, then $5/mo" pops up.
  - On-screen text: “Check your resume for free 👉 LaunchPad AI PRO”
  - Voiceover: “Link in bio. Check your ATS score right now!”`;

  return {
    roleName: profile.heroRole,
    featureName: feature.label,
    tone,
    createdAt: new Date().toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      hour: "2-digit",
      minute: "2-digit",
    }),
    channels: {
      pikabu: {
        id: "pikabu",
        title: `Reddit: Storytelling for ${profile.heroRole}`,
        platformName: "Reddit",
        badge: "NO LINKS • $3.50 FIRST MONTH",
        rulesHint: "Strictly no links (ban risk). First-person storytelling, PRO at $3.50 first month, then $5/mo.",
        content: pikabuContent,
      },
      tenchat: {
        id: "tenchat",
        title: `X (Twitter): Expert Breakdown (${profile.heroRole})`,
        platformName: "X (Twitter)",
        badge: "LINK IN 1ST COMMENT • ZEUS",
        rulesHint: "Business breakdown, bullets, reminder to leave the link in the first comment, question at the end.",
        content: tenchatContent,
      },
      linkedin: {
        id: "linkedin",
        title: `LinkedIn: Viral Hook (${profile.heroRole})`,
        platformName: "LinkedIn",
        badge: "HOOK • ✅ BULLETS • COMMENT BAIT",
        rulesHint: "Hook above the “see more” button, ✅ bullets, comment bait: “Drop your title — I'll review it.”",
        content: linkedinContent,
      },
      vc: {
        id: "vc",
        title: `Medium / Substack: Case 58% ➔ 94% (${profile.heroRole})`,
        platformName: "Medium / Substack",
        badge: "CASE 58% -> 94% • GOOGLE X-Y-Z",
        rulesHint: "Quantified metrics, error breakdown, clear before/after case, and funnel results.",
        content: vcContent,
      },
      hashnode: {
        id: "hashnode",
        title: `Hashnode / Medium: Technical Career Deep Dive`,
        platformName: "Hashnode / Medium",
        badge: "ENGLISH • TECHNICAL ARCHITECTURE",
        rulesHint: "In-depth English article on ATS heuristics, 55/15/15/15 formula, and parser architecture.",
        content: hashnodeContent,
      },
      indiehackers: {
        id: "indiehackers",
        title: `Indie Hackers: Build in Public Update`,
        platformName: "Indie Hackers",
        badge: "BUILD IN PUBLIC • NO VERCEL LINKS",
        rulesHint: "Strictly NO .vercel.app links, NO forbidden promotional words ('free', 'discount'). MRR & tech focus.",
        content: indiehackersContent,
      },
      creative: {
        id: "creative",
        title: `Creatives: Nano Banana Prompt + 10s Video Script`,
        platformName: "Creatives (AI Image & Video)",
        badge: "NANO BANANA • VEO / REELS 10 SEC",
        rulesHint: "A ready art prompt for Nano Banana/Midjourney + a shot-by-shot vertical video script.",
        content: creativeContent,
      },
    },
  };
}

function extractSection(text: string | undefined, tag: string): string | null {
  if (!text) return null;
  const regex = new RegExp(`===${tag}===([\\s\\S]*?)(?:===|$)`, "i");
  const match = text.match(regex);
  if (match && match[1] && match[1].trim().length > 40) {
    return match[1].trim();
  }
  return null;
}
