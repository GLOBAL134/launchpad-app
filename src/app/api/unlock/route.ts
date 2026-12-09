import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

// Access-code delivery (same model as SnowFlake's /api/unlock):
// the buyer pays via Tribute (https://web.tribute.tg/s/1f9t), gets access
// to the private LaunchPad Telegram channel, and finds the PRO access
// code (LAUNCHPAD-XXXX-XXXX) in the pinned post / Tribute receipt email.
// This endpoint compares the submitted code with the LAUNCHPAD_ACCESS_CODE
// env var set in Vercel (fallback: ACCESS_CODE).
// No `dynamic` segment config: this project's next.config enables
// cacheComponents, and POST handlers are dynamic by nature.

const PRO_FEATURES = [
  "Unlimited AI ATS resume scans",
  "Unlimited cover letters",
  "Unlimited application tracking",
  "XYZ bullet rewrite suggestions",
  "Priority support",
];

const NO_STORE = { "Cache-Control": "no-store" };

function readCode(body: unknown): string {
  if (!body || typeof body !== "object") return "";
  const record = body as Record<string, unknown>;
  const raw =
    record.code || record.license_key || record.key || record.activation_key || "";
  return typeof raw === "string" ? raw.trim() : "";
}

function safeEqual(a: string, b: string): boolean {
  const digestA = crypto.createHash("sha256").update(a, "utf8").digest();
  const digestB = crypto.createHash("sha256").update(b, "utf8").digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

export async function POST(req: NextRequest) {
  let body: unknown = null;
  try {
    body = await req.json();
  } catch {
    body = null;
  }

  const provided = readCode(body).toUpperCase();
  if (!provided) {
    return NextResponse.json(
      { ok: false, error: "Access code is required" },
      { status: 400, headers: NO_STORE }
    );
  }

  const expected = (process.env.LAUNCHPAD_ACCESS_CODE || process.env.ACCESS_CODE || "")
    .trim()
    .toUpperCase();

  if (!expected) {
    return NextResponse.json(
      {
        ok: false,
        error: "code_not_configured",
        message:
          "PRO access codes are delivered in the pinned post of the private LaunchPad Telegram channel and in your Tribute receipt email (format: LAUNCHPAD-XXXX-XXXX). If you just paid via Tribute and the code is not there yet, wait a few minutes or contact support with your receipt — paste the code into the activation form and PRO will unlock as soon as it is published.",
      },
      { status: 503, headers: NO_STORE }
    );
  }

  if (!safeEqual(provided, expected)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid access code",
        message:
          "Invalid access code. Check the code in the pinned post of the private LaunchPad channel or in your Tribute receipt email (format: LAUNCHPAD-XXXX-XXXX).",
      },
      { status: 403, headers: NO_STORE }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      plan: "pro",
      features: PRO_FEATURES,
      message: "PRO unlocked. All unlimited features are now active in this browser.",
    },
    { status: 200, headers: NO_STORE }
  );
}
