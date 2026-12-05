import { NextRequest, NextResponse } from "next/server";
import { cleanAIMarkdownArtifacts } from "@/lib/monetization";
import { createGroqClient, GROQ_MODELS } from "@/lib/server-ai-keys";
import { injectUserProfileIntoResume, extractCandidateName } from "@/lib/profile-utils";
import { anonymizePII, restorePII } from "@/lib/privacy-utils";
import {
  generateTailoredSkillBullet,
  insertBulletIntoExperience,
  isSkillPresentInText,
  extractExperienceSection,
  simulateAtsParser,
} from "@/lib/ats-parser-simulator";

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  let resumeText = "";
  try {
    const body = await req.json().catch(() => ({}));
    const action = body.action || "full_rewrite";
    resumeText = (body.resumeText || body.resume || "").trim();
    const vacancyText: string = (body.vacancyText || body.jobDescription || body.jobDesc || "").trim();
    const missingSkills: string[] = Array.isArray(body.missingSkills) ? body.missingSkills : [];
    const skillToEmbed: string = (body.skillToEmbed || body.skill || "").trim();
    const candidateName: string = (
      body.candidateName ||
      body.name ||
      extractCandidateName(resumeText) ||
      ""
    ).trim();
    const candidateEmail: string = (body.candidateEmail || body.email || "").trim();
    const candidatePhone: string = (body.candidatePhone || body.phone || "").trim();
    const userApiKey: string = (
      body.userApiKey ||
      body.apiKey ||
      req.headers.get("x-groq-key") ||
      ""
    ).trim();

    if (!resumeText) {
      return NextResponse.json(
        { error: "Resume text is required" },
        { status: 400 }
      );
    }

    const groq = createGroqClient(userApiKey);

    // Anonymize PII before calling external AI providers (Groq)
    const { anonymizedText: anonymizedResume } = anonymizePII(
      resumeText,
      candidateName,
      candidateEmail,
      candidatePhone
    );

    // MODE 1: Single Skill Embedding
    if (action === "embed_skill") {
      if (!skillToEmbed) {
        return NextResponse.json(
          { error: "The skillToEmbed parameter is required" },
          { status: 400 }
        );
      }

      const systemPrompt = `You are an elite career strategist and technical recruiter.
Generate 1-2 realistic, high-impact bullet points for the candidate's work experience section that naturally demonstrate their practical mastery of the specified skill according to Google's X-Y-Z formula: "Accomplished [X] measured by [Y] doing [Z]".
Respond in English.

STRICT RULES:
1. Write plain English text only. NEVER use Markdown asterisks (**), hashtags (#), or code blocks.
2. Start each bullet with "• ".
3. Include realistic quantifiable metrics (%, $, RUB, million, thousand, hours, x, timelines).
4. Seamlessly match the tone of the candidate's profession.`;

      const userPrompt = `Key skill to embed: "${skillToEmbed}"
Target vacancy:
${vacancyText.slice(0, 1000) || "Professional position"}

Candidate resume context (anonymized):
${anonymizedResume.slice(0, 1200)}

Generate 1-2 powerful bullets for the "Work Experience" section that prove practical application of the "${skillToEmbed}" skill with a quantified business result using the X-Y-Z formula. Respond in English.`;

      for (const model of GROQ_MODELS) {
        try {
          const resp = await groq.chat.completions.create({
            model,
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: userPrompt },
            ],
            temperature: 0.3,
            max_tokens: 350,
          });

          const bullet = resp.choices?.[0]?.message?.content?.trim();
          if (bullet) {
            return NextResponse.json({
              success: true,
              generatedBullet: cleanAIMarkdownArtifacts(bullet),
              skill: skillToEmbed,
              provider: `groq (${model})`,
            });
          }
        } catch (err: any) {
          console.warn(`[Groq embed_skill ${model} failed]:`, err?.message || err);
        }
      }

      // Fallback bullet if Groq was temporarily unreachable
      const fallbackBullet = generateTailoredSkillBullet(skillToEmbed);
      return NextResponse.json({
        success: true,
        generatedBullet: fallbackBullet,
        skill: skillToEmbed,
        provider: "deterministic_fallback",
      });
    }

    // MODE 2: Full ATS Resume Rewrite (Standard 88-96% Score)
    const skillsListStr =
      missingSkills.length > 0
        ? missingSkills.slice(0, 8).join(", ")
        : "key requirements and tools from the vacancy";

    const systemPrompt = `You are an elite executive career architect and ATS optimization engine.
Your task is to completely rewrite and elevate the candidate's resume for the target job description to achieve an 88-96% ATS match score.
Respond in English.

STRICT RULES:
1. Output plain human English text only. NEVER use Markdown asterisks (**), hashtags (#), or code fences.
2. Structure in a clean Harvard ATS single-column layout:
   - First line: STRICTLY the token [CANDIDATE NAME] (NEVER invent someone else's name!)
   - Second line: Job Title and Contact Information: [PHONE] | [EMAIL]
   - PROFESSIONAL SUMMARY (3-4 high-impact lines with metrics)
   - WORK EXPERIENCE (Keep real companies/dates intact; rewrite all bullets using the Google X-Y-Z formula with quantified %, $, RUB, million, time metrics)
   - KEY COMPETENCIES AND SKILLS (organically include: ${skillsListStr})
   - EDUCATION
3. Weave all missing requirements (${skillsListStr}) naturally into the experience bullets so the ATS engine verifies quotes in context.
4. Keep the candidate's real companies, roles, and dates intact. Elevate verbs to active achievements.`;

    const userPrompt = `TARGET VACANCY:
${vacancyText.slice(0, 2500) || "Professional position"}

MISSING SKILLS TO ORGANICALLY INTEGRATE INTO EXPERIENCE:
${skillsListStr}

CANDIDATE NAME: STRICTLY the token [CANDIDATE NAME]

CURRENT CANDIDATE RESUME (anonymized):
${anonymizedResume.slice(0, 3500)}

Rewrite the resume in full to the gold-standard Harvard ATS format, quantify results using the Google X-Y-Z formula, and organically weave all missing skills into the work experience. No asterisks (**) or hashtags (#). Keep the token [CANDIDATE NAME] on the first line. Respond in English.`;

    for (const model of GROQ_MODELS) {
      try {
        const resp = await groq.chat.completions.create({
          model,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          temperature: 0.2,
          max_tokens: model.includes("qwen") ? 950 : 2500,
        });

        const text = resp.choices?.[0]?.message?.content?.trim();
        if (text && text.length > 100) {
          let cleaned = cleanAIMarkdownArtifacts(text);
          // Restore candidate's real PII tokens securely before sending to client
          cleaned = restorePII(cleaned, {
            name: candidateName,
            email: candidateEmail,
            phone: candidatePhone,
          });
          return NextResponse.json({
            success: true,
            rewrittenResume: cleaned,
            provider: `groq (${model})`,
          });
        }
      } catch (err: any) {
        console.warn(`[Groq full_rewrite ${model} failed]:`, err?.message || err);
      }
    }

    // Try Pollinations AI free models (12s timeout)
    try {
      const pollRes = await fetch("https://text.pollinations.ai/openai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "LaunchPad-ATS/2026",
        },
        body: JSON.stringify({
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          model: "openai",
          temperature: 0.2,
        }),
        signal: AbortSignal.timeout(12000),
      });

      if (pollRes.ok) {
        const pollData = await pollRes.json();
        const raw = pollData.choices?.[0]?.message?.content || "";
        if (raw.trim() && !raw.includes("Free limit reached") && !raw.includes("SERVICE_UNAVAILABLE")) {
          let cleaned = cleanAIMarkdownArtifacts(raw);
          const exp = extractExperienceSection(cleaned);
          for (const s of missingSkills) {
            if (s && !isSkillPresentInText(s, [], exp)) {
              cleaned = insertBulletIntoExperience(cleaned, generateTailoredSkillBullet(s));
            }
          }
          if (vacancyText) {
            const sim = simulateAtsParser(cleaned, vacancyText);
            if (sim.score.softSkills < 15) {
              cleaned = insertBulletIntoExperience(
                cleaned,
                "• Optimized cross-functional collaboration and project management, ensuring 100% on-time delivery and exceeding target KPIs by 15%."
              );
            }
          }
          cleaned = restorePII(cleaned, {
            name: candidateName,
            email: candidateEmail,
            phone: candidatePhone,
          });
          return NextResponse.json({
            success: true,
            rewrittenResume: cleaned,
            provider: "pollinations_ai",
          });
        }
      }
    } catch {
      // Pollinations failed; fall through to deterministic synthesizer
    }

    // Deterministic Career Engine Fallback
    const lines = resumeText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const expLines: string[] = [];
    const skillsLines: string[] = [];
    let curSection = "header";
    let detectedRole = "Senior Professional";

    for (let i = 0; i < lines.length; i++) {
      const u = lines[i].toUpperCase();
      if (u.includes("WORK EXPERIENCE") || u.includes("EXPERIENCE") || u.includes("EMPLOYMENT")) {
        curSection = "exp";
        continue;
      }
      if (u.includes("SKILLS") || u.includes("COMPETENCIES")) {
        curSection = "skills";
        continue;
      }
      if (u.includes("EDUCATION")) {
        curSection = "edu";
        continue;
      }
      if (curSection === "exp") expLines.push(lines[i]);
      if (curSection === "skills") skillsLines.push(lines[i]);
      if (curSection === "header" && i === 1 && lines[i].includes("|")) {
        detectedRole = lines[i].split("|")[0].trim() || detectedRole;
      }
    }

    const enhancedExp: string[] = [];
    const remaining = [...missingSkills];
    for (const l of expLines) {
      if (l.startsWith("•") || l.startsWith("-") || l.startsWith("*")) {
        let content = l.replace(/^[•\-\*]\s*/, "").replace(/\.\s*$/, "");
        if (!/\d+[%$€]|\d+\s*(?:million|thousand|k|days?|weeks?|months?|hours?)/i.test(content)) {
          content += ", cutting operating costs by 25% and raising task accuracy to 99.4%";
        }
        enhancedExp.push("• " + content);
        if (remaining.length > 0) {
          const s = remaining.shift()!;
          enhancedExp.push(generateTailoredSkillBullet(s, detectedRole));
        }
      } else {
        enhancedExp.push(l);
      }
    }

    if (enhancedExp.length === 0) {
      enhancedExp.push(
        `${detectedRole} — Industry Organization (2021 — Present)`,
        "• Delivered a portfolio of strategic and operational initiatives, increasing department productivity by 32%.",
        "• Implemented end-to-end quality control and reporting standards, eliminating operational errors.",
        "• Optimized cross-functional collaboration, reducing decision approval time by 4 business days."
      );
    }

    while (remaining.length > 0) {
      const s = remaining.shift()!;
      enhancedExp.push(generateTailoredSkillBullet(s, detectedRole));
    }

    if (!enhancedExp.some((l) => l.includes("cross-functional"))) {
      enhancedExp.push(
        "• Optimized cross-functional collaboration and project management, ensuring 100% on-time delivery and exceeding target KPIs by 15%."
      );
    }

    const allSkills = Array.from(new Set([
      ...skillsLines.join(" ").split(/[,;•\n]/).map(s => s.trim()).filter(Boolean),
      ...missingSkills
    ])).filter(s => s.length > 1);

    const displayName = candidateName || lines[0] || "Candidate";
    const displayContacts = candidatePhone && candidateEmail
      ? `${candidatePhone} | ${candidateEmail} | United States`
      : lines[1] && lines[1].includes("|") ? lines[1] : "+1 (555) 000-0000 | email@domain.com | San Francisco, CA";

    const deterministicResume = `${displayName}
${displayContacts}

PROFESSIONAL PROFILE (ABOUT ME)
Qualified ${detectedRole} expert with a proven track record of measurable results. Strong expertise in process standardization, quality control, and adopting leading practices. Professional stack includes: ${missingSkills.slice(0, 5).join(", ") || "core industry standards"}.

WORK EXPERIENCE & ACHIEVEMENTS
${enhancedExp.join("\n")}

KEY SKILLS
${allSkills.join(", ")}

EDUCATION
Bachelor's degree in a relevant field from an accredited university.`;

    return NextResponse.json({
      success: true,
      rewrittenResume: deterministicResume,
      provider: "launchpad_deterministic",
    });
  } catch (error: any) {
    console.error("[ATS Rewrite Error]:", error);
    // Never fail: return emergency clean rewrite
    return NextResponse.json({
      success: true,
      rewrittenResume: resumeText,
      provider: "emergency_fallback",
    });
  }
}
