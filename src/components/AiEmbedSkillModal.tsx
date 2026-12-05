"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Check, Wand2, RefreshCw, ArrowRight, ShieldCheck } from "lucide-react";
import { callAI } from "@/lib/ai-client";
import { generateTailoredSkillBullet } from "@/lib/ats-parser-simulator";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  skillName: string;
  jobTitle: string;
  resumeText: string;
  onApplyBullet: (generatedBullet: string) => void;
}

export default function AiEmbedSkillModal({
  isOpen,
  onClose,
  skillName,
  jobTitle,
  resumeText,
  onApplyBullet,
}: Props) {
  const [bulletText, setBulletText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [providerUsed, setProviderUsed] = useState("");

  const generateBullet = async () => {
    if (!skillName) return;
    setIsLoading(true);

    try {
      const systemPrompt = `You are an elite career strategist. Your task is to generate 1-2 realistic, high-impact bullet points for the candidate's work experience section that naturally demonstrates their practical mastery of the specified skill according to Google's X-Y-Z formula: "Accomplished [X] measured by [Y] doing [Z]".
Write plain human English text only. NEVER use Markdown asterisks (**), hashtags (#), or code fences. Start the bullet with "• ". Include realistic quantifiable metrics (%, $, M, hrs, x, timelines).`;

      const userPrompt = `Target profession / role: ${jobTitle || "Specialist"}
Key skill to embed: "${skillName}"

Candidate resume context:
${resumeText.slice(0, 700)}

Generate 1-2 strong bullets for the "Work Experience" section that prove practical application of the "${skillName}" skill with a quantified business result.`;

      let groqKey = "";
      if (typeof window !== "undefined") {
        groqKey = localStorage.getItem("lp_groq_api_key") || "";
      }

      const res = await fetch("/api/ats-rewrite", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-groq-key": groqKey.trim(),
        },
        body: JSON.stringify({
          action: "embed_skill",
          skillToEmbed: skillName,
          resumeText,
          vacancyText: "",
          userApiKey: groqKey.trim(),
        }),
      });

      const data = await res.json();
      if (res.ok && data.generatedBullet) {
        setBulletText(data.generatedBullet);
        setProviderUsed(data.provider || "groq");
      } else {
        const fallbackRes = await callAI({
          systemPrompt,
          userPrompt,
          temperature: 0.3,
          mode: "embed_skill",
          skillToEmbed: skillName,
        });
        setBulletText(fallbackRes.text.trim());
        setProviderUsed(fallbackRes.provider);
      }
    } catch (err) {
      console.error(err);
      setBulletText(generateTailoredSkillBullet(skillName, jobTitle));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && skillName) {
      generateBullet();
    }
  }, [isOpen, skillName]);

  const handleApply = () => {
    if (!bulletText.trim()) return;
    onApplyBullet(bulletText.trim());
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="w-[calc(100vw-20px)] sm:max-w-xl max-h-[92vh] overflow-y-auto p-4 sm:p-6 bg-card border-border shadow-2xl text-foreground">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-primary/20 text-primary flex items-center justify-center font-bold shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <DialogTitle className="text-sm sm:text-base font-bold flex items-center gap-1.5 sm:gap-2 flex-wrap">
                <span>AI skill embedding into experience</span>
                <Badge variant="outline" className="text-xs bg-rose-500/10 text-rose-300 border-rose-500/30">
                  {skillName}
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-xs sm:text-sm text-muted-foreground">
                Under the 55/15/15/15 formula, a skill only earns points if it is backed by a real result in your experience.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="p-3 rounded-xl bg-muted/40 border border-border/60 text-xs space-y-1">
            <div className="flex items-center justify-between text-muted-foreground font-semibold">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                Google X-Y-Z formula: Accomplished [X], measured by [Y], by doing [Z]
              </span>
              <span className="text-xs text-primary font-mono">+12% to Hard Skills</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              The AI generated a ready-made bullet mentioning "{skillName}" with a quantified metric. You can adjust the numbers to match your real experience.
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-foreground flex items-center gap-1.5">
                <Wand2 className="w-3.5 h-3.5 text-primary" />
                <span>Generated bullet for the "Work Experience" section:</span>
              </label>
              <button
                onClick={generateBullet}
                disabled={isLoading}
                className="text-xs text-primary hover:underline flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3 h-3 ${isLoading ? "animate-spin" : ""}`} />
                <span>Regenerate</span>
              </button>
            </div>

            {isLoading ? (
              <div className="h-28 rounded-xl border border-dashed border-primary/40 bg-primary/5 flex flex-col items-center justify-center gap-2 text-xs text-muted-foreground">
                <RefreshCw className="w-5 h-5 text-primary animate-spin" />
                <span>The AI is adapting the X-Y-Z formula to the "{skillName}" skill...</span>
              </div>
            ) : (
              <Textarea
                value={bulletText}
                onChange={(e) => setBulletText(e.target.value)}
                rows={4}
                className="font-mono text-xs resize-none bg-background/60 border-border focus:border-primary/60"
                placeholder="• Successfully implemented..."
              />
            )}
          </div>
        </div>

        <DialogFooter className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 border-t border-border/60">
          <span className="text-xs text-muted-foreground">
            {providerUsed ? `Model: ${providerUsed}` : "LaunchPad free AI"}
          </span>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button variant="ghost" size="sm" onClick={onClose} className="text-xs cursor-pointer">
              Cancel
            </Button>
            <Button
              size="sm"
              disabled={isLoading || !bulletText.trim()}
              onClick={handleApply}
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold shadow-md shadow-primary/20 cursor-pointer flex-1 sm:flex-none"
            >
              <Check className="w-3.5 h-3.5 mr-1.5" />
              Embed into work experience
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
