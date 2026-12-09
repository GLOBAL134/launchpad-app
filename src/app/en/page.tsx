import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  FileSearch,
  FileText,
  Kanban,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "LaunchPad AI — See what an ATS actually reads",
  description:
    "AI ATS resume scanner, cover-letter studio and job tracker for US/EU job seekers. Run a free sample scan, see what an ATS actually reads in your resume, and track every application.",
  alternates: {
    canonical: "/en",
    languages: { en: "/en", ru: "/" },
  },
  robots: { index: false, follow: true },
};

const TRIBUTE_SUBSCRIBE = "https://web.tribute.tg/s/1f9t";

const features = [
  {
    icon: ScanSearch,
    title: "AI ATS scanner",
    body: "Paste a job description and get a 55/15/15/15 match score with the exact keywords, formatting issues and bullet points that cost you interviews.",
  },
  {
    icon: FileText,
    title: "Cover-letter studio",
    body: "Generate a specific, human cover letter for each role — no templates, no AI artifacts, ready to send in one click.",
  },
  {
    icon: Kanban,
    title: "Application tracker",
    body: "Move every application from Saved to Interview to Offer, with follow-up reminders so nothing goes cold.",
  },
];

const steps = [
  {
    n: "01",
    title: "Upload your resume",
    body: "PDF, DOCX or plain text. We parse it the same way Workday, Taleo and Greenhouse do.",
  },
  {
    n: "02",
    title: "Paste the job description",
    body: "Get a match score, missing keywords and a prioritized fix list for that exact role.",
  },
  {
    n: "03",
    title: "Apply with confidence",
    body: "Rewrite weak bullets, generate a tailored cover letter and track the response.",
  },
];

const faqs = [
  {
    q: "What is an ATS, and why do resumes get rejected?",
    a: "An Applicant Tracking System (Workday, Taleo, Greenhouse, Lever and others) parses and ranks resumes before a recruiter sees them. Missing keywords, tables, columns and graphics can lower your match score or break the parser entirely.",
  },
  {
    q: "Does it work for English resumes and US/EU jobs?",
    a: "Yes. LaunchPad is built for English-language resumes and LinkedIn-style job descriptions, as well as Russian-language resumes. The scanner adapts to the language of the resume and the vacancy.",
  },
  {
    q: "How much does PRO cost?",
    a: "PRO is $5/month. New subscribers pay $3.50 for the first month, then $5/month. You can cancel anytime in the Tribute customer portal. Applicable taxes may be added at checkout. After paying, paste your access code (in the pinned post of the private LaunchPad channel and in your Tribute receipt email) into the activation form on the pricing page to unlock PRO instantly.",
  },
  {
    q: "Can I try it before paying?",
    a: "Yes. The Starter plan is free forever and includes 2 ATS scans, 1 trial AI improvement, the cover-letter generator and the application tracker. A sample scan is also available in demo mode without registration — no signup needed for the sample, and no card required to start.",
  },
  {
    q: "Is my resume data safe?",
    a: "Your resume and application data belong to you. We do not sell or share them with recruiting agencies, and we do not train models on your private documents.",
  },
];

export default function EnglishLandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-indigo-500 selection:text-white">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/en" className="flex items-center gap-2.5">
            <span className="h-9 w-9 overflow-hidden rounded-xl border border-white/10 shadow-lg shadow-indigo-500/25">
              <Image src="/logo.png" alt="LaunchPad AI" width={36} height={36} className="h-full w-full object-cover" priority />
            </span>
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="text-lg font-bold tracking-tight">LaunchPad</span>
              <span className="rounded border border-indigo-500/20 bg-indigo-500/10 px-1.5 py-0.5 text-[11px] font-semibold uppercase text-indigo-300">
                AI Pro
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
            <a href="#features" className="transition hover:text-foreground">Features</a>
            <a href="#how" className="transition hover:text-foreground">How it works</a>
            <a href="#pricing" className="transition hover:text-foreground">Pricing</a>
            <a href="#faq" className="transition hover:text-foreground">FAQ</a>
            <Link href="/examples" className="transition hover:text-foreground">Resume examples</Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/" className="hidden rounded-lg px-2 py-1 text-xs font-semibold text-muted-foreground hover:text-foreground sm:inline">
              RU
            </Link>
            <a
              href={TRIBUTE_SUBSCRIBE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400 sm:text-sm"
            >
              Get PRO — $3.50 first month
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-border/40">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.22),transparent_60%)]" />
          <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                Built for US/EU job seekers
              </span>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">
                Stop getting filtered out by{" "}
                <span className="bg-gradient-to-r from-indigo-300 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
                  ATS robots
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Scan your resume against any job description, see the exact keywords and formatting issues that hurt your score, and fix them in minutes — not weeks.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/scanner"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-indigo-500/25 transition hover:bg-indigo-400 sm:w-auto"
                >
                  <FileSearch className="h-4 w-4" />
                  Scan my resume free
                </Link>
                <a
                  href={TRIBUTE_SUBSCRIBE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold transition hover:border-indigo-500/40 hover:text-indigo-300 sm:w-auto"
                >
                  Get PRO — $3.50 first month
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                Free sample scan included · No signup needed · No card required
              </p>
            </div>

            <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-3 text-center sm:grid-cols-4">
              {[
                ["55/15/15/15", "ATS scoring standard"],
                ["Before/after", "ATS resume examples"],
                ["EN + RU", "Resume languages"],
                ["3-in-1", "Scanner, letters, tracker"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-border/60 bg-card/60 px-4 py-4">
                  <div className="text-lg font-bold text-indigo-300">{value}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6" id="problem">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why good candidates get rejected before a human reads them</h2>
            <p className="mt-4 text-muted-foreground">
              Most rejections happen in the first few seconds — inside the parser, not the interview.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              ["Missing keywords", "If your resume does not use the exact terms from the job description, the match score drops and you land in the archive."],
              ["Broken formatting", "Tables, columns, skill bars and icons can turn a strong resume into unreadable text for the parser."],
              ["No measurable impact", "\"Worked on\" instead of \"cut processing time by 30%\" makes it impossible to rank you against other applicants."],
            ].map(([title, body]) => (
              <div key={title} className="rounded-2xl border border-border/60 bg-card p-6">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-border/40 bg-card/30" id="features">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">One workspace for the whole job search</h2>
                <p className="mt-4 text-muted-foreground">Scan, rewrite, apply and follow up — without juggling five tabs.</p>
              </div>
              <Link href="/scanner" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 hover:text-indigo-200">
                Try the scanner <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {features.map(({ icon: Icon, title, body }) => (
                <div key={title} className="rounded-2xl border border-border/60 bg-background p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6" id="how">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">From rejection to interview in three steps</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-border/60 bg-card p-6">
                <div className="text-xs font-bold tracking-widest text-indigo-400">{s.n}</div>
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-border/40 bg-card/30" id="pricing">
          <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Simple pricing, cancel anytime</h2>
              <p className="mt-4 text-muted-foreground">Start free. Upgrade only when you want unlimited scans and rewrites.</p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-border/60 bg-background p-7">
                <div className="text-sm font-semibold text-muted-foreground">Starter</div>
                <div className="mt-2 text-3xl font-extrabold">$0</div>
                <div className="text-sm text-muted-foreground">free forever</div>
                <ul className="mt-6 space-y-3 text-sm">
                  {[
                    "2 ATS resume scans",
                    "1 trial AI improvement (rewrite)",
                    "Cover-letter generator",
                    "Application tracker",
                    "Up to 15 active applications",
                  ].map((x) => (
                    <li key={x} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/dashboard" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold transition hover:border-indigo-500/40">
                  Start free <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="relative rounded-2xl border border-indigo-500/40 bg-gradient-to-b from-indigo-500/10 to-background p-7 shadow-2xl shadow-indigo-500/10">
                <span className="absolute right-5 top-5 rounded-full bg-indigo-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                  Most popular
                </span>
                <div className="text-sm font-semibold text-indigo-300">LaunchPad AI PRO</div>
                <div className="mt-2 flex items-end gap-2">
                  <span className="text-3xl font-extrabold">$3.50</span>
                  <span className="pb-1 text-sm text-muted-foreground">first month</span>
                </div>
                <div className="text-sm text-muted-foreground">then $5/month · cancel anytime</div>
                <ul className="mt-6 space-y-3 text-sm">
                  {[
                    "Unlimited ATS resume scans",
                    "Unlimited cover letters",
                    "Unlimited application tracking",
                    "XYZ bullet rewrite suggestions",
                    "Priority support",
                  ].map((x) => (
                    <li key={x} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={TRIBUTE_SUBSCRIBE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
                >
                  Get PRO — $3.50 first month, then $5/mo <ArrowRight className="h-4 w-4" />
                </a>
                <p className="mt-3 text-center text-[11px] text-muted-foreground">
                  Secure subscription via Tribute. Taxes may apply.
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-5 text-center text-sm text-amber-100">
              <strong>Early subscriber bonus:</strong> the first 10 PRO subscribers get a personal ATS review of their resume. Reply to your Tribute receipt to claim it.
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6" id="faq">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Frequently asked questions</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-border/60 bg-card p-5">
                <summary className="cursor-pointer list-none font-semibold marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {f.q}
                    <span className="text-indigo-400 transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="border-t border-border/40 bg-gradient-to-b from-indigo-500/10 to-background">
          <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Your next application could be the one that gets through</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Run a free scan, fix the gaps ATS sees, and apply with a resume that actually matches the role.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/scanner" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-indigo-500/25 transition hover:bg-indigo-400 sm:w-auto">
                <Zap className="h-4 w-4" /> Scan my resume free
              </Link>
              <a href={TRIBUTE_SUBSCRIBE} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold transition hover:border-indigo-500/40 sm:w-auto">
                Get PRO <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5" /> Your data stays yours. No resume database, no recruiter sharing.
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-indigo-400" />
            <span>LaunchPad AI © 2026</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/examples" className="hover:text-foreground">Resume examples</Link>
            <Link href="/checklist" className="hover:text-foreground">Free ATS checklist</Link>
            <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
            <Link href="/terms" className="hover:text-foreground">Terms</Link>
            <Link href="/" className="hover:text-foreground">Русская версия</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
