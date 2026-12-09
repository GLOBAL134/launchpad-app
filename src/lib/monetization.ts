export const TRIBUTE_LINKS = {
  WEB_CHECKOUT: 'https://web.tribute.tg/s/1f9t',
  TG_APP_CHECKOUT: 'https://web.tribute.tg/s/1f9t',
  // Direct payment link (card / alternative checkout)
  YOOMONEY_CHECKOUT: 'https://yoomoney.ru/to/4100118580210283',
};

// Static keys stay as an owner/admin bypass only. Buyers do NOT use these:
// after paying via Tribute they get a LAUNCHPAD-XXXX-XXXX access code
// (pinned post of the private LaunchPad channel / Tribute receipt email),
// which is verified server-side by POST /api/unlock against the
// LAUNCHPAD_ACCESS_CODE env var (see activateProWithCode below).
export const VALID_PRO_KEYS = [
  'TRIBUTE_VIP_990',
  'TRIBUTE_PRO_990',
  'ADMIN777',        // Owner's private key
];

// Discount promo codes from Reels/TikTok (they do not unlock free PRO; they lead to a discounted checkout)
export const DISCOUNT_PROMO_CODES: Record<
  string,
  {
    code: string;
    discountPercent: number;
    message: string;
    checkoutUrl: string;
  }
> = {
  START30: {
    code: 'START30',
    discountPercent: 30,
    message:
      '🎉 Promo applied. Redirecting to the PRO subscription checkout...',
    checkoutUrl: 'https://web.tribute.tg/s/1f9t',
  },
};

export const FREE_SCAN_LIMIT = 2;
export const FREE_AI_REWRITE_LIMIT = 1;

export interface PlanOption {
  id: 'turbo_24h' | 'offer_pro_30d';
  name: string;
  tagline: string;
  badge?: string;
  priceRub: number;
  oldPriceRub: number;
  periodLabel: string;
  features: string[];
  recommended?: boolean;
}

export const MONETIZATION_PLANS: PlanOption[] = [
  {
    id: 'turbo_24h',
    name: 'Turbo Start (24 Hours)',
    tagline: 'One-time payment, no subscriptions or auto-renewals',
    priceRub: 290,
    oldPriceRub: 490,
    periodLabel: '24-hour access',
    features: [
      'Unlimited Word (.docx) resume downloads',
      'Print and save as a Harvard-style PDF',
      '15 AI adaptations of your experience for target roles',
      'Cover letter generator',
      'ATS audit completion certificate',
    ],
  },
  {
    id: 'offer_pro_30d',
    name: 'Offer-Ready (30-Day PRO)',
    tagline: 'Best seller — the full toolkit to land an offer fast',
    badge: '🔥 Best seller',
    priceRub: 490,
    oldPriceRub: 990,
    periodLabel: '30 days of full unlimited access',
    recommended: true,
    features: [
      'Full UNLIMITED access to every scanner and AI feature',
      '🎯 AI interview cheat sheet (3 tough questions + STAR answers)',
      '💰 Salary negotiation script (+20–25% to the offer for HR)',
      '🚩 Viral Job X-Ray with a breakdown of the boss’s real pain points',
      'One-click Word (.docx) and PDF downloads',
      'Kanban application tracker + Follow-Up reminder center',
    ],
  },
];

const STORAGE_PRO_FLAG = 'launchpad_pro_active_v1';
const STORAGE_SCAN_COUNT = 'launchpad_free_scans_used_v1';
const STORAGE_BONUS_SCANS = 'launchpad_bonus_scans_v1';
const STORAGE_REWRITE_COUNT = 'launchpad_free_rewrites_used_v1';

export function isUserPro(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(STORAGE_PRO_FLAG) === 'true';
}

export function getFreeScansUsed(): number {
  if (typeof window === 'undefined') return 0;
  return Number(localStorage.getItem(STORAGE_SCAN_COUNT) || '0');
}

export function getBonusScans(): number {
  if (typeof window === 'undefined') return 0;
  return Number(localStorage.getItem(STORAGE_BONUS_SCANS) || '0');
}

export function addBonusScans(count: number): void {
  if (typeof window === 'undefined') return;
  const current = getBonusScans();
  localStorage.setItem(STORAGE_BONUS_SCANS, String(current + count));
}

export function getRemainingFreeScans(): number {
  if (isUserPro()) return Infinity;
  const bonus = getBonusScans();
  return Math.max(0, (FREE_SCAN_LIMIT + bonus) - getFreeScansUsed());
}

export function incrementScanUsage(): void {
  if (typeof window === 'undefined' || isUserPro()) return;
  const current = getFreeScansUsed();
  localStorage.setItem(STORAGE_SCAN_COUNT, String(current + 1));
}

// AI Resume Rewrite usage limits (Free users get exactly 1 free trial improvement)
export function getFreeRewritesUsed(): number {
  if (typeof window === 'undefined') return 0;
  return Number(localStorage.getItem(STORAGE_REWRITE_COUNT) || '0');
}

export function getRemainingFreeRewrites(): number {
  if (isUserPro()) return Infinity;
  return Math.max(0, FREE_AI_REWRITE_LIMIT - getFreeRewritesUsed());
}

export function incrementRewriteUsage(): void {
  if (typeof window === 'undefined' || isUserPro()) return;
  const current = getFreeRewritesUsed();
  localStorage.setItem(STORAGE_REWRITE_COUNT, String(current + 1));
}

export function canPerformAiRewrite(): boolean {
  if (isUserPro()) return true;
  return getFreeRewritesUsed() < FREE_AI_REWRITE_LIMIT;
}

export function activateProInBrowser(): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_PRO_FLAG, 'true');
  }
}

export function verifyAndActivateProKey(inputKey: string): boolean {
  const normalized = inputKey.trim().toUpperCase();
  if (VALID_PRO_KEYS.includes(normalized)) {
    activateProInBrowser();
    if (normalized === 'ADMIN777' && typeof window !== 'undefined') {
      localStorage.setItem('launchpad_owner_admin', 'true');
    }
    return true;
  }
  return false;
}

export interface AccessCodeResult {
  ok: boolean;
  status: number;
  message: string;
  features?: string[];
}

/**
 * Buyer-facing activation: tries the static admin keys first, then the
 * server-side access code (POST /api/unlock, same delivery model as
 * SnowFlake). The server returns 200 (ok), 403 (wrong code) or 503
 * (code not configured yet, with instructions) — never a dead end.
 */
export async function activateProWithCode(inputCode: string): Promise<AccessCodeResult> {
  const trimmed = inputCode.trim().toUpperCase();
  if (!trimmed) {
    return { ok: false, status: 400, message: 'Enter your access code first.' };
  }

  if (verifyAndActivateProKey(trimmed)) {
    return {
      ok: true,
      status: 200,
      message: 'PRO is active. All unlimited features are unlocked in this browser.',
    };
  }

  try {
    const res = await fetch('/api/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: trimmed }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      message?: string;
      error?: string;
      features?: string[];
    };

    if (res.ok && data.ok) {
      activateProInBrowser();
      return {
        ok: true,
        status: 200,
        message: data.message || 'PRO unlocked. All unlimited features are now active in this browser.',
        features: data.features,
      };
    }

    if (res.status === 503) {
      return {
        ok: false,
        status: 503,
        message:
          data.message ||
          'Your PRO access code is in the pinned post of the private LaunchPad Telegram channel and in your Tribute receipt email. If you just paid, wait a few minutes, then paste the code here again.',
      };
    }

    if (res.status === 403) {
      return {
        ok: false,
        status: 403,
        message:
          data.message ||
          'Invalid access code. Check the code in the pinned post of the private LaunchPad channel or in your Tribute receipt email (format: LAUNCHPAD-XXXX-XXXX).',
      };
    }

    return {
      ok: false,
      status: res.status,
      message: data.message || data.error || 'Activation failed. Please try again.',
    };
  } catch {
    return {
      ok: false,
      status: 0,
      message: 'Could not reach the activation server. Check your connection and try again.',
    };
  }
}

export function checkDiscountPromoCode(inputCode: string): {
  valid: boolean;
  message?: string;
  checkoutUrl?: string;
  code?: string;
} {
  const normalized = inputCode.trim().toUpperCase();
  const found = DISCOUNT_PROMO_CODES[normalized];
  if (found) {
    return {
      valid: true,
      message: found.message,
      checkoutUrl: found.checkoutUrl,
      code: found.code,
    };
  }
  return { valid: false };
}

// Removes all “neural asterisks” (**text**, ###, `code`) from AI responses and cover letters
export function cleanAIMarkdownArtifacts(text: string): string {
  if (!text) return '';
  return text
    // 1. Strip bold/italic asterisks (**text** -> text)
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    // 2. Strip underscores (__text__ -> text)
    .replace(/__([^_]+)__/g, '$1')
    // 3. Strip Markdown headings (### Heading -> Heading)
    .replace(/^#{1,6}\s+/gm, '')
    // 4. Turn leading asterisk bullets into a clean en dash
    .replace(/^\s*\*\s+/gm, '— ')
    // 5. Strip backticks (`code` -> code) in cover letters
    .replace(/`([^`]+)`/g, '$1')
    // 6. Strip template placeholders such as [Your Name] or [Company] if any remain
    .replace(/\[Your Name\]|\[Company\]/gi, '')
    // 7. Strip stray meta headers such as "Company: ..." or "Subject: ..." at the start of the text
    .replace(/^(?:Company|Subject|To)[:\s]+[^\n]*\n+/gi, '')
    // 8. Strip prompt artifacts ("RESUME FOR EMBEDDING:", "TARGET SKILLS", "MISSING SKILLS")
    .replace(/^(?:TARGET (?:JOB|VACANCY)|CURRENT CANDIDATE RESUME(?:\s*\(BEFORE\))?)[: \t]*\n*/im, '')
    .replace(/["“]?\s*(?:RESUME\s+FOR\s+EMBEDDING|FOR\s+EMBEDDING|IN\s+RESUME|TARGET\s+SKILLS|MISSING\s+SKILLS)[:\s]*\s*["”]?/gi, 'relevant tools')
    .replace(/["“]\s*relevant tools\s*["”]/gi, 'relevant tools')
    .replace(/["“]\s*["”]/g, '')
    .trim();
}
