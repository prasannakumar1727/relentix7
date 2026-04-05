import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { resume, role, exp, jd, plan, txnId } = await req.json();
  const isPro = plan === "pro";
  const apiKey = process.env.ANTHROPIC_API_KEY;

  const prompt = `You are an expert resume writer and career coach for Indian job seekers. The user paid for a full career kit. Generate everything with professional quality.

Return ONLY valid JSON (no markdown, no backticks):
{
  "optimizedResume": "<Complete ATS-optimized resume. Structure: Name + Contact, Professional Summary with 2-3 metrics, Experience with 3-5 bullets each starting with strong action verb and containing at least one metric, Skills section categorized, Education, Projects. Make it genuinely excellent.>",
  "coverLetter1": "<Professional cover letter. 3 paragraphs: hook with specific achievement, connect skills to company need, confident close. 220-280 words. No clichés.>",
  ${isPro ? `"coverLetter2": "<Story-driven cover letter. Open with a brief compelling challenge you solved, connect to the role. 220-280 words.>",
  "coverLetter3": "<Concise power cover letter. 3 punchy paragraphs, under 200 words. Direct, confident, zero fluff.>",
  "linkedinHeadline": "<LinkedIn headline under 200 chars. Format: Role | Skill1 · Skill2 | Value proposition | Open to Opportunities>",
  "linkedinSummary": "<Full LinkedIn About section. 3-4 paragraphs, first person. Para 1: who you are + biggest impact. Para 2: core skills and tools. Para 3: a recent achievement with metric. Para 4: what you are looking for.>",
  "coldDMs": [
    "<DM to a hiring manager. Reference their company specifically. 60-75 words. End with a clear question.>",
    "<DM to a recruiter. Express interest, mention 2 specific skills, ask for referral or call.>",
    "<Post-application follow-up. Send 5 days after applying. Graceful, adds value, memorable.>",
    "<Post-rejection follow-up. Stay top of mind, request feedback, leave door open professionally.>",
    "<Warm intro request to mutual LinkedIn connection. Clear, respectful, easy to say yes to.>"
  ],
  "interviewQA": [
    {"q": "Tell me about yourself", "a": "<Personalized 90-second answer using their background. Present-past-future structure.>"},
    {"q": "Why do you want this role?", "a": "<Specific answer tied to their experience and the role requirements.>"},
    {"q": "What is your biggest professional achievement?", "a": "<STAR format answer. Situation, Task, Action, Result with metric.>"},
    {"q": "Where do you see yourself in 5 years?", "a": "<Ambitious but realistic. Tied to growth in this role.>"},
    {"q": "What is your biggest weakness?", "a": "<Genuine weakness + concrete steps already taken to improve it.>"},
    {"q": "Tell me about a conflict you handled at work", "a": "<STAR answer showing maturity and resolution.>"},
    {"q": "Why should we hire you over other candidates?", "a": "<3 specific differentiators based on their actual profile.>"},
    {"q": "Describe a time you failed", "a": "<Honest STAR answer showing reflection and growth.>"},
    {"q": "How do you handle working under pressure?", "a": "<Specific example from their experience with outcome.>"},
    {"q": "What motivates you?", "a": "<Genuine, intrinsic motivation tied to the work itself.>"},
    {"q": "How do you prioritize when you have multiple deadlines?", "a": "<Framework they use, with example from their background.>"},
    {"q": "Tell me about a project you are most proud of", "a": "<Specific project with their tech stack and measurable impact.>"},
    {"q": "How do you stay updated in your field?", "a": "<Specific resources, communities, habits — not generic.>"},
    {"q": "Describe your leadership or ownership style", "a": "<Style + a concrete example from their experience.>"},
    {"q": "What are your salary expectations?", "a": "<Confident range-based answer appropriate for Indian market and their level.>"},
    {"q": "Do you prefer working alone or in a team?", "a": "<Balanced answer with evidence for both.>"},
    {"q": "Tell me about a time you had to learn something quickly", "a": "<STAR with their actual tech or domain.>"},
    {"q": "How do you handle feedback or criticism?", "a": "<Growth mindset example from their experience.>"},
    {"q": "What do you know about our company?", "a": "<Template they can customize: recent news + product + why it excites them.>"},
    {"q": "Do you have any questions for us?", "a": "<3 smart questions to ask: team culture, success metrics, growth path.>"}
  ],` : `"interviewQA": [
    {"q": "Tell me about yourself", "a": "<Personalized 90-second answer using their background.>"},
    {"q": "Why do you want this role?", "a": "<Specific answer tied to their experience.>"},
    {"q": "What is your biggest professional achievement?", "a": "<STAR format with metric.>"},
    {"q": "Where do you see yourself in 5 years?", "a": "<Ambitious but realistic.>"},
    {"q": "What is your biggest weakness?", "a": "<Genuine weakness + improvement steps.>"},
    {"q": "Why should we hire you?", "a": "<3 specific differentiators.>"},
    {"q": "Describe a time you failed", "a": "<Honest STAR answer.>"},
    {"q": "How do you handle pressure?", "a": "<Specific example with outcome.>"},
    {"q": "What are your salary expectations?", "a": "<Confident range for Indian market.>"},
    {"q": "Do you have any questions for us?", "a": "<3 smart questions to ask.>"}
  ],`}
  "keywordsAdded": ["<keyword1>", "<keyword2>", "<keyword3>", "<keyword4>", "<keyword5>", "<keyword6>", "<keyword7>", "<keyword8>"]
}

Resume: ${resume || "No resume provided"}
Target Role: ${role || "Software Engineer"}
Experience Level: ${exp || "Mid-level"}
${jd ? `Job Description: ${jd}` : ""}
Transaction ID: ${txnId}

Make the resume rewrite GENUINELY EXCELLENT. Use strong action verbs (Spearheaded, Architected, Engineered, Drove, Scaled), quantify everything (%, ₹, numbers, team sizes), tailor to Indian job market. Return only valid JSON.`;

  if (!apiKey || apiKey === "your_anthropic_api_key_here") {
    return NextResponse.json({
      optimizedResume: `[DEMO MODE — Add ANTHROPIC_API_KEY in Vercel Environment Variables to enable AI generation]\n\nYour transaction ID ${txnId} has been noted.\nWhatsApp +91 8778421719 for manual delivery within 30 minutes.`,
      coverLetter1: `[DEMO MODE — Add ANTHROPIC_API_KEY to enable AI generation]\n\nContact +91 8778421719 with Transaction ID: ${txnId}`,
      keywordsAdded: ["demo mode", "add api key", "to enable", "ai generation"],
    });
  }

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4000,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await res.json();
    const text = data.content?.[0]?.text?.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(text);
    return NextResponse.json(parsed);
  } catch {
    return NextResponse.json({
      optimizedResume: `Generation error. Your transaction ID (${txnId}) has been noted.\n\nPlease WhatsApp +91 8778421719 with:\n1. Transaction ID: ${txnId}\n2. Your resume text\n3. Target role\n\nFull kit will be delivered within 30 minutes.`,
      coverLetter1: `Please contact +91 8778421719 via WhatsApp with Transaction ID: ${txnId}`,
    });
  }
}
