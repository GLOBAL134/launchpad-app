"use client";

import { useState, useEffect } from "react";
import {
  Sparkles,
  Check,
  Loader2,
  Copy,
  Target,
  AlertOctagon,
  CheckCircle2,
  HelpCircle,
  RefreshCw,
  Building2,
  Briefcase,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { callAI } from "@/lib/ai-client";

export interface InterviewQuestionItem {
  id: number;
  question: string;
  whyAsked: string;
  typicalMistake: string;
  idealAnswer: string;
}

interface AiInterviewPrepModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  company: string;
  position: string;
  resumeText: string;
  jobDesc: string;
}

export function AiInterviewPrepModal({
  open,
  onOpenChange,
  company,
  position,
  resumeText,
  jobDesc,
}: AiInterviewPrepModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [questions, setQuestions] = useState<InterviewQuestionItem[]>([]);
  const [copiedId, setCopiedId] = useState<number | "all" | null>(null);

  // Auto-generate on first open if empty
  useEffect(() => {
    if (open && questions.length === 0 && !isLoading) {
      handleGenerate();
    }
  }, [open]);

  const handleGenerate = async () => {
    setIsLoading(true);

    const systemPrompt = `You are a top headhunter and hiring director. Your task is to create a structured interview cheatsheet for a candidate applying for the "${position}" position at "${company}".
Find the 3 MOST TRICKY AND CHALLENGING questions that the hiring manager or HR will ask specifically for this role and based on the candidate's experience.
For EACH question, be sure to include:
1. question: the text of the question itself
2. whyAsked: what HR is actually testing (the hidden meaning)
3. typicalMistake: ❌ Typical mistake (how not to answer, fatal wording)
4. idealAnswer: ✅ Ideal 10/10 answer (read this at the interview) using the STAR method with quantified metrics from the candidate's experience.

Respond STRICTLY in valid JSON format (no markdown wrappers):
{
  "questions": [
    {
      "id": 1,
      "question": "...",
      "whyAsked": "...",
      "typicalMistake": "...",
      "idealAnswer": "..."
    },
    {
      "id": 2,
      "question": "...",
      "whyAsked": "...",
      "typicalMistake": "...",
      "idealAnswer": "..."
    },
    {
      "id": 3,
      "question": "...",
      "whyAsked": "...",
      "typicalMistake": "...",
      "idealAnswer": "..."
    }
  ]
}`;

    const userPrompt = `COMPANY: ${company}
POSITION: ${position}

JOB DESCRIPTION:
${jobDesc.slice(0, 1600)}

CANDIDATE RESUME:
${resumeText.slice(0, 1600)}

Create exactly 3 of the trickiest questions, typical mistakes, and ideal 10/10 answers in JSON format.`;

    try {
      const res = await callAI({
        systemPrompt,
        userPrompt,
        temperature: 0.3,
        mode: "interview_prep",
      });

      const parsed = parseQuestionsResponse(res.text, position, company);
      setQuestions(parsed);
    } catch (err) {
      console.warn("Interview prep AI error:", err);
      setQuestions(getFallbackQuestions(position, company));
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopySingleAnswer = (id: number, answerText: string) => {
    navigator.clipboard.writeText(answerText);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyAll = () => {
    const text = `🎯 INTERVIEW CHEATSHEET (LaunchPad AI PRO)
Company: ${company}
Position: ${position}

${questions
  .map(
    (q, idx) => `-----------------------------------------
QUESTION #${idx + 1}: ${q.question}
🎯 What HR is testing: ${q.whyAsked}

❌ Typical mistake (how not to answer):
${q.typicalMistake}

✅ Ideal 10/10 answer (read this at the interview):
${q.idealAnswer}`
  )
  .join("\n\n")}`;

    navigator.clipboard.writeText(text);
    setCopiedId("all");
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-20px)] sm:max-w-3xl bg-card border-border text-foreground max-h-[92vh] flex flex-col p-4 sm:p-6 shadow-2xl">
        <DialogHeader>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 shrink-0">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <DialogTitle className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                  <span>🎯 Interview prep</span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300">
                    AI Cheatsheet
                  </span>
                </DialogTitle>
                <DialogDescription className="text-xs sm:text-sm text-muted-foreground flex flex-wrap items-center gap-x-2 mt-0.5">
                  <span className="flex items-center gap-1 text-foreground font-medium">
                    <Briefcase className="w-3 h-3 text-purple-400" />
                    {position}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Building2 className="w-3 h-3 text-purple-400" />
                    {company}
                  </span>
                </DialogDescription>
              </div>
            </div>

            {questions.length > 0 && !isLoading && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleGenerate}
                className="h-8 text-xs border-border/80 hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer flex items-center gap-1.5 shrink-0"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Refresh</span>
              </Button>
            )}
          </div>
        </DialogHeader>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto space-y-4 py-2 pr-1 text-xs">
          {isLoading ? (
            <div className="p-10 bg-card/60 border border-border/80 rounded-2xl text-center space-y-4 my-auto">
              <div className="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center mx-auto text-purple-400">
                <Loader2 className="w-6 h-6 animate-spin" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-foreground">
                  AI is simulating the interview for this role...
                </h4>
                <p className="text-xs text-muted-foreground max-w-md mx-auto">
                  We are matching your candidate profile against {company}'s requirements, identifying sharp edges, and generating 3 tricky questions with ideal 10/10 answers.
                </p>
              </div>
            </div>
          ) : questions.length === 0 ? (
            <div className="p-8 bg-card/60 border border-dashed border-border rounded-2xl text-center space-y-4 my-auto">
              <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto text-primary">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-foreground">
                  3 trickiest questions from HR
                </h4>
                <p className="text-xs text-muted-foreground max-w-md mx-auto">
                  Get a ready-made cheatsheet that breaks down hidden traps, typical fatal mistakes, and model 10/10 answers.
                </p>
              </div>
              <Button
                size="sm"
                onClick={handleGenerate}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold shadow-md shadow-primary/25 cursor-pointer px-5 h-9"
              >
                <Sparkles className="w-4 h-4 mr-1.5" />
                Generate interview cheatsheet
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-between text-xs text-purple-200">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                  <span>
                    Breakdown based on quantified experience from your resume for <strong>{company}</strong>
                  </span>
                </div>
                <span className="text-xs font-mono text-purple-300">
                  3 questions
                </span>
              </div>

              {questions.map((q, idx) => (
                <div
                  key={q.id || idx}
                  className="rounded-xl border border-border/80 bg-background/60 p-4 space-y-3 transition-all hover:border-purple-500/30"
                >
                  {/* Question Header */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/30">
                        Question #{idx + 1}
                      </span>
                      {q.whyAsked && (
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <HelpCircle className="w-3 h-3 text-purple-400" />
                          <span className="italic">{q.whyAsked}</span>
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-sm text-foreground leading-snug">
                      {q.question}
                    </h3>
                  </div>

                  {/* ❌ Typicial Mistake Block */}
                  <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/25 space-y-1">
                    <div className="flex items-center gap-1.5 text-rose-400 font-bold text-xs">
                      <AlertOctagon className="w-3.5 h-3.5 shrink-0" />
                      <span>❌ Typical mistake (how not to answer)</span>
                    </div>
                    <p className="text-xs text-rose-200/90 leading-relaxed font-sans pl-5">
                      {q.typicalMistake}
                    </p>
                  </div>

                  {/* ✅ Ideal 10/10 Answer Block */}
                  <div className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>✅ Ideal 10/10 answer (read this at the interview)</span>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleCopySingleAnswer(q.id || idx, q.idealAnswer)}
                        className="h-7 text-xs font-semibold border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/20 cursor-pointer flex items-center gap-1 px-2 shrink-0"
                      >
                        {copiedId === (q.id || idx) ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>{copiedId === (q.id || idx) ? "Copied!" : "Copy answer"}</span>
                      </Button>
                    </div>
                    <div className="p-2.5 rounded-md bg-background/70 border border-emerald-500/20 text-xs text-emerald-100/95 leading-relaxed font-sans">
                      {q.idealAnswer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onOpenChange(false)}
            className="text-xs cursor-pointer text-muted-foreground"
          >
            Close
          </Button>

          {questions.length > 0 && (
            <Button
              size="sm"
              onClick={handleCopyAll}
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-500/20 cursor-pointer flex items-center gap-1.5 px-4 h-8"
            >
              {copiedId === "all" ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedId === "all" ? "Full cheatsheet copied!" : "Copy full cheatsheet (3 questions)"}</span>
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** Parses LLM response into structured 3 questions with robust fallback */
function parseQuestionsResponse(
  rawText: string,
  position: string,
  company: string
): InterviewQuestionItem[] {
  if (!rawText) return getFallbackQuestions(position, company);

  try {
    // 1. Try finding JSON substring
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      if (Array.isArray(parsed.questions) && parsed.questions.length > 0) {
        return parsed.questions.slice(0, 3).map((item: any, idx: number) => ({
          id: item.id || idx + 1,
          question: item.question || `Question from the hiring manager #${idx + 1}`,
          whyAsked: item.whyAsked || "Testing practical experience and fit for the role",
          typicalMistake: item.typicalMistake || "Vague answers without specific numbers or facts.",
          idealAnswer: item.idealAnswer || "A clear STAR-method answer grounded in quantified metrics.",
        }));
      }
    }
  } catch (err) {
    console.warn("JSON parse failed for interview prep, extracting text blocks:", err);
  }

  // 2. Fallback: Parse structured text if LLM didn't return strict JSON
  const questionBlocks = rawText.split(/(?:QUESTION\s*#?\d|Question\s*#?\d)/i).filter((b) => b.trim().length > 20);
  if (questionBlocks.length >= 2) {
    return questionBlocks.slice(0, 3).map((block, idx) => {
      const qMatch = block.match(/^(?:[:\-–\s]+)?([^\n]+)/);
      const question = qMatch ? qMatch[1].replace(/["“”]/g, "").trim() : `Question #${idx + 1}`;

      const mistakeMatch = block.match(/(?:typical mistake|how not to|mistake)[:\s]+([\s\S]*?)(?=(?:ideal answer|10\/10 answer|solution|$))/i);
      const typicalMistake = mistakeMatch
        ? mistakeMatch[1].trim()
        : "Excuses, lack of specifics, or blaming colleagues or previous employers.";

      const answerMatch = block.match(/(?:ideal answer|10\/10 answer|how to answer)[:\s]+([\s\S]*)/i);
      const idealAnswer = answerMatch
        ? answerMatch[1].trim()
        : "\"On a previous project I solved a similar problem: I cut process completion time by 30% and ensured 100% delivery against targets without incidents\"";

      return {
        id: idx + 1,
        question: `"${question}"`,
        whyAsked: "Testing depth of professional skills and resilience under pressure",
        typicalMistake,
        idealAnswer,
      };
    });
  }

  return getFallbackQuestions(position, company);
}

/** Tailored fallback questions for candidate's profession */
function getFallbackQuestions(position: string, company: string): InterviewQuestionItem[] {
  const p = (position || "").toLowerCase();

  if (p.includes("accountant") || p.includes("finance") || p.includes("audit")) {
    return [
      {
        id: 1,
        question: `"Our business regularly has non-standard transactions and heightened scrutiny from tax authorities. How do you protect the company's position during field or desk audits?"`,
        whyAsked: "HR and the CFO are testing composure, knowledge of current regulations, and willingness to defend the business's interests rather than simply accepting penalties.",
        typicalMistake: "\"I immediately bring in external auditors/lawyers\" or \"If the tax office demands additional payments, it's better to pay to avoid trouble.\"",
        idealAnswer: `"My approach is preventive documentation review and preparing legal arguments before filing reports. At my previous company, during a desk audit I prepared detailed registers and a memo citing Ministry of Finance guidance, which resolved the matter without a single dollar in additional assessments or penalties."`
      },
      {
        id: 2,
        question: `"Have you ever discovered serious errors or a shortfall in the books left by a previous accountant? How did you resolve it?"`,
        whyAsked: "Testing for conflict and systematic thinking: will the candidate badmouth their predecessor or calmly restore the books?",
        typicalMistake: "\"The previous accountant was completely incompetent, it was total chaos, and I told everyone about it.\"",
        idealAnswer: `"Instead of criticizing my predecessor, I ran a rapid audit of balances and source documents, built a discrepancy register, and agreed a correction schedule with leadership. Within 3 weeks we filed amended returns, which cut penalties by 40% and fully restored the transparency of the books."`
      },
      {
        id: 3,
        question: `"Why do you want to work at ${company} specifically, and what will be the main marker of a successful probation period for you?"`,
        whyAsked: "A motivation detector: is the accountant looking for a quiet place to ride out a crisis, or ready to take ownership of financial order?",
        typicalMistake: "\"Your office is close to my home and the salary is good\" or a vague \"I want stability.\"",
        idealAnswer: `"At ${company} I'm drawn to the business's growth and the interesting accounting automation challenges. After 3 months, my key success criteria would be: closing the reporting period on time, day for day, zero findings from regulators, and saving leadership time on signing financial statements."`
      }
    ];
  }

  if (p.includes("sales") || p.includes("commercial") || p.includes("b2b") || p.includes("revenue") || p.includes("cro")) {
    return [
      {
        id: 1,
        question: `"Our product costs 20–30% more than comparable options on the market. A client says: 'Your competitors offer the same thing but cheaper.' What is your exact response?"`,
        whyAsked: "Testing skill at handling the key price objection and selling through value rather than discounting away margin.",
        typicalMistake: "\"We can arrange a custom discount for you\" or an aggressive \"Competitors are cheaper because their quality is poor.\"",
        idealAnswer: `"I agree with the client that price is an important factor, but I shift the focus to total cost of ownership (TCO): 'John, the upfront price is indeed different. But with no hidden costs for rework and a 12-month uptime guarantee, our clients save up to 25% of their budget in the first six months. Shall we walk through the specification in numbers?' At my previous company this helped close 8 out of 10 deals at the top of the price list."`
      },
      {
        id: 2,
        question: `"Tell me about the largest deal you lost. What was the cause, and what did you learn?"`,
        whyAsked: "Testing honesty, the ability to admit mistakes, and learning from failures without self-justification.",
        typicalMistake: "\"I've never lost a deal\" or \"The client was unreasonable / leadership took too long to approve the contract.\"",
        idealAnswer: `"On a $450,000 deal, I spent too long talking to the contact person and failed to reach the real decision-maker (the CFO) in time. The project was postponed. I drew a systematic lesson: I built a stakeholder qualification process for the second touchpoint. That helped me close a $700,000 contract the very next quarter without delays."`
      },
      {
        id: 3,
        question: `"What numbers in the sales funnel will you show at ${company} in the first 60 days?"`,
        whyAsked: "Assessing how realistic the plans are and whether the candidate understands sales funnel math.",
        typicalMistake: "\"I'll double your sales right away\" (empty promises) or \"It all depends on how much traffic marketing gives me.\"",
        idealAnswer: `"In the first 2 weeks I'll study the scripts, value proposition, and lost-deal database in detail. By the end of the first month I'll hit the planned activity volume (30+ target conversations per day), and by the end of the second month I'll close the first 3–5 deals at the average deal size, converting pipeline leads at a rate of at least 22%."`
      }
    ];
  }

  // Universal High-Impact Default
  return [
    {
      id: 1,
      question: `"Your resume mentions substantial experience, but at our company the bar for precision and pace in the ${position} role is above the market average. What difficulties will you face in the first 2 months?"`,
      whyAsked: "HR and the hiring director are testing maturity, resilience, and a sober self-assessment without illusions.",
      typicalMistake: "\"I won't have any difficulties at all, I'll handle everything easily\" (sounds flippant) or defensive criticism: \"Do you have constant overtime?\".",
      idealAnswer: `"The main focus of the first 2–3 weeks is to dive deep into ${company}'s internal processes and the department's task stack. On previous projects I've onboarded quickly: I structured processes with checklists and cut routine task completion time by 30%. I'm ready to deliver the first planned results from week two without pulling colleagues away from their work."`
    },
    {
      id: 2,
      question: `"Tell me about a real case where a project or task was at risk of missing its deadline because of an adjacent department or a contractor. What did you do?"`,
      whyAsked: "Testing cross-functional diplomacy, leadership, and the ability to find a solution instead of scapegoats.",
      typicalMistake: "Blaming others: \"They constantly miss deadlines, so I just wrote a report to leadership and removed myself from responsibility.\"",
      idealAnswer: `"Instead of trading blame, I quickly reached out to the head of the adjacent department, we mapped the task's critical path, and redistributed some of the work. The deadline was met without losses for the business, and after the incident we introduced a single data handoff template, eliminating any repeat of the problem."`
    },
    {
      id: 3,
      question: `"Why are you considering new opportunities, and what exactly needs to happen in the ${company} role within six months for you to consider your move a success?"`,
      whyAsked: "A toxicity and true-motivation detector: is the candidate running from problems or consciously pursuing professional growth?",
      typicalMistake: "Complaints about previous leadership (\"they paid little, set stupid tasks\") or a vague answer: \"I just want career growth and more money.\"",
      idealAnswer: `"At my previous company I fully delivered on my objectives: I optimized processes and built a stable system. At ${company} I'm attracted by the scale of the challenges. In 6 months I would consider success to be passing probation with KPIs exceeded and implementing practices that saved the department working time."`
    }
  ];
}
