import { NextRequest, NextResponse } from "next/server";
import { createGroqClient } from "@/lib/server-ai-keys";
import { cleanAIMarkdownArtifacts } from "@/lib/monetization";
import { buildPrBatchWave, PR_FEATURES } from "@/lib/pr-generator";

export const maxDuration = 45;

function extractContent(item: any, defaultTitle: string): { title: string; content: string } {
  if (!item) return { title: defaultTitle, content: "" };
  if (typeof item === "string") {
    const lines = item.trim().split("\n");
    if (lines[0].startsWith("#") || (lines[0].length < 90 && lines.length > 1)) {
      const title = lines[0].replace(/^#+\s*/, "").trim();
      const content = lines.slice(1).join("\n").trim();
      return { title: title || defaultTitle, content: content || item.trim() };
    }
    return { title: defaultTitle, content: item.trim() };
  }
  const content = item.content || item.text || item.body || item.post || "";
  const title = item.title || item.heading || defaultTitle;
  return { title, content };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const role: string = (body.role || body.targetRole || "Professional").trim();
    const featureId: string = body.featureId || body.feature || "ats_55";
    const tone: "viral" | "case_study" | "guide" = body.tone || "viral";
    const customKey: string = (
      body.userApiKey ||
      body.apiKey ||
      req.headers.get("x-groq-key") ||
      ""
    ).trim();

    const featureObj = PR_FEATURES.find((f) => f.id === featureId) || PR_FEATURES[0];

    const systemPrompt = `You are an elite Chief PR Strategist, Viral Growth Marketer, and Head of Content for LaunchPad AI PRO.
Your goal is to generate a comprehensive multi-channel marketing wave consisting of 7 distinct, ready-to-publish posts for 7 platforms.
Respond in English.

CRITICAL PLATFORM-SPECIFIC COMPLIANCE RULES:
1. "pikabu" (Reddit-style community post):
   - STRICT RULE: ZERO LINKS OR URLS (any link leads to immediate moderator ban!).
   - Format: Engaging first-person storytelling ("How I searched for a job...", "Why strong specialists get rejected...").
   - Mention service by plain text: "LaunchPad AI PRO".
   - PRO price: $3.50 first month, then $5/mo via Tribute (no promo codes).

2. "tenchat" (X / Threads business post):
   - Format: Business expert breakdown with structured insights and bullet points.
   - Tone: Professional B2B thought leadership.
   - STRICT RULE: Do not put direct links in text. Always include reminder: "🔗 I'll leave the link to the interactive resume scanner and breakdown in the first comment 👇".
   - Closing: Open-ended engaging question to trigger comments.

3. "linkedin":
   - Format: Viral punchy 2-line hook before "...see more".
   - Contrast bullets with ❌ (Before / Mistakes) and ✅ (After / Solutions).
   - Comment-bait call to action: "Comment your profession — I'll do a quick breakdown of the hidden skills in your resume!".
   - Relevant hashtags (#career #ats #jobsearch #resume #jobhunting).

4. "vc" (Medium / Substack case study):
   - Format: In-depth analytical case study with real numbers.
   - Story: How a candidate went from a 50-60% to a 92-95% ATS match score and received offers.
   - Breakdown of the Google X-Y-Z formula ("Accomplished [X] measured by [Y] doing [Z]").
   - Actionable takeaways for candidates and employers.

5. "hashnode":
   - STRICT RULE: ENTIRELY IN ENGLISH.
   - Format: Technical engineering article explaining Applicant Tracking System (ATS) heuristics and tokenization.
   - Detail the 55/15/15/15 formula (55% Hard skills, 15% Quantified metrics, 15% Soft skills, 15% Harvard layout).

6. "indiehackers":
   - STRICT RULE: ENTIRELY IN ENGLISH.
   - Format: Build-in-Public transparent founder update for bootstrapped entrepreneurs.
   - STRICT RULE: NO ".vercel.app" links. NO forbidden promotional buzzwords ("free", "promo", "discount") which cause shadowbans.
   - Discuss tech stack (Next.js 16, Groq AI cascade), organic referral loops, retention, and MRR growth.

7. "creative":
   - Part 1: Nano Banana / Midjourney / Flux prompt (photorealistic 8k octane render, cinematic lighting, futuristic holographic HUD interfaces showing ATS scores and data nodes, tailored to the target profession, --ar 16:9).
   - Part 2: 10-Second Viral Video Storyboard (for Reels / Shorts / TikTok / Google Veo):
     • 0:00 - 0:03 (Hook): Visual + On-screen text + Voiceover
     • 0:03 - 0:07 (Pain & Solution): Visual + On-screen text + Voiceover
     • 0:07 - 0:10 (Call to Action): Visual + On-screen text ($3.50 first month, then $5/mo) + Voiceover.

YOU MUST OUTPUT STRICTLY A VALID JSON OBJECT MATCHING THIS SCHEMA:
{
  "pikabu": { "title": "String", "content": "Full post text strictly without links" },
  "tenchat": { "title": "String", "content": "Full post text with first-comment reminder and question" },
  "linkedin": { "title": "String", "content": "Full post text with hook, bullets with emojis, comment-bait" },
  "vc": { "title": "String", "content": "Full case study text with metrics and X-Y-Z formula" },
  "hashnode": { "title": "English title", "content": "Full technical article in English" },
  "indiehackers": { "title": "English title", "content": "Full Build in Public update in English without vercel links" },
  "creative": { "title": "Prompt + video storyboard", "content": "Full Midjourney prompt + 10-second vertical video storyboard" }
}`;

    const userPrompt = `TARGET PROFESSION: ${role}
FEATURE FOCUS: ${featureObj.label} (${featureObj.desc})
TONE: ${tone === "viral" ? "Viral / Provocative" : tone === "case_study" ? "In-depth case study with numbers" : "Expert educational guide"}
PRO PRICE: $3.50 first month, then $5/mo via Tribute
SERVICE NAME: LaunchPad AI PRO

Generate a complete viral content wave of 7 posts for all 7 platforms in strict JSON format following each platform's rules. Respond in English.`;

    const groq = createGroqClient(customKey);
    let generatedJson: any = null;
    let usedModel = "";

    // Models that support larger context output for complete 7-post batches
    const prModels = ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "qwen/qwen3.8-27b"];

    for (const model of prModels) {
      try {
        const maxTokens = model.includes("qwen") ? 950 : 4500;
        const resp = await groq.chat.completions.create({
          model,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          response_format: { type: "json_object" },
          temperature: 0.7,
          max_tokens: maxTokens,
        });

        const raw = resp.choices?.[0]?.message?.content;
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === "object" && (parsed.pikabu || parsed.linkedin || parsed.vc)) {
            generatedJson = parsed;
            usedModel = model;
            break;
          }
        }
      } catch (err: any) {
        console.warn(`[PR Generate Groq model ${model} failed]:`, err?.message || err);
      }
    }

    // Dynamic Fallback Generator for any missing platform
    const fallbackBatch = buildPrBatchWave(role, featureId, undefined, tone);

    if (generatedJson) {
      const getPostData = (key: string, fallbackName: string, badge: string, rulesHint: string) => {
        const raw = generatedJson[key];
        const extracted = extractContent(raw, `${fallbackName}: "${role}"`);
        const fallbackContent = fallbackBatch.channels[key]?.content || "";

        // If LLM returned empty or too short, use dynamic rich fallback
        const finalContent =
          extracted.content.trim().length > 40
            ? cleanAIMarkdownArtifacts(extracted.content)
            : fallbackContent;

        return {
          id: key,
          title: extracted.title,
          platformName: fallbackName,
          badge,
          rulesHint,
          content: finalContent,
        };
      };

      const channels = {
        pikabu: getPostData(
          "pikabu",
          "Reddit",
          "NO LINKS • $3.50 FIRST MONTH",
          "Strictly no links (ban risk). Natural first-person voice, mention PRO at $3.50 first month, then $5/mo."
        ),
        tenchat: getPostData(
          "tenchat",
          "X / Threads",
          "LINK IN FIRST COMMENT • ALGORITHM",
          "Business breakdown, bullets, reminder to leave the link in the first comment, question at the end."
        ),
        linkedin: getPostData(
          "linkedin",
          "LinkedIn",
          "HOOK • ✅ BULLETS • COMMENT BAIT",
          "Hook before the 'see more' button, ✅ bullets, comment bait: 'Comment your role — I'll break it down.'"
        ),
        vc: getPostData(
          "vc",
          "Medium / Substack",
          "CASE 58% -> 94% • GOOGLE X-Y-Z",
          "Quantified metrics, breakdown of mistakes, clear before/after case study, and funnel results."
        ),
        hashnode: getPostData(
          "hashnode",
          "Hashnode / Dev.to",
          "ENGLISH • TECHNICAL ARCHITECTURE",
          "In-depth English article on ATS heuristics, 55/15/15/15 formula, and parser architecture."
        ),
        indiehackers: getPostData(
          "indiehackers",
          "Indie Hackers",
          "BUILD IN PUBLIC • NO VERCEL LINKS",
          "Strictly NO .vercel.app links, NO forbidden promotional words ('free', 'discount'). MRR & tech focus."
        ),
        creative: getPostData(
          "creative",
          "Creatives (AI Image & Video)",
          "NANO BANANA • VEO / REELS 10 SEC",
          "Ready-to-use art prompt for Nano Banana/Midjourney + frame-by-frame vertical video storyboard."
        ),
      };

      return NextResponse.json({
        success: true,
        source: "groq_llm",
        provider: `Groq AI (${usedModel.replace("openai/", "")})`,
        roleName: role,
        featureName: featureObj.label,
        tone,
        createdAt: new Date().toLocaleDateString("en-US", {
          day: "numeric",
          month: "long",
          hour: "2-digit",
          minute: "2-digit",
        }),
        channels,
      });
    }

    return NextResponse.json({
      success: true,
      source: "local_engine",
      provider: "LaunchPad Dynamic Engine",
      roleName: fallbackBatch.roleName,
      featureName: fallbackBatch.featureName,
      tone: fallbackBatch.tone,
      createdAt: fallbackBatch.createdAt,
      channels: fallbackBatch.channels,
    });
  } catch (err: any) {
    console.error("[PR Generate API Error]:", err);
    return NextResponse.json(
      { error: "Error generating the content pack", details: err?.message },
      { status: 500 }
    );
  }
}
