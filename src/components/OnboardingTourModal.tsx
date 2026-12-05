"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  ScanSearch,
  Mail,
  Kanban,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  X,
  Flame,
  Award,
  TrendingUp,
  Clock,
  ShieldCheck,
  Target,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

const ONBOARDING_STORAGE_KEY = "lp_onboarding_completed_v1";

interface Step {
  id: number;
  badge: string;
  badgeColor: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  highlights: { title: string; desc: string; icon: React.ReactNode }[];
  route?: string;
  routeLabel?: string;
}

export default function OnboardingTourModal() {
  const router = useRouter();
  const { isOnboardingOpen, setIsOnboardingOpen } = useApp();
  const [currentStep, setCurrentStep] = useState(0);

  // Auto-open for first-time visitors once
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const completed = localStorage.getItem(ONBOARDING_STORAGE_KEY);
      if (!completed) {
        // Small delay so page transition completes
        const timer = setTimeout(() => {
          setIsOnboardingOpen(true);
        }, 800);
        return () => clearTimeout(timer);
      }
    } catch {
      // ignore
    }
  }, [setIsOnboardingOpen]);

  const handleClose = () => {
    setIsOnboardingOpen(false);
    try {
      localStorage.setItem(ONBOARDING_STORAGE_KEY, "true");
    } catch {
      // ignore
    }
  };

  const steps: Step[] = [
    {
      id: 0,
      badge: "Step 1 of 4 • Getting Started",
      badgeColor: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
      title: "Welcome to LaunchPad AI PRO",
      subtitle:
        "A personal job seeker command center built to beat ATS resume filters and multiply your interview invitations.",
      icon: <Sparkles className="w-6 h-6 text-indigo-400" />,
      highlights: [
        {
          title: "Why do bots reject 75% of resumes?",
          desc: "ATS platforms (Workday, Taleo, Greenhouse) scan text for key hard skills and reject two-column layouts before a recruiter ever sees them.",
          icon: <ShieldCheck className="w-4 h-4 text-rose-400" />,
        },
        {
          title: "The 55/15/15/15 audit formula",
          desc: "An objective match score: 55% exact job skills, 15% quantified metrics, 15% soft skills, and 15% Harvard single-column layout.",
          icon: <Award className="w-4 h-4 text-emerald-400" />,
        },
        {
          title: "Profile sync",
          desc: "Your name, contacts, and industry are automatically injected into every generated document.",
          icon: <Target className="w-4 h-4 text-amber-400" />,
        },
      ],
    },
    {
      id: 1,
      badge: "Step 2 of 4 • Resume Scanner",
      badgeColor: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
      title: "AI ATS Scanner and Improvements up to 90%+",
      subtitle:
        "Audit any resume against any job in real time, with automatic injection of missing skills using the Google X-Y-Z formula.",
      icon: <ScanSearch className="w-6 h-6 text-cyan-400" />,
      route: "/scanner",
      routeLabel: "Go to Scanner",
      highlights: [
        {
          title: "Fast text comparison",
          desc: "Paste your resume and job description, or pick a ready-made profession preset (Accounting, Sales, IT, Education, Acting, and more).",
          icon: <CheckCircle2 className="w-4 h-4 text-cyan-400" />,
        },
        {
          title: "Improve Resume with AI (up to 90%+)",
          desc: "The AI rewrites experience bullets, removes orphan skills, and weaves in job requirements while keeping your full name.",
          icon: <Flame className="w-4 h-4 text-amber-400" />,
        },
        {
          title: "Export to Harvard Standard",
          desc: "Copy the result for LinkedIn in one click or save the ready application card straight to Kanban.",
          icon: <TrendingUp className="w-4 h-4 text-emerald-400" />,
        },
      ],
    },
    {
      id: 2,
      badge: "Step 3 of 4 • Cover Letters",
      badgeColor: "bg-purple-500/15 text-purple-300 border-purple-500/30",
      title: "Targeted Cover Letter Generator",
      subtitle:
        "Create personalized cover letters with quantified achievements, tightly aligned with your target role.",
      icon: <Mail className="w-6 h-6 text-purple-400" />,
      route: "/cover-letter",
      routeLabel: "Go to Cover Letters",
      highlights: [
        {
          title: "No boilerplate phrases",
          desc: "Forget clichés like \"I'm a great communicator and work well under pressure.\" The letter is built around the employer's pain points and your facts.",
          icon: <CheckCircle2 className="w-4 h-4 text-purple-400" />,
        },
        {
          title: "Smart achievement synthesis",
          desc: "If the key achievement field is left empty, the AI generates a quantified metric tailored to your profession.",
          icon: <Sparkles className="w-4 h-4 text-amber-400" />,
        },
        {
          title: "3 tones to choose from",
          desc: "Confident professional, data-driven, or a warm friendly tone to match startup culture.",
          icon: <Target className="w-4 h-4 text-sky-400" />,
        },
      ],
    },
    {
      id: 3,
      badge: "Step 4 of 4 • Kanban and Pipeline",
      badgeColor: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
      title: "Kanban Tracker and Reminder Center",
      subtitle:
        "Manage your application pipeline, track conversion at every stage, and never lose touch with recruiters.",
      icon: <Kanban className="w-6 h-6 text-emerald-400" />,
      route: "/tracker",
      routeLabel: "Open Kanban",
      highlights: [
        {
          title: "Cards with all your materials",
          desc: "Every card stores the job description, tailored resume, generated cover letter, and stage history.",
          icon: <Kanban className="w-4 h-4 text-emerald-400" />,
        },
        {
          title: "Automatic follow-up reminders",
          desc: "The system alerts you if a recruiter goes quiet for more than 3-5 days and drafts a polite follow-up to restart the conversation.",
          icon: <Clock className="w-4 h-4 text-amber-400" />,
        },
        {
          title: "Clean start or examples",
          desc: "Demo examples show you the pipeline structure. You can clear them in one click or start adding your own real applications.",
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
        },
      ],
    },
  ];

  const current = steps[currentStep];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      handleClose();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleNavigateToRoute = (route?: string) => {
    if (route) {
      handleClose();
      router.push(route);
    }
  };

  return (
    <Dialog open={isOnboardingOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent
        showCloseButton={false}
        className="w-[calc(100vw-24px)] sm:max-w-xl p-0 overflow-hidden bg-card/95 border border-border/80 shadow-2xl backdrop-blur-2xl text-foreground"
      >
        {/* Header with Step Indicator */}
        <div className="relative p-5 sm:p-6 pb-4 bg-gradient-to-b from-primary/15 via-primary/5 to-transparent border-b border-border/60">
          <div className="flex items-center justify-between gap-3 mb-3">
            <Badge className={`${current.badgeColor} border text-xs sm:text-sm font-semibold py-0.5 px-2.5`}>
              {current.badge}
            </Badge>

            <button
              onClick={handleClose}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/60 transition cursor-pointer"
              title="Close tutorial"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-background/80 border border-border flex items-center justify-center shrink-0 shadow-md">
              {current.icon}
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-foreground leading-snug">
                {current.title}
              </h2>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {current.subtitle}
              </p>
            </div>
          </div>

          {/* Progress dots */}
          <div className="flex items-center gap-1.5 mt-4">
            {steps.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentStep(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === currentStep
                    ? "w-8 bg-primary"
                    : idx < currentStep
                    ? "w-4 bg-primary/40 hover:bg-primary/60"
                    : "w-3 bg-muted hover:bg-muted-foreground/40"
                }`}
                title={`Go to step ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Highlights Body */}
        <div className="p-5 sm:p-6 space-y-3">
          {current.highlights.map((h, i) => (
            <div
              key={i}
              className="p-3 sm:p-3.5 rounded-xl border border-border/60 bg-background/50 hover:bg-background/80 transition flex items-start gap-3"
            >
              <div className="w-7 h-7 rounded-lg bg-card border border-border/70 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                {h.icon}
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-bold text-foreground leading-tight">
                  {h.title}
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 leading-relaxed">
                  {h.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-border bg-card/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            {currentStep > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrev}
                className="text-xs cursor-pointer h-9 px-3"
              >
                <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                Back
              </Button>
            )}

            {current.route && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleNavigateToRoute(current.route)}
                className="text-xs text-primary hover:text-primary hover:bg-primary/10 cursor-pointer h-9"
              >
                <span>{current.routeLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            )}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="text-xs text-muted-foreground hover:text-foreground cursor-pointer h-9"
            >
              Skip
            </Button>

            <Button
              size="sm"
              onClick={handleNext}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-xs shadow-md shadow-primary/20 cursor-pointer h-9 px-4 flex-1 sm:flex-none"
            >
              <span>{currentStep === steps.length - 1 ? "Finish Tutorial" : "Next"}</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
