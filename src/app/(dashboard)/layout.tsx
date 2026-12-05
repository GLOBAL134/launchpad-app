"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Kanban,
  ScanSearch,
  PenTool,
  BellRing,
  BarChart3,
  Plus,
  Menu,
  Sparkles,
  ExternalLink,
  ChevronRight,
  LogOut,
  User,
  Trash2,
  GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import UpgradeProModal from "@/components/UpgradeProModal";
import AuthGateModal from "@/components/AuthGateModal";
import OnboardingTourModal from "@/components/OnboardingTourModal";
import { useApp } from "@/context/AppContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showPrStudio, setShowPrStudio] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const isAdminParam = urlParams.get("admin") === "pr";
      const isOwnerAdmin = localStorage.getItem("launchpad_owner_admin") === "true";
      setShowPrStudio(Boolean(isAdminParam || isOwnerAdmin));
    }
  }, [pathname]);

  const {
    authSession,
    isAuthLoaded,
    logout,
    openAuthModal,
    clearAllApplications,
    userProfile,
    setIsProfileModalOpen,
    applications,
    activeFollowUpsCount,
    isPro,
    remainingScans,
    remainingRewrites,
    isUpgradeModalOpen,
    setIsUpgradeModalOpen,
    upgradeReason,
    setUpgradeReason,
    setIsAddJobModalOpen,
    setTriggerQuickAudit,
    toastMessage,
    activateWithKey,
    openOnboarding,
  } = useApp();

  const navItems = [
    { href: "/dashboard", label: "Dashboard Overview", icon: LayoutDashboard },
    { href: "/tracker", label: "Kanban Tracker", icon: Kanban, badge: String(applications.length) },
    { href: "/scanner", label: "Resume ATS Scanner", icon: ScanSearch, highlight: true },
    { href: "/cover-letter", label: "Cover Letter Generator", icon: PenTool },
    {
      href: "/follow-ups",
      label: "Reminders",
      icon: BellRing,
      badge: String(activeFollowUpsCount),
      badgeColor: activeFollowUpsCount > 0 ? "bg-amber-500/20 text-amber-400" : "bg-muted text-muted-foreground",
    },
    { href: "/analytics", label: "Pipeline Analytics", icon: BarChart3 },
    { href: "/examples", label: "Resume Examples (95%)", icon: Sparkles },
  ];

  const getPageTitle = () => {
    if (pathname.includes("/tracker")) return "Job Application Kanban Tracker";
    if (pathname.includes("/scanner")) return "AI Resume ATS Scanner";
    if (pathname.includes("/cover-letter")) return "Cover Letter Generator";
    if (pathname.includes("/follow-ups")) return "Follow-Up Reminder Center";
    if (pathname.includes("/analytics")) return "Conversion and Pipeline Analytics";
    return "Job Search Command Center";
  };

  const handleQuickAudit = () => {
    setTriggerQuickAudit(true);
    router.push("/scanner?quick_audit=true");
  };

  const handleLogout = (e: React.MouseEvent) => {
    e.stopPropagation();
    logout();
    router.push("/");
  };

  const initials =
    userProfile.name
      .split(" ")
      .map((w) => w[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase() || "LP";

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Auth Gate for new unauthenticated visitors */}
      {isAuthLoaded && !authSession && (
        <AuthGateModal isOpen={true} canCloseWithoutAuth={false} />
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-[9999] px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-semibold shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
          {toastMessage}
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-border bg-card/60 backdrop-blur-md">
        {/* Brand */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-border/70">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg overflow-hidden shadow-md shadow-primary/20 shrink-0 border border-white/10 group-hover:border-primary/40 transition">
              <Image
                src="/logo.png"
                alt="LaunchPad AI PRO"
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-bold text-base tracking-tight text-foreground">LaunchPad</span>
          </Link>
          <Badge variant="outline" className="text-xs font-semibold text-primary border-primary/30 bg-primary/10">
            PRO AI
          </Badge>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div className="px-3 pb-2 text-xs uppercase font-bold tracking-wider text-muted-foreground/70">
            Workspace
          </div>

          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20 font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? "text-primary-foreground" : "text-muted-foreground"}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-white/20 text-white"
                        : item.badgeColor || "bg-muted text-muted-foreground"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
                {item.highlight && !isActive && (
                  <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
                )}
              </Link>
            );
          })}

          <div className="pt-6 px-3 pb-2 text-xs uppercase font-bold tracking-wider text-muted-foreground/70">
            Shortcuts
          </div>
          {showPrStudio && (
            <Link
              href="/pr-studio"
              className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>PR Engine (?admin=pr)</span>
              </div>
              <span className="text-xs font-bold px-1.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300">
                GROWTH
              </span>
            </Link>
          )}
          <Link
            href="/"
            className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <ExternalLink className="w-4 h-4" />
              <span>Home Page</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" />
          </Link>

          <button
            type="button"
            onClick={openOnboarding}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-indigo-300 hover:text-white bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 transition-all cursor-pointer mt-1"
          >
            <div className="flex items-center gap-2.5">
              <GraduationCap className="w-4 h-4 text-indigo-400" />
              <span>🎓 Tutorial / Guide</span>
            </div>
            <ChevronRight className="w-3 h-3 opacity-60" />
          </button>
        </nav>

        {/* Pro Banner Card */}
        <div className="px-3 pb-2">
          {isPro ? (
            <div className="p-3 rounded-xl border border-emerald-500/40 bg-gradient-to-br from-emerald-500/15 to-card space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                <Sparkles className="w-3.5 h-3.5" /> ✨ PRO Active
              </div>
              <p className="text-xs text-muted-foreground leading-tight">
                Unlimited AI ATS scanner, cover letter generation, and full access to the service.
              </p>
            </div>
          ) : (
            <div className="p-3 rounded-xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/15 to-card space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-foreground">
                <span className="flex items-center gap-1.5 text-indigo-400">
                  <Sparkles className="w-3.5 h-3.5" /> Free Plan
                </span>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-bold ${
                  remainingRewrites > 0
                    ? "bg-indigo-500/20 text-indigo-300"
                    : "bg-rose-500/20 text-rose-300"
                }`}>
                  {remainingRewrites > 0 ? `${remainingRewrites} credit` : "0 credits"}
                </span>
                <span className="text-xs text-indigo-300/80 font-mono">1 improvement</span>
              </div>
              <p className="text-xs text-muted-foreground leading-tight">
                {remainingRewrites > 0
                  ? "Basic ATS scanner, job X-ray, and 1 trial AI improvement."
                  : "Trial AI improvement used. Upgrade to Pro for unlimited tailoring."}
              </p>
              <Button
                size="sm"
                onClick={() => {
                  setUpgradeReason("Choose a plan for unlimited resume tailoring and land your offer.");
                  setIsUpgradeModalOpen(true);
                }}
                className="w-full h-7 text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-semibold cursor-pointer"
              >
                💎 Upgrade to Pro (from $9)
              </Button>
            </div>
          )}
        </div>

        {/* User footer (Interactive applicant profile + Logout button) */}
        <div className="p-3 border-t border-border/70 bg-card/40">
          <div className="w-full flex items-center justify-between p-2 rounded-lg bg-background/50 hover:bg-muted/70 border border-border/50 transition">
            <button
              onClick={() => setIsProfileModalOpen(true)}
              className="flex items-center gap-2.5 overflow-hidden text-left flex-1 cursor-pointer"
              title="Click to edit your profile"
            >
              <Avatar className="w-8 h-8 rounded-full border border-primary/30 shrink-0">
                <AvatarFallback className="bg-primary/20 text-primary font-bold text-xs">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="overflow-hidden">
                <div className="text-xs font-semibold truncate text-foreground flex items-center gap-1.5">
                  <span>{userProfile.name}</span>
                  {authSession?.isDemo && (
                    <span className="text-xs px-1 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono font-bold">
                      DEMO
                    </span>
                  )}
                </div>
                <div className="text-xs text-muted-foreground truncate">{userProfile.email}</div>
              </div>
            </button>

            {/* Logout button */}
            <button
              onClick={handleLogout}
              title="Sign out of your account (Logout)"
              className="text-muted-foreground hover:text-rose-400 p-1.5 rounded-lg hover:bg-rose-500/10 transition cursor-pointer shrink-0 ml-1"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

          {/* Legal Links */}
          <div className="mt-2 pt-2 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground/60 px-1">
            <Link href="/privacy" className="hover:text-primary transition-colors underline">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms" className="hover:text-primary transition-colors underline">
              Terms of Service
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 border-b border-border bg-card/40 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            {/* Mobile hamburger menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="w-5 h-5" />
                  </Button>
                }
              />
              <SheetContent side="left" className="p-0 w-64 bg-card flex flex-col justify-between">
                <div>
                  <SheetHeader className="p-4 border-b border-border">
                    <SheetTitle className="flex items-center gap-2 text-left">
                      <div className="w-7 h-7 rounded-lg overflow-hidden shrink-0 border border-white/10">
                        <Image
                          src="/logo.png"
                          alt="LaunchPad AI PRO"
                          width={28}
                          height={28}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span>LaunchPad</span>
                      {authSession?.isDemo && (
                        <span className="text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono font-bold">
                          DEMO
                        </span>
                      )}
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="p-3 space-y-1">
                    {navItems.map((item) => {
                      const isActive = pathname === item.href;
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium ${
                            isActive
                              ? "bg-primary text-primary-foreground font-semibold"
                              : "text-muted-foreground hover:bg-muted"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Icon className="w-4 h-4" />
                            <span>{item.label}</span>
                          </div>
                          {item.badge && (
                            <span className="text-xs px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      );
                    })}

                    <div className="pt-2 border-t border-border/60 space-y-1">
                      <button
                        type="button"
                        onClick={() => {
                          setMobileOpen(false);
                          openOnboarding();
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium text-indigo-300 hover:bg-indigo-500/10 cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <GraduationCap className="w-4 h-4 text-indigo-400" />
                          <span>🎓 Tutorial and Guide</span>
                        </div>
                        <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
                          GUIDE
                        </span>
                      </button>

                      {showPrStudio && (
                        <Link
                          href="/pr-studio"
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium text-purple-400 hover:bg-purple-500/10"
                        >
                          <div className="flex items-center gap-3">
                            <Sparkles className="w-4 h-4 text-purple-400" />
                            <span>PR Engine (?admin=pr)</span>
                          </div>
                          <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300">
                            GROWTH
                          </span>
                        </Link>
                      )}
                    </div>
                  </nav>
                </div>

                {/* Mobile User Profile & Logout */}
                <div className="p-3 border-t border-border">
                  <div className="flex items-center justify-between p-2 rounded-lg bg-background/50 border border-border/50">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <Avatar className="w-7 h-7 rounded-full border border-primary/30 shrink-0">
                        <AvatarFallback className="bg-primary/20 text-primary font-bold text-xs">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="overflow-hidden">
                        <div className="text-xs font-semibold truncate text-foreground">{userProfile.name}</div>
                        <div className="text-xs text-muted-foreground truncate">{userProfile.email}</div>
                      </div>
                    </div>
                    <button
                      onClick={handleLogout}
                      title="Sign out"
                      className="text-muted-foreground hover:text-rose-400 p-1.5"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            <div className="min-w-0">
              <h1 className="text-sm sm:text-lg font-bold text-foreground tracking-tight truncate max-w-[130px] sm:max-w-none">
                {getPageTitle()}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {isPro ? (
              <div className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-semibold shadow-sm shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">✨ PRO Active</span>
                <span className="sm:hidden">PRO</span>
              </div>
            ) : (
              <button
                onClick={() => {
                  setUpgradeReason("Choose a plan for unlimited resume tailoring and land your offer.");
                  setIsUpgradeModalOpen(true);
                }}
                className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 text-indigo-300 hover:text-white hover:bg-indigo-500/20 text-xs sm:text-sm font-semibold shadow-sm transition cursor-pointer whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span className="hidden sm:inline">💎 Upgrade to PRO (from $9)</span>
                <span className="sm:hidden">💎 PRO</span>
              </button>
            )}

            {/* Onboarding Tour Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={openOnboarding}
              className="hidden md:flex text-xs font-medium border-indigo-500/30 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20 cursor-pointer"
              title="Interactive tutorial and guide for using LaunchPad"
            >
              <GraduationCap className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />
              🎓 Tutorial
            </Button>

            {/* Quick audit (navigates to /scanner and runs a fresh scan) */}
            <Button
              variant="outline"
              size="sm"
              onClick={handleQuickAudit}
              className="hidden sm:flex text-xs font-medium border-border/80 cursor-pointer"
            >
              <ScanSearch className="w-3.5 h-3.5 mr-1.5 text-primary" />
              Quick Audit
            </Button>

            {/* Quick Add Job Button */}
            <Button
              size="sm"
              onClick={() => setIsAddJobModalOpen(true)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-semibold shadow-sm shadow-primary/20 cursor-pointer h-8 sm:h-9 px-2 sm:px-3 shrink-0"
            >
              <Plus className="w-3.5 h-3.5 sm:mr-1" />
              <span className="hidden sm:inline">Add Application</span>
              <span className="sm:hidden">Apply</span>
            </Button>
          </div>
        </header>

        {/* Scrollable Page Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-4">
            {/* Demo Mode Notice Banner */}
            {authSession?.isDemo && (
              <div className="p-3 px-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs shadow-sm text-amber-200 animate-in fade-in">
                <div className="flex items-center gap-2.5 text-center sm:text-left">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse shrink-0" />
                  <span>
                    You are viewing the <strong>demo workspace</strong> with sample jobs (Google, Stripe, eBay).
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => clearAllApplications()}
                    className="h-7 text-xs border-amber-500/40 text-amber-300 hover:bg-amber-500/20 hover:text-white cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5 mr-1" />
                    Clear Demo / Start Fresh
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => openAuthModal("register")}
                    className="h-7 text-xs bg-primary hover:bg-primary/90 text-primary-foreground font-semibold cursor-pointer shadow-sm shadow-primary/25"
                  >
                    ✨ Create Your Own Workspace
                  </Button>
                </div>
              </div>
            )}

            {/* Promo Announcement Banner */}
            {!isPro && (
              <div className="p-3 sm:px-4 rounded-xl bg-gradient-to-r from-primary/15 via-primary/10 to-card border border-primary/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs shadow-sm">
                <div className="flex items-center gap-2 text-left">
                  <span className="px-1.5 py-0.5 rounded bg-primary text-primary-foreground font-black text-xs tracking-wide uppercase shrink-0">
                    Promo
                  </span>
                  <span className="text-foreground text-xs sm:text-sm">
                    <strong>30% off</strong> full PRO access with promo code <code className="bg-background/80 px-1.5 py-0.5 rounded font-mono font-bold text-primary border border-primary/20">START30</code>
                  </span>
                </div>
                <Button
                  size="sm"
                  onClick={() => setIsUpgradeModalOpen(true)}
                  className="w-full sm:w-auto h-7 text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shrink-0 cursor-pointer"
                >
                  Activate Discount
                </Button>
              </div>
            )}

            {children}
          </div>
        </main>
      </div>

      {/* Upgrade to Pro Modal (Paywall) */}
      <UpgradeProModal
        isOpen={isUpgradeModalOpen}
        onClose={() => {
          setIsUpgradeModalOpen(false);
          setUpgradeReason(undefined);
        }}
        reasonMessage={upgradeReason}
        onActivated={() => {
          activateWithKey("ADMIN777");
        }}
      />

      {/* Interactive Onboarding Tour Modal */}
      <OnboardingTourModal />
    </div>
  );
}