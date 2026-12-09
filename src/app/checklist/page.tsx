import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, FileSearch, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Free ATS Resume Checklist — 10 fixes before you apply",
  description:
    "A free 10-point ATS checklist: keywords, formatting, bullet metrics, file type, job-title matching and more. Fix your resume before the parser rejects it.",
  alternates: { canonical: "/checklist" },
  robots: { index: true, follow: true },
};

const TRIBUTE_SUBSCRIBE = "https://web.tribute.tg/s/1f9t";

const items = [
  {
    title: "Use the exact job title",
    body: "If the posting says “Product Manager, Growth”, put that phrase in your headline and summary — not only “PM”.",
  },
  {
    title: "Mirror the hard skills",
    body: "Copy the exact tool and platform names from the job description (Figma, SQL, HubSpot, Kubernetes). Synonyms do not always match.",
  },
  {
    title: "Keep one column",
    body: "Tables, text boxes, sidebars and skill bars can scramble the reading order. A single-column PDF parses cleanly.",
  },
  {
    title: "Use a standard section name",
    body: "“Experience”, “Education”, “Skills”. Creative names like “My Journey” can make the parser skip the section.",
  },
  {
    title: "Start bullets with a verb",
    body: "Led, shipped, cut, grew, negotiated. Avoid “Responsible for” and “Helped with”.",
  },
  {
    title: "Add one number per bullet",
    body: "Percentages, dollars, hours, users, volume. A metric gives the recruiter a reason to keep reading.",
  },
  {
    title: "Match the seniority language",
    body: "If the role is entry-level, do not hide it behind “Senior”. Mirror the level in the posting.",
  },
  {
    title: "Put the most relevant experience first",
    body: "The top third of page one gets the most attention. Reorder for the job you want, not the job you had.",
  },
  {
    title: "Export as PDF (or DOCX if asked)",
    body: "Check that the text is selectable. A scanned image or a Figma export can arrive as an empty file.",
  },
  {
    title: "Run a real scan before applying",
    body: "Paste the resume and the job description into an ATS scanner. Fix the missing keywords and the formatting warnings, then send.",
  },
];

export default function ChecklistPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/40">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/en" className="text-sm font-bold tracking-tight">
            LaunchPad <span className="text-indigo-400">AI</span>
          </Link>
          <a
            href={TRIBUTE_SUBSCRIBE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-400 sm:text-sm"
          >
            Get PRO — $3.50 first month
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          Free checklist · no email required
        </span>

        <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
          The 10-point ATS checklist
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          Most rejections happen before a recruiter opens your resume. Run this list before your
          next application — it takes about 10 minutes.
        </p>

        <div className="mt-10 space-y-3">
          {items.map((item, index) => (
            <div
              key={item.title}
              className="flex gap-4 rounded-2xl border border-border/60 bg-card p-5"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-sm font-bold text-indigo-300">
                {index + 1}
              </div>
              <div>
                <h2 className="font-semibold">{item.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              <h2 className="text-xl font-bold">Want the exact score for your resume?</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                LaunchPad scans your resume against a specific job description, shows the missing
                keywords and rewrites weak bullets into measurable X-Y-Z lines. Two scans are free.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/scanner"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
                >
                  <FileSearch className="h-4 w-4" />
                  Scan my resume free
                </Link>
                <a
                  href={TRIBUTE_SUBSCRIBE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold transition hover:border-indigo-500/40 hover:text-indigo-300"
                >
                  Get PRO — $3.50 first month
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Then $5/month. Cancel anytime. Applicable taxes may be added at checkout.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
