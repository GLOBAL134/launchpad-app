import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ShieldCheck, Lock, Database, Cpu, Trash2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Privacy Policy and Data Processing — LaunchPad AI PRO",
  description: "LaunchPad AI PRO privacy policy. Local-First architecture and Zero Server Storage for your resumes and application data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary selection:text-primary-foreground">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 hover:opacity-90 transition group">
            <div className="w-8 h-8 rounded-xl overflow-hidden shadow-lg shadow-indigo-500/25 shrink-0 border border-white/10 group-hover:border-primary/50 transition">
              <Image
                src="/logo.png"
                alt="LaunchPad AI PRO"
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-bold text-base tracking-tight text-foreground">
              LaunchPad <span className="text-primary text-xs uppercase font-mono">AI PRO</span>
            </span>
          </Link>

          <Link href="/dashboard">
            <Button variant="outline" size="sm" className="text-xs cursor-pointer border-border">
              <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-10">
        <div className="space-y-3 border-b border-border/60 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-xs font-semibold text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Aligned with GDPR and CCPA data protection standards</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Privacy Policy and Data Protection
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Effective October 29, 2026 • Valid until replaced by a new edition.
          </p>
        </div>

        {/* Local-First Architecture Callout */}
        <div className="p-5 sm:p-6 rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-card to-card space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm sm:text-base">
            <Lock className="w-5 h-5" />
            <span>Local-First Architecture (Zero Server Storage)</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            LaunchPad AI PRO is designed around <strong>zero server storage</strong>. All personal data you enter (name, phone, email), resume text, jobs, and Kanban tracker cards are <strong>stored exclusively in your browser's local memory (localStorage)</strong> on your device. Our server database does not accumulate your files or profiles.
          </p>
        </div>

        {/* Section 1 */}
        <section className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-base sm:text-lg font-bold text-foreground">
            1. General Provisions
          </h2>
          <p>
            1.1. This Privacy Policy defines how information about individuals (hereinafter "User") using the LaunchPad AI PRO software service (hereinafter "Service") is processed and protected.
          </p>
          <p>
            1.2. The purpose of this Policy is to ensure appropriate protection of the User's personal data from unauthorized access and disclosure in accordance with applicable data protection laws.
          </p>
          <p>
            1.3. By using the Service (uploading resume text, creating applications, or generating cover letters), the User expresses full consent to the terms of this Policy.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-base sm:text-lg font-bold text-foreground">
            2. Categories and Nature of Data Processed
          </h2>
          <p>
            In the course of using the Service, the User may provide the following information:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-foreground/90">
            <li>Full name;</li>
            <li>Contact email address;</li>
            <li>Phone number and messenger contact;</li>
            <li>Professional profile (target role, city, work experience, skills);</li>
            <li>Resume text and job descriptions submitted for ATS match analysis.</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
            <Cpu className="w-4 h-4 text-primary" />
            <span>3. PII Masking and Cross-Border Transfer</span>
          </h2>
          <p>
            3.1. When calling artificial intelligence (LLM) modules, the Service applies <strong>mandatory prior anonymization of personal data (PII Anonymization)</strong> on the server:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-foreground/90">
            <li>Real names are replaced with the neutral system token <code>[CANDIDATE NAME]</code>;</li>
            <li>Phone numbers are masked with the token <code>[PHONE]</code>;</li>
            <li>Email addresses are replaced with <code>[EMAIL]</code>.</li>
          </ul>
          <p>
            3.2. Only depersonalized professional context (technology stack, tenure, metrics) is sent to external AI APIs. The User's original contact data is restored in the finished resume in reverse order on the User's device or at the moment the response is finally compiled.
          </p>
          <p>
            3.3. Recording personal data of candidates in server logs (console and diagnostic journals) is strictly prohibited and technically blocked.
          </p>
        </section>

        {/* Section 4 */}
        <section className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
            <Database className="w-4 h-4 text-primary" />
            <span>4. Use of Cookies and Local Storage (localStorage)</span>
          </h2>
          <p>
            4.1. The Service uses local cookies and Web Storage (localStorage) for the following purposes:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-foreground/90">
            <li>Maintaining the candidate's authorization session;</li>
            <li>Storing job cards in the Kanban pipeline;</li>
            <li>Recording the status of the START30 promo code and the Pro plan;</li>
            <li>Saving letter drafts and the current resume to prevent data loss when the page reloads.</li>
          </ul>
          <p>
            4.2. The User may clear this data at any time through their browser settings or the built-in button in the Service profile.
          </p>
        </section>

        {/* Section 5 */}
        <section className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
            <Trash2 className="w-4 h-4 text-rose-400" />
            <span>5. Right to Erasure: Full Data Deletion</span>
          </h2>
          <p>
            5.1. The User has an unconditional right to fully delete all of their data at any time.
          </p>
          <p>
            5.2. In the "Candidate Profile" window (click the avatar in the dashboard), the <strong>"🗑 Delete all my data"</strong> button permanently clears all local storage keys and resets the session in 1 click.
          </p>
        </section>

        {/* Section 6 */}
        <section className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-base sm:text-lg font-bold text-foreground">
            6. Policy Changes and Feedback
          </h2>
          <p>
            6.1. The Service administration reserves the right to amend this Policy when data protection laws change. The current version is always available at: <code>https://launchpad-app-ashy.vercel.app/privacy</code>.
          </p>
          <p>
            6.2. For any questions about data processing or this Policy, the User may contact: <a href="mailto:support@launchpad.pro" className="text-primary hover:underline">support@launchpad.pro</a>.
          </p>
        </section>

        {/* Footer links */}
        <div className="pt-8 border-t border-border/60 flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
          <span>© 2026 LaunchPad AI PRO. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-foreground underline">
              Terms of Service
            </Link>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
