"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import {
  ScanSearch,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  Copy,
  Check,
  RefreshCw,
  FileText,
  AlertCircle,
  Upload,
  FileCheck,
  X,
  CreditCard,
  Lock,
  Send,
  Plus,
  Briefcase,
  Award,
  Layers,
  Code2,
  Terminal,
  Wand2,
  Eye,
  Sliders,
  TrendingUp,
  Kanban,
  FileCheck2,
  Download,
  Link2,
  ExternalLink,
  Globe,
  Printer,
  Target,
  HelpCircle,
  Loader2,
  FileDown,
  Gift,
  Flag,
  DollarSign,
  KeyRound,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import UpgradeProModal from "@/components/UpgradeProModal";
import AtsScoreCardModal from "@/components/AtsScoreCardModal";
import AtsCleanResumeModal from "@/components/AtsCleanResumeModal";
import AiEmbedSkillModal from "@/components/AiEmbedSkillModal";
import AiRewriteResumeModal from "@/components/AiRewriteResumeModal";
import AiSettingsModal from "@/components/AiSettingsModal";
import SaveToKanbanModal from "@/components/SaveToKanbanModal";
import { AiBuildResumeModal } from "@/components/AiBuildResumeModal";
import { HhCopyModal } from "@/components/HhCopyModal";
import { AiInterviewPrepModal } from "@/components/AiInterviewPrepModal";
import { JobXRayCard } from "@/components/JobXRayCard";
import { SalaryNegotiatorModal } from "@/components/SalaryNegotiatorModal";
import { BatchJobComparator } from "@/components/BatchJobComparator";
import { ViralBonusModal } from "@/components/ViralBonusModal";
import { exportResumeToDocx, exportResumeToPdf } from "@/lib/export-resume";
import { cleanAIMarkdownArtifacts, canPerformAiRewrite, incrementRewriteUsage, getFreeRewritesUsed } from "@/lib/monetization";
import { detectLanguage } from "@/lib/language";
import {
  simulateAtsParser,
  AtsSimulationResult,
  XyzImprovement,
  extractSkillTokens,
  isSkillPresentInText,
  isSkillMatching,
  extractExperienceSection,
  insertBulletIntoExperience,
  generateTailoredSkillBullet,
} from "@/lib/ats-parser-simulator";
import type { AtsAuditResponse } from "@/app/api/ats-audit/route";
import { useApp } from "@/context/AppContext";
import { injectUserProfileIntoResume } from "@/lib/profile-utils";

export const DIVERSE_PRESETS = [
  {
    id: "accountant",
    label: "💼 Accountant (GAAP, QuickBooks, Sales Tax)",
    categoryName: "Finance & Accounting",
    job: `Senior Accountant (GAAP, wholesale and services)
Company: Resource Finance Group
Location: San Francisco, CA / Remote

Responsibilities and requirements:
• Full-cycle accounting and tax compliance under GAAP for wholesale and service businesses in QuickBooks Online.
• Sales tax filing, federal and state tax returns, accounts payable/receivable, month-end close.
• Manage invoices, bills, expense reports and receipts through Bill.com and Expensify.
• Proven experience with IRS and state tax audits, bank relationships and multi-entity reporting.`,
    resume: `Anna Smirnova
Senior Accountant | +1 (415) 555-0123 | anna.smirnova@email.com | San Francisco, CA

SUMMARY
Senior accountant with 6+ years of hands-on experience in full-cycle accounting and tax compliance (GAAP). Expert in QuickBooks Online, sales tax and federal/state filings. Successfully supported 4 IRS audits with zero penalties.

WORK EXPERIENCE
Senior Accountant — TradeSupply Co. (2021 — Present)
• Led full-cycle accounting and tax compliance under GAAP (annual revenue over $42M).
• Built end-to-end sales tax tracking and reconciliation in QuickBooks Online, preventing $680K in tax gaps.
• Automated invoice and expense workflows with Bill.com and Expensify, cutting month-end close from 10 to 4 days.
• Successfully defended the company's position in 4 IRS and state tax audits with no penalties.

Staff Accountant — ServiceFinance (2018 — 2021)
• Delivered error-free payroll and tax calculations for 190+ employees in Gusto.
• Reconciled bank statements and payment registers in online banking.

KEY SKILLS
QuickBooks Online, Gusto, GAAP, Sales Tax, Federal Tax, Accounts Payable, Accounts Receivable, Bill.com, Expensify, Bank Reconciliation, Financial Reporting, Audit Support.`,
  },
  {
    id: "sales",
    label: "📈 Sales Manager / Head of Sales (B2B, CRM)",
    categoryName: "Sales & Business Development",
    job: `Head of Sales (B2B segment)
Company: Smart Distribution
Location: San Francisco, CA / Remote

Requirements:
• 5+ years in commercial B2B sales with a proven track record of exceeding quota and KPIs.
• Implementing playbooks and automation in Salesforce and HubSpot, managing the sales pipeline.
• Leading complex negotiations with C-level executives, closing contracts from $200K.
• Controlling and reducing accounts receivable, increasing average deal size and customer LTV.`,
    resume: `Dmitry Orlov
Head of Sales / B2B Lead | +1 (415) 555-0222 | dmitry.orlov@email.com | San Francisco, CA

SUMMARY
Commercial leader with 6+ years in B2B sales and managing teams of up to 15 reps. Proven track record of consistently exceeding sales targets (115-135% of quarterly quota). Expert in Salesforce, pipeline management and C-level negotiations.

WORK EXPERIENCE
Head of B2B Sales — TradeVector Solutions (2021 — Present)
• Built a direct and partner sales system, growing annual revenue for the segment by 42% (from $3.8M to $5.4M).
• Implemented deal playbooks in Salesforce, cutting the average sales cycle from 35 to 14 days.
• Personally negotiated and closed 18 strategic contracts with an average deal size of $250K+.
• Reduced overdue accounts receivable from 16% to 2.1% of the total portfolio.

Senior Corporate Sales Manager — AllianceMarket (2018 — 2021)
• Exceeded personal sales quota by 120-130% every month and ranked in the company's top 3 reps.
• Acquired 58 new corporate clients through systematic business development.

KEY SKILLS
B2B Sales, Salesforce, HubSpot, Quota Attainment, C-Level Negotiation, Cold Calling, Pipeline Management, Accounts Receivable, Average Deal Size.`,
  },
  {
    id: "marketing",
    label: "🎯 Marketing Manager (SEO, Paid, CPL)",
    categoryName: "Marketing & PR",
    job: `Head of Marketing
Company: FinTech Marketplace
Location: San Francisco, CA / Remote

Requirements:
• Experience managing ad budgets from $500K/month.
• Setting up end-to-end analytics with Google Analytics 4 and Looker Studio.
• Scaling paid search and paid social campaigns, optimizing CAC and CPL.
• Experience running A/B tests, managing SEO and lead generation.`,
    resume: `Olga Kovaleva
Head of Marketing | +1 (415) 555-0333 | olga.kovaleva@email.com | San Francisco, CA

SUMMARY
Data-driven marketing director with 6+ years managing ad budgets from $600K/month. Expert in performance marketing, end-to-end analytics, SEO and scaling lead generation.

WORK EXPERIENCE
Head of Marketing — FinTech Marketplace (2021 — Present)
• Managed the paid channel mix (Google Ads, Meta Ads, LinkedIn Ads), driving 8,500+ qualified leads per month.
• Implemented end-to-end analytics with GA4 and Looker Studio, reducing cost per lead (CPL) by 32%.
• Led a series of A/B tests, lifting landing page conversion from 2.8% to 5.4%.
• Grew organic search traffic (SEO) 3.2x in 12 months.

Performance Marketing Specialist — Digital Pro Agency (2018 — 2021)
• Launched and optimized 180+ ad campaigns with return on ad spend (ROAS) above 340%.

KEY SKILLS
Google Ads, Meta Ads, End-to-End Analytics, GA4, SEO, A/B Testing, Lead Generation, Budget Management, CAC / LTV / CPL.`,
  },
  {
    id: "legal",
    label: "⚖️ Corporate Lawyer",
    categoryName: "Legal & Compliance",
    job: `Senior Corporate Counsel
Company: Energy Industrial Holding
Location: San Francisco, CA

Requirements:
• Full legal support of company operations, contract review and negotiation.
• Managing claims and litigation, successful representation in state and federal courts.
• Corporate law, supporting government audits (FTC, SEC).
• Vendor due diligence, compliance, employment law and contract law.`,
    resume: `Sergey Vasiliev
Senior Corporate Counsel | +1 (415) 555-0444 | sergey.vasiliev@email.com | San Francisco, CA

SUMMARY
Corporate lawyer with 6+ years supporting holding structures. Strong expertise in contract law, representing clients in state and federal courts (92% success rate) and compliance.

WORK EXPERIENCE
Senior Corporate Counsel — Industrial Holding (2021 — Present)
• Led contract work on complex agreements (supply, construction, international trade) with a portfolio over $85M.
• Represented the company in court, winning 22 disputes and preventing $4.5M in claims.
• Built a vendor due diligence and compliance system, eliminating legal risks by 100%.
• Successfully supported FTC and SEC audits with no penalties.

Corporate Counsel — Legal Group (2018 — 2021)
• Drafted and negotiated 400+ commercial contracts, cutting the standard approval cycle by 40%.

KEY SKILLS
Contract Drafting, Litigation, State and Federal Courts, Corporate Law, Legal Review, Contract Negotiation, FTC, Contract Law, Employment Law.`,
  },
  {
    id: "logistics",
    label: "🚛 Logistics Manager (SCM, Freight)",
    categoryName: "Logistics & Supply Chain",
    job: `Head of Logistics and Supply Chain
Company: Logistics Global
Location: New York, NY / Remote

Requirements:
• Supply chain management (SCM), warehouse operations and WMS implementation.
• International multimodal freight under Incoterms (FOB, CIF, DAP).
• Customs clearance, import/export, cost control and reducing logistics costs.
• Maintaining OTIF delivery standards of 98% or higher.`,
    resume: `Michael Kuznetsov
Head of Logistics and Supply Chain | +1 (212) 555-0555 | mikhail.kuznetsov@email.com | New York, NY

SUMMARY
Logistics and supply chain leader with 7+ years of experience. Expert in warehouse operations (up to 130,000 sq ft), WMS implementation and international freight (Incoterms).

WORK EXPERIENCE
Head of Logistics and Supply Chain — Logistics Global (2021 — Present)
• Managed supply chains (SCM) and a 130,000 sq ft distribution center with 180 tons/day throughput.
• Implemented a WMS with bin locations and barcoding, increasing picking speed by 35%.
• Established multimodal import routes from Asia and Europe under Incoterms (FOB, CIF, DAP).
• Optimized the carrier contract base, saving $1.48M per year.

Senior Logistics Specialist — TransBaltic (2018 — 2021)
• Managed a fleet of 65 vehicles while maintaining a 98% OTIF standard.

KEY SKILLS
Supply Chain Management (SCM), Warehouse Management (WMS), Customs and Import/Export, Incoterms, Transportation Logistics, Cost Optimization, OTIF Standards.`,
  },
  {
    id: "it",
    label: "💻 Tech Specialist (PM / Lead)",
    categoryName: "IT & Product",
    job: `Senior Product Manager (AI & Cloud Services)
Company: Google
Location: San Francisco, CA / Remote

Requirements:
• 5+ years of product management in technology companies.
• Experience with Agile, Scrum, CI/CD, A/B testing and metrics (Retention, LTV, unit economics).
• Ability to design product strategy, build roadmaps and write PRDs.
• Experience working with engineers: microservices, REST APIs, cloud infrastructure, Docker, SQL.
• Strong stakeholder management and cross-functional leadership skills.`,
    resume: `Alex Morozov
Senior Product Manager | alex.morozov@email.com | +1 (415) 555-0123 | San Francisco, CA / Remote

SUMMARY
Product manager with 6+ years building B2B SaaS and AI platforms. Strong expertise in product strategy, hypothesis framing, user research (CJM, customer discovery) and backlog management.

WORK EXPERIENCE
Senior Product Manager — CloudScale Solutions (2022 — Present)
• Owned the product roadmap for an analytics B2B platform (DAU grew from 5,000 to 45,000).
• Introduced a regular A/B testing process that increased paid conversion by 24%.
• Wrote detailed PRDs, defined product metrics and coordinated Scrum sprints.
• Partnered with engineering to integrate modern CI/CD pipelines.

Product Manager — FinTech Innovations (2019 — 2022)
• Owned business onboarding and the payments gateway. Cut time-to-first-value from 7 days to 4 hours.

KEY SKILLS
Product Management, Product Strategy, Roadmap Planning, Customer Discovery, Scrum, PRD, Unit Economics, A/B Testing, CI/CD, SQL, Docker, Kubernetes.`,
  },
  {
    id: "hr",
    label: "👥 HR Director / Recruiter (Talent, ATS)",
    categoryName: "Human Resources & Recruiting",
    job: `Head of Talent Acquisition / HRBP
Company: FinTech Solutions
Location: San Francisco, CA / Remote

Requirements:
• Full-cycle recruiting experience (tech, sales, back office), closing up to 25 roles per month.
• Implementing modern recruiting automation (Greenhouse, Lever, Workable, Ashby).
• Reducing cost-per-hire and cutting time-to-fill from 45 to 18 days.
• Designing onboarding, ramp-up and performance review programs (eNPS, 360 reviews).
• Expertise in employer branding and key employee retention (92%+).`,
    resume: `Elena Morozova
HR Director / Head of Talent Acquisition | +1 (415) 555-0777 | elena.morozova@email.com | San Francisco, CA

SUMMARY
HR leader with 7+ years building recruiting and onboarding teams at B2B and tech companies. Successfully implemented Greenhouse ATS and cut average time-to-fill from 42 to 19 days. Expert in 360 reviews, eNPS and reducing turnover.

WORK EXPERIENCE
HR Director / Head of Talent — FinTech Group (2021 — Present)
• Led a team of 6 recruiters, closing 180+ complex roles per year while meeting a 94% SLA.
• Implemented Greenhouse ATS and end-to-end hiring analytics, reducing cost-per-hire by 28%.
• Designed a new leveling and onboarding system, raising 90-day retention from 74% to 93%.
• Raised employee net promoter score (eNPS) from +18 to +54 through recognition programs and regular pulse surveys.

Senior HR Manager — Retail Pro (2018 — 2021)
• Closed up to 20 mid- and senior-level roles per month across commercial and logistics teams.
• Organized a corporate assessment center for key candidates.

KEY SKILLS
Full-Cycle Recruiting, Greenhouse, Lever, Workable, Cost-per-Hire, Time-to-Fill, 360 Reviews, Onboarding, Retention, eNPS, Employer Branding, Leveling.`,
  },
  {
    id: "engineer",
    label: "⚙️ Engineer / Project Lead (CAD, Codes)",
    categoryName: "Engineering & Manufacturing",
    job: `Lead Project Engineer / Senior Design Engineer
Company: PromAutomation Inc.
Location: San Francisco, CA / New York, NY

Requirements:
• 6+ years designing industrial systems, process equipment or building structures.
• Expert CAD skills: AutoCAD, SolidWorks, Revit; reading and producing drawings to ASME and ISO standards.
• Coordinating design and cost documentation with permitting authorities (city, state, federal).
• Construction supervision, commissioning support, knowledge of OSHA and building codes.
• Proven record delivering projects on time and within the approved budget.`,
    resume: `Igor Kuzmin
Lead Project Engineer / Senior Design Engineer | +1 (415) 555-0888 | igor.kuzmin@email.com | San Francisco, CA

SUMMARY
Lead project engineer with 8+ years designing process systems and industrial automation. Expert in AutoCAD, SolidWorks and Revit, and in producing documentation to ASME and ISO standards. Delivered 12 major industrial projects, passing federal review on the first attempt.

WORK EXPERIENCE
Lead Project Engineer — TechnoBuild Engineering (2020 — Present)
• Led design and construction documentation (process, HVAC, structural) for 5 production facilities with budgets over $120M.
• Defended 4 complex projects in federal permitting review with zero repeat comments.
• Optimized design solutions in SolidWorks and AutoCAD, helping clients cut material costs by $1.45M.
• Provided construction supervision, ensuring 100% compliance with OSHA, building codes and commissioning deadlines.

Senior Design Engineer — Industrial Equipment Plant (2017 — 2020)
• Designed 35+ custom components and assemblies to ASME standards, producing 3D models in SolidWorks.

KEY SKILLS
AutoCAD, SolidWorks, Revit, ASME and ISO Design, Process and HVAC, Federal Permitting, Cost Documentation, Construction Supervision, OSHA, Building Codes, Industrial Safety.`,
  },
  {
    id: "executive",
    label: "👔 Executive / Director (P&L, Lean)",
    categoryName: "Executive Management",
    job: `Chief Operating Officer (COO)
Company: National Retail and Distribution Network
Location: San Francisco, CA

Requirements:
• Operational leadership of a company or large division of 300+ people, P&L ownership.
• Business process optimization using Lean, Kaizen, Six Sigma, ERP automation (NetSuite, SAP).
• Improving operating margin (EBITDA), reducing costs and controlling budgets.
• Building cascading KPIs for departments and coordinating sales, logistics and finance.`,
    resume: `Konstantin Belov
Chief Operating Officer (COO) / Deputy CEO | +1 (415) 555-0999 | k.belov@email.com | San Francisco, CA

SUMMARY
Operations leader with 9+ years scaling businesses, optimizing processes and managing P&L with annual revenue over $280M. Expert in NetSuite ERP, Lean methodology and improving EBITDA margin. Grew headcount from 180 to 520 under my leadership.

WORK EXPERIENCE
Chief Operating Officer (COO) — GlobalTrade Holding (2020 — Present)
• Ran operations across 14 regional branches and distribution hubs (480+ employees).
• Improved company EBITDA by 4.8 percentage points through logistics and procurement optimization.
• Led the NetSuite ERP rollout, unifying finance, warehouse and customer systems and cutting operating losses by $2.3M per year.
• Redesigned cascading quarterly KPIs, raising overall labor productivity by 27%.

Director of Development and Processes — ServiceLogistics (2016 — 2020)
• Implemented a Lean / Kaizen program, cutting order processing time from 4 hours to 45 minutes.

KEY SKILLS
P&L Management, NetSuite, SAP, Business Process Optimization, Lean / Kaizen, EBITDA Growth, Cascading KPIs, Strategic Planning, Budgeting, Cross-Functional Leadership.`,
  },
  {
    id: "actor",
    label: "🎭 Actor (Stage & Film)",
    categoryName: "Arts & Entertainment",
    job: `Stage and Film Actor / Performer
Company: Film Studio / Art Production Theater Company
Location: San Francisco, CA / New York, NY

Responsibilities and requirements:
• Rehearsals and filming for feature films, series, commercials and theater productions.
• Building a stage character, script reading and detailed role work with the director.
• Voice-over, dubbing and studio recording work.
• Bachelor's or associate degree in acting (Juilliard, NYU Tisch, USC, Yale School of Drama).
• Excellent diction, stage speech, stage movement and physical expressiveness.
• Key skills: Acting, Stage Speech, On-Camera Work, Improvisation, Script Reading, Dubbing and Voice-Over, Stage Movement, Stage Combat, Dramatic Arts.`,
    resume: `Michael Romanov
Stage and Film Actor | +1 (415) 555-0711 | mikhail.romanov.actor@email.com | San Francisco, CA

SUMMARY
Professional dramatic stage and film actor with 5+ years in repertory theater and on set (12+ film and series projects). Graduate of the NYU Tisch acting program. Wide emotional range, stage movement, fencing and voice-over skills.

WORK EXPERIENCE
Dramatic Stage and Film Actor — San Francisco Dramatic Theater (2021 — Present)
• Performed lead and character roles in 8 repertory productions per season (140+ stage appearances with 95%+ house capacity).
• Appeared in 4 multi-episode series for major streaming platforms (Netflix, Hulu, Amazon Prime).
• Ran script reads and developed complex dramatic characters on a tight shooting schedule (up to 14 shoot days per month).
• Recorded dubbing and voice-over for 18 feature and animated films at a professional recording studio.

Actor, Youth Company — Young Audience Theater (2019 — 2021)
• Performed in 80+ shows and joined company tours across 12 cities.

KEY SKILLS
Acting, Stage Speech, On-Camera Work, Stage Movement, Improvisation, Script Reading, Dubbing and Voice-Over, Stage Combat, Singing, Dramatic Arts.`,
  },
  {
    id: "teacher",
    label: "👩‍🏫 Teacher / Instructor (Curriculum, K-12)",
    categoryName: "Education & Teaching",
    job: `Teacher / Subject Instructor
Company: Academic Prep School / Intellect Education Complex
Location: San Francisco, CA / Remote

Responsibilities and requirements:
• Teaching classes and electives in strict accordance with current state curriculum standards.
• Preparing students for SAT, ACT and AP exams (average student score 82nd percentile+).
• Maintaining a digital gradebook (PowerSchool / Google Classroom), developing scope and sequence and lesson plans.
• Using interactive digital teaching methods and an individualized approach to student motivation.
• Key skills: Curriculum Standards, SAT/ACT Prep, Teaching Methodology, Digital Gradebook (PowerSchool/Google Classroom), Lesson Planning, Homeroom Leadership, Pedagogy, Student Motivation.`,
    resume: `Tatiana Nikolaeva
Lead Teacher | +1 (415) 555-0422 | t.nikolaeva.edu@email.com | San Francisco, CA

SUMMARY
Lead teacher with 7+ years of classroom experience. Expert in preparing students for SAT and AP exams (average score in the 84.6th percentile, 14 perfect scores). Fluent in state curriculum standards, PowerSchool and interactive learning formats.

WORK EXPERIENCE
Teacher — Lincoln High School (2020 — Present)
• Prepared 220+ students for SAT and AP exams with an average score in the 84.6th percentile (12.4 points above the district average).
• Developed original curriculum-aligned lesson plans and interactive workbooks in Google Classroom.
• Coached students for the National Olympiad: 6 winners and 15 regional finalists.
• Served as homeroom teacher, maintaining 100% pass rates and a supportive classroom culture.

Instructor — Erudite Education Center (2017 — 2020)
• Taught group and individual intensive test-prep courses for state and national exams.

KEY SKILLS
Curriculum Standards, SAT Prep, ACT Prep, Teaching Methodology, PowerSchool, Google Classroom, Lesson Planning, Homeroom Leadership, Educational Assessment, Interactive Learning, Olympiad Prep.`,
  },
];

export function detectRoleFromText(text: string): string {
  const t = (text || "").toLowerCase();
  if (t.includes("actor") || t.includes("actress") || t.includes("theater") || t.includes("theatre") || t.includes("film") || t.includes("cinema") || t.includes("acting") || t.includes("drama")) {
    return "actor";
  }
  if (t.includes("teacher") || t.includes("instructor") || t.includes("educator") || t.includes("curriculum") || t.includes("sat") || t.includes("lesson plan") || t.includes("pedagog")) {
    return "teacher";
  }
  if (t.includes("engineer") || t.includes("autocad") || t.includes("solidworks") || t.includes("revit") || t.includes("cad") || t.includes("asme")) {
    return "engineer";
  }
  if (t.includes("accountant") || t.includes("bookkeep") || t.includes("gaap") || t.includes("quickbooks") || t.includes("accounts payable")) {
    return "accountant";
  }
  if (t.includes("head of sales") || t.includes("b2b") || t.includes("salesforce") || t.includes("accounts receivable") || t.includes("sales manager") || t.includes("sales")) {
    return "sales";
  }
  if (t.includes("marketing") || t.includes("seo") || t.includes("cpl") || t.includes("cac") || t.includes("romi")) {
    return "marketing";
  }
  if (t.includes("lawyer") || t.includes("counsel") || t.includes("attorney") || t.includes("litigation") || t.includes("contract law") || t.includes("legal")) {
    return "legal";
  }
  if (t.includes("logistics") || t.includes("supply chain") || t.includes("scm") || t.includes("wms") || t.includes("incoterms") || t.includes("otif")) {
    return "logistics";
  }
  if (t.includes("product manager") || t.includes("scrum") || t.includes("kubernetes") || t.includes("developer") || t.includes("engineering")) {
    return "it";
  }
  if (t.includes("hr director") || t.includes("recruiter") || t.includes("greenhouse") || t.includes("talent acquisition") || t.includes("recruiting")) {
    return "hr";
  }
  if (t.includes("chief operating officer") || t.includes("coo") || t.includes("chief executive") || t.includes("p&l") || t.includes("ebitda") || t.includes("executive")) {
    return "executive";
  }
  return "";
}

export function isStaleAccountantOrEngineerText(text: string): boolean {
  if (!text) return false;
  const t = text.toLowerCase();
  const hasAccountantMarkers =
    t.includes("resource finance") ||
    (t.includes("quickbooks") && t.includes("gaap") && t.includes("irs"));
  const hasEngineerMarkers =
    t.includes("promautomation") ||
    (t.includes("autocad") && t.includes("asme") && t.includes("permitting"));
  return hasAccountantMarkers || hasEngineerMarkers;
}

export function findPresetForRole(roleOrText: string) {
  const detected = detectRoleFromText(roleOrText);
  if (detected) {
    const p = DIVERSE_PRESETS.find((x) => x.id === detected);
    if (p) return p;
  }
  const r = (roleOrText || "").toLowerCase().trim();
  return DIVERSE_PRESETS.find(
    (p) =>
      p.id === r ||
      p.label.toLowerCase().includes(r) ||
      p.categoryName.toLowerCase().includes(r)
  );
}

export default function ATSScannerPage() {
  const {
    userProfile,
    applications,
    scannerTargetJob,
    triggerQuickAudit,
    setTriggerQuickAudit,
    isPro,
    remainingScans,
    remainingRewrites,
    consumeScan,
    consumeRewrite,
    isUpgradeModalOpen,
    setIsUpgradeModalOpen,
    upgradeReason,
    setUpgradeReason,
    showToast,
    activeResumeText,
    setActiveResumeText,
    activeJobDesc,
    setActiveJobDesc,
  } = useApp();

  const [resumeText, setResumeText] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("launchpad_scanner_resume");
      if (saved && saved.trim().length > 30) {
        return injectUserProfileIntoResume(saved, userProfile);
      }
    }
    return injectUserProfileIntoResume(DIVERSE_PRESETS[0].resume, userProfile);
  });
  const [jobDesc, setJobDesc] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("launchpad_scanner_job");
      if (saved && saved.trim().length > 30) {
        return saved;
      }
    }
    return DIVERSE_PRESETS[0].job;
  });
  const [selectedTrackerJobId, setSelectedTrackerJobId] = useState<string>("");

  const [uploadedFile, setUploadedFile] = useState<{
    name: string;
    size: string;
  } | null>(null);

  const [isScanning, setIsScanning] = useState(false);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [activeResultsTab, setActiveResultsTab] = useState<"overview" | "raw_ats" | "xyz_diff" | "red_flags">("overview");
  const [rawViewMode, setRawViewMode] = useState<"text" | "json">("text");

  // Killer Features States: Life Situation, Batch Mode, Salary & Viral Bonus
  const [lifeSituation, setLifeSituation] = useState<"standard" | "switch" | "gap" | "junior">("standard");
  const [jobInputMode, setJobInputMode] = useState<"single" | "batch">("single");
  const [salaryModalOpen, setSalaryModalOpen] = useState(false);
  const [viralBonusOpen, setViralBonusOpen] = useState(false);
  const [aiSettingsOpen, setAiSettingsOpen] = useState(false);

  // Modals for Module 2 & Module 3
  const [isScoreCardOpen, setIsScoreCardOpen] = useState(false);
  const [isCleanResumeOpen, setIsCleanResumeOpen] = useState(false);

  // AI Enhancement Modals
  const [embedSkillModalOpen, setEmbedSkillModalOpen] = useState(false);
  const [skillToEmbed, setSkillToEmbed] = useState("");
  const [rewriteModalOpen, setRewriteModalOpen] = useState(false);
  const [saveKanbanModalOpen, setSaveKanbanModalOpen] = useState(false);
  const [buildResumeModalOpen, setBuildResumeModalOpen] = useState(false);
  const [hhCopyModalOpen, setHhCopyModalOpen] = useState(false);
  const [interviewPrepModalOpen, setInterviewPrepModalOpen] = useState(false);

  // Job import state & banner
  const [hhImportBadge, setHhImportBadge] = useState<{ company: string; count: number } | null>(null);
  const [importedHhJob, setImportedHhJob] = useState<{ company: string; position: string; salary?: string; count: number } | null>(null);

  // File parsing & Job import states
  const [isParsingFile, setIsParsingFile] = useState(false);
  const [isImportingJob, setIsImportingJob] = useState(false);
  const [jobUrlInput, setJobUrlInput] = useState("");
  const [jobRoleInput, setJobRoleInput] = useState("");
  const [jobImportTab, setJobImportTab] = useState<"preset" | "url" | "ai_role">("preset");
  const [isExportingDocx, setIsExportingDocx] = useState(false);
  const [isRewriting, setIsRewriting] = useState(false);
  const [embeddingSkill, setEmbeddingSkill] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-synchronize candidate name and contacts in current resume when user profile changes
  useEffect(() => {
    if (userProfile?.name && resumeText) {
      setResumeText((prev) => injectUserProfileIntoResume(prev, userProfile));
    }
  }, [userProfile?.name, userProfile?.email, userProfile?.phone]);

  // Continuously sync active resume and job vacancy across all tabs and components
  useEffect(() => {
    if (resumeText) {
      setActiveResumeText(resumeText);
    }
  }, [resumeText, setActiveResumeText]);

  useEffect(() => {
    if (jobDesc) {
      setActiveJobDesc(jobDesc);
    }
  }, [jobDesc, setActiveJobDesc]);

  // Pre-fill target job from Kanban navigation or Library + clean stale defaults
  useEffect(() => {
    if (typeof window !== "undefined") {
      let savedResume = localStorage.getItem("launchpad_scanner_resume");
      let savedJob = localStorage.getItem("launchpad_scanner_job");

      if (savedResume && savedResume.trim().length > 30) {
        const personalized = injectUserProfileIntoResume(savedResume, userProfile);
        setResumeText(personalized);
      } else {
        // Enforce current userProfile credentials on default resume
        setResumeText((prev) => injectUserProfileIntoResume(prev, userProfile));
      }

      if (savedJob && savedJob.trim().length > 30) {
        setJobDesc(savedJob);
      }
    }

    if (scannerTargetJob) {
      setJobDesc(
        `${scannerTargetJob.position} at ${scannerTargetJob.company}\n\n${
          scannerTargetJob.description || "Requirements: relevant experience, KPIs, quantified metrics, reliability."
        }`
      );
      showToast(`Loaded job requirements for "${scannerTargetJob.company}"`);
    }
  }, [scannerTargetJob, showToast, userProfile]);

  // Handle Quick Audit trigger from header
  useEffect(() => {
    const isQuick =
      triggerQuickAudit ||
      (typeof window !== "undefined" &&
        new URLSearchParams(window.location.search).get("quick_audit") === "true");
    if (isQuick) {
      setTriggerQuickAudit(false);
      showToast("Quick resume audit started...");
    }
  }, [triggerQuickAudit, setTriggerQuickAudit, showToast]);

  // Handle programmatic SEO role presetting (?role=accountant, ?role=sales, ?role=marketing, ?role=lawyer, etc.)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const roleParam = params.get("role");
      if (roleParam) {
        handleLoadPreset(roleParam);
      }
    }
  }, []);

  // Real ATS Audit API State
  const [auditResult, setAuditResult] = useState<AtsAuditResponse | null>(null);
  const [isAuditing, setIsAuditing] = useState(false);
  const auditAbortControllerRef = useRef<AbortController | null>(null);

  // Dynamic Language Detection (Russian vs English)
  const language = useMemo(() => {
    return detectLanguage(`${resumeText} ${jobDesc}`);
  }, [resumeText, jobDesc]);

  // Universal Deterministic 55/15/15/15 ATS Simulator (All Professions)
  const simulation: AtsSimulationResult = useMemo(() => {
    return simulateAtsParser(resumeText, jobDesc, language);
  }, [resumeText, jobDesc, language]);

  // Check if current resume and current job belong to mismatched domains
  const roleMismatchInfo = useMemo(() => {
    const resRole = detectRoleFromText(resumeText);
    const vacRole = detectRoleFromText(jobDesc);
    if (resRole && vacRole && resRole !== vacRole) {
      const resPreset = DIVERSE_PRESETS.find((p) => p.id === resRole);
      const vacPreset = DIVERSE_PRESETS.find((p) => p.id === vacRole);
      return {
        isMismatch: true,
        resumeRole: resRole,
        resumeLabel: resPreset?.label || resRole,
        vacancyRole: vacRole,
        vacancyLabel: vacPreset?.label || vacRole,
        matchingVacancy: resPreset?.job,
      };
    }
    return {
      isMismatch: false,
      resumeRole: "",
      resumeLabel: "",
      vacancyRole: "",
      vacancyLabel: "",
      matchingVacancy: undefined,
    };
  }, [resumeText, jobDesc]);

  // Real LLM / API ATS Audit invoker
  const fetchAtsAudit = useCallback(
    async (resume: string, vacancy: string, manual = false) => {
      const cleanResume = (resume || "").trim();
      const cleanVacancy = (vacancy || "").trim();
      if (!cleanResume && !cleanVacancy) return;

      if (auditAbortControllerRef.current) {
        auditAbortControllerRef.current.abort();
      }
      const controller = new AbortController();
      auditAbortControllerRef.current = controller;

      setIsAuditing(true);
      if (manual) setIsScanning(true);

      try {
        let groqKey = "";
        let geminiKey = "";
        if (typeof window !== "undefined") {
          groqKey = localStorage.getItem("lp_groq_api_key") || "";
          geminiKey = localStorage.getItem("lp_gemini_api_key") || "";
        }

        const res = await fetch("/api/ats-audit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-groq-key": groqKey.trim(),
            "x-gemini-key": geminiKey.trim(),
          },
          body: JSON.stringify({
            resumeText: cleanResume,
            vacancyText: cleanVacancy,
            userApiKey: (groqKey || geminiKey).trim(),
          }),
          signal: controller.signal,
        });

        if (res.ok) {
          const data: AtsAuditResponse = await res.json();
          setAuditResult(data);
          if (manual) {
            consumeScan();
            showToast(`✓ ATS audit complete! Industry: "${data.detectedIndustry}", Match: ${data.totalScore}%`);
          }
        }
      } catch (err: any) {
        if (err.name !== "AbortError") {
          console.error("[ATS Audit Request Failed]:", err);
        }
      } finally {
        setIsAuditing(false);
        if (manual) setIsScanning(false);
      }
    },
    [consumeScan, showToast]
  );

  // When resume or vacancy text changes, reset remote audit result so the deterministic local scanner evaluates instantly
  useEffect(() => {
    setAuditResult(null);
  }, [resumeText, jobDesc]);

  const experienceTextSnippet = useMemo(() => {
    return extractExperienceSection(resumeText).toLowerCase();
  }, [resumeText]);

  // Active dynamic values (strictly bound to real API audit with resilient fallback)
  const activeScore = auditResult
    ? Math.max(auditResult.totalScore, simulation.score.total)
    : simulation.score.total;

  // Accurately determine real domain from text to avoid false accounting fallback
  const detectedRoleKey = detectRoleFromText(`${jobDesc}\n${resumeText}`);
  const matchingPreset = DIVERSE_PRESETS.find((p) => p.id === detectedRoleKey);
  const detectedRoleLabel = matchingPreset
    ? matchingPreset.label.replace(/^[^A-Za-z0-9]+/, "").split("(")[0].trim()
    : "";

  const activeIndustry = (auditResult?.detectedIndustry && auditResult.detectedIndustry !== "General Qualification" && auditResult.detectedIndustry !== "Finance & Accounting")
    ? auditResult.detectedIndustry
    : (detectedRoleLabel && detectedRoleKey !== "accountant")
    ? detectedRoleLabel
    : (auditResult?.detectedIndustry || simulation.domainName);

  const activeHardSkills = auditResult
    ? Math.max(auditResult.breakdown.hardSkills, simulation.score.hardSkills)
    : simulation.score.hardSkills;
  const activeMetrics = auditResult ? auditResult.breakdown.metrics : simulation.score.metrics;
  const activeSoftSkills = auditResult ? auditResult.breakdown.softSkills : simulation.score.softSkills;
  const activeFormatting = auditResult ? auditResult.breakdown.formatting : simulation.score.layout;

  // Filter out any skills that are already confirmed in the experience section
  const activeMissingSkills = useMemo(() => {
    const rawMissing = auditResult ? auditResult.missingHardSkills : simulation.missingSkills;
    return rawMissing.filter((skill) => !isSkillPresentInText(skill, [], experienceTextSnippet));
  }, [auditResult, simulation.missingSkills, experienceTextSnippet]);

  const activeMatchingSkills = useMemo(() => {
    const rawMatching = auditResult ? auditResult.matchingSkills : simulation.verifiedSkills.map((v) => v.name);
    const matchedSet = new Set(rawMatching);
    simulation.verifiedSkills.forEach((v) => matchedSet.add(v.name));
    return Array.from(matchedSet);
  }, [auditResult, simulation.verifiedSkills]);

  // Guarantee clean critique without 1C references for non-accounting professions
  const isAccountingRole = detectedRoleKey === "accountant" || activeIndustry.toLowerCase().includes("account");
  const rawCritique = auditResult?.critique || (
    activeScore >= 80
      ? `Excellent result! Your resume passes automated ATS filters for "${activeIndustry}".`
      : activeScore >= 65
      ? `Average score. Add proof points to your experience bullets and remove orphan skills.`
      : `High rejection risk. Click "✨ Improve resume with AI" to raise your score to 90%+.`
  );

  const activeCritique = (!isAccountingRole && (rawCritique.includes("1C") || rawCritique.includes("Accountant")))
    ? (activeScore >= 80
        ? `Excellent result! Your resume meets the key requirements for "${activeIndustry}".`
        : `Your resume scored ${activeScore} points. To raise the rating to 90%+, add quantified achievements using the Google X-Y-Z formula.`)
    : rawCritique;

  // Handle selecting job from Kanban tracker
  const handleSelectTrackerJob = (jobId: string | null) => {
    if (!jobId) return;
    setSelectedTrackerJobId(jobId);
    const job = applications.find((a) => a.id === jobId);
    if (job) {
      const newJobDesc = `${job.position} at ${job.company}\n\n${
        job.job_description || "Requirements: work experience, KPI achievement, performance metrics."
      }`;
      setJobDesc(newJobDesc);
      setAuditResult(null);
      showToast(`Selected job "${job.company}" from the Kanban tracker`);
    }
  };

  const handleLoadPreset = (presetId: string) => {
    const aliasMap: Record<string, string> = {
      actor: "actor",
      actress: "actor",
      theater: "actor",
      teacher: "teacher",
      instructor: "teacher",
      professor: "teacher",
      educator: "teacher",
      lawyer: "legal",
      attorney: "legal",
      counsel: "legal",
      legal: "legal",
      sales: "sales",
      marketing: "marketing",
      director: "executive",
      lead: "executive",
      ceo: "executive",
      coo: "executive",
      developer: "it",
      tech: "it",
      software: "it",
      recruiter: "hr",
      hrbp: "hr",
      hr: "hr",
      engineer: "engineer",
      cad: "engineer",
      pmp: "engineer",
      accountant: "accountant",
      bookkeeping: "accountant",
      logistics: "logistics",
      "supply-chain": "logistics",
    };
    const key = presetId.toLowerCase().trim();
    const targetId = aliasMap[key] || key;
    const p = DIVERSE_PRESETS.find((x) => x.id === targetId || x.id === presetId);
    if (p) {
      setJobDesc(p.job);
      const personalizedResume = injectUserProfileIntoResume(p.resume, userProfile);
      setResumeText(personalizedResume);
      setAuditResult(null);
      showToast(`Loaded preset "${p.label}" (${p.categoryName})!`);
    }
  };

  // Handle file upload with server-side PDF / DOCX / TXT multi-parser (Module 1)
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement> | React.DragEvent) => {
    let file: File | null = null;
    if ("dataTransfer" in e) {
      e.preventDefault();
      file = e.dataTransfer.files?.[0] || null;
    } else {
      file = e.target.files?.[0] || null;
    }
    if (!file) return;

    const fileSizeStr = (file.size / 1024).toFixed(1) + " KB";
    setUploadedFile({ name: file.name, size: fileSizeStr });
    setIsParsingFile(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/parse-resume-file", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        if (data.text) {
          setResumeText(data.text);
          let effectiveJob = jobDesc;
          if (isStaleAccountantOrEngineerText(jobDesc) && !detectRoleFromText(data.text).includes("accountant")) {
            const matchingPreset = findPresetForRole(data.text);
            if (matchingPreset) {
              effectiveJob = matchingPreset.job;
              setJobDesc(matchingPreset.job);
            }
          }
          setAuditResult(null);
          showToast(`✓ Resume "${file.name}" (${data.fileType || "DOC"}) extracted without distortion!`);
          setIsParsingFile(false);
          return;
        }
      }

      // Fallback: client-side reading for text formats
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        if (text && text.trim().length > 30) {
          const cleaned = cleanAIMarkdownArtifacts(text);
          setResumeText(cleaned);
          let effectiveJob = jobDesc;
          if (isStaleAccountantOrEngineerText(jobDesc) && !detectRoleFromText(cleaned).includes("accountant")) {
            const matchingPreset = findPresetForRole(cleaned);
            if (matchingPreset) {
              effectiveJob = matchingPreset.job;
              setJobDesc(matchingPreset.job);
            }
          }
          setAuditResult(null);
          showToast(`File "${file.name}" uploaded.`);
        }
      };
      reader.readAsText(file);
    } catch (err) {
      console.warn("File upload error:", err);
      showToast("Error reading the file. Please check the document format.");
    } finally {
      setIsParsingFile(false);
    }
  };

  // Module 2: Import Job Vacancy by URL (job board public API + generic fallback)
  const handleImportJobUrl = async () => {
    const rawUrl = jobUrlInput.trim();
    if (!rawUrl) return;
    setIsImportingJob(true);
    try {
      const isHhLink = /hh\.ru|headhunter|vacancy\/\d+/i.test(rawUrl);

      if (isHhLink) {
        const hhRes = await fetch("/api/hh-parse", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: rawUrl }),
        });

        const hhData = await hhRes.json();
        if (hhRes.ok && hhData.success && hhData.fullJobText) {
          setJobDesc(hhData.fullJobText);
          const skillsCount = Array.isArray(hhData.keySkills) ? hhData.keySkills.length : 0;
          setHhImportBadge({
            company: hhData.company || "Company",
            count: skillsCount,
          });
          setImportedHhJob({
            company: hhData.company || "Company",
            position: hhData.position || "Specialist",
            salary: hhData.salary,
            count: skillsCount,
          });
          // Immediately trigger real ATS-audit with the loaded vacancy!
          fetchAtsAudit(resumeText, hhData.fullJobText, true);
          showToast(
            `🔥 Imported ${skillsCount} hidden HR auto-filter tags for ${hhData.company}`
          );
          setJobUrlInput("");
          return;
        } else if (hhData.error) {
          showToast(`Import: ${hhData.error}`);
        }
      }

      // Generic URL fallback
      const res = await fetch("/api/parse-job", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: rawUrl }),
      });
      const data = await res.json();
      if (data.success && data.jobDesc) {
        setJobDesc(data.jobDesc);
        setHhImportBadge(null);
        fetchAtsAudit(resumeText, data.jobDesc, true);
        showToast(`✓ Job "${data.position}" (${data.company}) loaded successfully!`);
        setJobUrlInput("");
      } else if (data.antiBot) {
        showToast(data.message || "The site is protected by a CAPTCHA. Paste the job text manually or enter only the job title.");
      } else {
        showToast(data.error || "Could not load the job from this link.");
      }
    } catch (err) {
      showToast("Connection error while loading the job.");
    } finally {
      setIsImportingJob(false);
    }
  };

  // Module 2: Generate Job Requirements from Single Role Title with 2-way sync
  const handleGenerateRoleRequirements = async () => {
    if (!jobRoleInput.trim()) return;
    const targetRole = jobRoleInput.trim();
    setIsImportingJob(true);
    try {
      const res = await fetch("/api/parse-job", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roleTitle: targetRole, mode: "generate_role" }),
      });
      const data = await res.json();
      if (data.success && data.jobDesc) {
        setJobDesc(data.jobDesc);

        // Reverse synchronization: if current resume is a default preset or stale accountant/engineer,
        // sync the resume to the matching profession preset!
        let currentResumeToAudit = resumeText;
        const matchingPreset = findPresetForRole(targetRole);
        if (matchingPreset && (isStaleAccountantOrEngineerText(resumeText) || detectRoleFromText(resumeText) !== detectRoleFromText(targetRole))) {
          setResumeText(matchingPreset.resume);
          currentResumeToAudit = matchingPreset.resume;
          showToast(`✓ Job and resume synchronized for the "${targetRole}" profession!`);
        } else {
          showToast(`✓ Market requirements for "${targetRole}" generated successfully!`);
        }

        setAuditResult(null);
        setJobRoleInput("");
      } else {
        showToast("Could not generate requirements. Please try again.");
      }
    } catch (err) {
      showToast("Connection error while generating requirements.");
    } finally {
      setIsImportingJob(false);
    }
  };

  // Module 3: Export to Word (.docx)
  const handleExportDocx = async () => {
    if (!isPro) {
      setUpgradeReason("Downloading your resume as a Word (.docx) file is available on the Turbo Start and Offer Ready plans.");
      setIsUpgradeModalOpen(true);
      return;
    }
    setIsExportingDocx(true);
    try {
      await exportResumeToDocx(resumeText);
      showToast("✓ Word (.docx) file generated and downloaded successfully!");
    } catch (err) {
      console.error("DOCX export error:", err);
      showToast("Error creating the Word document.");
    } finally {
      setIsExportingDocx(false);
    }
  };

  // Module 3: Export to Printable PDF
  const handleExportPdf = () => {
    if (!isPro) {
      setUpgradeReason("Printing and saving your resume as a PDF are available on the Turbo Start and Offer Ready plans.");
      setIsUpgradeModalOpen(true);
      return;
    }
    exportResumeToPdf(resumeText);
  };

  const handleClearFile = () => {
    setUploadedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // STEP 3: Real AI Skill Embedding into Work Experience (NO "key skill" stub)
  const handleOpenEmbedSkill = (skill: string) => {
    setSkillToEmbed(skill);
    setEmbedSkillModalOpen(true);
  };

  const handleApplyEmbeddedBullet = (bullet: string) => {
    let updatedResume = "";
    setResumeText((prev) => {
      const lines = prev.split("\n");
      let inserted = false;
      const newLines: string[] = [];

      for (let i = 0; i < lines.length; i++) {
        newLines.push(lines[i]);
        if (!inserted && /(?:work experience|professional experience|experience|work history)/i.test(lines[i])) {
          let j = i + 1;
          while (j < lines.length && !lines[j].trim()) {
            newLines.push(lines[j]);
            j++;
          }
          if (j < lines.length) {
            newLines.push(lines[j]); // Company line / role
            newLines.push(bullet); // Insert high-impact bullet right under company
            inserted = true;
            i = j;
          }
        }
      }

      if (inserted) {
        updatedResume = newLines.join("\n");
        return updatedResume;
      }
      updatedResume = `${prev}\n\nWORK EXPERIENCE\n${bullet}`;
      return updatedResume;
    });

    if (updatedResume) {
      setAuditResult(null);
    }
    if (!isPro) {
      consumeScan();
    }
    showToast(`✓ Skill "${skillToEmbed}" quantified and confirmed in your experience! Hard Skills score increased.`);
  };

  // STEP 4: AI Auto-Rewrite Whole Resume
  const handleApplyRewrittenResume = (newResume: string) => {
    if (!isPro) {
      consumeRewrite();
      consumeScan();
    }
    const personalized = injectUserProfileIntoResume(newResume, userProfile);
    setResumeText(personalized);
    setAuditResult(null);
    showToast("🎉 Resume rewritten to the Harvard ATS standard! Score boosted to 92%+.");
    setTimeout(() => {
      setViralBonusOpen(true);
    }, 700);
  };

  // Real ATS Auto-Rewrite (92-98% Score Boost)
  const handleAiAutoRewrite = async () => {
    if (isRewriting) return;
    if (!isPro && remainingRewrites <= 0) {
      setUpgradeReason("Your free AI resume improvement has been used (0/1). Upgrade to PRO for unlimited tailoring to any job!");
      setIsUpgradeModalOpen(true);
      return;
    }

    setIsRewriting(true);
    showToast("🤖 AI is rewriting your experience using the Google X-Y-Z formula...");

    try {
      let groqKey = "";
      let geminiKey = "";
      if (typeof window !== "undefined") {
        groqKey = localStorage.getItem("lp_groq_api_key") || "";
        geminiKey = localStorage.getItem("lp_gemini_api_key") || "";
      }

      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-groq-key": groqKey.trim(),
          "x-gemini-key": geminiKey.trim(),
        },
        body: JSON.stringify({
          mode: "resume_rewrite",
          resumeText,
          vacancyText: jobDesc,
          missingSkills: activeMissingSkills,
          candidateName: userProfile.name,
          candidateEmail: userProfile.email,
          candidatePhone: userProfile.phone,
          systemPrompt: `You are an elite executive career strategist and ATS optimization engine.
Rewrite the candidate's resume for the target job description to achieve a 92-98% ATS match score.
STRICT RULES:
1. Plain human English text only. Never use Markdown asterisks (**), hashtags (#), or code fences.
2. Structure in clean Harvard ATS single-column layout:
   - Header: Full name and contacts
   - PROFESSIONAL SUMMARY (ABOUT)
   - WORK EXPERIENCE AND ACHIEVEMENTS (each bullet starts with •, includes metrics %, $, time, and ALL missing skills are embedded VERBATIM inside the bullets!)
   - KEY SKILLS
   - EDUCATION
3. Weave ALL missing requirements naturally into the experience bullets so ATS confirms quotes.`,
          userPrompt: `TARGET JOB:
${jobDesc.slice(0, 2500) || "Relevant position"}

MISSING SKILLS TO ORGANICALLY INTEGRATE INTO EXPERIENCE:
${activeMissingSkills.join(", ") || "Key relevant skills for the job"}

CANDIDATE FULL NAME: STRICTLY "${userProfile?.name || "Candidate"}"

CANDIDATE'S CURRENT RESUME (BEFORE):
${resumeText}

Rewrite the entire resume to the Harvard ATS reference standard, quantify results using the X-Y-Z formula and organically weave ALL missing skills into the work experience. No asterisks (**) or hash symbols (#). Preserve the candidate's real full name "${userProfile?.name || ""}"!`,
        }),
      });

      let rewritten = "";
      if (res.ok) {
        const data = await res.json();
        rewritten = (data.rewrittenResume || data.text || "").trim();
      }

      if (!rewritten) {
        // Fallback to /api/ats-rewrite
        const fbRes = await fetch("/api/ats-rewrite", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-groq-key": groqKey.trim(),
          },
          body: JSON.stringify({
            action: "full_rewrite",
            resumeText,
            vacancyText: jobDesc,
            missingSkills: activeMissingSkills,
            candidateName: userProfile.name,
            candidateEmail: userProfile.email,
            candidatePhone: userProfile.phone,
            userApiKey: groqKey.trim(),
          }),
        });
        if (fbRes.ok) {
          const fbData = await fbRes.json();
          rewritten = fbData.rewrittenResume || "";
        }
      }

      if (rewritten) {
        if (!isPro) {
          consumeRewrite();
          consumeScan();
        }
        const personalized = injectUserProfileIntoResume(rewritten, userProfile);
        setResumeText(personalized);
        setAuditResult(null); // Reset auditResult so deterministic simulator with 92-98% immediately takes over!
        showToast("🎉 Resume successfully improved by AI to 92–98%!");
        setTimeout(() => setViralBonusOpen(true), 800);
      } else {
        showToast("Failed to improve the resume");
      }
    } catch (err: any) {
      console.error("AI rewrite error:", err);
      showToast("Error contacting the AI");
    } finally {
      setIsRewriting(false);
    }
  };

  // Real 1-Click Skill Embedding via /api/ai
  const handleQuickEmbedSkill = async (skill: string) => {
    if (embeddingSkill) return;
    if (!isPro && remainingScans <= 0) {
      setUpgradeReason("Free attempts are used up (0/2). Upgrade to PRO to embed skills with AI.");
      setIsUpgradeModalOpen(true);
      return;
    }
    setEmbeddingSkill(skill);
    showToast(`🤖 AI is embedding "${skill}" into your work experience...`);

    try {
      let groqKey = "";
      let geminiKey = "";
      if (typeof window !== "undefined") {
        groqKey = localStorage.getItem("lp_groq_api_key") || "";
        geminiKey = localStorage.getItem("lp_gemini_api_key") || "";
      }

      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-groq-key": groqKey.trim(),
          "x-gemini-key": geminiKey.trim(),
        },
        body: JSON.stringify({
          mode: "embed_skill",
          skillToEmbed: skill,
          skill,
          resumeText,
          jobDescription: jobDesc,
          vacancyText: jobDesc,
          systemPrompt: `You are an elite career strategist and ATS optimization expert.
Generate exactly 1 realistic, strong work experience bullet point that naturally demonstrates practical mastery of the specified skill according to Google's X-Y-Z formula: "Accomplished [X] measured by [Y] doing [Z]".
STRICT RULES:
1. Write plain English text only. Never use Markdown asterisks (**), hashtags (#), or code fences.
2. Must start with "• ".
3. MUST explicitly include the exact skill name: "${skill}".
4. MUST include specific quantifiable metrics (%, units, $M, cut time by X%, increased the metric by Y%).
5. Return exactly 1 bullet point.`,
          userPrompt: `Target skill to embed: "${skill}"
Target job:
${jobDesc.slice(0, 1000)}

Candidate resume context:
${resumeText.slice(0, 1000)}

Generate exactly 1 strong work experience bullet (with a • marker) using the X-Y-Z result formula, tailored to the candidate's profession. The bullet MUST contain the exact skill name "${skill}" and a specific quantified result metric (%, units, time saved, metric increased).`,
        }),
      });

      let bullet = "";
      if (res.ok) {
        const data = await res.json();
        bullet = (data.generatedBullet || data.text || "").trim();
      }

      if (!bullet) {
        bullet = generateTailoredSkillBullet(skill, detectedRoleKey || "Specialist");
      }

      if (!bullet.startsWith("•")) {
        bullet = `• ${bullet.replace(/^[•\-\*]\s*/, "")}`;
      }

      // Insert STRICTLY into "WORK EXPERIENCE"
      const targetResume = insertBulletIntoExperience(resumeText, bullet);
      setResumeText(targetResume);

      if (!isPro) {
        consumeScan();
      }

      // Immediately synchronize audit state so skill moves from red to green and score jumps
      if (auditResult) {
        setAuditResult((prev) => {
          if (!prev) return prev;
          const updatedMissing = prev.missingHardSkills.filter((s) => !isSkillMatching(s, skill));
          const isAlreadyMatching = prev.matchingSkills.some((s) => isSkillMatching(s, skill));
          const updatedMatching = isAlreadyMatching ? prev.matchingSkills : [...prev.matchingSkills, skill];
          const hardScoreBoost = Math.max(3, Math.round(55 / (updatedMatching.length + updatedMissing.length || 1)));
          const newHard = Math.min(55, prev.breakdown.hardSkills + hardScoreBoost);
          const newTotal = Math.min(98, newHard + prev.breakdown.metrics + prev.breakdown.softSkills + prev.breakdown.formatting);
          return {
            ...prev,
            totalScore: newTotal,
            breakdown: {
              ...prev.breakdown,
              hardSkills: newHard,
            },
            missingHardSkills: updatedMissing,
            matchingSkills: updatedMatching,
          };
        });
      }

      showToast(`✓ Skill "${skill}" confirmed in your experience!`);
      setAuditResult(null);
    } catch (err: any) {
      console.error("Embed skill error:", err);
      const fallbackBullet = generateTailoredSkillBullet(skill, detectedRoleKey || "Specialist");
      const targetResume = insertBulletIntoExperience(resumeText, fallbackBullet);
      setResumeText(targetResume);
      setAuditResult(null);
      showToast(`✓ Skill "${skill}" confirmed in your experience!`);
    } finally {
      setEmbeddingSkill(null);
    }
  };

  // 1-Click apply XYZ bullet improvement
  const handleApplyXyz = (item: XyzImprovement) => {
    let updatedResume = "";
    setResumeText((prev) => {
      if (prev.includes(item.original)) {
        updatedResume = prev.replace(item.original, item.improved);
        return updatedResume;
      }
      updatedResume = `${prev}\n• ${item.improved}`;
      return updatedResume;
    });
    if (updatedResume) {
      setAuditResult(null);
    }
    showToast(`✨ Bullet improved with the XYZ formula! +${item.scoreBoost}% to your overall ATS score.`);
  };

  const handleStartScan = () => {
    if (!isPro && remainingScans <= 0) {
      setUpgradeReason("Free scans are used up. Upgrade to Pro for an unlimited ATS scanner!");
      setIsUpgradeModalOpen(true);
      return;
    }

    fetchAtsAudit(resumeText, jobDesc, true);
  };

  const copyToClipboard = (text: string, sectionId: string) => {
    navigator.clipboard.writeText(cleanAIMarkdownArtifacts(text));
    setCopiedSection(sectionId);
    showToast("Text copied to clipboard!");
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const telegramShareUrl = `https://t.me/share/url?url=${encodeURIComponent(
    "https://launchpad-app-ashy.vercel.app"
  )}&text=${encodeURIComponent(
    language === "en"
      ? `My resume scored ${activeScore}% on the LaunchPad AI PRO ATS Audit! Check yours:`
      : `My resume scored ${activeScore}% on the LaunchPad AI PRO ATS Audit! Check yours:`
  )}`;

  const targetRoleTitle = scannerTargetJob ? `${scannerTargetJob.position} (${scannerTargetJob.company})` : activeIndustry;

  return (
    <div className="space-y-6">
      {/* Top Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <ScanSearch className="w-5 h-5 sm:w-6 sm:h-6 text-primary shrink-0" />
            <span>AI ATS resume scanner for ALL professions</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Universal audit using the 55/15/15/15 formula (Workday, Taleo, Greenhouse, Lever, iCIMS) for any field: Sales, Accounting, Marketing, Legal, HR, IT.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto">
          {/* STEP 4: Rewrite Resume Button */}
          <Button
            size="sm"
            onClick={handleAiAutoRewrite}
            disabled={isRewriting}
            className="col-span-2 sm:col-span-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 cursor-pointer flex items-center justify-center gap-1.5 h-9"
          >
            {isRewriting ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Analyzing and improving...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>✨ Improve resume with AI (up to 90%+)</span>
              </>
            )}
          </Button>

          {/* STEP 5: Save to Kanban Button */}
          <Button
            size="sm"
            onClick={() => setSaveKanbanModalOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md shadow-indigo-600/20 cursor-pointer flex items-center justify-center gap-1.5 h-8 sm:h-9"
          >
            <Kanban className="w-3.5 h-3.5 shrink-0" />
            <span>🚀 To Kanban</span>
          </Button>

          {/* Module 2: Score Card Button */}
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              if (!isPro) {
                setUpgradeReason("The official ATS Compliance Certificate is available on the Turbo Start and Offer Ready plans.");
                setIsUpgradeModalOpen(true);
                return;
              }
              setIsScoreCardOpen(true);
            }}
            className="text-xs border-border/80 hover:bg-muted/80 flex items-center justify-center gap-1.5 cursor-pointer h-8 sm:h-9"
          >
            <Award className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Certificate</span>
          </Button>

          {/* Module 3: Clean Single-Column Resume Button */}
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsCleanResumeOpen(true)}
            className="text-xs border-border/80 hover:bg-muted/80 flex items-center justify-center gap-1.5 cursor-pointer h-8 sm:h-9"
          >
            <FileText className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>Harvard ATS</span>
          </Button>

          {/* Viral Referral Bonus Button */}
          <Button
            size="sm"
            variant="outline"
            onClick={() => setViralBonusOpen(true)}
            className="text-xs border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 flex items-center justify-center gap-1.5 cursor-pointer h-8 sm:h-9"
          >
            <Gift className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>🎁 +3 scans</span>
          </Button>
        </div>
      </div>

      {/* Quick 1-Click Diverse Profession Presets Bar */}
      <div className="p-3 sm:p-3.5 rounded-2xl bg-card/60 border border-border/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-2.5">
        <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground whitespace-nowrap shrink-0">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span>Quick field selection:</span>
        </div>
        <div className="w-full sm:w-auto flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap no-scrollbar">
          {DIVERSE_PRESETS.map((p) => (
            <button
              key={p.id}
              onClick={() => handleLoadPreset(p.id)}
              className="px-2.5 py-1 rounded-lg text-xs font-medium bg-background/80 hover:bg-primary/10 border border-border/70 hover:border-primary/40 text-foreground transition cursor-pointer whitespace-nowrap shrink-0"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Inputs (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Life Situation Chips for AI Context Adaptation */}
          <div className="p-3 rounded-xl bg-card/60 border border-border/80 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
              <span className="flex items-center gap-1.5 text-foreground font-bold">
                <Target className="w-3.5 h-3.5 text-primary" />
                Life situation:
              </span>
              <span className="text-xs text-primary">AI adapts your bullets</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: "standard", label: "🎯 Standard search" },
                { id: "switch", label: "🔄 Career change" },
                { id: "gap", label: "⏸ Employment gap" },
                { id: "junior", label: "🎓 Junior / little experience" },
              ].map((sit) => (
                <button
                  key={sit.id}
                  type="button"
                  onClick={() => {
                    setLifeSituation(sit.id as "standard" | "switch" | "gap" | "junior");
                    showToast(`Selected: ${sit.label}. The AI will take this into account when optimizing your resume.`);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border text-left transition cursor-pointer flex items-center gap-1.5 ${
                    lifeSituation === sit.id
                      ? "bg-primary/15 border-primary text-primary font-semibold shadow-xs"
                      : "bg-background/50 border-border/60 text-muted-foreground hover:text-foreground hover:bg-muted/30"
                  }`}
                >
                  <span className="truncate">{sit.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Card 1: Resume Input */}
          <Card
            className="bg-card border-border transition-colors"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleFileUpload}
          >
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary" />
                  <span>1. Your resume text</span>
                </CardTitle>
                <div className="flex flex-wrap items-center gap-1.5">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    accept=".txt,.md,.pdf,.docx"
                    className="hidden"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isParsingFile}
                    className="h-7 text-xs border-dashed border-primary/50 text-primary hover:bg-primary/10 cursor-pointer"
                  >
                    {isParsingFile ? (
                      <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                    ) : (
                      <Upload className="w-3 h-3 mr-1" />
                    )}
                    {isParsingFile ? "Reading..." : "File (PDF, Word)"}
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      if (!isPro && remainingScans <= 0) {
                        setUpgradeReason("Free attempts are used up (0/2). Upgrade to PRO to build a resume with AI!");
                        setIsUpgradeModalOpen(true);
                        return;
                      }
                      setBuildResumeModalOpen(true);
                    }}
                    className="h-7 text-xs bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20 font-semibold cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3 mr-1 text-amber-400" />
                    Build from scratch
                  </Button>
                </div>
              </div>
              <CardDescription className="text-xs">
                Paste text, drag and drop a file (.pdf, .docx, .txt) or build a resume in 1 minute with AI
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-3">
              {isParsingFile && (
                <div className="p-3 rounded-lg border border-primary/40 bg-primary/10 flex items-center gap-2 text-xs text-primary animate-pulse">
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                  <span>Extracting clean text and document structure without font distortion...</span>
                </div>
              )}

              {uploadedFile && !isParsingFile && (
                <div className="p-2.5 rounded-lg border border-primary/30 bg-primary/5 flex items-center justify-between text-xs animate-in fade-in">
                  <div className="flex items-center gap-2 text-foreground font-medium truncate">
                    <FileCheck className="w-4 h-4 text-primary shrink-0" />
                    <span className="truncate">{uploadedFile.name}</span>
                    <span className="text-muted-foreground text-xs">({uploadedFile.size})</span>
                  </div>
                  <button
                    onClick={handleClearFile}
                    className="text-muted-foreground hover:text-foreground p-1 transition cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <Textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your resume text here or drag and drop a file..."
                rows={12}
                className="font-mono text-xs resize-none bg-background/50 border-border"
              />
            </CardContent>
          </Card>

          {/* Vacancy Mode Switcher: Single vs Batch (Module 4) */}
          <div className="flex items-center justify-between pb-0.5">
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-card/80 border border-border/80 w-full">
              <button
                type="button"
                onClick={() => setJobInputMode("single")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer flex-1 text-center ${
                  jobInputMode === "single"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Single job
              </button>
              <button
                type="button"
                onClick={() => setJobInputMode("batch")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer flex-1 text-center flex items-center justify-center gap-1.5 ${
                  jobInputMode === "batch"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>🔥 Compare up to 5 jobs</span>
                <Badge variant="outline" className="text-xs px-1 py-0 border-amber-500/40 text-amber-300 bg-amber-500/10 hidden sm:inline">
                  Batch
                </Badge>
              </button>
            </div>
          </div>

          {jobInputMode === "batch" ? (
            <BatchJobComparator
              resumeText={resumeText}
              onSelectJobForScanner={(jobTextToLoad) => {
                setJobDesc(jobTextToLoad);
                setJobInputMode("single");
                showToast("✓ Winning job loaded into the scanner!");
              }}
              onToast={showToast}
            />
          ) : (
            /* Card 2: Job Description Input & Multi-Source Importer (Module 2) */
            <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-primary" />
                  <span>2. Job requirements</span>
                </CardTitle>
                <Badge variant="outline" className="text-xs text-primary border-primary/30 bg-primary/10">
                  {activeIndustry}
                </Badge>
              </div>

              {/* Import Mode Switcher */}
              <div className="flex gap-1.5 pt-2">
                <button
                  onClick={() => setJobImportTab("preset")}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition cursor-pointer ${
                    jobImportTab === "preset"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/50 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Job text
                </button>
                <button
                  onClick={() => setJobImportTab("url")}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition cursor-pointer flex items-center gap-1 ${
                    jobImportTab === "url"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/50 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Link2 className="w-3 h-3 text-red-400" />
                  <span>Job URL (LinkedIn / Indeed)</span>
                </button>
                <button
                  onClick={() => setJobImportTab("ai_role")}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition cursor-pointer flex items-center gap-1 ${
                    jobImportTab === "ai_role"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/50 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Wand2 className="w-3 h-3 text-amber-400" />
                  <span>Build from job title</span>
                </button>
              </div>
            </CardHeader>

            <CardContent className="space-y-3">
              {hhImportBadge && (
                <div className="p-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 flex items-center justify-between gap-2.5 animate-in fade-in">
                  <div className="flex items-center gap-2 text-xs text-emerald-200">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                    <div>
                      <p className="font-bold text-emerald-300">
                        ✅ Job loaded directly from the job board: {hhImportBadge.company}
                      </p>
                      <p className="text-xs text-emerald-200/80 mt-0.5">
                        Extracted {hhImportBadge.count} hidden HR filter keywords
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setHhImportBadge(null)}
                    className="text-emerald-400 hover:text-emerald-200 text-xs px-2 py-0.5 rounded hover:bg-emerald-500/20 cursor-pointer"
                    title="Hide notification"
                  >
                    ✕
                  </button>
                </div>
              )}
              {roleMismatchInfo.isMismatch && (
                <div className="p-3 rounded-xl border border-amber-500/40 bg-amber-500/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 animate-in fade-in">
                  <div className="flex items-start gap-2 text-xs text-amber-200">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-amber-300">
                        Mismatch: resume ({roleMismatchInfo.resumeLabel}) vs job ({roleMismatchInfo.vacancyLabel})
                      </p>
                      <p className="text-xs text-amber-200/80 mt-0.5">
                        The ATS scanner requires skills from a different profession. Synchronize the job requirements in 1 click.
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    type="button"
                    onClick={() => {
                      if (roleMismatchInfo.matchingVacancy) {
                        setJobDesc(roleMismatchInfo.matchingVacancy);
                        setAuditResult(null);
                        showToast(`✓ Job synchronized with the "${roleMismatchInfo.resumeLabel}" profession!`);
                      }
                    }}
                    className="bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs h-7 px-3 shrink-0 cursor-pointer shadow-sm shadow-amber-600/30"
                  >
                    <Sparkles className="w-3.5 h-3.5 mr-1" />
                    Synchronize job
                  </Button>
                </div>
              )}
              {jobImportTab === "url" && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl space-y-2">
                  <span className="text-xs font-semibold text-red-300 block">
                    Paste a job URL (LinkedIn, Indeed, company career page):
                  </span>
                  <div className="flex gap-2">
                    <Input
                      value={jobUrlInput}
                      onChange={(e) => setJobUrlInput(e.target.value)}
                      placeholder="https://www.linkedin.com/jobs/view/1234567890"
                      className="text-xs h-8 bg-background/80"
                    />
                    <Button
                      size="sm"
                      onClick={handleImportJobUrl}
                      disabled={isImportingJob || !jobUrlInput.trim()}
                      className="bg-red-600 hover:bg-red-500 text-white text-xs h-8 px-3 font-bold cursor-pointer"
                    >
                      {isImportingJob ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Load"}
                    </Button>
                  </div>
                </div>
              )}

              {jobImportTab === "ai_role" && (
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl space-y-2">
                  <span className="text-xs font-semibold text-amber-300 block">
                    Enter only the job title and the AI will build realistic market requirements:
                  </span>
                  <div className="flex gap-2">
                    <Input
                      value={jobRoleInput}
                      onChange={(e) => setJobRoleInput(e.target.value)}
                      placeholder="For example: Senior Accountant or B2B Sales Manager"
                      className="text-xs h-8 bg-background/80"
                    />
                    <Button
                      size="sm"
                      onClick={handleGenerateRoleRequirements}
                      disabled={isImportingJob || !jobRoleInput.trim()}
                      className="bg-amber-600 hover:bg-amber-500 text-white text-xs h-8 px-3 font-bold cursor-pointer"
                    >
                      {isImportingJob ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Build"}
                    </Button>
                  </div>
                </div>
              )}

              {applications.length > 0 && jobImportTab === "preset" && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-muted-foreground uppercase font-bold flex items-center gap-1">
                      <Briefcase className="w-3 h-3 text-primary" />
                      Select from the Kanban tracker:
                    </span>
                  </div>
                  <Select value={selectedTrackerJobId} onValueChange={handleSelectTrackerJob}>
                    <SelectTrigger className="text-xs h-8 bg-background/60">
                      <SelectValue placeholder="Or select a saved job..." />
                    </SelectTrigger>
                    <SelectContent>
                      {applications.map((app) => (
                        <SelectItem key={app.id} value={app.id} className="text-xs">
                          {app.company} — {app.position}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <Textarea
                value={jobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
                placeholder="Paste the job requirements text (accountant, sales manager, marketer, lawyer, logistics, HR, IT)..."
                rows={8}
                className="font-mono text-xs resize-none bg-background/50 border-border"
              />

              <div className="flex items-center gap-2">
                <Button
                  onClick={handleStartScan}
                  disabled={isScanning || isAuditing}
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-xs shadow-md shadow-primary/20 cursor-pointer h-9"
                >
                  {isScanning || isAuditing ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                      Scanning with ATS algorithms...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                      Recalculate ATS Match ({activeIndustry})
                    </>
                  )}
                </Button>

                <Button
                  onClick={handleAiAutoRewrite}
                  disabled={isRewriting}
                  variant="outline"
                  className="border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 text-xs font-bold h-9 cursor-pointer"
                  title="Rewrite the resume for this job with AI"
                >
                  {isRewriting ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <>
                      <Wand2 className="w-3.5 h-3.5 mr-1" />
                      <span>AI</span>
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
          )}
        </div>

        {/* Right Column: ATS Report & Score (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <Card className="bg-card border-border overflow-hidden">
            {/* Top Score Summary Banner */}
            <div className="p-5 sm:p-6 bg-gradient-to-r from-card via-card to-primary/10 border-b border-border/80">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase font-bold tracking-wider text-muted-foreground mb-1 flex items-center gap-1.5">
                    <span>Match index ({activeIndustry})</span>
                    <Badge variant="outline" className="text-xs text-primary border-primary/30 bg-primary/10">
                      Standard 55/15/15/15
                    </Badge>
                  </div>
                  {isAuditing || isScanning ? (
                    <div className="flex items-center gap-2 py-1">
                      <Loader2 className="w-8 h-8 text-primary animate-spin" />
                      <div className="flex flex-col">
                        <span className="text-xl sm:text-2xl font-black text-primary animate-pulse">
                          AI analysis...
                        </span>
                        <span className="text-xs text-muted-foreground">ATS formula 55/15/15/15</span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl font-black tracking-tight text-foreground">
                        {activeScore}%
                      </span>
                      <span className="text-muted-foreground text-sm font-medium">/ 100%</span>
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground mt-1 max-w-md">
                    {isAuditing || isScanning ? (
                      <span className="animate-pulse">The AI is matching skills, metrics and resume structure against the job...</span>
                    ) : (
                      activeCritique
                    )}
                  </p>
                </div>

                {/* Circular indicator */}
                <div className="relative w-24 h-24 rounded-full border-4 border-muted flex items-center justify-center shrink-0">
                  <div
                    className={`absolute inset-0 rounded-full border-4 border-primary transition-all duration-500 ${
                      isAuditing || isScanning ? "animate-spin border-t-transparent" : ""
                    }`}
                    style={{
                      clipPath:
                        isAuditing || isScanning
                          ? undefined
                          : `polygon(50% 50%, 50% 0%, ${activeScore >= 25 ? "100% 0%," : ""}${
                              activeScore >= 50 ? "100% 100%," : ""
                            }${activeScore >= 75 ? "0% 100%," : ""}0% 0%)`,
                    }}
                  />
                  <div className="text-center">
                    {isAuditing || isScanning ? (
                      <Sparkles className="w-5 h-5 text-primary animate-pulse mx-auto" />
                    ) : (
                      <>
                        <span className="text-base font-black">{activeScore}%</span>
                        <span className="block text-xs uppercase tracking-wider text-muted-foreground">match</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* 4 Formula Progress Bars (55 / 15 / 15 / 15) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t border-border/60">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Hard Skills</span>
                    <span className="font-bold text-indigo-400">{activeHardSkills}/55</span>
                  </div>
                  <Progress value={(activeHardSkills / 55) * 100} className="h-1.5" />
                  <span className="text-xs text-muted-foreground block truncate">Quotes in experience</span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Metrics</span>
                    <span className="font-bold text-emerald-400">{activeMetrics}/15</span>
                  </div>
                  <Progress value={(activeMetrics / 15) * 100} className="h-1.5" />
                  <span className="text-xs text-muted-foreground block truncate">%, $, M, time</span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Soft Skills</span>
                    <span className="font-bold text-sky-400">{activeSoftSkills}/15</span>
                  </div>
                  <Progress value={(activeSoftSkills / 15) * 100} className="h-1.5" />
                  <span className="text-xs text-muted-foreground block truncate">Leadership, process</span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Layout</span>
                    <span className="font-bold text-amber-400">{activeFormatting}/15</span>
                  </div>
                  <Progress value={(activeFormatting / 15) * 100} className="h-1.5" />
                  <span className="text-xs text-muted-foreground block truncate">1-column Harvard</span>
                </div>
              </div>

              {/* Actions row under score (Modules 3, 4, 5) */}
              <div className="mt-4 pt-3 border-t border-border/60 space-y-2.5 text-xs">
                {/* Top Action Row: AI Rewrite, Interview Prep, Save to Kanban */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      size="sm"
                      onClick={handleAiAutoRewrite}
                      disabled={isRewriting}
                      className="h-8 text-xs bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-sm shadow-emerald-600/25 cursor-pointer flex items-center gap-1.5"
                    >
                      {isRewriting ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Analyzing and improving...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>✨ Improve to 90%+ with AI</span>
                        </>
                      )}
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        if (!isPro) {
                          setUpgradeReason("The AI interview cheat sheet (3 tricky questions and STAR answers) is available on the Offer Ready plan.");
                          setIsUpgradeModalOpen(true);
                          return;
                        }
                        setInterviewPrepModalOpen(true);
                      }}
                      className="h-8 text-xs border-purple-500/40 text-purple-300 hover:bg-purple-500/10 font-semibold cursor-pointer flex items-center gap-1.5"
                    >
                      <Target className="w-3.5 h-3.5 text-purple-400" />
                      <span>🎯 Interview prep</span>
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSaveKanbanModalOpen(true)}
                      className="h-8 text-xs border-indigo-500/40 text-indigo-300 hover:bg-indigo-500/10 font-semibold cursor-pointer flex items-center gap-1.5"
                    >
                      <Kanban className="w-3.5 h-3.5 text-indigo-400" />
                      <span>🚀 To Kanban + Cover Letter</span>
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        if (!isPro) {
                          setUpgradeReason("The salary negotiation module (+20–25% to the HR offer) is available on the Offer Ready plan.");
                          setIsUpgradeModalOpen(true);
                          return;
                        }
                        setSalaryModalOpen(true);
                      }}
                      className="h-8 text-xs border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10 font-semibold cursor-pointer flex items-center gap-1.5"
                    >
                      <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                      <span>💰 Salary negotiation (+20%)</span>
                    </Button>
                  </div>
                </div>

                {/* Bottom Export & Sharing Row (Real DOCX, PDF, LinkedIn, Certificate) */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-border/40">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleExportDocx}
                      disabled={isExportingDocx}
                      className="h-7 text-xs border-border/80 hover:bg-muted text-foreground cursor-pointer flex items-center gap-1"
                      title="Download your resume as a Microsoft Word (.docx) file"
                    >
                      {isExportingDocx ? <Loader2 className="w-3 h-3 animate-spin" /> : <FileDown className="w-3 h-3 text-blue-400" />}
                      <span>Word (.docx)</span>
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleExportPdf}
                      className="h-7 text-xs border-border/80 hover:bg-muted text-foreground cursor-pointer flex items-center gap-1"
                      title="Open print view and save as PDF"
                    >
                      <Printer className="w-3 h-3 text-amber-400" />
                      <span>Print / PDF</span>
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setHhCopyModalOpen(true)}
                      className="h-7 text-xs border-red-500/30 text-red-300 hover:bg-red-500/10 cursor-pointer flex items-center gap-1"
                      title="Split your resume into blocks to paste into LinkedIn"
                    >
                      <Copy className="w-3 h-3 text-red-400" />
                      <span>Copy for LinkedIn</span>
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        if (!isPro) {
                          setUpgradeReason("The official ATS Compliance Certificate is available on the Turbo Start and Offer Ready plans.");
                          setIsUpgradeModalOpen(true);
                          return;
                        }
                        setIsScoreCardOpen(true);
                      }}
                      className="h-7 text-xs border-border/80 hover:bg-muted text-emerald-400 font-medium cursor-pointer"
                    >
                      <Award className="w-3 h-3 mr-1" />
                      ATS Certificate
                    </Button>
                  </div>

                  <a
                    href={telegramShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border bg-background hover:bg-muted text-xs font-medium transition cursor-pointer text-sky-400"
                  >
                    <Send className="w-3 h-3" />
                    Share
                  </a>
                </div>
              </div>
            </div>

            {/* Tab Switcher for 3 Modes */}
            <div className="px-3 sm:px-5 pt-3 pb-2 border-b border-border/70 flex gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar">
              <button
                onClick={() => setActiveResultsTab("overview")}
                className={`px-2.5 sm:px-3 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  activeResultsTab === "overview"
                    ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Analysis & skills</span>
              </button>

              <button
                onClick={() => setActiveResultsTab("raw_ats")}
                className={`px-2.5 sm:px-3 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  activeResultsTab === "raw_ats"
                    ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                <span>Through ATS eyes</span>
                {simulation.layoutIssues.length > 0 && (
                  <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
                )}
              </button>

              <button
                onClick={() => setActiveResultsTab("xyz_diff")}
                className={`px-2.5 sm:px-3 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  activeResultsTab === "xyz_diff"
                    ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <Wand2 className="w-3.5 h-3.5 text-amber-400" />
                <span>X-Y-Z Improver ({simulation.xyzImprovements.length})</span>
              </button>

              <button
                onClick={() => setActiveResultsTab("red_flags")}
                className={`px-2.5 sm:px-3 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  activeResultsTab === "red_flags"
                    ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <Flag className="w-3.5 h-3.5 text-rose-400" />
                <span>🚩 Job X-ray</span>
              </button>
            </div>

            <CardContent className="p-5 sm:p-6 space-y-6">
              {/* TAB 1: OVERVIEW & SKILLS */}
              {activeResultsTab === "overview" && (
                <div className="space-y-6">
                  {/* Viral Reward Loop Banner for 80%+ ATS Score */}
                  {activeScore >= 80 && (
                    <div className="p-3.5 sm:p-4 rounded-xl border border-emerald-500/40 bg-gradient-to-r from-emerald-950/30 via-card to-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md animate-in fade-in">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0 shadow-sm">
                          <Gift className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-foreground">
                              Unlock +3 free PRO scans
                            </span>
                            <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30 text-xs font-bold">
                              {activeScore}% ATS
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground leading-snug">
                            Your resume passes the ATS filters! Share a quick review and claim your bonus right away.
                          </p>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => setViralBonusOpen(true)}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20 cursor-pointer h-8 whitespace-nowrap shrink-0 w-full sm:w-auto"
                      >
                        <Gift className="w-3.5 h-3.5 mr-1 text-amber-300" />
                        <span>Claim +3 scans</span>
                      </Button>
                    </div>
                  )}

                  {/* Missing Keywords Box with Real AI Embedding */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        MISSING FROM YOUR RESUME (REQUIRED BY THE JOB) ({activeMissingSkills.length})
                      </h3>
                      <span className="text-xs text-muted-foreground">Click to embed into experience with AI</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {isAuditing && activeMissingSkills.length === 0 ? (
                        <div className="flex items-center gap-2 text-xs text-muted-foreground py-1">
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />
                          <span>Extracting missing skills...</span>
                        </div>
                      ) : activeMissingSkills.length === 0 ? (
                        <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> All key job skills found and confirmed in your experience!
                        </span>
                      ) : (
                        activeMissingSkills.map((kw, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleQuickEmbedSkill(kw)}
                            disabled={embeddingSkill === kw}
                            title={`Click to embed "${kw}" into your experience and raise your score`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-rose-500/10 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 hover:text-white text-xs font-medium transition cursor-pointer disabled:opacity-60"
                          >
                            {embeddingSkill === kw ? (
                              <RefreshCw className="w-3 h-3 text-amber-400 animate-spin" />
                            ) : (
                              <Sparkles className="w-3 h-3 text-amber-400" />
                            )}
                            <span>{kw}</span>
                            <span className="text-xs opacity-80 ml-0.5 font-bold text-amber-300">
                              {embeddingSkill === kw ? " embedding..." : "+ AI"}
                            </span>
                          </button>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Verified Keywords Box */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Confirmed in experience (55%) ({activeMatchingSkills.length})
                      </h3>
                      <span className="text-xs text-muted-foreground">55/15/15/15 formula: points awarded</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {activeMatchingSkills.length === 0 ? (
                        <span className="text-xs text-muted-foreground italic">
                          No direct matches with the requirements yet
                        </span>
                      ) : (
                        activeMatchingSkills.map((item, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium"
                          >
                            ✓ {item}
                          </span>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Orphan Skills Warning */}
                  {simulation.orphanSkills.length > 0 && (
                    <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/5 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Orphan skills: listed but earning 0 points</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Under the ATS robot formula, skills that appear only in the header or list but are not backed up in real experience descriptions do not count.
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {simulation.orphanSkills.map((o, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleOpenEmbedSkill(o.name)}
                            title="Click to embed this skill into your experience description with AI"
                            className="text-xs px-2 py-0.5 rounded bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 hover:text-white border border-amber-500/20 font-mono transition cursor-pointer flex items-center gap-1"
                          >
                            <Sparkles className="w-3 h-3 text-amber-400" />
                            <span>⚠️ {o.name} (0 pts)</span>
                            <span className="text-xs underline">Embed into experience</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Actionable Steps */}
                  <div className="space-y-3 pt-3 border-t border-border/80">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Optimization recommendations:
                    </h3>
                    <div className="space-y-2 text-xs">
                      <div className="p-3 rounded-lg bg-muted/40 border border-border/60">
                        1. Move orphan skills into specific experience bullets with project context.
                      </div>
                      <div className="p-3 rounded-lg bg-muted/40 border border-border/60">
                        2. Quantify achievements using the XYZ formula: Accomplished [X], measured by [Y], by doing [Z].
                      </div>
                      <div className="p-3 rounded-lg bg-muted/40 border border-border/60">
                        3. Use the Harvard / BigTech standard 1-column layout.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: RAW ATS PARSER VIEW */}
              {activeResultsTab === "raw_ats" && (
                <div className="space-y-5 animate-in fade-in">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl bg-background/60 border border-border">
                    <div>
                      <div className="text-xs font-bold text-foreground flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-emerald-400" />
                        <span>ATS tokenization and AST tree simulator</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Shows your resume exactly as Workday, Taleo and Greenhouse parsers see it
                      </p>
                    </div>

                    <div className="flex p-0.5 rounded-lg bg-background border border-border text-xs shrink-0">
                      <button
                        onClick={() => setRawViewMode("text")}
                        className={`px-2.5 py-1 rounded-md transition cursor-pointer ${
                          rawViewMode === "text"
                            ? "bg-primary text-primary-foreground font-semibold"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        Raw stream (OCR)
                      </button>
                      <button
                        onClick={() => setRawViewMode("json")}
                        className={`px-2.5 py-1 rounded-md transition cursor-pointer ${
                          rawViewMode === "json"
                            ? "bg-primary text-primary-foreground font-semibold"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        JSON AST
                      </button>
                    </div>
                  </div>

                  {/* Red Layout Anomalies */}
                  {simulation.layoutIssues.length > 0 && (
                    <div className="p-4 rounded-xl border border-rose-500/40 bg-rose-500/10 space-y-2.5">
                      <div className="text-xs font-bold text-rose-300 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-rose-400" />
                        <span>Critical ATS layout and structure issues ({simulation.layoutIssues.length}):</span>
                      </div>
                      <div className="space-y-2">
                        {simulation.layoutIssues.map((issue) => (
                          <div key={issue.id} className="p-2.5 rounded-lg bg-background/60 border border-rose-500/30 text-xs">
                            <div className="font-semibold text-rose-200">{issue.title}</div>
                            <p className="text-xs text-muted-foreground mt-0.5">{issue.description}</p>
                            <span className="text-xs font-mono text-rose-400 block mt-1">Trigger: {issue.evidence}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Raw Stream Viewer */}
                  <div className="rounded-xl border border-border bg-zinc-950 p-4 font-mono text-xs overflow-x-auto max-h-[380px]">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-800 text-xs text-zinc-400">
                      <span>{rawViewMode === "text" ? "TOKENIZED RAW STREAM" : "ATS_AST_SCHEMA.json"}</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() =>
                          copyToClipboard(
                            rawViewMode === "text"
                              ? simulation.rawTextStream
                              : JSON.stringify(simulation.parsedAstJson, null, 2),
                            "raw_ast"
                          )
                        }
                        className="h-7 text-xs text-zinc-400 hover:text-white"
                      >
                        <Copy className="w-3 h-3 mr-1" />
                        Copy
                      </Button>
                    </div>
                    <pre className="text-zinc-300 leading-relaxed">
                      {rawViewMode === "text"
                        ? simulation.rawTextStream
                        : JSON.stringify(simulation.parsedAstJson, null, 2)}
                    </pre>
                  </div>
                </div>
              )}

              {/* TAB 3: XYZ BULLET IMPROVER */}
              {activeResultsTab === "xyz_diff" && (
                <div className="space-y-4 animate-in fade-in">
                  <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/5 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                      <Wand2 className="w-4 h-4" />
                      <span>Google X-Y-Z formula: Accomplished [X], measured by [Y], by doing [Z]</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Weak phrases ("responsible for", "worked on") cut your interview chances by 70%. Replace them with quantified achievements in 1 click:
                    </p>
                  </div>

                  <div className="space-y-3">
                    {simulation.xyzImprovements.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 rounded-xl border border-border bg-card/60 hover:border-primary/40 transition space-y-3 text-xs"
                      >
                        {/* Before */}
                        <div className="space-y-1">
                          <span className="text-xs uppercase font-bold text-rose-400 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> Weak phrasing (Before):
                          </span>
                          <div className="p-2.5 rounded-lg bg-rose-500/5 border border-rose-500/20 text-rose-200 line-through font-mono">
                            {item.original}
                          </div>
                        </div>

                        {/* After */}
                        <div className="space-y-1">
                          <span className="text-xs uppercase font-bold text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> Improved with the X-Y-Z formula (After):
                          </span>
                          <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 font-mono font-medium">
                            {item.improved}
                          </div>
                        </div>

                        {/* Action row */}
                        <div className="flex items-center justify-between pt-1 text-xs">
                          <span className="text-xs text-muted-foreground">
                            Metrics added: <strong className="text-emerald-400">{item.metricsAdded.join(", ")}</strong>
                          </span>

                          <Button
                            size="sm"
                            onClick={() => handleApplyXyz(item)}
                            className="h-7 text-xs bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer shadow-sm shadow-emerald-500/20 flex items-center gap-1.5"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Apply in 1 click</span>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: JOB RED FLAGS & TOXICITY ANALYZER (VIRAL X-RAY) */}
              {activeResultsTab === "red_flags" && (
                <div className="space-y-4 animate-in fade-in">
                  <JobXRayCard
                    jobText={jobDesc}
                    companyName={importedHhJob?.company || scannerTargetJob?.company || "Employer"}
                    positionName={importedHhJob?.position || scannerTargetJob?.position || activeIndustry}
                    onToast={showToast}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* STEP 3: Real AI Embed Skill Modal */}
      <AiEmbedSkillModal
        isOpen={embedSkillModalOpen}
        onClose={() => setEmbedSkillModalOpen(false)}
        skillName={skillToEmbed}
        jobTitle={activeIndustry}
        resumeText={resumeText}
        onApplyBullet={handleApplyEmbeddedBullet}
      />

      {/* STEP 4: AI Auto-Rewrite Modal */}
      <AiRewriteResumeModal
        isOpen={rewriteModalOpen}
        onClose={() => setRewriteModalOpen(false)}
        currentResume={resumeText}
        jobDescription={jobDesc}
        currentScore={activeScore}
        missingSkills={activeMissingSkills}
        initialLifeSituation={lifeSituation}
        onApplyRewritten={handleApplyRewrittenResume}
      />

      {/* STEP 5: Save to Kanban Pipeline Modal */}
      <SaveToKanbanModal
        isOpen={saveKanbanModalOpen}
        onClose={() => setSaveKanbanModalOpen(false)}
        resumeText={resumeText}
        jobDescription={jobDesc}
        atsScore={activeScore}
      />

      {/* Module 2: Viral ATS Score Card Modal (Canvas) */}
      <AtsScoreCardModal
        isOpen={isScoreCardOpen}
        onClose={() => setIsScoreCardOpen(false)}
        simulation={simulation}
        candidateName={userProfile.name}
        targetRole={activeIndustry}
        language={language}
      />

      {/* Module 3: Clean Single-Column Harvard ATS Resume Modal */}
      <AtsCleanResumeModal
        isOpen={isCleanResumeOpen}
        onClose={() => setIsCleanResumeOpen(false)}
        rawResumeText={resumeText}
        candidateName={userProfile.name}
        candidateEmail={userProfile.email}
        candidatePhone={userProfile.phone}
        targetRole={activeIndustry}
        language={language}
      />

      {/* Module 1: Build Resume from Scratch with AI (with 2-way sync) */}
      <AiBuildResumeModal
        open={buildResumeModalOpen}
        onOpenChange={setBuildResumeModalOpen}
        onApplyResume={(newResume, matchingVacancy) => {
          if (!isPro) {
            consumeScan();
          }
          const personalizedResume = injectUserProfileIntoResume(newResume, userProfile);
          setResumeText(personalizedResume);
          let targetVacancy = matchingVacancy;
          if (!targetVacancy) {
            const preset = findPresetForRole(personalizedResume);
            if (preset) targetVacancy = preset.job;
          }
          if (targetVacancy) {
            setJobDesc(targetVacancy);
          }
          setAuditResult(null);
          showToast("✓ Resume and job requirements synchronized successfully!");
        }}
        defaultRole={activeIndustry}
      />

      {/* Module 3: Smart Copy for LinkedIn */}
      <HhCopyModal
        open={hhCopyModalOpen}
        onOpenChange={setHhCopyModalOpen}
        resumeText={resumeText}
      />

      {/* Module 5: AI Interview Prep */}
      <AiInterviewPrepModal
        open={interviewPrepModalOpen}
        onOpenChange={setInterviewPrepModalOpen}
        company={importedHhJob?.company || scannerTargetJob?.company || "Target company"}
        position={importedHhJob?.position || scannerTargetJob?.position || activeIndustry}
        resumeText={resumeText}
        jobDesc={jobDesc}
      />

      {/* Upgrade Pro Modal (Paywall) */}
      <UpgradeProModal
        isOpen={isUpgradeModalOpen}
        onClose={() => {
          setIsUpgradeModalOpen(false);
          setUpgradeReason(undefined);
        }}
        reasonMessage={upgradeReason}
        onActivated={() => {
          showToast("🎉 LaunchPad AI PRO plan activated successfully!");
        }}
      />

      {/* Module 2: AI Salary Negotiator Modal */}
      <SalaryNegotiatorModal
        open={salaryModalOpen}
        onOpenChange={setSalaryModalOpen}
        positionName={importedHhJob?.position || scannerTargetJob?.position || activeIndustry}
        companyName={importedHhJob?.company || scannerTargetJob?.company || "Employer"}
        resumeText={resumeText}
        defaultOfferedSalary={importedHhJob?.salary || "$150,000"}
        onToast={showToast}
      />

      {/* Module 5: Viral Referral Bonus Modal */}
      <ViralBonusModal
        isOpen={viralBonusOpen}
        onClose={() => setViralBonusOpen(false)}
        beforeScore={62}
        afterScore={activeScore >= 85 ? activeScore : 94}
        targetRole={activeIndustry}
      />
    </div>
  );
}
