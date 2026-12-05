"use client";

import { useState } from "react";
import { Sparkles, Trophy, ArrowRight, Plus, Trash2, CheckCircle2, AlertTriangle, ShieldCheck, Kanban, Loader2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { simulateAtsParser } from "@/lib/ats-parser-simulator";
import { analyzeJobRedFlags } from "@/lib/job-red-flags";
import { useApp } from "@/context/AppContext";

export interface BatchJobItem {
  id: string;
  title: string;
  company: string;
  text: string;
}

interface BatchJobComparatorProps {
  resumeText: string;
  onSelectJobForScanner: (jobText: string) => void;
  onToast: (msg: string) => void;
}

const DEFAULT_BATCH_JOBS: BatchJobItem[] = [
  {
    id: "batch-1",
    company: "Stripe",
    title: "Lead Specialist / Manager",
    text: `Lead Specialist, Growth
Company: Stripe
Responsibilities:
• Manage key operational processes, plan and deliver regular reporting.
• Review source documents, work in CRM systems, and coordinate cross-functional teams.
• Meet quarterly targets and KPIs.
Requirements:
• 3+ years of experience, knowledge of industry standards, attention to detail, systematic thinking.`,
  },
  {
    id: "batch-2",
    company: "Shopify",
    title: "Head of Department",
    text: `Head of Department
Company: Shopify
Responsibilities:
• Organize department operations, optimize costs, and redesign processes.
• Grow the team, implement automation, and negotiate with key partners.
Requirements:
• Resilience under pressure, willingness to work flexible hours, uncapped earnings based on KPI results.`,
  },
  {
    id: "batch-3",
    company: "Airbnb",
    title: "Project Expert",
    text: `Project Expert
Company: Airbnb
Responsibilities:
• Data analysis, quality control, risk management, and project documentation.
• Meet deadlines, prepare presentations for leadership, and collaborate across teams.
Requirements:
• Bachelor's degree, strong communication skills, and the ability to analyze and quantify results. Competitive salary and full health benefits.`,
  },
];

export function BatchJobComparator({
  resumeText,
  onSelectJobForScanner,
  onToast,
}: BatchJobComparatorProps) {
  const { addApplication, activeJobDesc } = useApp();
  const [jobs, setJobs] = useState<BatchJobItem[]>(DEFAULT_BATCH_JOBS);
  const [isComparing, setIsComparing] = useState(false);
  const [comparedResults, setComparedResults] = useState<
    Array<{
      job: BatchJobItem;
      atsScore: number;
      adequacyScore: number;
      overallRankScore: number;
      redFlagVerdict: string;
      redFlagTone: "safe" | "warning" | "danger";
      topSkills: string[];
    }> | null
  >(null);

  const handleImportScannerJob = () => {
    if (!activeJobDesc) {
      onToast("No active job in the ATS scanner.");
      return;
    }
    const lines = activeJobDesc.split("\n");
    let pos = "Current job from scanner";
    let comp = "Employer from scanner";
    for (const l of lines) {
      if (l.toLowerCase().startsWith("job:") || l.toLowerCase().startsWith("position:")) {
        pos = l.split(":")[1]?.trim() || pos;
      }
      if (l.toLowerCase().startsWith("company:")) {
        comp = l.split(":")[1]?.trim() || comp;
      }
    }
    const updated = [...jobs];
    updated[0] = {
      id: updated[0]?.id || "batch-1",
      company: comp,
      title: pos,
      text: activeJobDesc,
    };
    setJobs(updated);
    onToast("✓ Job from the ATS scanner placed in slot 1 for comparison!");
  };

  const handleAddJobSlot = () => {
    if (jobs.length >= 5) {
      onToast("You can compare up to 5 jobs at once.");
      return;
    }
    const newJob: BatchJobItem = {
      id: "batch-" + Date.now(),
      company: `Company #${jobs.length + 1}`,
      title: "Target role",
      text: "",
    };
    setJobs([...jobs, newJob]);
  };

  const handleRemoveJob = (id: string) => {
    if (jobs.length <= 2) {
      onToast("You need at least 2 jobs to compare.");
      return;
    }
    setJobs(jobs.filter((j) => j.id !== id));
  };

  const handleUpdateJob = (id: string, field: keyof BatchJobItem, value: string) => {
    setJobs(
      jobs.map((j) => (j.id === id ? { ...j, [field]: value } : j))
    );
  };

  const handleRunComparison = () => {
    setIsComparing(true);

    setTimeout(() => {
      const results = jobs.map((j) => {
        const fullJobText = `${j.title} at ${j.company}\n\n${j.text}`;
        const atsSim = simulateAtsParser(resumeText, fullJobText, "en");
        const redFlags = analyzeJobRedFlags(fullJobText);

        // Overall formula: 70% ATS Match + 30% Adequacy
        const overallRankScore = Math.round(atsSim.score.total * 0.7 + redFlags.adequacyScore * 0.3);

        return {
          job: j,
          atsScore: atsSim.score.total,
          adequacyScore: redFlags.adequacyScore,
          overallRankScore,
          redFlagVerdict: redFlags.verdictTitle,
          redFlagTone: redFlags.verdictTone,
          topSkills: atsSim.verifiedSkills.slice(0, 3).map((s) => s.name),
        };
      });

      // Sort by rank descending
      results.sort((a, b) => b.overallRankScore - a.overallRankScore);

      setComparedResults(results);
      setIsComparing(false);
      onToast("✓ Job ranking calculated!");
    }, 400);
  };

  const handleSaveAllToKanban = () => {
    if (!comparedResults) return;
    for (const r of comparedResults) {
      addApplication({
        company: r.job.company,
        position: r.job.title,
        job_description: r.job.text,
        stage: "wishlist",
        resume_version: `${r.atsScore}% ATS Match`,
      });
    }
    onToast(`✓ All ${comparedResults.length} jobs saved to the Kanban tracker!`);
  };

  return (
    <Card className="bg-card border-border overflow-hidden">
      <CardHeader className="pb-3 border-b border-border/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center text-primary font-bold">
              🔥
            </div>
            <div>
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <span>Batch job comparison: &quot;Where should you apply first?&quot;</span>
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Compare up to 5 offers by ATS match and transparency of terms so you don&apos;t waste time on toxic options
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeJobDesc && (
              <Button
                size="sm"
                variant="outline"
                onClick={handleImportScannerJob}
                className="text-xs h-8 cursor-pointer border-primary/30 text-primary hover:bg-primary/10"
                title="Insert the current active job from the ATS scanner"
              >
                <Sparkles className="w-3.5 h-3.5 mr-1 text-primary" />
                Insert from scanner
              </Button>
            )}

            <Button
              size="sm"
              variant="outline"
              onClick={handleAddJobSlot}
              disabled={jobs.length >= 5}
              className="text-xs h-8 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 mr-1" />
              Add job ({jobs.length}/5)
            </Button>

            <Button
              size="sm"
              onClick={handleRunComparison}
              disabled={isComparing}
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs h-8 font-bold shadow-md shadow-primary/20 cursor-pointer flex items-center gap-1.5"
            >
              {isComparing ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              )}
              <span>Compare chances</span>
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-5 space-y-4 text-xs">
        {/* Results Banner if compared */}
        {comparedResults && (
          <div className="space-y-4 animate-in fade-in">
            <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <Trophy className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-foreground">
                    Top-ranked: Job #1 — &quot;{comparedResults[0].job.company}&quot;
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Highest chance of an offer: resume match <strong>{comparedResults[0].atsScore}%</strong> with an adequacy index of <strong>{comparedResults[0].adequacyScore}%</strong>. We recommend applying here first!
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Button
                  size="sm"
                  onClick={() => onSelectJobForScanner(`${comparedResults[0].job.title} at ${comparedResults[0].job.company}\n\n${comparedResults[0].job.text}`)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-sm shadow-emerald-600/20 cursor-pointer"
                >
                  Select in scanner
                </Button>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleSaveAllToKanban}
                  className="text-xs border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/10 cursor-pointer"
                >
                  <Kanban className="w-3.5 h-3.5 mr-1" />
                  All to Kanban
                </Button>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="border border-border/80 rounded-xl overflow-hidden bg-card/40">
              <div className="grid grid-cols-12 p-3 bg-muted/60 border-b border-border text-xs font-bold text-muted-foreground uppercase tracking-wider">
                <div className="col-span-1 text-center">Rank</div>
                <div className="col-span-4">Job and company</div>
                <div className="col-span-2 text-center">ATS Match</div>
                <div className="col-span-2 text-center">Adequacy</div>
                <div className="col-span-3 text-right">Action</div>
              </div>

              <div className="divide-y divide-border/60">
                {comparedResults.map((item, idx) => (
                  <div
                    key={item.job.id}
                    className={`grid grid-cols-12 p-3 items-center text-xs transition ${
                      idx === 0 ? "bg-emerald-500/5 font-semibold" : "hover:bg-muted/30"
                    }`}
                  >
                    <div className="col-span-1 text-center">
                      <span
                        className={`inline-flex items-center justify-center w-6 h-6 rounded-full font-black text-xs ${
                          idx === 0
                            ? "bg-amber-400 text-black shadow-sm"
                            : idx === 1
                            ? "bg-zinc-400 text-black"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        #{idx + 1}
                      </span>
                    </div>

                    <div className="col-span-4 pr-2">
                      <div className="font-bold text-foreground truncate">{item.job.title}</div>
                      <div className="text-xs text-muted-foreground truncate">{item.job.company}</div>
                    </div>

                    <div className="col-span-2 text-center">
                      <span
                        className={`font-black font-mono text-sm ${
                          item.atsScore >= 80 ? "text-emerald-400" : item.atsScore >= 60 ? "text-amber-400" : "text-rose-400"
                        }`}
                      >
                        {item.atsScore}%
                      </span>
                    </div>

                    <div className="col-span-2 text-center">
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${
                          item.redFlagTone === "safe"
                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                            : item.redFlagTone === "warning"
                            ? "bg-amber-500/10 border-amber-500/30 text-amber-300"
                            : "bg-rose-500/10 border-rose-500/30 text-rose-300"
                        }`}
                      >
                        {item.adequacyScore}%
                      </span>
                    </div>

                    <div className="col-span-3 text-right flex items-center justify-end gap-1.5">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() =>
                          onSelectJobForScanner(
                            `${item.job.title} at ${item.job.company}\n\n${item.job.text}`
                          )
                        }
                        className="h-7 text-xs text-primary hover:bg-primary/10 cursor-pointer"
                      >
                        Select
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Input Slots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {jobs.map((job, idx) => (
            <div
              key={job.id}
              className="p-3 rounded-xl border border-border/80 bg-card/60 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-foreground text-xs flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded bg-primary/20 text-primary flex items-center justify-center text-xs">
                      {idx + 1}
                    </span>
                    <span>Job #{idx + 1}</span>
                  </span>

                  {jobs.length > 2 && (
                    <button
                      onClick={() => handleRemoveJob(job.id)}
                      className="text-muted-foreground hover:text-rose-400 p-1 transition cursor-pointer"
                      title="Delete slot"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Input
                    value={job.company}
                    onChange={(e) => handleUpdateJob(job.id, "company", e.target.value)}
                    placeholder="Company"
                    className="h-7 text-xs"
                  />
                  <Input
                    value={job.title}
                    onChange={(e) => handleUpdateJob(job.id, "title", e.target.value)}
                    placeholder="Role"
                    className="h-7 text-xs"
                  />
                </div>

                <Textarea
                  value={job.text}
                  onChange={(e) => handleUpdateJob(job.id, "text", e.target.value)}
                  placeholder="Paste the responsibilities and requirements..."
                  rows={4}
                  className="text-xs font-mono resize-none bg-background/50"
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
