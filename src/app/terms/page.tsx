import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, FileText, AlertTriangle, Scale, CheckCircle2, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Terms of Service and Disclaimer — LaunchPad AI PRO",
  description: "LaunchPad AI PRO terms of service. Conditions for using the analytical tools, AI audits, and limitation of liability.",
};

export default function TermsPage() {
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-xs font-semibold text-indigo-400">
            <Scale className="w-3.5 h-3.5" />
            <span>Public offer and terms of use</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Terms of Service and Disclaimer
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Effective October 29, 2026 • Using the Service means accepting the terms of this agreement.
          </p>
        </div>

        {/* Disclaimer Callout */}
        <div className="p-5 sm:p-6 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-card to-card space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-sm sm:text-base">
            <AlertTriangle className="w-5 h-5" />
            <span>"As Is" Principle and Advisory Nature</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            LaunchPad AI PRO provides informational and analytical tools to support your job search. ATS scoring (using the 55/15/15/15 formula), resume audit results, and automatically generated text are <strong>advisory only</strong>. The administration does not guarantee employment, an interview invitation, or an offer, since final decisions are always made by individual employers and their hiring managers.
          </p>
        </div>

        {/* Section 1 */}
        <section className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-base sm:text-lg font-bold text-foreground">
            1. Subject of the Agreement
          </h2>
          <p>
            1.1. This Terms of Service (hereinafter "Agreement") governs the relationship between the administration of the LaunchPad AI PRO service (hereinafter "Administration") and any individual using the Service's capabilities (hereinafter "User").
          </p>
          <p>
            1.2. The Service is a suite of software tools for preparing resumes to Applicant Tracking System (ATS) standards, automatically calculating match against key job requirements, generating cover letters, and maintaining a Kanban application funnel.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-base sm:text-lg font-bold text-foreground">
            2. Terms of Use and Rights to Materials
          </h2>
          <p>
            2.1. The User retains all exclusive copyright in their original resumes, portfolios, and cover materials uploaded to the Service.
          </p>
          <p>
            2.2. Texts created with the Service's generative AI modules are made available to the User for free non-commercial and commercial use when applying for jobs.
          </p>
          <p>
            2.3. The User agrees to verify the accuracy of information in generated resumes (employment dates, company names, education facts) before sending them to real employers. The User is solely responsible for providing inaccurate information to third parties.
          </p>
        </section>

        {/* Section 3 */}
        <section className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-400" />
            <span>3. Limitation of Liability</span>
          </h2>
          <p>
            3.1. The Service Administration makes all reasonable efforts to ensure the ATS scanner and letter generator operate correctly, but is not liable for:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-foreground/90">
            <li>Employers declining to consider the User's candidacy;</li>
            <li>Changes to the internal algorithms of external recruiting systems (Workday, Taleo, Greenhouse, Lever, iCIMS);</li>
            <li>Temporary outages of third-party AI providers and internet service provider channels;</li>
            <li>Data loss caused by the User manually clearing their browser cache without creating a backup (Export Backup).</li>
          </ul>
        </section>

        {/* Section 4 */}
        <section className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-base sm:text-lg font-bold text-foreground">
            4. Plans, Promo Codes, and Paid Features
          </h2>
          <p>
            4.1. The core functionality of the Service (Kanban tracker, basic resume checks) is provided to the User free of charge.
          </p>
          <p>
            4.2. The LaunchPad AI PRO plan provides unlimited access to the ATS scanner, automatic resume regeneration using the Google X-Y-Z formula, and the cover letter generator.
          </p>
          <p>
            4.3. Plan activation may use license keys or integrated payment gateways. PRO is offered at $3.50 for the first month, then $5/month; applicable taxes may be added at checkout.
          </p>
        </section>

        {/* Section 5 */}
        <section className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-base sm:text-lg font-bold text-foreground">
            5. Final Provisions
          </h2>
          <p>
            5.1. This Agreement and the relationship between the User and the Administration are governed by the laws of the State of California, United States.
          </p>
          <p>
            5.2. If any provision of this Agreement is held invalid, that does not affect the legal force of the remaining provisions.
          </p>
          <p>
            5.3. All questions and suggestions about the Service's functionality can be sent to: <a href="mailto:support@launchpad.pro" className="text-primary hover:underline">support@launchpad.pro</a>.
          </p>
        </section>

        {/* Footer links */}
        <div className="pt-8 border-t border-border/60 flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
          <span>© 2026 LaunchPad AI PRO. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-foreground underline">
              Privacy Policy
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
