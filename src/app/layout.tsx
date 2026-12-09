import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Analytics } from "@vercel/analytics/next";
import { AppProvider } from "@/context/AppContext";
import UserProfileModal from "@/components/UserProfileModal";
import AddJobModal from "@/components/AddJobModal";
import AuthGateModal from "@/components/AuthGateModal";
import CookieConsentBanner from "@/components/CookieConsentBanner";
import UtmCapture from "@/components/UtmCapture";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#080B12",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://launchpad-app-ashy.vercel.app"),
  title: "LaunchPad — AI Job Search Command Center and ATS Scanner",
  description:
    "See what an ATS actually reads in your resume. Run a free sample scan, generate cover letters, and manage every application from one command center.",
  keywords: [
    "job search",
    "ATS scanner",
    "resume checker",
    "AI cover letter",
    "job application tracker",
    "LinkedIn jobs",
    "Indeed jobs",
    "interview preparation",
    "resume review",
  ],
  authors: [{ name: "LaunchPad AI" }],
  openGraph: {
    title: "LaunchPad — See what an ATS actually reads",
    description:
      "See what an ATS actually reads in your resume. Run a free sample scan — sample scan included, no signup needed for the sample.",
    url: "https://launchpad-app-ashy.vercel.app",
    siteName: "LaunchPad AI",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LaunchPad — AI Job Search Command Center",
    description:
      "Run a free sample ATS resume scan and see what an ATS actually reads.",
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/logo.png", type: "image/png" },
    ],
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLdSoftware = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "LaunchPad AI PRO",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web, iOS, Android, macOS, Windows",
  "description": "Intelligent job search management system: deterministic 55/15/15/15 ATS resume scanner, cover letter generator without AI artifacts, and a Kanban tracker with a reminders hub.",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD",
    "description": "Free starter plan with 2 scans, 1 trial AI improvement and a Kanban tracker. PRO: $3.50 first month, then $5/mo."
  }
};

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is an ATS, and why do resumes get filtered out before a human reads them?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "An ATS (Applicant Tracking System) is automated software (Workday, Taleo, Greenhouse, Lever, iCIMS, and others) that parses and filters candidate resumes before a human sees them. If the resume text is missing exact keywords from the job description or uses incompatible formatting, the candidate automatically receives a low match score and is filtered out."
      }
    },
    {
      "@type": "Question",
      "name": "How does the 55/15/15/15 scoring formula work in LaunchPad AI PRO?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The formula scores a resume against 4 objective criteria: 55% exact, quotable hard skills, 15% quantified metrics using the Google XYZ formula, 15% soft skills, and 15% single-column Harvard ATS layout."
      }
    },
    {
      "@type": "Question",
      "name": "How much does PRO cost?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "PRO is $3.50 for the first month, then $5/month, cancel anytime via Tribute. Applicable taxes may be added at checkout. After paying, enter your access code from the pinned post of the private LaunchPad Telegram channel or your Tribute receipt email to unlock PRO instantly."
      }
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased dark overflow-x-hidden`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSoftware) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground overflow-x-hidden">
        <AppProvider>
          <TooltipProvider>{children}</TooltipProvider>
          <UserProfileModal />
          <AddJobModal />
          <AuthGateModal />
          <CookieConsentBanner />
        </AppProvider>
        <UtmCapture />
        <Analytics />
      </body>
    </html>
  );
}
