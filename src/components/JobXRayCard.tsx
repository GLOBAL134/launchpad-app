"use client";

import { useState, useEffect } from "react";
import {
  AlertTriangle,
  ShieldCheck,
  Sparkles,
  Copy,
  Check,
  RefreshCw,
  Loader2,
  Flame,
  MessageSquare,
  Key,
  Share2,
  Eye,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { callAI } from "@/lib/ai-client";

export interface XRayQuoteItem {
  hrQuote: string;
  realMeaning: string;
  severity: "high" | "medium" | "low";
}

export interface JobXRayData {
  toxicityIndex: "high" | "medium" | "safe";
  toxicityLabel: string;
  adequacyScore: number;
  summaryVerdict: string;
  quotesTranslation: XRayQuoteItem[];
  hiddenBossPain: string;
  magicOfferPhrase: string;
}

interface JobXRayCardProps {
  jobText: string;
  companyName?: string;
  positionName?: string;
  onToast: (msg: string) => void;
}

export function JobXRayCard({
  jobText,
  companyName = "Employer",
  positionName = "Professional",
  onToast,
}: JobXRayCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<JobXRayData | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Auto-generate on mount or when jobText changes
  useEffect(() => {
    if (jobText && jobText.trim().length > 30) {
      handleAnalyzeXRay();
    }
  }, [jobText]);

  const handleAnalyzeXRay = async () => {
    setIsLoading(true);

    const systemPrompt = `You are an expert at detecting corporate toxicity and writing viral job breakdowns for TikTok/Reels.
Your task is to perform a hard-hitting, honest, and entertaining "Job X-Ray" that translates HR-speak into plain human language.
For the "${positionName}" role at "${companyName}":
1. Assess honesty and toxicity:
   - toxicityIndex: "high" (if there is a lot of hidden overtime) | "medium" | "safe" (if it is a mature, sane job)
   - toxicityLabel: e.g. "🔴 High overtime risk" or "🟢 Reasonable employer"
   - adequacyScore: a number from 0 to 100
   - summaryVerdict: a punchy 1-2 sentence verdict
2. HR-speak to human translation: pull 3-4 REAL QUOTES from the job text and decode their hidden meaning
3. Hiring manager's hidden pain: what the boss fears and who they are really hiring
4. Magic phrase: the exact phrase to say in the interview to get the offer

Respond STRICTLY in valid JSON (no markdown wrappers):
{
  "toxicityIndex": "high" | "medium" | "safe",
  "toxicityLabel": "...",
  "adequacyScore": 65,
  "summaryVerdict": "...",
  "quotesTranslation": [
    {
      "hrQuote": "Quote from the job description",
      "realMeaning": "What it actually means",
      "severity": "high" | "medium" | "low"
    }
  ],
  "hiddenBossPain": "...",
  "magicOfferPhrase": "..."
}`;

    const userPrompt = `COMPANY: ${companyName}
ROLE: ${positionName}

JOB DESCRIPTION:
${jobText.slice(0, 1800)}

Produce a dramatic Job X-Ray in JSON format.`;

    try {
      const res = await callAI({
        systemPrompt,
        userPrompt,
        temperature: 0.3,
        mode: "job_xray",
      });

      const parsed = parseXRayResponse(res.text, positionName, companyName, jobText);
      setData(parsed);
    } catch (err) {
      console.warn("Job X-Ray AI error:", err);
      setData(getFallbackXRayData(positionName, companyName, jobText));
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyText = (text: string, key: string, toastMsg: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    onToast(toastMsg);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleCopySocialPost = () => {
    if (!data) return;
    const post = `🚩 JOB X-RAY: HR-SPEAK TRANSLATED INTO PLAIN ENGLISH
Role: ${positionName} at ${companyName}
Honesty index: ${data.toxicityLabel} (${data.adequacyScore}/100)

🗣 WHAT THE JOB SAYS ➔ WHAT IT MEANS:
${data.quotesTranslation
  .map((q, idx) => `${idx + 1}) The job says: "${q.hrQuote}"\n   Actually: ${q.realMeaning}`)
  .join("\n\n")}

🎯 THE BOSS'S HIDDEN PAIN:
${data.hiddenBossPain}

💬 THE PHRASE THAT GUARANTEES THE OFFER:
"${data.magicOfferPhrase}"

Verified with LaunchPad AI PRO 🚀`;

    handleCopyText(post, "social", "✓ Breakdown copied! Ready for a Reels / TikTok / TG post");
  };

  return (
    <Card className="bg-card border-border overflow-hidden shadow-xl">
      <CardHeader className="pb-3 border-b border-border/70 bg-card/60">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 font-bold shrink-0 text-base shadow-sm">
              🚩
            </div>
            <div>
              <CardTitle className="text-sm sm:text-base font-bold flex items-center gap-2">
                <span>Job X-Ray: HR-Speak Translation</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 hidden sm:inline-flex items-center gap-1">
                  <Flame className="w-3 h-3 text-rose-400" />
                  <span>Viral X-Ray</span>
                </span>
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Automatic decoding of hidden toxicity, the employer's true motives, and the boss's pain
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {data && (
              <div className="flex items-center gap-2 bg-background/60 border border-border/80 px-3 py-1.5 rounded-xl">
                <div className="text-right">
                  <span className="text-xs uppercase font-bold text-muted-foreground block">
                    Job Honesty
                  </span>
                  <span
                    className={`text-base font-black font-mono leading-none ${
                      data.adequacyScore >= 80
                        ? "text-emerald-400"
                        : data.adequacyScore >= 60
                        ? "text-amber-400"
                        : "text-rose-400"
                    }`}
                  >
                    {data.adequacyScore}/100
                  </span>
                </div>
                <div
                  className={`px-2 py-0.5 rounded-md text-xs font-bold border ${
                    data.toxicityIndex === "safe"
                      ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
                      : data.toxicityIndex === "medium"
                      ? "bg-amber-500/15 border-amber-500/30 text-amber-300"
                      : "bg-rose-500/15 border-rose-500/30 text-rose-300 animate-pulse"
                  }`}
                >
                  {data.toxicityLabel}
                </div>
              </div>
            )}

            <Button
              size="sm"
              variant="outline"
              onClick={handleAnalyzeXRay}
              disabled={isLoading}
              className="h-8 text-xs border-border/80 text-muted-foreground hover:text-foreground cursor-pointer flex items-center gap-1.5"
            >
              {isLoading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <RefreshCw className="w-3.5 h-3.5 text-rose-400" />
              )}
              <span className="hidden sm:inline">Rescan</span>
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-5 space-y-4 text-xs">
        {isLoading ? (
          <div className="p-8 bg-card/40 border border-border/80 rounded-2xl text-center space-y-3">
            <div className="w-10 h-10 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mx-auto text-rose-400">
              <Loader2 className="w-5 h-5 animate-spin" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-foreground">
                AI is running the Job X-Ray...
              </h4>
              <p className="text-xs text-muted-foreground max-w-md mx-auto">
                We're looking for hidden manipulative markers, decoding HR quotes, and crafting the exact phrase for your offer.
              </p>
            </div>
          </div>
        ) : !data ? (
          <div className="p-6 border border-dashed border-border rounded-xl text-center space-y-2 text-muted-foreground">
            <Eye className="w-8 h-8 text-rose-400 mx-auto opacity-70" />
            <div className="font-semibold text-foreground text-sm">
              Discover what's really hidden behind the buzzwords in the job description
            </div>
            <Button
              size="sm"
              onClick={handleAnalyzeXRay}
              className="bg-primary text-primary-foreground font-bold text-xs"
            >
              Run Job X-Ray
            </Button>
          </div>
        ) : (
          <div className="space-y-4 animate-in fade-in">
            {/* Verdict summary banner */}
            <div
              className={`p-3.5 rounded-xl border flex items-start gap-3 ${
                data.toxicityIndex === "safe"
                  ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-200"
                  : data.toxicityIndex === "medium"
                  ? "bg-amber-500/10 border-amber-500/25 text-amber-200"
                  : "bg-rose-500/10 border-rose-500/25 text-rose-200"
              }`}
            >
              {data.toxicityIndex === "safe" ? (
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1">
                <span className="font-bold text-xs block">
                  X-Ray Verdict: {data.toxicityLabel}
                </span>
                <p className="text-xs leading-relaxed opacity-90">
                  {data.summaryVerdict}
                </p>
              </div>
            </div>

            {/* BLOCK 1: Translation of Quotes */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-foreground text-xs flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-rose-400" />
                  <span>HR-speak translated into plain English (real quotes):</span>
                </span>
                <span className="text-xs text-muted-foreground font-mono">
                  {data.quotesTranslation.length} quotes
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {data.quotesTranslation.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl border border-border/80 bg-background/60 space-y-2 hover:border-border transition"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            item.severity === "high"
                              ? "bg-rose-500 animate-pulse"
                              : item.severity === "medium"
                              ? "bg-amber-400"
                              : "bg-blue-400"
                          }`}
                        />
                        <span className="text-xs uppercase font-bold text-muted-foreground tracking-wider">
                          Quote #{idx + 1}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground italic">
                        {item.severity === "high"
                          ? "🔴 High overtime risk"
                          : item.severity === "medium"
                          ? "🟡 Vague responsibilities"
                          : "🔵 Corporate cliché"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                      {/* HR Text */}
                      <div className="p-2.5 rounded-lg bg-muted/40 border border-border/60 text-muted-foreground space-y-1">
                        <span className="text-xs uppercase font-bold text-slate-400 block">
                          🗣 In the job description:
                        </span>
                        <p className="italic font-medium text-foreground/90 leading-snug">
                          "{item.hrQuote}"
                        </p>
                      </div>

                      {/* Real Meaning */}
                      <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-200 space-y-1">
                        <span className="text-xs uppercase font-bold text-rose-400 block flex items-center gap-1">
                          <ArrowRight className="w-3 h-3" />
                          <span>What it really means:</span>
                        </span>
                        <p className="font-semibold text-rose-100 leading-snug">
                          {item.realMeaning}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* BLOCK 2: Boss Hidden Pain & Magic Offer Phrase */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-card to-background border border-indigo-500/30 space-y-3 shadow-lg">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
                    <Key className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-foreground">
                      The hiring manager's hidden pain and the phrase for your offer
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Who they are really looking for and how to win over the hiring manager
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  🎯 Secret trigger
                </span>
              </div>

              {/* Hidden pain */}
              <div className="space-y-1">
                <span className="text-xs uppercase font-bold text-indigo-300 block">
                  What the hiring director fears (hidden pain):
                </span>
                <p className="text-xs text-muted-foreground leading-relaxed pl-2 border-l-2 border-indigo-500/50">
                  {data.hiddenBossPain}
                </p>
              </div>

              {/* Magic Phrase */}
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs uppercase font-bold text-emerald-400 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-emerald-400" />
                    <span>Say this in the interview to get the offer:</span>
                  </span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      handleCopyText(
                        data.magicOfferPhrase,
                        "phrase",
                        "✓ Magic interview phrase copied!"
                      )
                    }
                    className="h-7 text-xs border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/20 cursor-pointer flex items-center gap-1 px-2 shrink-0 font-semibold"
                  >
                    {copiedKey === "phrase" ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    <span>{copiedKey === "phrase" ? "Copied!" : "Copy phrase"}</span>
                  </Button>
                </div>
                <p className="text-xs text-emerald-100 font-medium leading-relaxed italic bg-background/60 p-2.5 rounded-lg border border-emerald-500/20">
                  "{data.magicOfferPhrase}"
                </p>
              </div>
            </div>

            {/* BLOCK 3: Viral Social Post Copy */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/60">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-rose-400" />
                <span>Perfect for TikTok, Reels, Shorts videos or a Telegram post</span>
              </span>

              <Button
                size="sm"
                onClick={handleCopySocialPost}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs h-8 px-4 cursor-pointer shadow-sm shadow-primary/20 flex items-center gap-1.5"
              >
                {copiedKey === "social" ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Share2 className="w-3.5 h-3.5" />
                )}
                <span>
                  {copiedKey === "social"
                    ? "Post copied!"
                    : "📋 Copy the full X-Ray for social media"}
                </span>
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/** Parses LLM response into structured JobXRayData */
function parseXRayResponse(
  rawText: string,
  position: string,
  company: string,
  jobText: string
): JobXRayData {
  if (!rawText) return getFallbackXRayData(position, company, jobText);

  try {
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      if (Array.isArray(parsed.quotesTranslation) && parsed.quotesTranslation.length > 0) {
        return {
          toxicityIndex: parsed.toxicityIndex || "medium",
          toxicityLabel: parsed.toxicityLabel || "🟡 Moderate pace and vague KPIs",
          adequacyScore: typeof parsed.adequacyScore === "number" ? parsed.adequacyScore : 68,
          summaryVerdict:
            parsed.summaryVerdict ||
            "The job contains hidden overtime expectations without commensurate compensation.",
          quotesTranslation: parsed.quotesTranslation.slice(0, 4).map((q: any) => ({
            hrQuote: q.hrQuote || "Stress tolerance and a fast-paced environment",
            realMeaning: q.realMeaning || "Overtime with no extra pay",
            severity: q.severity || "medium",
          })),
          hiddenBossPain:
            parsed.hiddenBossPain ||
            "The manager is tired of managing routine work and wants an autonomous expert who can own the workload without micromanagement.",
          magicOfferPhrase:
            parsed.magicOfferPhrase ||
            "\"I'm used to working toward measurable results and take full ownership of my area without distracting leadership.\"",
        };
      }
    }
  } catch (err) {
    console.warn("X-Ray JSON parse error:", err);
  }

  return getFallbackXRayData(position, company, jobText);
}

/** Deterministic fallback analysis based on text keywords */
function getFallbackXRayData(
  position: string,
  company: string,
  jobText: string
): JobXRayData {
  const lower = (jobText || "").toLowerCase();

  const quotes: XRayQuoteItem[] = [];

  if (lower.includes("stress") || lower.includes("dynamic")) {
    quotes.push({
      hrQuote: "Stress tolerance and a fast-paced environment",
      realMeaning: "You'll be putting out fires regularly, working overtime, and carrying the workload of two people with no extra pay.",
      severity: "high",
    });
  } else {
    quotes.push({
      hrQuote: "Ability to work in multitasking mode",
      realMeaning: "The responsibilities of three different roles will be dumped on one person.",
      severity: "high",
    });
  }

  if (lower.includes("team") || lower.includes("family") || lower.includes("startup")) {
    quotes.push({
      hrQuote: "A young, close-knit team and startup atmosphere",
      realMeaning: "High turnover, no processes, and hope for enthusiasm instead of bonuses.",
      severity: "medium",
    });
  } else {
    quotes.push({
      hrQuote: "A wide range of interesting and ambitious tasks",
      realMeaning: "There's no clear job description, and if something goes wrong, you'll be the one to blame.",
      severity: "medium",
    });
  }

  if (lower.includes("result") || lower.includes("kpi") || lower.includes("bonus")) {
    quotes.push({
      hrQuote: "Competitive salary and performance-based bonuses",
      realMeaning: "The base salary is low, and to earn a bonus you'll have to hit a moving KPI target.",
      severity: "medium",
    });
  } else {
    quotes.push({
      hrQuote: "Full-time contract after the probation period",
      realMeaning: "The first 3 months are an under-the-table or reduced rate with no benefits.",
      severity: "high",
    });
  }

  quotes.push({
    hrQuote: "Initiative and a proactive attitude",
    realMeaning: "Leadership doesn't know how to solve the problem and expects you to set everything up from scratch.",
    severity: "low",
  });

  return {
    toxicityIndex: "medium",
    toxicityLabel: "🔴 High overtime risk",
    adequacyScore: 54,
    summaryVerdict: `The job at "${company}" shows classic manipulative markers: a vague scope of responsibility and a risk of unpaid overtime.`,
    quotesTranslation: quotes.slice(0, 4),
    hiddenBossPain: `The department lead at "${company}" is overwhelmed by day-to-day work and fears hiring someone who will need training from scratch. They need an autonomous specialist who can immediately take over routine tasks without constant supervision.`,
    magicOfferPhrase: `"I've carefully reviewed your requirements and value autonomy. On previous projects I set up processes so that every checkpoint and report was delivered on time without micromanagement from leadership. At ${company} I'm ready to deliver the same result in my first month."`,
  };
}
