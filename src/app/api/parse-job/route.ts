import { NextRequest, NextResponse } from "next/server";
import { cleanAIMarkdownArtifacts } from "@/lib/monetization";
import { createGroqClient, GROQ_MODELS } from "@/lib/server-ai-keys";

/**
 * Job Vacancy Importer API:
 * 1. HeadHunter official public API (https://api.hh.ru/vacancies/{id})
 * 2. Generic job portals (LinkedIn, Indeed, Wellfound, company career pages, etc.)
 * 3. AI Market Requirements Generator by Role Title
 */

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url, roleTitle, mode = "url" } = body;

    // 1. Role title generation mode
    if (mode === "generate_role" || (roleTitle && !url)) {
      const title = (roleTitle || "").trim();
      if (!title) {
        return NextResponse.json(
          { error: "Please provide a job title to generate requirements" },
          { status: 400 }
        );
      }

      let generatedJob = "";

      // Try generating professional vacancy via Groq LLM
      try {
        const groq = createGroqClient();
        for (const model of GROQ_MODELS) {
          try {
            const resp = await groq.chat.completions.create({
              model,
              messages: [
                {
                  role: "system",
                  content:
                    "You are a senior enterprise recruiter. Generate a realistic, industry-standard English job posting for the specified profession without markdown asterisks (**), hashtags (#), or code fences. Respond in English.",
                },
                {
                  role: "user",
                  content: `Generate a complete job posting for the ${title} role.
Format:
POSITION: ${title}
COMPANY: Industry-leading organization
LOCATION: San Francisco, CA / Remote

RESPONSIBILITIES:
• 4-5 key responsibilities

REQUIREMENTS:
• 4-5 core professional requirements, standards, education, and skills

KEY SKILLS:
A comma-separated list of 8-10 specific hard and soft skills.

No markdown asterisks (**) or hashtags (#). Respond in English.`,
                },
              ],
              temperature: 0.2,
              max_tokens: model.includes("qwen") ? 900 : 1500,
            });

            const text = resp.choices?.[0]?.message?.content?.trim();
            if (text && text.length > 80) {
              generatedJob = cleanAIMarkdownArtifacts(text);
              break;
            }
          } catch (mErr) {
            console.warn(`[Groq parse-job model ${model} failed]:`, mErr);
          }
        }
      } catch (gErr) {
        console.warn("[Groq parse-job client error]:", gErr);
      }

      if (!generatedJob) {
        generatedJob = generateJobDescriptionFromRole(title);
      }

      return NextResponse.json({
        success: true,
        source: "groq_ai_generator",
        company: "Market-standard job posting",
        position: title,
        jobDesc: generatedJob,
      });
    }

    if (!url || typeof url !== "string") {
      return NextResponse.json(
        { error: "Please provide a valid job posting URL or a job title" },
        { status: 400 }
      );
    }

    const trimmedUrl = url.trim();

    // 2. HeadHunter Vacancy URL
    const hhMatch = trimmedUrl.match(/hh\.ru\/vacancy\/(\d+)|headhunter\.ru\/vacancy\/(\d+)/i);
    if (hhMatch) {
      const vacancyId = hhMatch[1] || hhMatch[2];
      try {
        const hhRes = await fetch(`https://api.hh.ru/vacancies/${vacancyId}`, {
          headers: {
            "User-Agent": "LaunchPad-ATS/1.0 (support@launchpad-ai.pro)",
            Accept: "application/json",
          },
          next: { revalidate: 60 },
        });

        if (hhRes.ok) {
          const data = await hhRes.json();
          const position = data.name || "Professional";
          const company = data.employer?.name || "Employer";
          const location = data.area?.name || "Remote";

          // Format salary
          let salaryText = "Not specified";
          if (data.salary) {
            const currency = data.salary.currency === "RUR" ? "RUB" : data.salary.currency || "RUB";
            if (data.salary.from && data.salary.to) {
              salaryText = `${data.salary.from.toLocaleString("en-US")} — ${data.salary.to.toLocaleString("en-US")} ${currency}`;
            } else if (data.salary.from) {
              salaryText = `from ${data.salary.from.toLocaleString("en-US")} ${currency}`;
            } else if (data.salary.to) {
              salaryText = `up to ${data.salary.to.toLocaleString("en-US")} ${currency}`;
            }
          }

          // Extract key skills
          const skillsList = Array.isArray(data.key_skills)
            ? data.key_skills.map((s: { name: string }) => s.name).filter(Boolean)
            : [];
          const skillsString = skillsList.length > 0 ? skillsList.join(", ") : "";

          // Clean HTML description
          const rawDesc = data.description || "";
          const cleanedDesc = rawDesc
            .replace(/<br\s*[\/]?>/gi, "\n")
            .replace(/<\/p>/gi, "\n\n")
            .replace(/<\/li>/gi, "\n")
            .replace(/<li>/gi, "• ")
            .replace(/<[^>]+>/g, " ")
            .replace(/&quot;/g, '"')
            .replace(/&amp;/g, "&")
            .replace(/&lt;/g, "<")
            .replace(/&gt;/g, ">")
            .replace(/&nbsp;/g, " ")
            .replace(/[ \t]{2,}/g, " ")
            .replace(/\n{3,}/g, "\n\n")
            .trim();

          const formattedVacancy = `POSITION: ${position}
COMPANY: ${company}
LOCATION: ${location} | SALARY: ${salaryText}
LINK: ${trimmedUrl}

EMPLOYER KEY SKILLS:
${skillsString || "Listed in the job description"}

RESPONSIBILITIES AND REQUIREMENTS:
${cleanedDesc}`;

          return NextResponse.json({
            success: true,
            source: "hh_api",
            company,
            position,
            location,
            salary: salaryText,
            jobDesc: cleanAIMarkdownArtifacts(formattedVacancy),
            keySkills: skillsList,
          });
        }
      } catch (hhErr) {
        console.warn("[HeadHunter API Fetch Error]:", hhErr);
      }
    }

    // 3. Generic website fetch (LinkedIn, Indeed, Wellfound, company career pages, etc.)
    try {
      const response = await fetch(trimmedUrl, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
          Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        },
        signal: AbortSignal.timeout(6000),
      });

      if (response.status === 403 || response.status === 429) {
        return NextResponse.json({
          success: false,
          antiBot: true,
          message:
            "This site blocks automated parsing (Cloudflare/Anti-Bot). Paste the job description manually or enter only the job title — AI will assemble the market requirements!",
        });
      }

      if (response.ok) {
        const html = await response.text();
        const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
        const metaDescMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i);
        const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);

        const pageTitle = titleMatch ? titleMatch[1].trim() : "Job Posting";
        const metaDesc = metaDescMatch ? metaDescMatch[1].trim() : "";
        const h1Text = h1Match ? h1Match[1].replace(/<[^>]+>/g, " ").trim() : "";

        // Extract body text removing script/style tags
        const strippedBody = html
          .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, " ")
          .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, " ")
          .replace(/<nav\b[^<]*(?:(?!<\/nav>)<[^<]*)*<\/nav>/gi, " ")
          .replace(/<footer\b[^<]*(?:(?!<\/footer>)<[^<]*)*<\/footer>/gi, " ")
          .replace(/<header\b[^<]*(?:(?!<\/header>)<[^<]*)*<\/header>/gi, " ")
          .replace(/<br\s*[\/]?>/gi, "\n")
          .replace(/<\/p>/gi, "\n\n")
          .replace(/<\/li>/gi, "\n")
          .replace(/<li>/gi, "• ")
          .replace(/<[^>]+>/g, " ")
          .replace(/[ \t]{2,}/g, " ")
          .replace(/\n{3,}/g, "\n\n")
          .trim();

        // Check if anti-bot captcha text is detected
        if (
          strippedBody.includes("Access denied") ||
          strippedBody.includes("Security check") ||
          strippedBody.includes("Cloudflare") ||
          strippedBody.length < 150
        ) {
          return NextResponse.json({
            success: false,
            antiBot: true,
            message:
              "This site requires a captcha. Please copy the job description and paste it into the description field.",
          });
        }

        const formatted = `POSITION: ${h1Text || pageTitle}
SOURCE: ${trimmedUrl}

DESCRIPTION AND REQUIREMENTS:
${metaDesc ? metaDesc + "\n\n" : ""}${strippedBody.slice(0, 3500)}`;

        return NextResponse.json({
          success: true,
          source: "web_scraper",
          company: extractCompanyFromTitle(pageTitle),
          position: h1Text || pageTitle.split("—")[0].split("|")[0].trim(),
          jobDesc: cleanAIMarkdownArtifacts(formatted),
        });
      }
    } catch (fetchErr) {
      console.warn("[Generic URL Fetch Failed]:", fetchErr);
    }

    return NextResponse.json({
      success: false,
      antiBot: true,
      message:
        "Could not load the job posting from this link automatically. Paste the job description manually or enter a job title — AI will instantly assemble all the requirements!",
    });
  } catch (err: unknown) {
    console.error("Parse job error:", err);
    return NextResponse.json(
      { error: "Request processing error: " + (err instanceof Error ? err.message : String(err)) },
      { status: 500 }
    );
  }
}

function extractCompanyFromTitle(title: string): string {
  if (title.includes("—")) {
    const parts = title.split("—");
    return parts[parts.length - 1].trim();
  }
  if (title.includes("|")) {
    const parts = title.split("|");
    return parts[parts.length - 1].trim();
  }
  if (title.includes(" at ")) {
    const match = title.match(/ at\s+([^,.-]+)/i);
    if (match) return match[1].trim();
  }
  return "Employer";
}

function generateJobDescriptionFromRole(role: string): string {
  const r = role.toLowerCase();

  if (r.includes("accountant") || r.includes("finance") || r.includes("audit") || r.includes("controller")) {
    return `POSITION: ${role}
COMPANY: Global Consumer Products Group
LOCATION: San Francisco, CA / Remote | SALARY: $95,000 — $130,000 / year

RESPONSIBILITIES:
• Own full-cycle accounting and tax compliance (US GAAP / IFRS).
• Prepare sales tax, income tax, purchase and sales ledgers, and file statutory reports with the IRS and state agencies.
• Review source documents, invoices, statements, and bills through digital document management systems (DocuSign / Bill.com).
• Liaise with banks and tax authorities and support desk and field audits.
• Process payroll, leave, and benefits, and calculate employer contributions.

REQUIREMENTS:
• Bachelor's degree in Accounting, Finance, or a related field.
• Strong proficiency with QuickBooks Online, Xero, NetSuite, and Gusto.
• Deep knowledge of US GAAP, IFRS, sales tax, and tax risk mitigation.
• Track record of successfully supporting audits without penalties.

KEY SKILLS:
QuickBooks Online, Xero, NetSuite, US GAAP, IFRS, Sales Tax, Income Tax, IRS Compliance, Bill.com, Payroll.`;
  }

  if (r.includes("sales") || r.includes("account executive") || r.includes("business development") || r.includes("commercial")) {
    return `POSITION: ${role}
COMPANY: Stripe
LOCATION: San Francisco, CA / Remote | SALARY: $110,000 — $180,000 / year (plus commission)

RESPONSIBILITIES:
• Acquire new B2B customers and grow the existing client base.
• Run meetings and negotiations with C-level stakeholders and close contracts.
• Maintain the full communication and deal history in the CRM (Salesforce / HubSpot).
• Meet and exceed individual and team sales targets and KPIs.
• Monitor payments and manage accounts receivable.

REQUIREMENTS:
• Proven track record of direct B2B / B2C sales experience of 2+ years.
• Experience with long sales cycles and cold and warm negotiations.
• Expert command of CRM systems, sales pipelines, and commercial presentations.
• Strong verbal and written communication skills and a high focus on revenue outcomes.

KEY SKILLS:
B2B Sales, Salesforce, HubSpot, C-Level Negotiation, Cold Outreach, Sales Pipeline, Contract Negotiation, Accounts Receivable, KPI Achievement.`;
  }

  if (r.includes("marketing") || r.includes("growth") || r.includes("paid media") || r.includes("pr")) {
    return `POSITION: ${role}
COMPANY: Airbnb
LOCATION: Remote / Hybrid | SALARY: $100,000 — $150,000 / year

RESPONSIBILITIES:
• Develop and execute a comprehensive marketing strategy to drive qualified traffic and leads.
• Launch, optimize, and scale advertising campaigns across Google Ads, Meta Ads, and LinkedIn Ads.
• Analyze channel performance across the funnel: CPA, CPL, CAC, ROMI, and LTV using Google Analytics and attribution tools.
• Manage vendors (design, copywriting, SEO) and allocate the marketing budget.
• Run A/B tests on landing pages and offers to improve conversion.

REQUIREMENTS:
• Hands-on performance marketing experience of 2+ years with measurable results.
• Deep knowledge of Google Ads, Google Analytics, and multi-touch attribution (AppsFlyer / Segment).
• Ability to work with numbers, hypotheses, and unit economics.

KEY SKILLS:
Google Ads, Google Analytics, Attribution, CPL / CPA / ROMI, Budget Management, A/B Testing, SEO, LinkedIn Ads, Lead Generation.`;
  }

  if (r.includes("legal") || r.includes("counsel") || r.includes("attorney") || r.includes("lawyer")) {
    return `POSITION: ${role}
COMPANY: JPMorgan Chase
LOCATION: New York, NY / Hybrid | SALARY: $110,000 — $160,000 / year

RESPONSIBILITIES:
• Provide comprehensive legal support for the company's commercial and operational activities.
• Draft, review, and negotiate contracts (supply, services, lease, and vendor agreements).
• Manage pre-litigation and litigation matters and represent the company in arbitration and courts.
• Conduct legal due diligence on transactions and minimize legal and financial risk.
• Liaise with government regulators (SEC, FTC, state agencies).

REQUIREMENTS:
• Juris Doctor (JD) or equivalent legal degree.
• 3+ years of litigation and arbitration experience with a strong win rate.
• Strong knowledge of US contract law, commercial law, and Westlaw / LexisNexis.

KEY SKILLS:
Contract Law, Arbitration, Litigation, Westlaw, Legal Due Diligence, Risk Mitigation, SEC Compliance, Business Advocacy.`;
  }

  if (r.includes("actor") || r.includes("actress") || r.includes("theater") || r.includes("film")) {
    return `POSITION: ${role}
COMPANY: Independent Film Studio / Theater Company
LOCATION: New York, NY / Los Angeles, CA

RESPONSIBILITIES:
• Participate in rehearsals and shoots for feature films, series, commercials, and theater productions.
• Build the stage character, read the script, and break down the role in detail with the director.
• Perform voice-over, dubbing, and studio recording work.
• Attend castings, auditions, and read-throughs with scene partners.
• Follow the shooting schedule and on-set safety requirements.

REQUIREMENTS:
• Bachelor's or conservatory degree in acting (Juilliard, NYU Tisch, RADA, LAMDA).
• Excellent diction, stage speech, and physical expressiveness.
• Experience in film or repertory theater.
• Willingness to improvise, high emotional availability, and self-discipline.

KEY SKILLS:
Stage Speech, On-Camera Acting, Stage Movement, Improvisation, Voice-Over and Dubbing, Cold Reading, Dramatic Technique, Script Analysis, Physical Expressiveness, Director Collaboration.`;
  }

  if (r.includes("teacher") || r.includes("instructor") || r.includes("educator") || r.includes("tutor")) {
    return `POSITION: ${role}
COMPANY: Public School District / Academic Charter Network
LOCATION: San Francisco, CA / Remote

RESPONSIBILITIES:
• Deliver lessons and elective courses in line with Common Core standards.
• Prepare students for SAT and ACT exams with strong average scores.
• Develop lesson plans, instructional materials, and assessments.
• Maintain the digital gradebook (Google Classroom / PowerSchool) and track student progress.
• Communicate with parents and serve as a homeroom advisor.

REQUIREMENTS:
• Bachelor's degree in Education or a related field.
• Deep subject-matter knowledge and familiarity with Common Core standards.
• Proven experience preparing students for SAT and ACT exams.
• Proficiency with interactive teaching methods and digital tools.

KEY SKILLS:
Common Core, SAT and ACT Prep, Instructional Design, Google Classroom, Homeroom Advising, Differentiated Instruction, Digital Literacy, Pedagogy, Assessment, Student Motivation.`;
  }

  if (r.includes("engineer") || r.includes("cad") || r.includes("designer") || r.includes("architect")) {
    return `POSITION: ${role}
COMPANY: Global Engineering & Construction Group
LOCATION: San Francisco, CA / Remote

RESPONSIBILITIES:
• Develop and coordinate design and construction documentation across project disciplines.
• Produce drawings and 3D models in CAD (AutoCAD, SolidWorks, Revit).
• Present and defend design solutions during building permit and plan review.
• Provide construction administration and field supervision, ensuring compliance with ISO and OSHA standards.
• Coordinate with adjacent teams, clients, and subcontractors.

REQUIREMENTS:
• Bachelor's degree in Engineering, Construction, or a related technical field.
• Strong proficiency with AutoCAD, SolidWorks, Revit, and ASME/ISO drafting standards.
• Experience supporting municipal plan review and permitting.
• Knowledge of ISO, OSHA, and industrial safety regulations.

KEY SKILLS:
AutoCAD, SolidWorks, Revit, ASME Standards, ISO, Permit Review, OSHA, Construction Administration, Project Coordination.`;
  }

  // Universal fallback for any profession
  return `POSITION: ${role}
COMPANY: Fast-growing technology company
LOCATION: San Francisco, CA / Remote | SALARY: Market rate

RESPONSIBILITIES:
• Execute core operational and production tasks for the ${role} role.
• Optimize workflows, reduce costs, and improve the quality of the final result.
• Collaborate with adjacent teams, customers, and company partners.
• Follow established processes, quality standards, and regulatory requirements.
• Track deadlines and maintain the required reporting documentation.

REQUIREMENTS:
• Relevant hands-on experience in a similar role of 2+ years.
• Knowledge of specialized professional tools, processes, and regulations.
• A high level of ownership, organization, and results orientation.
• Ability to work in a team and solve non-standard problems quickly.

KEY SKILLS:
Professional Standards, Process Optimization, Quality Control, Business Communication, Compliance, Reporting, Time Management, Results Orientation.`;
}
