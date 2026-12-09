"use client";

/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ScanSearch,
  Kanban,
  PenTool,
  BellRing,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Zap,
  Clock,
  Send,
  FileText,
  Target,
  ChevronRight,
  ChevronDown,
  Star,
  Quote,
  Briefcase,
  Layers,
  Award,
  LogOut,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import UpgradeProModal from "@/components/UpgradeProModal";
import AccessCodeForm from "@/components/AccessCodeForm";
import HiringFunnelCalculator from "@/components/HiringFunnelCalculator";
import ProductHuntBanner from "@/components/ProductHuntBanner";
import { useApp } from "@/context/AppContext";
import {
  isUserPro,
  getRemainingFreeScans,
  verifyAndActivateProKey,
  activateProWithCode,
} from "@/lib/monetization";

export default function LandingPage() {
  const router = useRouter();
  const {
    authSession,
    openAuthModal,
    logout,
    userProfile,
  } = useApp();

  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isPro, setIsPro] = useState(false);
  const [remainingScans, setRemainingScans] = useState(2);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const activateKey = params.get("activate_pro") || params.get("pro_key") || params.get("activate");
    const clearKeyFromUrl = () => {
      const url = new URL(window.location.href);
      url.searchParams.delete("activate_pro");
      url.searchParams.delete("pro_key");
      url.searchParams.delete("activate");
      window.history.replaceState({}, "", url.pathname + (url.search ? url.search : ""));
    };
    if (activateKey && verifyAndActivateProKey(activateKey)) {
      setIsPro(true);
      setRemainingScans(Infinity);
      showToast("🎉 PRO access activated successfully! All features and downloads are unlocked.");
      clearKeyFromUrl();
    } else if (activateKey) {
      // Buyer access code (LAUNCHPAD-XXXX-XXXX) — verified server-side.
      let cancelled = false;
      activateProWithCode(activateKey).then((result) => {
        if (cancelled) return;
        if (result.ok) {
          setIsPro(true);
          setRemainingScans(Infinity);
          showToast("🎉 PRO access activated successfully! All features and downloads are unlocked.");
          clearKeyFromUrl();
        } else {
          setIsPro(isUserPro());
          setRemainingScans(getRemainingFreeScans());
        }
      });
      return () => {
        cancelled = true;
      };
    } else {
      setIsPro(isUserPro());
      setRemainingScans(getRemainingFreeScans());
    }
  }, []);

  const handleOpenUpgrade = () => {
    setUpgradeOpen(true);
  };

  const faqs = [
    {
      q: "What is an ATS, and why do resumes get filtered out before a human reads them?",
      a: "An ATS (Applicant Tracking System) is automated software (Workday, Taleo, Greenhouse, Lever, iCIMS, and others) that parses and filters candidate resumes before a human sees them. If the resume text is missing exact keywords from the job description or uses incompatible formatting (tables, graphics, multi-column blocks), the candidate automatically receives a low match score and is filtered out.",
    },
    {
      q: "How does PRO plan payment work?",
      a: "We are connected to the official certified Tribute payment gateway (Web + Telegram). You can securely pay for your subscription with any major bank card (Visa, Mastercard, American Express) in the browser or through Telegram Stars / the app. After payment, your PRO access code (LAUNCHPAD-XXXX-XXXX) is in the pinned post of the private LaunchPad Telegram channel and in your Tribute receipt email. Paste it into the activation form in the Pricing section above (or the PRO modal) — PRO unlocks instantly, no separate key email to wait for.",
    },
    {
      q: "Are my personal data and resume files safe?",
      a: "Absolutely. Your resumes and application data belong only to you. We do not share personal data with third-party recruiting agencies and we do not sell resume databases. Text analysis runs in an isolated AI context without training on your confidential data.",
    },
    {
      q: "Can I use LaunchPad fully for free?",
      a: "Yes! The Starter plan is free forever. You get access to the application Kanban board, up to 15 active roles in your pipeline, plus 2 free ATS resume scans, cover letter generations, and 1 trial AI improvement. That is enough to experience the full power of the service.",
    },
    {
      q: "Is the service suitable for international job searches (FAANG, remote, relocation)?",
      a: "Yes. Our AI scanner and cover letter module work equally well with roles on LinkedIn, Indeed, Wellfound, Google, Stripe, and company career pages, following US/EU international resume standards.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary selection:text-primary-foreground">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-[9999] px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-semibold shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
          {toastMessage}
        </div>
      )}

      {/* Product Hunt Launch Banner */}
      <ProductHuntBanner onOpenUpgrade={handleOpenUpgrade} onToast={showToast} />

      {/* Top Navbar */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0 hover:opacity-90 transition group">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden shadow-lg shadow-indigo-500/25 shrink-0 border border-white/10 group-hover:border-primary/50 transition">
              <Image
                src="/logo.png"
                alt="LaunchPad AI PRO"
                width={36}
                height={36}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="flex items-center gap-1 sm:gap-1.5 whitespace-nowrap">
              <span className="font-bold text-base sm:text-lg tracking-tight bg-gradient-to-r from-white via-white/90 to-white/60 bg-clip-text text-transparent">
                LaunchPad
              </span>
              <span className="text-xs uppercase font-semibold text-primary px-1 sm:px-1.5 py-0.5 rounded bg-primary/10 border border-primary/20">
                AI Pro
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-sm font-medium text-muted-foreground whitespace-nowrap">
            <Link
              href="/examples"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/25 hover:text-white transition whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Resume examples</span>
            </Link>
            <a href="#features" className="hover:text-foreground transition-colors whitespace-nowrap">
              Features
            </a>
            <a href="#funnel-calculator" className="hover:text-foreground transition-colors whitespace-nowrap">
              Calculator
            </a>
            <a href="#pain-points" className="hover:text-foreground transition-colors whitespace-nowrap">
              The Problem
            </a>
            <a href="#workflow" className="hover:text-foreground transition-colors whitespace-nowrap">
              How it works
            </a>
            <a href="#pricing" className="hover:text-foreground transition-colors whitespace-nowrap">
              Pricing
            </a>
            <a href="#faq" className="hover:text-foreground transition-colors whitespace-nowrap">
              FAQ
            </a>
          </nav>

          {/* Right Action Area */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {isPro ? (
              <div className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold shadow-sm whitespace-nowrap shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
                <span>✨ PRO</span>
              </div>
            ) : (
              <button
                onClick={handleOpenUpgrade}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 text-indigo-300 hover:text-white hover:bg-indigo-500/20 text-xs font-semibold shadow-sm transition cursor-pointer whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span>💎 Upgrade to PRO</span>
                <span className="text-xs text-indigo-400/80 hidden xl:inline">({remainingScans}/2)</span>
              </button>
            )}

            {authSession ? (
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <Link href="/dashboard" className="shrink-0">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20 font-medium text-xs sm:text-sm cursor-pointer whitespace-nowrap h-8 sm:h-9 px-2.5 sm:px-4">
                    <span>Dashboard</span>
                    <span className="max-w-[70px] sm:max-w-[110px] truncate hidden md:inline ml-1 opacity-80">
                      ({userProfile.name.trim().split(/\s+/)[0]})
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1 sm:ml-1.5 shrink-0" />
                  </Button>
                </Link>
                <button
                  onClick={logout}
                  title="Log out"
                  className="text-muted-foreground hover:text-rose-400 p-1.5 sm:p-2 rounded-lg hover:bg-muted/70 transition cursor-pointer shrink-0"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <Button
                  variant="ghost"
                  onClick={() => openAuthModal("login")}
                  className="text-xs text-muted-foreground hover:text-foreground cursor-pointer font-semibold whitespace-nowrap h-8 sm:h-9 px-2.5 sm:px-3"
                >
                  Log in
                </Button>
                <Button
                  onClick={() => openAuthModal("register")}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20 font-medium text-xs sm:text-sm cursor-pointer whitespace-nowrap h-8 sm:h-9 px-2.5 sm:px-4"
                >
                  <span className="hidden sm:inline">Launch Command Center</span>
                  <span className="sm:hidden">Start</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 sm:ml-1.5 shrink-0" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        {/* Glow ambient background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-primary/20 rounded-full blur-[120px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-xs font-semibold text-primary mb-6 animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The 2026 AI-powered job search platform</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.15]">
            See what an ATS{" "}
            <span className="bg-gradient-to-r from-primary via-indigo-400 to-sky-400 bg-clip-text text-transparent">
              actually reads
            </span>{" "}
            in your resume
          </h1>

          <p className="mt-6 text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Automated resume audits with ATS algorithms, personalized cover letters without AI artifacts, and a Kanban application tracker in one command center.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={() => {
                if (authSession) {
                  router.push("/scanner");
                } else {
                  openAuthModal("register");
                }
              }}
              className="w-full sm:w-auto h-12 px-8 text-base bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl shadow-primary/25 font-bold cursor-pointer"
            >
              Start Free ATS Resume Audit
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <a href="#how-it-works">
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-base border-border/80 hover:bg-muted/50 cursor-pointer">
                How it works
              </Button>
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Free sample scan included — no signup needed</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Pay by card or through Telegram</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>No AI artifacts or template fluff</span>
            </div>
          </div>

          {/* Programmatic SEO Role Demo Switcher */}
          <div className="mt-10 max-w-4xl mx-auto text-left">
            <div className="p-4 sm:p-5 rounded-2xl bg-card/60 border border-border/80 backdrop-blur-md space-y-3 shadow-lg">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5">
                <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  <span>Try the ATS scanner demo for your field (1 click):</span>
                </span>
                <span className="text-xs text-muted-foreground">
                  Free sample scan • No signup • Instant 55/15/15/15 scoring
                </span>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap no-scrollbar">
                {[
                  { role: "accountant", label: "💼 Accountant" },
                  { role: "sales", label: "📈 Sales / Sales Lead" },
                  { role: "marketing", label: "🎯 Marketing" },
                  { role: "lawyer", label: "⚖️ Lawyer" },
                  { role: "hr", label: "👥 HR / Recruiter" },
                  { role: "engineer", label: "⚙️ Engineer / Project Lead" },
                  { role: "logistics", label: "🚛 Logistics / Trade" },
                  { role: "executive", label: "👔 Executive" },
                  { role: "it", label: "💻 IT Specialist" },
                ].map((item) => (
                  <Link
                    key={item.role}
                    href={`/scanner?role=${item.role}`}
                    className="px-3 py-1.5 rounded-xl text-xs font-medium bg-background/80 hover:bg-primary/10 border border-border/80 hover:border-primary/50 text-foreground transition cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-3 h-3 opacity-60 ml-0.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Hiring Funnel & Lost Salary Calculator */}
      <HiringFunnelCalculator />

      {/* Pain Points Section */}
      <section id="pain-points" className="py-20 border-t border-border/60 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Why do resumes get filtered out before a recruiter ever sees them?
            </h2>
            <p className="mt-4 text-muted-foreground text-sm sm:text-base">
              Modern companies use automated screening systems (ATS) that ruthlessly filter out excellent candidates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card border border-border p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center font-bold text-lg">
                ✕
              </div>
              <h3 className="text-lg font-bold">Missing exact keywords</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                If your resume lacks the specific terms from the job description, the algorithm scores it low and sends it to the archive.
              </p>
            </div>

            <div className="bg-card border border-border p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-lg">
                ⚠️
              </div>
              <h3 className="text-lg font-bold">Incompatible formatting</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Tables, columns, visual skill bars, and icons break parsers, turning your resume text into unreadable mush.
              </p>
            </div>

            <div className="bg-card border border-border p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-lg">
                📉
              </div>
              <h3 className="text-lg font-bold">Vague results without numbers</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Descriptions like "worked on development" instead of quantified results reduce your chances of standing out among hundreds of applications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 border-t border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="outline" className="mb-3 text-primary border-primary/30 bg-primary/10">
              Command Center
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Everything you need for your dream offer in one ecosystem
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card/70 border border-border p-6 rounded-2xl space-y-3">
              <ScanSearch className="w-8 h-8 text-primary" />
              <h3 className="text-lg font-bold">AI ATS Resume Scanner</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Instant match score against the job, detection of missing key skills, and specific recommendations to strengthen your resume.
              </p>
            </div>

            <div className="bg-card/70 border border-border p-6 rounded-2xl space-y-3">
              <PenTool className="w-8 h-8 text-primary" />
              <h3 className="text-lg font-bold">Cover Letter Studio</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Generate authentic copy tailored to company culture, free of template placeholders and AI artifacts, ready to send in 1 click.
              </p>
            </div>

            <div className="bg-card/70 border border-border p-6 rounded-2xl space-y-3">
              <Kanban className="w-8 h-8 text-primary" />
              <h3 className="text-lg font-bold">Kanban Application Tracker</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Visual stage management (Saved, Applied, Screening, Interview, Offer) with timely follow-up reminders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 border-t border-border/60 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="outline" className="mb-3 text-primary border-primary/30 bg-primary/10">
              Honest, transparent pricing
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Invest in your career with clear, cancel-anytime pricing
            </h2>
            <p className="mt-4 text-muted-foreground text-sm">
              Official payment through Tribute with any major bank card (Visa, Mastercard, American Express) or via Telegram.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Free Tier */}
            <div className="bg-card border border-border rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold mb-1">Starter</h3>
                <p className="text-xs text-muted-foreground mb-4">For a relaxed search and a first look around</p>
                <div className="text-3xl font-bold mb-6">Free <span className="text-xs font-normal text-muted-foreground">/ forever</span></div>
                <ul className="space-y-3 text-xs text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Up to 15 active applications in your pipeline
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 2 free AI ATS resume scans
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 1 trial AI improvement (rewrite)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Cover letter generator
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Kanban job board
                  </li>
                </ul>
              </div>
              <Link href="/dashboard" className="mt-8">
                <Button variant="outline" className="w-full cursor-pointer">Open Dashboard</Button>
              </Link>
            </div>

            {/* Pro Tier */}
            <div className="bg-card border-2 border-indigo-500 rounded-2xl p-6 flex flex-col justify-between relative shadow-xl shadow-indigo-500/10 bg-indigo-500/[0.02]">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full uppercase tracking-wider">
                Full Access
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1">LaunchPad AI PRO</h3>
                <p className="text-xs text-muted-foreground mb-4">Maximum power for a fast offer</p>
                <div className="flex items-end gap-2 mb-1"><span className="text-3xl font-bold">$3.50</span><span className="pb-1 text-xs font-normal text-muted-foreground">first month</span></div>
                <div className="text-xs text-muted-foreground mb-6">then $5/month · cancel anytime</div>
                <ul className="space-y-3 text-xs text-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" /> Unlimited job tracking
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" /> Unlimited AI ATS resume scans
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" /> Unlimited cover letters
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" /> Precise resume bullet optimization (XYZ)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" /> Cleanup of every AI artifact
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" /> Cancel anytime, no hidden fees
                  </li>
                </ul>
              </div>
              <Button
                onClick={handleOpenUpgrade}
                className="mt-8 w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-md shadow-indigo-600/25 cursor-pointer"
              >
                {isPro ? "✨ PRO already active" : "💎 Start PRO — $3.50 first month, then $5/mo"}
              </Button>
              {!isPro && (
                <a href="#activate" className="mt-3 block text-center text-xs text-indigo-400 underline-offset-2 hover:underline">
                  Already paid? Enter your access code ↓
                </a>
              )}
            </div>
          </div>

          {/* Buyer access-code activation (code from pinned channel post / Tribute receipt) */}
          <div className="mx-auto mt-10 max-w-3xl">
            <AccessCodeForm
              onActivated={() => {
                setIsPro(true);
                setRemainingScans(Infinity);
                showToast("🎉 LaunchPad AI PRO activated successfully!");
              }}
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 border-t border-border/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-3 text-primary border-primary/30 bg-primary/10">
              Questions & Answers
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Frequently asked questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-border/80 bg-card/60 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base hover:text-primary transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/40 pt-4 bg-background/40">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 py-10 bg-background text-xs text-muted-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-medium text-foreground">
            <div className="w-5 h-5 rounded-md overflow-hidden shrink-0 border border-white/10">
              <Image
                src="/logo.png"
                alt="LaunchPad AI PRO"
                width={20}
                height={20}
                className="w-full h-full object-cover"
              />
            </div>
            <span>LaunchPad © 2026. All rights reserved. Your intelligent job search assistant.</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <Link href="/privacy" className="text-xs text-muted-foreground hover:text-primary transition-colors underline">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-muted-foreground hover:text-primary transition-colors underline">
              Terms of Service
            </Link>
            <Link href="/examples" className="text-primary hover:underline font-semibold">ATS Resume Examples</Link>
            <Link href="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
            <Link href="/scanner" className="hover:text-foreground transition-colors">ATS Scanner</Link>
            <Link href="/cover-letter" className="hover:text-foreground transition-colors">Cover Letter Generator</Link>
          </div>
        </div>
      </footer>

      {/* Upgrade Pro Modal (Tribute) */}
      <UpgradeProModal
        isOpen={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
        onActivated={() => {
          setIsPro(true);
          setRemainingScans(Infinity);
          showToast("🎉 LaunchPad AI PRO activated successfully!");
        }}
      />
    </div>
  );
}
