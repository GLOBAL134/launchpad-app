/**
 * AI Job Red Flags & Toxicity Analyzer
 * Detects hidden risks, overwork indicators, unstable compensation, and culture traps.
 * Translates HR buzzwords into plain human language and prepares smart interview questions.
 */

export interface RedFlagTrigger {
  id: string;
  category: "overwork" | "compensation" | "culture" | "management" | "scope";
  categoryRu: string;
  severity: "high" | "medium" | "low";
  foundKeyword: string;
  humanTranslation: string;
  advice: string;
}

export interface JobRedFlagsAnalysis {
  adequacyScore: number; // 0 - 100%
  verdictTitle: string;
  verdictDescription: string;
  verdictTone: "safe" | "warning" | "danger";
  triggers: RedFlagTrigger[];
  recommendedQuestions: string[];
}

const RED_FLAG_DICTIONARY: Array<{
  regex: RegExp;
  category: "overwork" | "compensation" | "culture" | "management" | "scope";
  categoryRu: string;
  severity: "high" | "medium" | "low";
  keyword: string;
  translation: string;
  advice: string;
}> = [
  {
    regex: /(?:stress[- ]toleran|thick[- ]skinned|high[- ]pressure environment)/i,
    category: "overwork",
    categoryRu: "Overwork & Chaos",
    severity: "high",
    keyword: "Stress Tolerance",
    translation: "Regular process chaos, toxic pressure from management, or a constant stream of unhappy customers without proper support.",
    advice: "Ask: “What specific stressful situations does this role face most often?”",
  },
  {
    regex: /(?:unlimited overtime|work overtime|24\/7|on[- ]call|weekend availability|willing to work late)/i,
    category: "overwork",
    categoryRu: "Working Hours",
    severity: "high",
    keyword: "Unlimited Working Hours / 24/7",
    translation: "Overtime is treated as expected and is likely unpaid. Your personal time boundaries will be regularly crossed.",
    advice: "Ask: “How often do employees stay late, and how are those extra hours compensated?”",
  },
  {
    regex: /(?:multitask|multiple hats|wear many hats)/i,
    category: "scope",
    categoryRu: "Unclear Responsibilities",
    severity: "medium",
    keyword: "Multitasking",
    translation: "You will cover the responsibilities of 2-3 employees without extra pay. Priorities will change several times a day.",
    advice: "Ask: “What are the 3 main metrics or goals used to evaluate my work in the first 3 months?”",
  },
  {
    regex: /(?:unlimited income|uncapped commission|commission[- ]only|no base salary|OTE only|percentage only)/i,
    category: "compensation",
    categoryRu: "Financial Stability",
    severity: "high",
    keyword: "Unlimited Income / Uncapped Commission",
    translation: "There is no guaranteed base salary, or it is minimal. All promised income depends on an aggressive, hard-to-reach target.",
    advice: "Definitely ask: “What is the guaranteed base salary before taxes, and what percentage of employees actually hit 100% of target?”",
  },
  {
    regex: /(?:we are a family|family atmosphere|work family)/i,
    category: "culture",
    categoryRu: "Company Culture",
    severity: "medium",
    keyword: "We Are a Family",
    translation: "In “families,” it is not customary to ask for a raise, demand overtime pay, or follow strict job descriptions. Guilt-based manipulation is common.",
    advice: "Ask: “How are salary reviews and leveling processes structured at the company?”",
  },
  {
    regex: /(?:young and dynamic team|ping pong|free snacks|beer fridge|foosball)/i,
    category: "culture",
    categoryRu: "Office Culture",
    severity: "low",
    keyword: "Young Dynamic Team / Free Snacks",
    translation: "Often used as a substitute for a solid benefits package, health insurance, or a fair market salary — or it signals high turnover.",
    advice: "Ask: “What is the average tenure of specialists in this department?”",
  },
  {
    regex: /(?:no excuses|strict control|fines|penalty system|results[- ]only)/i,
    category: "management",
    categoryRu: "Management Style",
    severity: "high",
    keyword: "Penalties / No Excuses",
    translation: "Authoritarian management, blame-seeking instead of fixing systemic issues, and possibly unlawful pay deductions.",
    advice: "Ask: “How does leadership respond to legitimate obstacles and force majeure during a project?”",
  },
  {
    regex: /(?:jack of all trades|wide range of tasks|from admin to strategy|universal soldier)/i,
    category: "scope",
    categoryRu: "Unclear Scope",
    severity: "medium",
    keyword: "Wide Range of Tasks / Jack of All Trades",
    translation: "The company is saving on specialized hires and expects one person to cover an entire department's functions.",
    advice: "Ask: “Are there dedicated specialists for adjacent work, or does all of that responsibility fall on me?”",
  },
  {
    regex: /(?:fast[- ]paced|dynamic startup|high uncertainty|startup environment)/i,
    category: "management",
    categoryRu: "Process Stability",
    severity: "low",
    keyword: "High Pace / Uncertainty",
    translation: "Processes are not established and there are no playbooks. You will be putting out fires and inventing procedures on the fly.",
    advice: "Ask: “Who will make decisions on my proposals, and how clear is the reporting structure?”",
  },
];

export function analyzeJobRedFlags(jobText: string): JobRedFlagsAnalysis {
  if (!jobText || jobText.trim().length < 30) {
    return {
      adequacyScore: 90,
      verdictTitle: "Text is too short for a full X-ray",
      verdictDescription: "Paste the full job description (responsibilities, conditions, requirements) to search for hidden risks in depth.",
      verdictTone: "safe",
      triggers: [],
      recommendedQuestions: [
        "What are the exact criteria for successfully passing the probation period?",
        "What is the guaranteed base salary after taxes?",
        "Why is this role open — team expansion or replacing a departing employee?",
      ],
    };
  }

  const triggers: RedFlagTrigger[] = [];
  let penaltyPoints = 0;

  for (const item of RED_FLAG_DICTIONARY) {
    if (item.regex.test(jobText)) {
      triggers.push({
        id: "rf-" + item.keyword.toLowerCase().replace(/[^a-z0-9]/gi, "-"),
        category: item.category,
        categoryRu: item.categoryRu,
        severity: item.severity,
        foundKeyword: item.keyword,
        humanTranslation: item.translation,
        advice: item.advice,
      });

      if (item.severity === "high") penaltyPoints += 20;
      else if (item.severity === "medium") penaltyPoints += 12;
      else penaltyPoints += 6;
    }
  }

  // Calculate adequacy score (100 - penalties, capped at 100, min 25)
  const adequacyScore = Math.max(25, Math.min(100, 100 - penaltyPoints));

  let verdictTitle = "Safe and transparent job posting";
  let verdictDescription = "No critical hidden traps were found in the text. Responsibilities and conditions are described professionally.";
  let verdictTone: "safe" | "warning" | "danger" = "safe";

  if (adequacyScore < 60 || penaltyPoints >= 35) {
    verdictTitle = "High risk of toxicity and overwork";
    verdictDescription = "The text contains markers of intense pressure, unclear responsibilities, or unstable pay. Be extremely careful during the interview.";
    verdictTone = "danger";
  } else if (adequacyScore < 85 || penaltyPoints > 0) {
    verdictTitle = "Some overwork and scope risks";
    verdictDescription = "The role is viable, but you should clarify the scope of responsibility and lock in compensation details during the interview.";
    verdictTone = "warning";
  }

  // Generate top 3 questions based on found triggers or fallback
  const recommendedQuestions: string[] = [];
  if (triggers.length > 0) {
    for (const t of triggers.slice(0, 3)) {
      recommendedQuestions.push(t.advice.replace(/^Ask:\s*[“"]|[”"]$/g, ""));
    }
  }

  // Fill up to 3 questions if needed
  const fallbackQuestions = [
    "What are the exact criteria for successfully passing the probation period in this role?",
    "What percentage of employees in your department consistently meet their KPIs?",
    "Why is this position open: is it team growth or did the previous specialist leave?",
  ];

  for (const q of fallbackQuestions) {
    if (recommendedQuestions.length < 3 && !recommendedQuestions.includes(q)) {
      recommendedQuestions.push(q);
    }
  }

  return {
    adequacyScore,
    verdictTitle,
    verdictDescription,
    verdictTone,
    triggers,
    recommendedQuestions,
  };
}
