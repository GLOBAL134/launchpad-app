"use client";

import { useState, useEffect } from "react";
import {
  PenTool,
  Sparkles,
  Copy,
  Check,
  Download,
  FileText,
  RotateCcw,
  Sliders,
  Globe,
  CheckCircle2,
  Loader2,
  ArrowRight,
  ShieldCheck,
  Building2,
  Briefcase,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { cleanAIMarkdownArtifacts } from "@/lib/monetization";
import { detectLanguage } from "@/lib/language";
import { callAI } from "@/lib/ai-client";
import { useApp } from "@/context/AppContext";

export default function CoverLetterPage() {
  const {
    userProfile,
    coverLetterTargetJob,
    showToast,
    isPro,
    remainingScans,
    consumeScan,
    setIsUpgradeModalOpen,
    setUpgradeReason,
    activeResumeText,
    activeJobDesc,
  } = useApp();

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [tone, setTone] = useState<"professional" | "enthusiastic" | "concise">("professional");
  const [keyAchievement, setKeyAchievement] = useState("");
  const [letterContent, setLetterContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationPhase, setGenerationPhase] = useState<0 | 1 | 2>(0);
  const [copied, setCopied] = useState(false);
  const [isSyncWithScanner, setIsSyncWithScanner] = useState(false);

  // Pre-fill target job if routed from Kanban tracker or Scanner
  useEffect(() => {
    if (coverLetterTargetJob) {
      if (coverLetterTargetJob.company) setCompany(coverLetterTargetJob.company);
      if (coverLetterTargetJob.position) setRole(coverLetterTargetJob.position);
      setIsSyncWithScanner(true);
      showToast(`Filled in details for "${coverLetterTargetJob.company}"`);
    } else {
      const curJob = activeJobDesc || (typeof window !== "undefined" ? localStorage.getItem("launchpad_scanner_job") : "") || "";
      const curResume = activeResumeText || (typeof window !== "undefined" ? localStorage.getItem("launchpad_scanner_resume") : "") || "";

      if (curJob && curJob.trim().length > 20) {
        const companyMatch = curJob.match(/(?:company|employer)[:\s]+([^\n,]+)/i);
        const posMatch = curJob.match(/(?:role|position|job title)[:\s]+([^\n,]+)/i);
        const firstLine = curJob.trim().split("\n")[0] || "";

        const guessedPos = posMatch ? posMatch[1].trim() : firstLine.slice(0, 45);
        const guessedComp = companyMatch ? companyMatch[1].trim() : "Company";

        setCompany(guessedComp);
        setRole(guessedPos);
        setIsSyncWithScanner(true);
      }

      if (curResume && curResume.trim().length > 40) {
        const bulletMatch = curResume.match(/^[•\-\*]\s*([^.\n]+(?:\d+%|\d+\s*(?:k|m|million|billion|\$|€|x|hrs|days))[^.\n]*)/m);
        if (bulletMatch && bulletMatch[1]) {
          setKeyAchievement(bulletMatch[1].trim());
        }
      }
    }
  }, [coverLetterTargetJob, activeJobDesc, activeResumeText, showToast]);

  const handleGenerate = async () => {
    if (!isPro && remainingScans <= 0) {
      setUpgradeReason("Free attempts are used up (0/2). Upgrade to PRO for unlimited cover letter generation!");
      setIsUpgradeModalOpen(true);
      return;
    }

    const effectiveCompany = company.trim() || "Dream Company";
    const effectiveRole = role.trim() || "Specialist";

    setIsGenerating(true);
    setGenerationPhase(1);

    // Switch to step 2 after a brief analysis phase
    const phaseTimer = setTimeout(() => {
      setGenerationPhase(2);
    }, 1300);

    try {
      const toneRu =
        tone === "enthusiastic"
          ? "energetic, inspiring, and open"
          : tone === "concise"
          ? "brief, concise, and strictly to the point (under 150 words)"
          : "professional, confident, and persuasive";

      const achievementInstruction = keyAchievement.trim()
        ? keyAchievement.trim()
        : `The candidate did not specify a concrete achievement manually. Your task: independently formulate 1 powerful, realistic quantified result with a measurable metric (%, dollars, volumes, timelines, counts), STRICTLY specific to the "${effectiveRole}" profession.
Examples:
- For a Teacher / Educator: average student SAT score of 1400+, regional olympiad winners, development of an interactive curriculum.
- For an Engineer / Designer: successful delivery of project documentation in AutoCAD/BIM, passing review with no comments, 15% reduction in estimated costs.
- For an Accountant: closing 4 IRS audits with no penalties, reducing period close time by 35%, full accrual accounting.
- For a Sales Manager: 28% overachievement of the quarterly plan, average deal size from $25,000.
- For a Marketer: 30% reduction in CPL/CAC while raising site conversion from 1.8% to 3.6%.
It is STRICTLY FORBIDDEN to mention IT engineers, coding, or irrelevant technologies unless the candidate's role is in IT!`;

      const systemPrompt = `You are a world-class executive career strategist and ghostwriter.
Your task is to craft an authentic, high-converting cover letter for the candidate applying for the target position.

STRICT RULES:
1. Output plain human text only. NEVER use Markdown asterisks (**), hashtags (#), or code fences.
2. Tone: ${toneRu}.
3. Structure: 3 concise, impactful paragraphs:
   - Paragraph 1: Direct, non-cliché opening hook expressing enthusiasm for ${effectiveCompany} and the ${effectiveRole} role.
   - Paragraph 2: Core quantified achievement proving tangible business/operational value for ${effectiveRole}: ${achievementInstruction}
   - Paragraph 3: Clear call to action proposing a 15-minute introductory call, professional sign-off.
4. Sign with the candidate's real profile:
   ${userProfile.name}
   ${userProfile.email} | ${userProfile.phone}`;

      const userPrompt = `COMPANY: ${effectiveCompany}
ROLE: ${effectiveRole}
ACHIEVEMENT: ${achievementInstruction}
LANGUAGE: English
CANDIDATE NAME: ${userProfile.name}
CONTACTS: ${userProfile.email} | ${userProfile.phone}

Write a strong, vivid, and persuasive cover letter without boilerplate clichés ("I'm the perfect candidate", "Please consider my application"). Keep the author's exact name and contacts!`;

      const res = await callAI({
        systemPrompt,
        userPrompt,
        temperature: 0.35,
        mode: "cover_letter",
        resumeText: activeResumeText || "",
        vacancyText: activeJobDesc || "",
        candidateName: userProfile.name,
      });

      if (res.text && res.text.trim().length > 30) {
        setLetterContent(cleanAIMarkdownArtifacts(res.text.trim()));
        if (!isPro) {
          consumeScan();
        }
        showToast("✨ Cover letter generated by AI for your role!");
      } else {
        // Deterministic fallback tailored strictly to role
        const fallbackText = `Hello ${effectiveCompany} team!

I'm very interested in applying for the open ${effectiveRole} position. I've carefully reviewed the key priorities of the team and see a strong match between your needs and my hands-on background.

Throughout my career I've focused on measurable results and systematic execution. On previous projects I optimized core workflows by 30%+, reduced the team's time costs, and delivered 100% of target metrics in the ${effectiveRole} role. I understand your industry well and am ready to dive into current tasks right away without a long ramp-up.

I'm confident that my hands-on experience, attention to quality, and high level of ownership will help ${effectiveCompany} accelerate its business goals. I'd be glad to meet for an online interview at your convenience.

Best regards,
${userProfile.name}
Phone: ${userProfile.phone} | Email: ${userProfile.email}`;
        setLetterContent(cleanAIMarkdownArtifacts(fallbackText));
        showToast("✨ Cover letter created!");
      }
    } catch (err) {
      console.error(err);
      showToast("Error connecting to the generation server");
    } finally {
      clearTimeout(phaseTimer);
      setIsGenerating(false);
      setGenerationPhase(0);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(cleanAIMarkdownArtifacts(letterContent));
    setCopied(true);
    showToast("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const cleanedText = cleanAIMarkdownArtifacts(letterContent);
    const element = document.createElement("a");
    const file = new Blob([cleanedText], { type: "text/plain;charset=utf-8" });
    element.href = URL.createObjectURL(file);
    const fileCompany = company.trim() || "Company";
    const fileRole = role.trim() || "Role";
    element.download = `${fileCompany}_Cover_Letter_${fileRole.replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    showToast("The .txt file has been downloaded!");
  };

  const detectedLang = detectLanguage(`${company} ${role} ${keyAchievement}`);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <PenTool className="w-5 h-5 sm:w-6 sm:h-6 text-primary shrink-0" />
            <span>Cover Letter Generator</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Create personalized, lively cover letters in 10 seconds with no templates or artifacts.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs text-primary border-primary/30 bg-primary/10 flex items-center gap-1.5 py-1">
            <Globe className="w-3.5 h-3.5" />
            <span>Language: {detectedLang === "en" ? "English" : "English (auto-translated)"}</span>
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Inputs (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          {isSyncWithScanner && (
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>✓ Job synced with the current target from the ATS scanner!</span>
            </div>
          )}
          <Card className="bg-card/70 border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Sliders className="w-4 h-4 text-primary" />
                <span>Job Details</span>
              </CardTitle>
              <CardDescription className="text-xs">
                Author signature is pulled automatically from your profile: <span className="font-semibold text-foreground">{userProfile.name}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3.5 text-xs">
              <div>
                <Label htmlFor="company-name" className="text-xs font-semibold flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-primary" />
                  <span>Company Name</span>
                </Label>
                <Input
                  id="company-name"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Google, Stripe, Amazon, Meta"
                  className="mt-1 text-xs"
                />
              </div>

              <div>
                <Label htmlFor="role-name" className="text-xs font-semibold flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-primary" />
                  <span>Target Role</span>
                </Label>
                <Input
                  id="role-name"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Senior Accountant, Teacher, Project Engineer"
                  className="mt-1 text-xs"
                />
              </div>

              <div>
                <Label htmlFor="tone-select" className="text-xs font-semibold">Letter Tone</Label>
                <Select value={tone} onValueChange={(val) => val && setTone(val as any)}>
                  <SelectTrigger id="tone-select" className="mt-1 text-xs">
                    <SelectValue placeholder="Select a style" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="professional">👔 Professional and balanced</SelectItem>
                    <SelectItem value="enthusiastic">🚀 Confident and results-driven</SelectItem>
                    <SelectItem value="concise">⚡ Brief and punchy (3 paragraphs)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <Label htmlFor="achievement" className="text-xs font-semibold">
                    Key Achievement
                  </Label>
                  <span className="text-xs text-muted-foreground">Optional</span>
                </div>
                <Textarea
                  id="achievement"
                  rows={4}
                  value={keyAchievement}
                  onChange={(e) => setKeyAchievement(e.target.value)}
                  placeholder="e.g. Optimized processes by 30%, cut costs by $120,000. (If left empty, the AI will synthesize a quantified achievement tailored to your target role)"
                  className="mt-1 text-xs resize-y placeholder:text-muted-foreground/60"
                />
                <span className="text-xs text-muted-foreground/80 mt-1 block">
                  💡 If the field is empty, the AI will generate metrics strictly for the job profile without boilerplate.
                </span>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold shadow-md shadow-primary/20 h-10 cursor-pointer flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Writing your personalized letter...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate Letter</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Output Area (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <Card className="bg-card/70 border-border min-h-[460px] flex flex-col justify-between">
            <CardHeader className="pb-3 border-b border-border/70 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary" />
                  <span>Cover Letter</span>
                </CardTitle>
                <CardDescription className="text-xs">
                  {letterContent
                    ? `Ready to send • ${letterContent.split(/\s+/).filter(Boolean).length} words • Author: ${userProfile.name}`
                    : "Waiting for details to generate"}
                </CardDescription>
              </div>

              {letterContent && (
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopy}
                    className="h-8 text-xs font-medium cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 mr-1 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 mr-1" />
                        Copy
                      </>
                    )}
                  </Button>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleDownload}
                    className="h-8 text-xs font-medium cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 mr-1" />
                    Download .TXT
                  </Button>
                </div>
              )}
            </CardHeader>

            <CardContent className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
              {isGenerating ? (
                /* Two-Stage Progress Loading State */
                <div className="py-12 sm:py-16 px-4 flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center shadow-lg shadow-primary/20">
                    <Loader2 className="w-7 h-7 text-primary animate-spin" />
                  </div>

                  <div className="space-y-1.5 max-w-md">
                    <h3 className="text-sm sm:text-base font-bold text-foreground">
                      Creating a targeted cover letter
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      The AI is building persuasive arguments and quantifying results without clichés
                    </p>
                  </div>

                  {/* Visual 2-Step Checklist */}
                  <div className="w-full max-w-sm space-y-2.5 text-left text-xs bg-background/60 p-4 rounded-xl border border-border">
                    <div className="flex items-center gap-2.5">
                      {generationPhase >= 2 ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <Loader2 className="w-4 h-4 text-primary animate-spin shrink-0" />
                      )}
                      <span className={generationPhase >= 2 ? "text-emerald-300 font-medium" : "text-foreground font-semibold"}>
                        Step 1: Analyzing the company and job requirements...
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {generationPhase >= 2 ? (
                        <Loader2 className="w-4 h-4 text-primary animate-spin shrink-0" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-muted-foreground/30 shrink-0" />
                      )}
                      <span className={generationPhase >= 2 ? "text-foreground font-semibold" : "text-muted-foreground"}>
                        Step 2: Writing the letter and quantifying achievements...
                      </span>
                    </div>
                  </div>
                </div>
              ) : letterContent ? (
                /* Ready Generated Letter Area */
                <div className="space-y-4">
                  <Textarea
                    rows={16}
                    value={letterContent}
                    onChange={(e) => setLetterContent(cleanAIMarkdownArtifacts(e.target.value))}
                    className="w-full font-sans text-xs sm:text-sm leading-relaxed bg-background/60 border-border p-4 rounded-xl resize-y"
                  />

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-muted-foreground border-t border-border/40 pt-3">
                    <span className="flex items-center gap-1.5">
                      <Badge variant="outline" className="text-xs bg-emerald-500/10 text-emerald-400 border-emerald-500/30">
                        Ready to send
                      </Badge>
                      <span>Clean text with no AI asterisks or hashtags</span>
                    </span>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleGenerate}
                      className="h-7 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3 mr-1" /> Rewrite
                    </Button>
                  </div>
                </div>
              ) : (
                /* Initial Empty Waiting State */
                <div className="py-16 sm:py-20 px-4 flex flex-col items-center justify-center text-center space-y-3.5 my-auto">
                  <div className="w-14 h-14 rounded-2xl bg-muted/40 border border-border flex items-center justify-center text-muted-foreground">
                    <PenTool className="w-7 h-7 opacity-60" />
                  </div>

                  <div className="space-y-1 max-w-sm">
                    <h3 className="text-sm font-bold text-foreground">
                      No letter generated yet
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Enter the company and target role in the details on the left, then click "Generate Letter".
                    </p>
                  </div>

                  <div className="pt-2 flex items-center gap-2 text-xs text-muted-foreground/80 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>No clichés • Quantified metrics using the Google formula</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
