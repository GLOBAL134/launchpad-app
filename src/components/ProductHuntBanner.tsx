"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, X, Flame } from "lucide-react";

interface ProductHuntBannerProps {
  onOpenUpgrade: () => void;
  onToast: (msg: string) => void;
}

export default function ProductHuntBanner({
  onOpenUpgrade,
}: ProductHuntBannerProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const dismissed = sessionStorage.getItem("lp_ph_banner_dismissed");
      if (dismissed === "true") {
        setIsVisible(false);
      }
    }
  }, []);

  if (!isVisible) return null;

  const handleDismiss = () => {
    setIsVisible(false);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("lp_ph_banner_dismissed", "true");
    }
  };

  return (
    <div className="relative z-50 bg-gradient-to-r from-amber-500/20 via-primary/30 to-rose-500/20 border-b border-primary/30 px-3 sm:px-4 py-2 text-foreground text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 sm:gap-2 text-left min-w-0">
          <span className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs sm:text-sm border border-amber-500/30 shrink-0">
            <Flame className="w-3 h-3 text-amber-400 shrink-0" />
            <span>Launch offer</span>
          </span>
          <span className="text-xs sm:text-sm text-slate-200 truncate">
            <strong>$3.50 first month</strong>, then $5/mo · cancel anytime
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={onOpenUpgrade}
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-lg bg-gradient-to-r from-amber-500 to-primary text-white font-bold text-xs sm:text-sm shadow hover:opacity-90 transition cursor-pointer shrink-0"
          >
            <Sparkles className="w-3 h-3 shrink-0" />
            <span>Start PRO — $3.50 first month</span>
          </button>

          <button
            onClick={handleDismiss}
            aria-label="Close banner"
            className="p-1 rounded-md text-muted-foreground hover:text-foreground transition cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
