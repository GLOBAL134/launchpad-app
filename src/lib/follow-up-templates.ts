/**
 * Follow-Up Templates Library & Dynamic Interpolation
 * 6 High-Converting Scenarios in English
 * Strictly clean of Markdown artifacts (**, ###)
 */

import { cleanAIMarkdownArtifacts } from "./monetization";

export interface FollowUpScenario {
  id: string;
  titleRu: string;
  titleEn: string;
  badgeRu: string;
  badgeEn: string;
  subjectRu: string;
  subjectEn: string;
  templateRu: string;
  templateEn: string;
}

export const FOLLOW_UP_SCENARIOS: FollowUpScenario[] = [
  {
    id: "sc-1-classic",
    titleRu: "Scenario 1. Classic 5-7 Days Follow-Up",
    titleEn: "Scenario 1. Classic 5-7 Days Follow-Up",
    badgeRu: "Timely follow-up reminder",
    badgeEn: "Timely follow-up reminder",
    subjectRu: "Application status check: {Position} at {Company}",
    subjectEn: "Application status check: {Position} at {Company}",
    templateRu: `Dear {Company} Hiring Team,

I submitted my application for the {Position} position last week and wanted to reiterate my strong enthusiasm for joining your team.

My background aligns closely with your core requirements, particularly around {Top_Skill}. In my previous role, I delivered measurable business impact, notably: {Key_Metric}.

Could you kindly share an update on the hiring timeline and whether any further information is needed from my end?

Best regards,
{Candidate_Name}
{Phone} | {Email}`,
    templateEn: `Dear {Company} Hiring Team,

I submitted my application for the {Position} position last week and wanted to reiterate my strong enthusiasm for joining your team.

My background aligns closely with your core requirements, particularly around {Top_Skill}. In my previous role, I delivered measurable business impact, notably: {Key_Metric}.

Could you kindly share an update on the hiring timeline and whether any further information is needed from my end?

Best regards,
{Candidate_Name}
{Phone} | {Email}`,
  },
  {
    id: "sc-2-hiring-manager",
    titleRu: "Scenario 2. Direct Ping to Hiring Manager (LinkedIn)",
    titleEn: "Scenario 2. Direct Ping to Hiring Manager (LinkedIn)",
    badgeRu: "Direct reach out without HR queue",
    badgeEn: "Direct reach out without HR queue",
    subjectRu: "Re: {Position} in your team at {Company}",
    subjectEn: "Re: {Position} in your team at {Company}",
    templateRu: `Hi there,

Reaching out directly as I know how busy engineering leaders are. I noticed the open {Position} role on your team at {Company} and wanted to introduce myself.

I have extensive hands-on expertise in {Top_Skill}. Recently, I achieved: {Key_Metric}. I am confident I can step in immediately and accelerate your team's delivery velocity.

My application is in the system, but I would welcome a brief 5-minute chat to discuss how I can help your team achieve its upcoming milestones.

Best regards,
{Candidate_Name}
{Email}`,
    templateEn: `Hi there,

Reaching out directly as I know how busy engineering leaders are. I noticed the open {Position} role on your team at {Company} and wanted to introduce myself.

I have extensive hands-on expertise in {Top_Skill}. Recently, I achieved: {Key_Metric}. I am confident I can step in immediately and accelerate your team's delivery velocity.

My application is in the system, but I would welcome a brief 5-minute chat to discuss how I can help your team achieve its upcoming milestones.

Best regards,
{Candidate_Name}
{Email}`,
  },
  {
    id: "sc-3-after-tech",
    titleRu: "Scenario 3. Post-Tech Interview Follow-Up",
    titleEn: "Scenario 3. Post-Tech Interview Follow-Up",
    badgeRu: "Solidifying technical strengths",
    badgeEn: "Solidifying technical strengths",
    subjectRu: "Thank you for the technical interview: {Position} at {Company}",
    subjectEn: "Thank you for the technical interview: {Position} at {Company}",
    templateRu: `Dear Interview Team,

Thank you for the insightful technical discussion today regarding architecture scalability at {Company}. The engineering challenges we discussed strongly resonated with my background.

Following up on our conversation about {Top_Skill}: I reflected further on the design constraints and believe the exact pattern we used to achieve {Key_Metric} will directly address your throughput targets.

Looking forward to hearing the feedback and discussing next steps!

Best regards,
{Candidate_Name}
{Phone}`,
    templateEn: `Dear Interview Team,

Thank you for the insightful technical discussion today regarding architecture scalability at {Company}. The engineering challenges we discussed strongly resonated with my background.

Following up on our conversation about {Top_Skill}: I reflected further on the design constraints and believe the exact pattern we used to achieve {Key_Metric} will directly address your throughput targets.

Looking forward to hearing the feedback and discussing next steps!

Best regards,
{Candidate_Name}
{Phone}`,
  },
  {
    id: "sc-4-referral",
    titleRu: "Scenario 4. Employee Referral Request",
    titleEn: "Scenario 4. Employee Referral Request",
    badgeRu: "67% conversion channel",
    badgeEn: "67% conversion channel",
    subjectRu: "Quick question on {Position} at {Company} / Referral",
    subjectEn: "Quick question on {Position} at {Company} / Referral",
    templateRu: `Hi!

Hope you are doing well. I came across your profile and noticed you are at {Company}. I have been following your team's engineering releases and am looking to apply for the {Position} opening.

My background is a direct match: specialized in {Top_Skill}, with proven achievements like: {Key_Metric}.

Would you be open to submitting my profile through your internal employee referral portal? Would truly appreciate the connection, and you'll be eligible for the referral bonus upon hire!

Thanks so much,
{Candidate_Name}`,
    templateEn: `Hi!

Hope you are doing well. I came across your profile and noticed you are at {Company}. I have been following your team's engineering releases and am looking to apply for the {Position} opening.

My background is a direct match: specialized in {Top_Skill}, with proven achievements like: {Key_Metric}.

Would you be open to submitting my profile through your internal employee referral portal? Would truly appreciate the connection, and you'll be eligible for the referral bonus upon hire!

Thanks so much,
{Candidate_Name}`,
  },
  {
    id: "sc-5-counter-offer",
    titleRu: "Scenario 5. Salary Negotiation & Offer Counter",
    titleEn: "Scenario 5. Salary Negotiation & Offer Counter",
    badgeRu: "Grounded in quantified impact",
    badgeEn: "Grounded in quantified impact",
    subjectRu: "Offer details for {Position} at {Company}: follow-up",
    subjectEn: "Offer details for {Position} at {Company}: follow-up",
    templateRu: `Dear {Company} Hiring Team,

Thank you so much for extending the offer for the {Position} role! I am genuinely excited about the company vision and the team's roadmap.

After careful review of the overall package, I would love to discuss the base compensation component. Given my proven track record in {Top_Skill} and measurable accomplishments such as {Key_Metric}, I am prepared to take on immediate senior ownership.

Would there be flexibility to align the base salary closer to market benchmark to finalize our mutual agreement?

I welcome a quick call at your earliest convenience.

Best regards,
{Candidate_Name}`,
    templateEn: `Dear {Company} Hiring Team,

Thank you so much for extending the offer for the {Position} role! I am genuinely excited about the company vision and the team's roadmap.

After careful review of the overall package, I would love to discuss the base compensation component. Given my proven track record in {Top_Skill} and measurable accomplishments such as {Key_Metric}, I am prepared to take on immediate senior ownership.

Would there be flexibility to align the base salary closer to market benchmark to finalize our mutual agreement?

I welcome a quick call at your earliest convenience.

Best regards,
{Candidate_Name}`,
  },
  {
    id: "sc-6-reanimator",
    titleRu: "Scenario 6. Polite Dialogue Reanimator (Post-Screening Silence)",
    titleEn: "Scenario 6. Polite Dialogue Reanimator (Post-Screening Silence)",
    badgeRu: "Reactivating cold applications",
    badgeEn: "Reactivating cold applications",
    subjectRu: "Following up: {Position} discussion at {Company}",
    subjectEn: "Following up: {Position} discussion at {Company}",
    templateRu: `Hi there,

Hope you are having a productive week! Following our screening discussion for the {Position} role at {Company}, I wanted to check in on the team's feedback.

I know how demanding hiring cycles can be. Just wanted to confirm that this role remains my top priority and I am enthusiastic about the opportunity.

Could you let me know if the team has reached a decision on next steps?

Have a wonderful week,
{Candidate_Name}`,
    templateEn: `Hi there,

Hope you are having a productive week! Following our screening discussion for the {Position} role at {Company}, I wanted to check in on the team's feedback.

I know how demanding hiring cycles can be. Just wanted to confirm that this role remains my top priority and I am enthusiastic about the opportunity.

Could you let me know if the team has reached a decision on next steps?

Have a wonderful week,
{Candidate_Name}`,
  },
];

/**
 * Interpolates variables from Job Application into template
 */
export function interpolateFollowUpTemplate(
  template: string,
  variables: {
    company: string;
    position: string;
    topSkill?: string;
    keyMetric?: string;
    candidateName: string;
    phone?: string;
    email?: string;
  }
): string {
  const comp = variables.company || "Company";
  const pos = variables.position || "Specialist";
  const skill = variables.topSkill || "modern technology stack and system design";
  const metric = variables.keyMetric || "reduced API response time by 35% and improved reliability";
  const name = variables.candidateName || "Candidate";
  const phone = variables.phone || "+1 (555) 000-0000";
  const email = variables.email || "candidate@email.com";

  let result = template
    .replace(/\{Company\}/g, comp)
    .replace(/\{Position\}/g, pos)
    .replace(/\{Top_Skill\}/g, skill)
    .replace(/\{Key_Metric\}/g, metric)
    .replace(/\{Candidate_Name\}/g, name)
    .replace(/\{Phone\}/g, phone)
    .replace(/\{Email\}/g, email);

  return cleanAIMarkdownArtifacts(result);
}

/**
 * Generates an .ics Calendar Reminder set for +6 days from applied_at
 */
export function generateIcsCalendarFile(job: {
  company: string;
  position: string;
  applied_at?: string | null;
}): string {
  const baseDate = job.applied_at ? new Date(job.applied_at) : new Date();
  const reminderDate = new Date(baseDate.getTime() + 5 * 24 * 60 * 60 * 1000);
  reminderDate.setHours(11, 0, 0, 0);

  const formatDate = (d: Date) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const startStr = formatDate(reminderDate);
  const endStr = formatDate(new Date(reminderDate.getTime() + 30 * 60 * 1000));
  const nowStr = formatDate(new Date());

  return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//LaunchPad AI PRO//Job Search Follow-Up//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
UID:${Date.now()}@launchpad-app-ashy.vercel.app
DTSTAMP:${nowStr}
DTSTART:${startStr}
DTEND:${endStr}
SUMMARY:Follow-up: ${job.company} (${job.position})
DESCRIPTION:Time to send a polite follow-up to the recruiter at ${job.company}. A polite reminder on day 5-7 puts your application back at the top of the inbox.\\nTemplates: https://launchpad-app-ashy.vercel.app/follow-ups
LOCATION:Online / Email
STATUS:CONFIRMED
BEGIN:VALARM
TRIGGER:-PT15M
ACTION:DISPLAY
DESCRIPTION:Reminder: it is time to send a follow-up to ${job.company}
END:VALARM
END:VEVENT
END:VCALENDAR`;
}

/**
 * Generates direct Google Calendar web URL set for +5 days (Module 5)
 */
export function generateGoogleCalendarUrl(job: {
  company: string;
  position: string;
  applied_at?: string | null;
  messageText?: string;
}): string {
  const baseDate = job.applied_at ? new Date(job.applied_at) : new Date();
  const reminderDate = new Date(baseDate.getTime() + 5 * 24 * 60 * 60 * 1000);
  reminderDate.setHours(11, 0, 0, 0);

  const formatDate = (d: Date) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const startStr = formatDate(reminderDate);
  const endStr = formatDate(new Date(reminderDate.getTime() + 30 * 60 * 1000));

  const title = `Send a follow-up to ${job.company} (${job.position})`;
  const details = job.messageText
    ? `Reminder message:\n\n${job.messageText}\n\nLaunchPad AI: https://launchpad-app-ashy.vercel.app/follow-ups`
    : `It is time to politely follow up on your application for the ${job.position} role at ${job.company}.\nTemplates: https://launchpad-app-ashy.vercel.app/follow-ups`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${startStr}/${endStr}`,
    details: details,
    location: job.company,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
