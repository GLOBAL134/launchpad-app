"use client";

import React, { useState } from "react";
import { Gift, Loader2, Sparkles } from "lucide-react";
import { activateProWithCode } from "@/lib/monetization";
import { Button } from "@/components/ui/button";

interface AccessCodeFormProps {
  onActivated?: () => void;
}

/**
 * Buyer access-code form for the pricing section. After paying via
 * Tribute the buyer finds their LAUNCHPAD-XXXX-XXXX code in the pinned
 * post of the private LaunchPad Telegram channel (or the Tribute
 * receipt email), pastes it here, and PRO unlocks in this browser.
 * Verification is server-side (POST /api/unlock); 403 = wrong code,
 * 503 = code not published yet — both messages explain what to do next.
 */
export default function AccessCodeForm({ onActivated }: AccessCodeFormProps) {
  const [code, setCode] = useState("");
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setChecking(true);
    try {
      const result = await activateProWithCode(code);
      if (result.ok) {
        setSuccess(result.message);
        onActivated?.();
      } else {
        setError(result.message);
      }
    } finally {
      setChecking(false);
    }
  };

  return (
    <div id="activate" className="scroll-mt-24 rounded-2xl border border-border bg-card p-5 sm:p-6 text-left shadow-sm">
      <form onSubmit={handleSubmit} className="space-y-3">
        <label
          htmlFor="launchpad-access-code"
          className="flex items-center gap-1.5 text-sm font-semibold text-foreground"
        >
          <Gift className="h-4 w-4 text-primary" />
          <span>Already paid via Tribute? Enter your access code</span>
        </label>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Your code (format <span className="font-mono font-semibold text-foreground">LAUNCHPAD-XXXX-XXXX</span>) is in
          the <strong className="text-foreground">pinned post of the private LaunchPad Telegram channel</strong> and in
          your <strong className="text-foreground">Tribute receipt email</strong>. Paste it below — PRO unlocks
          instantly in this browser, no waiting for a separate key email.
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id="launchpad-access-code"
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="LAUNCHPAD-XXXX-XXXX"
            autoComplete="off"
            className="flex-1 rounded-xl border border-border bg-background px-3 py-2.5 font-mono text-sm uppercase text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
          />
          <Button
            type="submit"
            disabled={checking || !code.trim()}
            className="h-10 shrink-0 cursor-pointer bg-emerald-600 font-bold text-white hover:bg-emerald-500 disabled:cursor-not-allowed"
          >
            {checking ? (
              <>
                <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
                Checking…
              </>
            ) : (
              "Unlock PRO"
            )}
          </Button>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs font-semibold leading-relaxed text-rose-600 dark:text-rose-300">
            {error}
          </div>
        )}
        {success && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 p-3 text-xs font-bold leading-relaxed text-emerald-700 dark:text-emerald-300">
            <Sparkles className="h-4 w-4 shrink-0 text-emerald-500" />
            <span>{success}</span>
          </div>
        )}
      </form>
    </div>
  );
}
