"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { JobApplication, ApplicationStage } from "@/types";
import { DEMO_APPLICATIONS } from "@/lib/demo-data";
import {
  isUserPro,
  getRemainingFreeScans,
  incrementScanUsage,
  getRemainingFreeRewrites,
  incrementRewriteUsage,
  verifyAndActivateProKey,
  activateProWithCode,
  addBonusScans as libAddBonusScans,
} from "@/lib/monetization";

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  title: string;
}

export interface AuthSession {
  name: string;
  email: string;
  title: string;
  phone?: string;
  isDemo: boolean;
  isFirstTime?: boolean;
  createdAt: string;
}

export interface FollowUpItem {
  id: string;
  appId: string;
  company: string;
  position: string;
  contactName: string;
  contactEmail: string;
  urgency: "overdue" | "today" | "upcoming";
  daysElapsed: number;
  subject: string;
  template: string;
  sent: boolean;
}

interface AppContextType {
  // Auth Session & Gate
  authSession: AuthSession | null;
  isAuthLoaded: boolean;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authModalDefaultTab: "register" | "login";
  openAuthModal: (tab?: "register" | "login") => void;
  login: (userData: {
    name: string;
    email: string;
    title?: string;
    phone?: string;
    seedDemoJobs?: boolean;
    isFirstTime?: boolean;
  }) => void;
  loginDemo: () => void;
  logout: () => void;

  // User profile
  userProfile: UserProfile;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  isProfileModalOpen: boolean;
  setIsProfileModalOpen: (open: boolean) => void;

  // Applications (Tracker / Kanban)
  applications: JobApplication[];
  addApplication: (appData: {
    company: string;
    position: string;
    salary?: string;
    location?: string;
    stage?: ApplicationStage;
    job_description?: string;
    notes?: string;
    cover_letter?: string;
    resume_version?: string;
  }) => void;
  moveStage: (id: string, stage: ApplicationStage) => void;
  deleteApplication: (id: string) => void;
  resetToDemo: () => void;
  clearAllApplications: () => void;
  isAddJobModalOpen: boolean;
  setIsAddJobModalOpen: (open: boolean) => void;

  // Follow-ups
  followUps: FollowUpItem[];
  markFollowUpSent: (id: string) => void;
  activeFollowUpsCount: number;

  // Monetization & PRO
  isPro: boolean;
  remainingScans: number;
  remainingRewrites: number;
  isUpgradeModalOpen: boolean;
  setIsUpgradeModalOpen: (open: boolean) => void;
  upgradeReason: string | undefined;
  setUpgradeReason: (reason?: string) => void;
  activateWithKey: (key: string) => boolean;
  consumeScan: () => void;
  consumeRewrite: () => void;
  addBonusScans: (count: number) => void;

  // Cross-page navigation helpers
  scannerTargetJob: { company: string; position: string; description?: string } | null;
  setScannerTargetJob: (job: { company: string; position: string; description?: string } | null) => void;
  coverLetterTargetJob: { company: string; position: string } | null;
  setCoverLetterTargetJob: (job: { company: string; position: string } | null) => void;
  triggerQuickAudit: boolean;
  setTriggerQuickAudit: (trigger: boolean) => void;

  // Active Cross-Tab Synchronized Resume & Job Vacancy
  activeResumeText: string;
  setActiveResumeText: (text: string) => void;
  activeJobDesc: string;
  setActiveJobDesc: (text: string) => void;

  // Global Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;

  // Backup & Restore
  exportBackupData: () => void;
  importBackupData: (jsonData: string) => boolean;

  // Language & Localization
  lang: "ru" | "en";
  setLang: (lang: "ru" | "en") => void;

  // Onboarding Tour
  isOnboardingOpen: boolean;
  setIsOnboardingOpen: (open: boolean) => void;
  openOnboarding: () => void;
}

const AUTH_SESSION_KEY = "launchpad_auth_session_v1";

const STORAGE_KEYS = {
  USER_PROFILE: "lp_user_profile_v2",
  APPLICATIONS: "lp_applications_v2",
  FOLLOW_UPS: "lp_followups_v2",
};

const DEFAULT_PROFILE: UserProfile = {
  name: "Alex Morgan",
  email: "alex.morgan@company.com",
  phone: "+1 (415) 555-0142",
  title: "Product Manager",
};

const INITIAL_FOLLOW_UPS: FollowUpItem[] = [
  {
    id: "fu-1",
    appId: "2",
    company: "Stripe",
    position: "Lead Frontend Engineer (Next.js)",
    contactName: "Emily Carter",
    contactEmail: "recruiting@stripe.com",
    urgency: "today",
    daysElapsed: 7,
    subject: "Follow-up on application status: Lead Frontend Engineer",
    template: `Hello!

I applied for the Lead Frontend Engineer position exactly 7 days ago and wanted to reaffirm my strong interest in working on Stripe's platform. With my experience optimizing micro-frontend performance and building design systems, I am confident I can bring value to the team.

Could you let me know whether my resume has been reviewed and whether you need any additional materials from me?`,
    sent: false,
  },
  {
    id: "fu-2",
    appId: "6",
    company: "Meta",
    position: "Data Scientist (Recommendations)",
    contactName: "Olivia Bennett",
    contactEmail: "recruiting@meta.com",
    urgency: "overdue",
    daysElapsed: 12,
    subject: "Application status: Data Scientist (Recommendations)",
    template: `Hello, Meta recruiting team!

I'm writing to politely follow up on my application for the Data Scientist role on the Recommendations team, which I submitted two weeks ago.

This role remains my top priority, as my work on graph networks directly overlaps with the challenges of your discovery feed.

I would greatly appreciate a brief update on the hiring process.`,
    sent: false,
  },
  {
    id: "fu-3",
    appId: "10",
    company: "DigitalOcean",
    position: "Infrastructure Platform Engineer",
    contactName: "Talent Acquisition Team",
    contactEmail: "careers@digitalocean.com",
    urgency: "upcoming",
    daysElapsed: 3,
    subject: "Application: Infrastructure Platform Engineer",
    template: `Hello!

I recently applied for the Infrastructure Platform Engineer role at DigitalOcean. I really admire your team's technology stack and approach to scaling infrastructure.

I would be glad to hear back once the hiring manager has reviewed my resume.`,
    sent: false,
  },
];

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Auth state
  const [authSession, setAuthSession] = useState<AuthSession | null>(null);
  const [isAuthLoaded, setIsAuthLoaded] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalDefaultTab, setAuthModalDefaultTab] = useState<"register" | "login">("register");

  // User & Workspace state
  const [userProfile, setUserProfileState] = useState<UserProfile>(DEFAULT_PROFILE);
  const [applications, setApplicationsState] = useState<JobApplication[]>([]);
  const [followUps, setFollowUpsState] = useState<FollowUpItem[]>([]);

  const [isPro, setIsPro] = useState(false);
  const [remainingScans, setRemainingScans] = useState(2);
  const [remainingRewrites, setRemainingRewrites] = useState(1);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [upgradeReason, setUpgradeReason] = useState<string | undefined>(undefined);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isAddJobModalOpen, setIsAddJobModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [scannerTargetJob, setScannerTargetJob] = useState<{ company: string; position: string; description?: string } | null>(null);
  const [coverLetterTargetJob, setCoverLetterTargetJob] = useState<{ company: string; position: string } | null>(null);
  const [triggerQuickAudit, setTriggerQuickAudit] = useState(false);
  const [activeResumeText, setActiveResumeTextState] = useState<string>("");
  const [activeJobDesc, setActiveJobDescState] = useState<string>("");
  const [lang, setLangState] = useState<"ru" | "en">("en");
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);

  const setActiveResumeText = useCallback((text: string) => {
    setActiveResumeTextState(text);
    if (typeof window !== "undefined") {
      localStorage.setItem("launchpad_scanner_resume", text);
    }
  }, []);

  const setActiveJobDesc = useCallback((text: string) => {
    setActiveJobDescState(text);
    if (typeof window !== "undefined") {
      localStorage.setItem("launchpad_scanner_job", text);
    }
  }, []);

  const openOnboarding = useCallback(() => {
    setIsOnboardingOpen(true);
  }, []);

  const setLang = useCallback((newLang: "ru" | "en") => {
    setLangState(newLang);
    if (typeof window !== "undefined") {
      localStorage.setItem("lp_user_lang", newLang);
    }
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  }, []);

  const openAuthModal = useCallback((tab?: "register" | "login") => {
    setAuthModalDefaultTab(tab || "register");
    setIsAuthModalOpen(true);
  }, []);

  // Hydrate from localStorage and URL
  useEffect(() => {
    if (typeof window === "undefined") return;

    let sessionFound = false;

    // 0. Auth Session verification
    try {
      const savedSession = localStorage.getItem(AUTH_SESSION_KEY);
      if (savedSession) {
        const parsed: AuthSession = JSON.parse(savedSession);
        setAuthSession(parsed);
        sessionFound = true;
        setUserProfileState((prev) => ({
          ...prev,
          name: parsed.name || prev.name,
          email: parsed.email || prev.email,
          title: parsed.title || prev.title,
          phone: parsed.phone || prev.phone,
        }));
      } else {
        setAuthSession(null);
      }
    } catch {
      setAuthSession(null);
    } finally {
      setIsAuthLoaded(true);
    }

    // 1. User profile
    try {
      const savedProfile = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      if (savedProfile) {
        setUserProfileState(JSON.parse(savedProfile));
      }
    } catch {
      // fallback
    }

    // 2. Applications (load only if session exists or was saved)
    try {
      const savedApps = localStorage.getItem(STORAGE_KEYS.APPLICATIONS);
      if (savedApps) {
        setApplicationsState(JSON.parse(savedApps));
      } else if (sessionFound) {
        setApplicationsState(DEMO_APPLICATIONS);
      } else {
        setApplicationsState([]);
      }
    } catch {
      // fallback
    }

    // 3. Follow-ups
    try {
      const savedFollowUps = localStorage.getItem(STORAGE_KEYS.FOLLOW_UPS);
      if (savedFollowUps) {
        setFollowUpsState(JSON.parse(savedFollowUps));
      } else if (sessionFound) {
        setFollowUpsState(INITIAL_FOLLOW_UPS);
      } else {
        setFollowUpsState([]);
      }
    } catch {
      // fallback
    }

    // 4. PRO status & URL key verification (?activate_pro=... / ?pro_key=...)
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
      setRemainingRewrites(Infinity);
      showToast("🎉 PRO access activated! All features and downloads are now unlocked.");
      clearKeyFromUrl();
    } else if (activateKey) {
      // Buyer access code (LAUNCHPAD-XXXX-XXXX) — verified server-side.
      activateProWithCode(activateKey).then((result) => {
        if (result.ok) {
          setIsPro(true);
          setRemainingScans(Infinity);
          setRemainingRewrites(Infinity);
          showToast("🎉 PRO access activated! All features and downloads are now unlocked.");
          clearKeyFromUrl();
        }
      });
      setIsPro(isUserPro());
      setRemainingScans(getRemainingFreeScans());
      setRemainingRewrites(getRemainingFreeRewrites());
    } else {
      setIsPro(isUserPro());
      setRemainingScans(getRemainingFreeScans());
      setRemainingRewrites(getRemainingFreeRewrites());
    }

    // 5. Language: use saved preference, otherwise default to English
    try {
      const savedLang = localStorage.getItem("lp_user_lang");
      if (savedLang === "ru" || savedLang === "en") {
        setLangState(savedLang);
      } else {
        setLangState("en");
      }
    } catch {
      // fallback
    }

    // 6. Active cross-tab synchronized resume and vacancy
    try {
      const savedResume = localStorage.getItem("launchpad_scanner_resume");
      if (savedResume) setActiveResumeTextState(savedResume);
      const savedJob = localStorage.getItem("launchpad_scanner_job");
      if (savedJob) setActiveJobDescState(savedJob);
    } catch {
      // fallback
    }
  }, [showToast]);

  const login = useCallback(
    (userData: {
      name: string;
      email: string;
      title?: string;
      phone?: string;
      seedDemoJobs?: boolean;
      isFirstTime?: boolean;
    }) => {
      const session: AuthSession = {
        name: userData.name,
        email: userData.email,
        title: userData.title || "Product Manager / IT Specialist",
        phone: userData.phone || "+1 (555) 000-0000",
        isDemo: false,
        isFirstTime: userData.isFirstTime ?? true,
        createdAt: new Date().toISOString(),
      };

      setAuthSession(session);
      try {
        localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
      } catch (err) {
        console.error(err);
      }

      const newProfile: UserProfile = {
        name: userData.name,
        email: userData.email,
        phone: userData.phone || "+1 (555) 000-0000",
        title: userData.title || "Product Manager / IT Specialist",
      };
      setUserProfileState(newProfile);
      try {
        localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(newProfile));
      } catch (err) {
        console.error(err);
      }

      if (userData.seedDemoJobs === false) {
        setApplicationsState([]);
        setFollowUpsState([]);
        try {
          localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify([]));
          localStorage.setItem(STORAGE_KEYS.FOLLOW_UPS, JSON.stringify([]));
        } catch (err) {
          console.error(err);
        }
      } else {
        setApplicationsState(DEMO_APPLICATIONS);
        setFollowUpsState(INITIAL_FOLLOW_UPS);
        try {
          localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(DEMO_APPLICATIONS));
          localStorage.setItem(STORAGE_KEYS.FOLLOW_UPS, JSON.stringify(INITIAL_FOLLOW_UPS));
        } catch (err) {
          console.error(err);
        }
      }

      setIsAuthModalOpen(false);
      showToast(`Welcome to your command center, ${userData.name.split(" ")[0]}! 👋`);
    },
    [showToast]
  );

  const loginDemo = useCallback(() => {
    const demoSession: AuthSession = {
      name: "Alex Morgan",
      email: "alex.morgan@email.com",
      title: "Senior Product Manager",
      phone: "+1 (415) 555-0142",
      isDemo: true,
      isFirstTime: false,
      createdAt: new Date().toISOString(),
    };

    setAuthSession(demoSession);
    try {
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(demoSession));
    } catch (err) {
      console.error(err);
    }

    setUserProfileState(DEFAULT_PROFILE);
    setApplicationsState(DEMO_APPLICATIONS);
    setFollowUpsState(INITIAL_FOLLOW_UPS);
    try {
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(DEFAULT_PROFILE));
      localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(DEMO_APPLICATIONS));
      localStorage.setItem(STORAGE_KEYS.FOLLOW_UPS, JSON.stringify(INITIAL_FOLLOW_UPS));
    } catch (err) {
      console.error(err);
    }

    setIsAuthModalOpen(false);
    showToast("👀 Demo dashboard mode started");
  }, [showToast]);

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(AUTH_SESSION_KEY);
    } catch (err) {
      console.error(err);
    }
    setAuthSession(null);
    setApplicationsState([]);
    setFollowUpsState([]);
    showToast("You have signed out");
  }, [showToast]);

  const updateUserProfile = useCallback((profile: Partial<UserProfile>) => {
    setUserProfileState((prev) => {
      const updated = { ...prev, ...profile };
      try {
        localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(updated));
      } catch (err) {
        console.error(err);
      }
      return updated;
    });

    // Also sync to authSession if present
    setAuthSession((prev) => {
      if (!prev) return null;
      const updatedSession: AuthSession = {
        ...prev,
        name: profile.name || prev.name,
        email: profile.email || prev.email,
        title: profile.title || prev.title,
        phone: profile.phone || prev.phone,
      };
      try {
        localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(updatedSession));
      } catch (err) {
        console.error(err);
      }
      return updatedSession;
    });

    showToast("Profile updated successfully");
  }, [showToast]);

  const addApplication = useCallback((appData: {
    company: string;
    position: string;
    salary?: string;
    location?: string;
    stage?: ApplicationStage;
    job_description?: string;
    notes?: string;
    cover_letter?: string;
    resume_version?: string;
  }) => {
    const salaryNums = (appData.salary || "").match(/\d[\d\s]*/g);
    let salaryMin: number | null = null;
    let salaryMax: number | null = null;
    if (salaryNums && salaryNums[0]) {
      salaryMin = parseInt(salaryNums[0].replace(/\s/g, ""), 10);
      salaryMax = salaryNums[1] ? parseInt(salaryNums[1].replace(/\s/g, ""), 10) : salaryMin;
    }

    const newApp: JobApplication = {
      id: "app-" + Date.now(),
      user_id: "user",
      company: appData.company.trim(),
      position: appData.position.trim(),
      url: null,
      stage: appData.stage || "wishlist",
      salary_min: salaryMin,
      salary_max: salaryMax,
      location: appData.location || "Remote",
      remote: true,
      notes: appData.notes || null,
      job_description: appData.job_description || null,
      resume_version: appData.resume_version || "Main resume",
      cover_letter: appData.cover_letter || null,
      contact_name: null,
      contact_email: null,
      applied_at: appData.stage === "applied" ? new Date().toISOString() : null,
      followed_up_at: null,
      next_follow_up: appData.stage === "applied" ? new Date(Date.now() + 6 * 86400000).toISOString() : null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setApplicationsState((prev) => {
      // If current list only contained demo cards, replace them with the user's real application!
      const isOnlyDemo = prev.length > 0 && prev.every((a) => a.user_id === "demo");
      const next = isOnlyDemo ? [newApp] : [newApp, ...prev];
      try {
        localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(next));
      } catch (err) {
        console.error(err);
      }
      return next;
    });

    // Auto-create follow-up reminder on day 6
    if (appData.stage === "applied") {
      const newFollowUp: FollowUpItem = {
        id: "fu-" + Date.now(),
        appId: newApp.id,
        company: newApp.company,
        position: newApp.position,
        contactName: "Hiring Team",
        contactEmail: "hr@" + newApp.company.toLowerCase().replace(/[^a-z0-9]/g, "") + ".com",
        urgency: "upcoming",
        daysElapsed: 0,
        subject: `Follow-up on application status: ${newApp.position} at ${newApp.company}`,
        template: `Hello, ${newApp.company} team!\n\nI submitted an application for the "${newApp.position}" role and wanted to confirm my strong interest in working at your company.\n\nCould you let me know whether the hiring manager has had a chance to review my resume? I would appreciate a brief update.\n\nBest regards,\n${userProfile.name}`,
        sent: false,
      };

      setFollowUpsState((prev) => {
        // If only demo follow-ups existed, clean them out
        const isOnlyDemoFu = prev.length > 0 && prev.every((f) => f.id.startsWith("fu-") && f.id.length < 8);
        const next = isOnlyDemoFu ? [newFollowUp] : [newFollowUp, ...prev];
        try {
          localStorage.setItem(STORAGE_KEYS.FOLLOW_UPS, JSON.stringify(next));
        } catch (err) {
          console.error(err);
        }
        return next;
      });
    }

    showToast(`Application to "${newApp.company}" added to your pipeline!`);
  }, [showToast, userProfile.name]);

  const moveStage = useCallback((id: string, stage: ApplicationStage) => {
    setApplicationsState((prev) => {
      const next = prev.map((app) =>
        app.id === id
          ? {
              ...app,
              stage,
              updated_at: new Date().toISOString(),
              applied_at: stage === "applied" && !app.applied_at ? new Date().toISOString() : app.applied_at,
            }
          : app
      );
      try {
        localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(next));
      } catch (err) {
        console.error(err);
      }
      return next;
    });
  }, []);

  const deleteApplication = useCallback((id: string) => {
    setApplicationsState((prev) => {
      const app = prev.find((a) => a.id === id);
      const next = prev.filter((a) => a.id !== id);
      try {
        localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(next));
      } catch (err) {
        console.error(err);
      }
      if (app) showToast(`Role at "${app.company}" removed from your tracker`);
      return next;
    });
  }, [showToast]);

  const resetToDemo = useCallback(() => {
    setApplicationsState(DEMO_APPLICATIONS);
    setFollowUpsState(INITIAL_FOLLOW_UPS);
    try {
      localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(DEMO_APPLICATIONS));
      localStorage.setItem(STORAGE_KEYS.FOLLOW_UPS, JSON.stringify(INITIAL_FOLLOW_UPS));
    } catch (err) {
      console.error(err);
    }
    showToast("Demo data loaded successfully!");
  }, [showToast]);

  const clearAllApplications = useCallback(() => {
    setApplicationsState([]);
    setFollowUpsState([]);
    try {
      localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify([]));
      localStorage.setItem(STORAGE_KEYS.FOLLOW_UPS, JSON.stringify([]));
    } catch (err) {
      console.error(err);
    }
    showToast("Kanban tracker cleared: you can now manage your real applications");
  }, [showToast]);

  const markFollowUpSent = useCallback((id: string) => {
    setFollowUpsState((prev) => {
      const next = prev.map((item) => (item.id === id ? { ...item, sent: true } : item));
      try {
        localStorage.setItem(STORAGE_KEYS.FOLLOW_UPS, JSON.stringify(next));
      } catch (err) {
        console.error(err);
      }
      return next;
    });
    showToast("Reminder marked as sent!");
  }, [showToast]);

  const activateWithKey = useCallback((key: string) => {
    if (verifyAndActivateProKey(key)) {
      setIsPro(true);
      setRemainingScans(Infinity);
      setRemainingRewrites(Infinity);
      showToast("🎉 LaunchPad AI PRO plan activated!");
      return true;
    }
    return false;
  }, [showToast]);

  const consumeScan = useCallback(() => {
    incrementScanUsage();
    setRemainingScans(getRemainingFreeScans());
  }, []);

  const consumeRewrite = useCallback(() => {
    incrementRewriteUsage();
    setRemainingRewrites(getRemainingFreeRewrites());
  }, []);

  const addBonusScans = useCallback((count: number) => {
    libAddBonusScans(count);
    setRemainingScans(getRemainingFreeScans());
    showToast(`🎁 You received +${count} free resume scans!`);
  }, [showToast]);

  const exportBackupData = useCallback(() => {
    if (typeof window === "undefined") return;

    const backupPayload = {
      version: "2026.1",
      exportedAt: new Date().toISOString(),
      userProfile,
      applications,
      followUps,
      savedResume: localStorage.getItem("launchpad_scanner_resume") || "",
      savedJob: localStorage.getItem("launchpad_scanner_job") || "",
    };

    const blob = new Blob([JSON.stringify(backupPayload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `launchpad_backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast("✓ Backup JSON successfully saved to disk!");
  }, [userProfile, applications, followUps, showToast]);

  const importBackupData = useCallback(
    (jsonData: string): boolean => {
      try {
        const parsed = JSON.parse(jsonData);

        if (parsed.userProfile && typeof parsed.userProfile === "object") {
          setUserProfileState(parsed.userProfile);
          localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(parsed.userProfile));
        }

        if (Array.isArray(parsed.applications)) {
          setApplicationsState(parsed.applications);
          localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(parsed.applications));
        }

        if (Array.isArray(parsed.followUps)) {
          setFollowUpsState(parsed.followUps);
          localStorage.setItem(STORAGE_KEYS.FOLLOW_UPS, JSON.stringify(parsed.followUps));
        }

        if (typeof parsed.savedResume === "string" && parsed.savedResume) {
          localStorage.setItem("launchpad_scanner_resume", parsed.savedResume);
        }

        if (typeof parsed.savedJob === "string" && parsed.savedJob) {
          localStorage.setItem("launchpad_scanner_job", parsed.savedJob);
        }

        showToast("✓ All data and cards restored from backup!");
        return true;
      } catch (err) {
        console.error("Backup import error:", err);
        showToast("Error: the backup JSON file is corrupted or has an invalid format.");
        return false;
      }
    },
    [showToast]
  );

  const activeFollowUpsCount = followUps.filter((f) => !f.sent).length;

  return (
    <AppContext.Provider
      value={{
        authSession,
        isAuthLoaded,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalDefaultTab,
        openAuthModal,
        login,
        loginDemo,
        logout,
        userProfile,
        updateUserProfile,
        isProfileModalOpen,
        setIsProfileModalOpen,
        applications,
        addApplication,
        moveStage,
        deleteApplication,
        resetToDemo,
        clearAllApplications,
        isAddJobModalOpen,
        setIsAddJobModalOpen,
        followUps,
        markFollowUpSent,
        activeFollowUpsCount,
        isPro,
        remainingScans,
        remainingRewrites,
        isUpgradeModalOpen,
        setIsUpgradeModalOpen,
        upgradeReason,
        setUpgradeReason,
        activateWithKey,
        consumeScan,
        consumeRewrite,
        addBonusScans,
        scannerTargetJob,
        setScannerTargetJob,
        coverLetterTargetJob,
        setCoverLetterTargetJob,
        triggerQuickAudit,
        setTriggerQuickAudit,
        activeResumeText,
        setActiveResumeText,
        activeJobDesc,
        setActiveJobDesc,
        toastMessage,
        showToast,
        exportBackupData,
        importBackupData,
        lang,
        setLang,
        isOnboardingOpen,
        setIsOnboardingOpen,
        openOnboarding,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}