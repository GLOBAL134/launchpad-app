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
    "Beat ATS filters, get 3x more interview invitations, generate cover letters, and manage every application from one command center.",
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
    title: "LaunchPad — AI Job Search System and ATS Filter Bypass",
    description:
      "Learn why ATS robots reject 75% of resumes. Check your resume online for free and get 3x more interviews!",
    url: "https://launchpad-app-ashy.vercel.app",
    siteName: "LaunchPad AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/price-list.png",
        width: 1200,
        height: 630,
        alt: "LaunchPad AI Job Search Command Center",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LaunchPad — AI Job Search Command Center",
    description:
      "Run a free AI ATS resume scan and stop losing opportunities in algorithmic black holes.",
    images: ["/price-list.png"],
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
    "description": "Free starter plan with 2 scans and a Kanban tracker"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "1240"
  }
};

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is an ATS, and why do robots reject 75% of resumes?",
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
      "name": "How do I activate the 30% discount with promo code START30?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In the PRO activation window, enter promo code START30 to get an instant 30% discount on unlimited access to the ATS scanner and every tool."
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
