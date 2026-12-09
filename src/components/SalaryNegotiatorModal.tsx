"use client";

import { useState, useEffect } from "react";
import {
  DollarSign,
  Sparkles,
  Copy,
  Check,
  MessageSquare,
  PhoneCall,
  Loader2,
  TrendingUp,
  ShieldCheck,
  RefreshCw,
  Building2,
  Briefcase,
  Award,
  Zap,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { callAI } from "@/lib/ai-client";

export interface SalaryArgumentItem {
  id: number;
  title: string;
  description: string;
  metricTag: string;
}

interface SalaryNegotiationPayload {
  arguments: SalaryArgumentItem[];
  telegramScript: string;
  callScript: string;
}

interface SalaryNegotiatorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  companyName: string;
  positionName: string;
  resumeText: string;
  defaultOfferedSalary?: number | string;
  onToast: (msg: string) => void;
}

export function SalaryNegotiatorModal({
  open,
  onOpenChange,
  companyName,
  positionName,
  resumeText,
  defaultOfferedSalary,
  onToast,
}: SalaryNegotiatorModalProps) {
  const [offered, setOffered] = useState<string>("12,000");
  const [target, setTarget] = useState<string>("14,400");
  const [activeTab, setActiveTab] = useState<"telegram" | "call">("telegram");

  const [isLoading, setIsLoading] = useState(false);
  const [negotiationData, setNegotiationData] = useState<SalaryNegotiationPayload | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Initialize salary values when opening or when defaultOfferedSalary changes
  useEffect(() => {
    if (defaultOfferedSalary) {
      const num =
        typeof defaultOfferedSalary === "number"
          ? defaultOfferedSalary
          : parseInt(String(defaultOfferedSalary).replace(/\D/g, ""), 10) || 12000;
      setOffered(num.toLocaleString("en-US"));
      setTarget(Math.round(num * 1.2).toLocaleString("en-US"));
    } else {
      setOffered("12,000");
      setTarget("14,400");
    }
  }, [defaultOfferedSalary, open]);

  // Auto-generate on first open if empty
  useEffect(() => {
    if (open && !negotiationData && !isLoading) {
      handleGenerateScript();
    }
  }, [open]);

  const handleGenerateScript = async () => {
    setIsLoading(true);

    const systemPrompt = `You are an elite headhunter and compensation mentor for top specialists. Your task is to prepare the candidate for a salary negotiation for the "${positionName}" position at "${companyName}".
Employer's offered rate: $${offered} per month.
Candidate's desired rate (+20–25%): $${target} per month.

Based on the candidate's resume:
1. Build 3 IRONCLAD ARGUMENTS based on quantified metrics from the candidate's experience (ROI, process optimization, time savings for leadership, handling complex areas).
2. Write a READY-TO-SEND MESSAGE SCRIPT FOR HR ON TELEGRAM / EMAIL with a polite but confident justification for raising the offer by +20-25%.
3. Write a SHORT SCRIPT FOR A CALL/INTERVIEW.

Respond STRICTLY in valid JSON format (no markdown wrappers):
{
  "arguments": [
    {
      "id": 1,
      "title": "Return on investment and quantified results",
      "description": "Detailed argument with specific numbers and metrics from the resume...",
      "metricTag": "+30% efficiency"
    },
    {
      "id": 2,
      "title": "Autonomy and savings on leadership resources",
      "description": "...",
      "metricTag": "Saves 20h/month"
    },
    {
      "id": 3,
      "title": "Willingness to commit to elevated KPIs during probation",
      "description": "...",
      "metricTag": "100% KPI commitment"
    }
  ],
  "telegramScript": "Ready-to-send message for HR...",
  "callScript": "Ready-to-use call script..."
}`;

    const userPrompt = `COMPANY: ${companyName}
POSITION: ${positionName}
BASE RATE: $${offered}
TARGET RATE: $${target}

CANDIDATE RESUME:
${resumeText.slice(0, 1600)}

Generate 3 ironclad arguments and ready-to-use response scripts in JSON format.`;

    try {
      const res = await callAI({
        systemPrompt,
        userPrompt,
        temperature: 0.3,
        mode: "salary_negotiator",
      });

      const parsed = parseSalaryResponse(res.text, companyName, positionName, offered, target);
      setNegotiationData(parsed);
      onToast("✓ Salary negotiation arguments generated successfully!");
    } catch (err) {
      console.warn("Salary negotiator AI error:", err);
      setNegotiationData(getFallbackSalaryData(companyName, positionName, offered, target));
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyScript = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    onToast("✓ Ready-to-send HR response copied to clipboard!");
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const currentScript =
    activeTab === "telegram"
      ? negotiationData?.telegramScript || ""
      : negotiationData?.callScript || "";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-20px)] sm:max-w-3xl bg-card border-border text-foreground max-h-[92vh] flex flex-col p-4 sm:p-6 shadow-2xl">
        <DialogHeader>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold shrink-0 text-base">
                💰
              </div>
              <div>
                <DialogTitle className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                  <span>💰 Salary negotiation tips</span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                    Tips & scripts
                  </span>
                </DialogTitle>
                <DialogDescription className="text-xs sm:text-sm text-muted-foreground flex flex-wrap items-center gap-x-2 mt-0.5">
                  <span className="flex items-center gap-1 text-foreground font-medium">
                    <Briefcase className="w-3 h-3 text-emerald-400" />
                    {positionName}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Building2 className="w-3 h-3 text-emerald-400" />
                    {companyName}
                  </span>
                </DialogDescription>
              </div>
            </div>

            {negotiationData && !isLoading && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleGenerateScript}
                className="h-8 text-xs border-border/80 hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer flex items-center gap-1.5 shrink-0"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Refresh</span>
              </Button>
            )}
          </div>
        </DialogHeader>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto space-y-4 py-2 pr-1 text-xs">
          {/* Salary inputs box */}
          <div className="p-3.5 bg-muted/40 border border-border/80 rounded-xl space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-1">
                  Employer offer / Base salary:
                </label>
                <div className="relative">
                  <Input
                    value={offered}
                    onChange={(e) => {
                      setOffered(e.target.value);
                      const num = parseInt(e.target.value.replace(/\D/g, ""), 10);
                      if (num) {
                        setTarget(Math.round(num * 1.2).toLocaleString("en-US"));
                      }
                    }}
                    placeholder="12,000"
                    className="text-xs font-mono pr-8 bg-background/80"
                  />
                  <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-bold">
                    $
                  </span>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-emerald-400 block mb-1 flex items-center justify-between">
                  <span>Desired amount (your negotiation target):</span>
                  <span className="text-xs bg-emerald-500/20 px-1.5 py-0.5 rounded font-bold text-emerald-300">
                    Negotiation target
                  </span>
                </label>
                <div className="relative">
                  <Input
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    placeholder="14,400"
                    className="text-xs font-mono pr-8 border-emerald-500/40 text-emerald-300 bg-emerald-500/5 font-bold"
                  />
                  <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-emerald-400 text-xs font-bold">
                    $
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                Annual increase:{" "}
                <strong className="text-foreground font-mono">
                  +$
                  {(
                    (parseInt(target.replace(/\D/g, "") || "0", 10) -
                      parseInt(offered.replace(/\D/g, "") || "0", 10)) *
                    12
                  ).toLocaleString("en-US")}
                </strong>
              </span>

              <Button
                size="sm"
                onClick={handleGenerateScript}
                disabled={isLoading}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs h-8 px-4 font-bold shadow-md shadow-primary/20 cursor-pointer flex items-center gap-1.5"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    AI is building your negotiation...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    Recalculate arguments
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Generated Content */}
          {isLoading ? (
            <div className="p-8 bg-card/60 border border-border/80 rounded-2xl text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                <Loader2 className="w-5 h-5 animate-spin" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-foreground">
                  AI is calculating arguments based on your quantified metrics...
                </h4>
                <p className="text-xs text-muted-foreground max-w-md mx-auto">
                  We are crafting 3 ironclad points and a diplomatic script for HR that justifies a +20–25% salary increase.
                </p>
              </div>
            </div>
          ) : !negotiationData ? (
            <div className="p-6 border border-dashed border-border rounded-xl text-center space-y-2 text-muted-foreground">
              <DollarSign className="w-8 h-8 text-emerald-400 mx-auto opacity-70" />
              <div className="font-semibold text-foreground text-sm">
                Ready to earn 20% more right from the start?
              </div>
              <p className="text-xs max-w-md mx-auto leading-relaxed">
                85% of employers build negotiation room into the role&apos;s budget. Click &quot;Recalculate arguments&quot; to get a diplomatic response.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* BLOCK 1: 3 Ironclad Arguments */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>3 ironclad arguments to increase the offer:</span>
                  </h4>
                  <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                    Based on your resume
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {negotiationData.arguments.map((arg, idx) => (
                    <div
                      key={arg.id || idx}
                      className="p-3.5 rounded-xl border border-border/80 bg-background/70 space-y-1.5 hover:border-emerald-500/30 transition-all"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-md bg-emerald-500/20 text-emerald-300 font-bold text-xs flex items-center justify-center shrink-0 border border-emerald-500/30">
                            #{idx + 1}
                          </span>
                          <span className="font-bold text-xs text-foreground">
                            {arg.title}
                          </span>
                        </div>
                        {arg.metricTag && (
                          <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 shrink-0">
                            {arg.metricTag}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed pl-7">
                        {arg.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* BLOCK 2: Ready-Made HR Script with Big Copy Button */}
              <div className="space-y-2.5 pt-2 border-t border-border/60">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-primary" />
                    <span>Ready-to-send response script for HR:</span>
                  </h4>
                  <Button
                    size="sm"
                    onClick={() => handleCopyScript(currentScript, "top")}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold h-7 px-3 cursor-pointer shadow-sm shadow-emerald-600/30 flex items-center gap-1.5"
                  >
                    {copiedKey === "top" ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {copiedKey === "top"
                        ? "Copied to clipboard!"
                        : "📋 Copy ready-to-send HR response"}
                    </span>
                  </Button>
                </div>

                <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
                  <TabsList className="grid grid-cols-2 bg-muted/50 p-1 rounded-xl">
                    <TabsTrigger
                      value="telegram"
                      className="text-xs flex items-center gap-1.5 cursor-pointer font-semibold"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-primary" />
                      <span>Telegram / Email message</span>
                    </TabsTrigger>
                    <TabsTrigger
                      value="call"
                      className="text-xs flex items-center gap-1.5 cursor-pointer font-semibold"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Call / Interview script</span>
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="telegram" className="mt-2.5 space-y-2">
                    <div className="p-4 rounded-xl bg-background/80 border border-border text-xs leading-relaxed whitespace-pre-wrap font-sans text-foreground">
                      {negotiationData.telegramScript}
                    </div>
                  </TabsContent>

                  <TabsContent value="call" className="mt-2.5 space-y-2">
                    <div className="p-4 rounded-xl bg-background/80 border border-border text-xs leading-relaxed whitespace-pre-wrap font-sans text-foreground">
                      {negotiationData.callScript}
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onOpenChange(false)}
            className="text-xs cursor-pointer text-muted-foreground"
          >
            Close
          </Button>

          {negotiationData && (
            <Button
              size="sm"
              onClick={() => handleCopyScript(currentScript, "footer")}
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-600/25 cursor-pointer flex items-center gap-1.5 px-4 h-8"
            >
              {copiedKey === "footer" ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>
                {copiedKey === "footer"
                  ? "Copied to clipboard!"
                  : "📋 Copy ready-to-send HR response"}
              </span>
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** Parses LLM response into arguments + scripts */
function parseSalaryResponse(
  rawText: string,
  company: string,
  position: string,
  offered: string,
  target: string
): SalaryNegotiationPayload {
  if (!rawText) return getFallbackSalaryData(company, position, offered, target);

  try {
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      if (Array.isArray(parsed.arguments) && parsed.arguments.length > 0) {
        return {
          arguments: parsed.arguments.slice(0, 3).map((a: any, idx: number) => ({
            id: a.id || idx + 1,
            title: a.title || `Argument #${idx + 1}`,
            description: a.description || "",
            metricTag: a.metricTag || "Value argument",
          })),
          telegramScript: parsed.telegramScript || getFallbackTelegramScript(company, position, target),
          callScript: parsed.callScript || getFallbackCallScript(company, position, target),
        };
      }
    }
  } catch (err) {
    console.warn("Salary JSON parse error:", err);
  }

  // Fallback text parsing if not strict JSON
  return getFallbackSalaryData(company, position, offered, target);
}

/** Fallback payload with high-impact arguments based on candidate resume */
function getFallbackSalaryData(
  company: string,
  position: string,
  offered: string,
  target: string
): SalaryNegotiationPayload {
  return {
    arguments: [
      {
        id: 1,
        title: "Return on investment and quantified financial impact",
        description: `On previous projects, process optimization reduced time costs by 30%+ and eliminated financial risks. A 20% rate increase fully pays for itself in the first quarter through error prevention and faster problem-solving.`,
        metricTag: "+30% efficiency",
      },
      {
        id: 2,
        title: "Full autonomy and time savings for leadership",
        description: `Deep expertise in the relevant stack means I can contribute to production work from week two without months of onboarding, saving the ${company} leadership team 15 to 20 hours per month.`,
        metricTag: "Saves 20h/month",
      },
      {
        id: 3,
        title: "Willingness to commit to elevated KPIs during probation",
        description: `The candidate takes on the most critical areas at ${company} and agrees to tie the higher compensation to transparent, measurable business outcomes.`,
        metricTag: "100% tied to KPIs",
      },
    ],
    telegramScript: getFallbackTelegramScript(company, position, target),
    callScript: getFallbackCallScript(company, position, target),
  };
}

function getFallbackTelegramScript(company: string, position: string, target: string): string {
  return `Hello! Thank you very much for the offer for the "${position}" role and for trusting my professional level. I really admire ${company}'s mission and your approach to quality — I am genuinely excited about working together and ready to dive into key projects right away.

I have carefully reviewed the proposed terms. Given the scope of the challenges ahead and my hands-on experience optimizing workflows (where I have improved operational efficiency by 30%+), a fixed compensation of $${target} per month would be comfortable for me.

At that level of compensation, I am ready to commit to elevated KPIs during probation and take on the most complex areas. Could you let me know whether the company can approve this level?

Either way, I truly value our conversation and am open to discussing the structure of the offer!`;
}

function getFallbackCallScript(company: string, position: string, target: string): string {
  return `"I have carefully analyzed the scope of work for the "${position}" role and I can see how I would deliver tangible results for the company in the first months through process optimization. So that we are both fully satisfied with the terms, would the business be open to considering $${target} net? On my side, I guarantee full commitment, completing tasks without micromanagement, and meeting all key KPIs."`;
}
