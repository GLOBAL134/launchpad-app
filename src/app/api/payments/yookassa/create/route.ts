import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

interface PlanConfig {
  title: string;
  priceRub: number;
  description: string;
  durationMonths: number;
}

const PLANS: Record<string, PlanConfig> = {
  turbo_24h: {
    title: "Turbo Start (24 hours)",
    priceRub: 290,
    description: "One-time access to Word/PDF downloads and 15 AI resume adaptations",
    durationMonths: 0.1,
  },
  offer_pro_30d: {
    title: "Offer Ready (30-day PRO)",
    priceRub: 690,
    description: "Full unlimited access for 30 days: Interview cheat sheet, Salary negotiation, Kanban board",
    durationMonths: 1,
  },
  pro_monthly: {
    title: "LaunchPad Pro (1 month)",
    priceRub: 690,
    description: "LaunchPad Pro subscription for 1 month",
    durationMonths: 1,
  },
  pro_quarterly: {
    title: "LaunchPad Pro (3 months — 30% off)",
    priceRub: 3490,
    description: "LaunchPad Pro subscription for 3 months",
    durationMonths: 3,
  },
  coach_monthly: {
    title: "LaunchPad Coach (1 month)",
    priceRub: 4990,
    description: "Plan for career consultants (up to 25 clients)",
    durationMonths: 1,
  },
};

const PROMO_CODES: Record<string, number> = {
  START30: 0.3,
  RADAR20: 0.2,
  LAUNCH30: 0.3,
  OFFER50: 0.5,
};

export async function POST(req: NextRequest) {
  try {
    const { planId = "pro_monthly", returnUrl, promoCode } = await req.json();

    const plan = PLANS[planId] || PLANS.pro_monthly;
    let finalPrice = plan.priceRub;

    if (promoCode && PROMO_CODES[promoCode.toUpperCase()]) {
      const discount = PROMO_CODES[promoCode.toUpperCase()];
      finalPrice = Math.round(plan.priceRub * (1 - discount));
    }

    const shopId = process.env.YOOKASSA_SHOP_ID;
    const secretKey = process.env.YOOKASSA_SECRET_KEY;
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const idempotenceKey = uuidv4();
    const successUrl = returnUrl || `${baseUrl}/dashboard?payment=success&plan=${planId}`;

    // If real YooKassa credentials are configured in .env.local
    if (shopId && secretKey && shopId.trim().length > 3 && secretKey.trim().length > 10) {
      const authHeader = "Basic " + Buffer.from(`${shopId}:${secretKey}`).toString("base64");

      const yooResponse = await fetch("https://api.yookassa.ru/v3/payments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotence-Key": idempotenceKey,
          Authorization: authHeader,
        },
        body: JSON.stringify({
          amount: {
            value: `${finalPrice}.00`,
            currency: "RUB",
          },
          capture: true,
          confirmation: {
            type: "redirect",
            return_url: successUrl,
          },
          description: `${plan.description} (amount: ${finalPrice} RUB${promoCode ? `, promo code: ${promoCode}` : ""})`,
          metadata: {
            plan_id: planId,
            promo_code: promoCode || "",
            final_price: finalPrice,
            user_email: "demo@launchpad.app",
          },
        }),
      });

      const yooData = await yooResponse.json();

      if (!yooResponse.ok) {
        throw new Error(yooData.description || "YooKassa payment initialization failed");
      }

      return NextResponse.json({
        paymentId: yooData.id,
        confirmationUrl: yooData.confirmation?.confirmation_url,
        finalPrice,
        isSimulated: false,
      });
    }

    // Interactive Demo / Sandbox Mode for testing without production merchant setup
    return NextResponse.json({
      paymentId: `sim_${idempotenceKey.slice(0, 8)}`,
      confirmationUrl: `${successUrl}&simulated=true&amount=${finalPrice}`,
      finalPrice,
      isSimulated: true,
      message: "YooKassa test mode: payment confirmed automatically",
    });
  } catch (err: any) {
    console.error("YooKassa Create Payment Error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to create YooKassa payment" },
      { status: 500 }
    );
  }
}
