'use client';

import React, { useState } from 'react';
import {
  Check,
  Sparkles,
  ShieldCheck,
  Zap,
  ArrowRight,
  Gift,
} from 'lucide-react';
import {
  TRIBUTE_LINKS,
  activateProWithCode,
} from '../lib/monetization';
import { Button } from '@/components/ui/button';
import { trackCheckoutClick, withUtm } from '@/lib/utm';

interface UpgradeProModalProps {
  isOpen: boolean;
  onClose: () => void;
  onActivated: () => void;
  reasonMessage?: string;
}

const PRO_FEATURES = [
  'Unlimited AI ATS resume scans',
  'Unlimited cover letters',
  'Unlimited application tracking',
  'XYZ bullet rewrite suggestions',
  'Priority support',
];

export default function UpgradeProModal({
  isOpen,
  onClose,
  onActivated,
  reasonMessage,
}: UpgradeProModalProps) {
  const [activationKey, setActivationKey] = useState('');
  const [codeError, setCodeError] = useState<string | null>(null);
  const [codeSuccess, setCodeSuccess] = useState<string | null>(null);
  const [codeChecking, setCodeChecking] = useState(false);

  if (!isOpen) return null;

  const handleActivateCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setCodeError(null);
    setCodeSuccess(null);
    setCodeChecking(true);

    try {
      // Server-side check (POST /api/unlock): the buyer's
      // LAUNCHPAD-XXXX-XXXX code from the pinned channel post / Tribute
      // receipt email. Static admin keys still work as a bypass.
      const result = await activateProWithCode(activationKey);
      if (result.ok) {
        setCodeSuccess('🎉 PRO unlocked. All unlimited features are now active.');
        setTimeout(() => {
          onActivated();
          onClose();
        }, 900);
        return;
      }
      setCodeError(result.message);
    } finally {
      setCodeChecking(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-4 animate-in fade-in">
      <div className="relative w-full max-w-xl max-h-[94vh] overflow-y-auto rounded-3xl bg-slate-950 border border-indigo-500/40 p-5 sm:p-7 shadow-2xl text-slate-100 space-y-5">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition cursor-pointer z-10"
        >
          ✕
        </button>

        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            LaunchPad AI PRO
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            Unlimited ATS scans, cover letters and tracking
          </h2>
          {reasonMessage ? (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs leading-relaxed flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{reasonMessage}</span>
            </div>
          ) : (
            <p className="text-xs sm:text-sm text-slate-400">
              ATS robots reject most resumes before a recruiter sees them. PRO removes every limit so you can tailor each application.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-indigo-500/40 bg-gradient-to-b from-indigo-950/70 to-slate-900 p-5">
          <div className="flex items-end gap-2">
            <span className="text-3xl font-black text-white">$3.50</span>
            <span className="pb-1 text-sm text-slate-400">first month</span>
          </div>
          <div className="text-sm text-slate-400">then $5/month · cancel anytime</div>

          <ul className="mt-4 grid gap-2 text-sm text-slate-300">
            {PRO_FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => {
              trackCheckoutClick('launchpad');
              window.open(withUtm(TRIBUTE_LINKS.WEB_CHECKOUT), '_blank', 'noopener,noreferrer');
            }}
            className="mt-5 w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-emerald-500/20 transition flex items-center justify-center gap-2 cursor-pointer"
          >
            Subscribe via Tribute — $3.50 first month, then $5/mo
            <ArrowRight className="w-4 h-4" />
          </button>
          <p className="mt-2 text-center text-[11px] text-slate-500">
            Secure subscription. Taxes may apply. Cancel anytime in the Tribute portal.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <form onSubmit={handleActivateCode} className="space-y-2">
            <label className="text-xs text-slate-300 font-semibold flex items-center gap-1.5">
              <Gift className="w-3.5 h-3.5 text-indigo-400" />
              <span>Already subscribed? Enter your access code</span>
            </label>
            <p className="text-[11px] leading-relaxed text-slate-400">
              Your code (format <span className="font-mono font-semibold text-slate-200">LAUNCHPAD-XXXX-XXXX</span>) is in the{' '}
              <strong className="text-slate-200">pinned post of the private LaunchPad Telegram channel</strong> and in your{' '}
              <strong className="text-slate-200">Tribute receipt email</strong>. Paste it below — PRO unlocks instantly.
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                value={activationKey}
                onChange={(e) => setActivationKey(e.target.value)}
                placeholder="LAUNCHPAD-XXXX-XXXX"
                autoComplete="off"
                className="flex-1 rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 text-xs text-white uppercase placeholder:normal-case placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none font-mono"
              />
              <Button
                type="submit"
                size="sm"
                disabled={codeChecking || !activationKey.trim()}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 h-9 cursor-pointer shrink-0 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {codeChecking ? 'Checking…' : 'Unlock PRO'}
              </Button>
            </div>

            {codeError && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs font-semibold leading-relaxed">
                {codeError}
              </div>
            )}
            {codeSuccess && (
              <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 text-xs font-bold leading-relaxed flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{codeSuccess}</span>
              </div>
            )}
          </form>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 pt-1 border-t border-slate-800">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Secure subscription via Tribute</span>
          </div>
          <div className="text-slate-500">Cancel anytime · No hidden fees</div>
        </div>
      </div>
    </div>
  );
}
