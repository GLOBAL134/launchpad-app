"use client";

import { useState, useEffect } from "react";
import {
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Zap,
  CreditCard,
  Lock,
  ArrowRight,
  Loader2,
  Tag,
  Check,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

interface UpgradeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultPlan?: "pro_monthly" | "pro_quarterly";
  initialPromoCode?: string;
}

const DISCOUNTS: Record<string, number> = {
  START30: 0.3,
  RADAR20: 0.2,
  LAUNCH30: 0.3,
  OFFER50: 0.5,
};

export function UpgradeModal({
  open,
  onOpenChange,
  defaultPlan = "pro_quarterly",
  initialPromoCode = "",
}: UpgradeModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<"pro_monthly" | "pro_quarterly">(defaultPlan);
  const [promoInput, setPromoInput] = useState(initialPromoCode);
  const [appliedPromo, setAppliedPromo] = useState<string | null>(initialPromoCode ? initialPromoCode.toUpperCase() : null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setSelectedPlan(defaultPlan);
    if (initialPromoCode) {
      setPromoInput(initialPromoCode);
      setAppliedPromo(initialPromoCode.toUpperCase());
    }
  }, [defaultPlan, initialPromoCode, open]);

  const basePrices = {
    pro_monthly: 1490,
    pro_quarterly: 3490,
  };

  const currentDiscountRate = appliedPromo && DISCOUNTS[appliedPromo] ? DISCOUNTS[appliedPromo] : 0;
  const currentBasePrice = basePrices[selectedPlan];
  const finalPrice = Math.round(currentBasePrice * (1 - currentDiscountRate));

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setAppliedPromo(null);
      setPromoError(null);
      return;
    }

    if (DISCOUNTS[code]) {
      setAppliedPromo(code);
      setPromoError(null);
    } else {
      setAppliedPromo(null);
      setPromoError("Invalid promo code (try START30)");
    }
  };

  const handleCheckout = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/payments/yookassa/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId: selectedPlan,
          promoCode: appliedPromo,
          returnUrl: window.location.href,
        }),
      });

      const data = await res.json();

      if (data.confirmationUrl) {
        if (data.isSimulated) {
          alert(`🎉 YooKassa test mode: payment of ${data.finalPrice} RUB succeeded! Pro status activated.`);
          onOpenChange(false);
          // Set local pro status in browser
          localStorage.setItem("launchpad_pro", "true");
          window.location.reload();
        } else {
          // Redirect to real YooKassa payment gateway
          window.location.href = data.confirmationUrl;
        }
      } else {
        alert(data.error || "Could not initialize payment");
      }
    } catch (err: any) {
      alert("Connection error with the payment gateway");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-20px)] sm:max-w-lg max-h-[92vh] overflow-y-auto bg-card border-border p-4 sm:p-6">
        <DialogHeader className="text-left space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/20 text-primary border border-primary/30 w-fit">
            <Sparkles className="w-3.5 h-3.5" />
            <span>LaunchPad Pro</span>
          </div>
          <DialogTitle className="text-xl sm:text-2xl font-black text-foreground">
            Get 3x more interview invitations
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            Optimize your resume for ATS bots, automate applications, and get ahead of 95% of competitors.
          </DialogDescription>
        </DialogHeader>

        {/* Plan Selection Cards */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          {/* 3 Months (Best Value) */}
          <div
            onClick={() => setSelectedPlan("pro_quarterly")}
            className={`p-3.5 rounded-xl border cursor-pointer transition-all relative ${
              selectedPlan === "pro_quarterly"
                ? "border-primary bg-primary/10 shadow-md shadow-primary/10 ring-2 ring-primary/40"
                : "border-border bg-card/60 hover:border-border/80"
            }`}
          >
            <div className="absolute -top-2.5 right-3 px-2 py-0.5 bg-primary text-primary-foreground text-xs font-bold rounded-full uppercase tracking-wider">
              Save 30%
            </div>
            <span className="text-xs font-bold block text-foreground">3 months (Season)</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-xl font-black text-foreground">
                {currentDiscountRate > 0 ? Math.round(3490 * (1 - currentDiscountRate)) : 3490} RUB
              </span>
              {currentDiscountRate > 0 && (
                <span className="text-xs line-through text-muted-foreground">3,490 RUB</span>
              )}
            </div>
            <span className="text-xs text-muted-foreground block">
              ~{Math.round((currentDiscountRate > 0 ? Math.round(3490 * (1 - currentDiscountRate)) : 3490) / 3)} RUB per month
            </span>
          </div>

          {/* 1 Month */}
          <div
            onClick={() => setSelectedPlan("pro_monthly")}
            className={`p-3.5 rounded-xl border cursor-pointer transition-all relative ${
              selectedPlan === "pro_monthly"
                ? "border-primary bg-primary/10 shadow-md shadow-primary/10 ring-2 ring-primary/40"
                : "border-border bg-card/60 hover:border-border/80"
            }`}
          >
            <span className="text-xs font-bold block text-foreground">1 month</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-xl font-black text-foreground">
                {currentDiscountRate > 0 ? Math.round(1490 * (1 - currentDiscountRate)) : 1490} RUB
              </span>
              {currentDiscountRate > 0 && (
                <span className="text-xs line-through text-muted-foreground">1,490 RUB</span>
              )}
            </div>
            <span className="text-xs text-muted-foreground block">
              Monthly access
            </span>
          </div>
        </div>

        {/* Promo Code Input */}
        <div className="pt-1">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Promo code (e.g. START30)"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                className="pl-8 text-xs h-9 uppercase font-mono tracking-wider bg-background/50"
              />
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleApplyPromo}
              className="h-9 text-xs px-3"
            >
              Apply
            </Button>
          </div>
          {appliedPromo && (
            <div className="mt-1.5 flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
              <Check className="w-3.5 h-3.5" />
              <span>Promo code {appliedPromo} applied: {Math.round(currentDiscountRate * 100)}% off!</span>
            </div>
          )}
          {promoError && (
            <p className="mt-1 text-xs text-red-400">{promoError}</p>
          )}
        </div>

        {/* Feature Highlights */}
        <div className="space-y-2 py-2.5 border-y border-border/60 text-xs">
          <div className="flex items-center gap-2 text-foreground">
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
            <span><strong>Unlimited AI ATS scanner</strong> for any job and resume</span>
          </div>
          <div className="flex items-center gap-2 text-foreground">
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
            <span><strong>Upload real PDF and DOCX</strong> files without limits</span>
          </div>
          <div className="flex items-center gap-2 text-foreground">
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
            <span><strong>Cover Letter Studio:</strong> personalized letters in 10 seconds</span>
          </div>
          <div className="flex items-center gap-2 text-foreground">
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
            <span><strong>Smart Follow-Up:</strong> reminders and email templates for recruiters</span>
          </div>
        </div>

        {/* Payment CTA */}
        <div className="space-y-3">
          <Button
            size="lg"
            onClick={handleCheckout}
            disabled={isLoading}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-sm h-11 shadow-lg shadow-primary/25"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Redirecting to YooKassa checkout...
              </>
            ) : (
              <>
                <span>Pay with YooKassa ({finalPrice} RUB)</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </>
            )}
          </Button>

          {/* Payment Methods Badges */}
          <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
            <div className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Official YooKassa payment</span>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-foreground/80">
              <span className="px-1.5 py-0.5 rounded bg-muted">Visa</span>
              <span className="px-1.5 py-0.5 rounded bg-muted">Mastercard</span>
              <span className="px-1.5 py-0.5 rounded bg-muted">Amex</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
