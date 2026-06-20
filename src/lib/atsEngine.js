// ATS Analysis Engine
// Rule-based, deterministic, runs entirely client-side (no network call).
// Weighting: Keywords 40, Formatting/Structure 25, Content Quality 20, Section Completeness 15

const WEAK_VERBS = [
  "helped", "worked on", "responsible for", "did", "was involved in",
  "assisted with", "handled", "in charge of", "tasked with",
];

const STRONG_VERB_HINTS = [
  "led", "built", "launched", "designed", "implemented", "delivered",
  "increased", "reduced", "automated", "optimized", "managed", "created",
  "developed", "drove", "owned", "shipped", "architected", "scaled",
  "improved", "streamlined", "negotiated", "analyzed", "coordinated",
];

const STOPWORDS = new Set([
  "the", "and", "a", "an", "to", "of", "in", "for", "on", "with", "is",
  "are", "as", "at", "by", "be", "this", "that", "or", "from", "will",
  "we", "you", "your", "our", "their", "they", "it", "its", "into",
  "across", "etc", "including", "such", "via", "per", "ability", "must",
  "have", "has", "all", "more", "other", "than", "but", "not", "can",
  "who", "what", "when", "where", "which", "looking", "plus", "strong",
  "experience", "skills", "role", "team", "work", "working", "job",
  "years", "year", "you'll", "we're", "able", "need", "needed",
]);

function tokenize(text) {
  return (text || "")
    .toLowerCase()
    .replace(/[^a-z0-9+./#\s-]/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/^[./-]+|[./-]+$/g, "")) // strip leading/trailing punctuation, keep internal (e.g. "a/b", "node.js")
    .filter(Boolean);
}

function extractKeywords(jobText, max = 35) {
  const tokens = tokenize(jobText);
  const freq = new Map();

  // unigrams
  for (const t of tokens) {
    if (t.length < 3 || STOPWORDS.has(t)) continue;
    freq.set(t, (freq.get(t) || 0) + 1);
  }
  // bigrams (catches things like "project management", "machine learning")
  for (let i = 0; i < tokens.length - 1; i++) {
    const a = tokens[i], b = tokens[i + 1];
    if (a.length < 3 || b.length < 3 || STOPWORDS.has(a) || STOPWORDS.has(b)) continue;
    const bigram = `${a} ${b}`;
    freq.set(bigram, (freq.get(bigram) || 0) + 1.5); // bigrams weighted slightly higher
  }

  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, max)
    .map(([word]) => word);
}

function resumeFullText(resume) {
  const parts = [
    resume.contact.title,
    resume.summary,
    resume.skills,
    ...resume.experience.flatMap((e) => [e.role, e.company, ...e.bullets]),
    ...resume.education.map((e) => `${e.degree} ${e.school} ${e.detail}`),
    ...resume.certifications.map((c) => `${c.name} ${c.issuer}`),
    ...resume.projects.map((p) => `${p.name} ${p.description}`),
  ];
  return parts.filter(Boolean).join(" \n ");
}

function scoreKeywords(resume, jobText) {
  if (!jobText || !jobText.trim()) {
    return { score: null, matched: [], missing: [], totalKeywords: 0 };
  }
  const keywords = extractKeywords(jobText);
  const fullText = resumeFullText(resume).toLowerCase();

  const matched = [];
  const missing = [];
  for (const kw of keywords) {
    if (fullText.includes(kw)) matched.push(kw);
    else missing.push(kw);
  }
  const ratio = keywords.length ? matched.length / keywords.length : 0;
  return {
    score: Math.round(ratio * 100),
    matched,
    missing,
    totalKeywords: keywords.length,
  };
}

function scoreFormatting(resume) {
  const issues = [];
  let score = 100;

  const { contact } = resume;
  if (!contact.email) { issues.push({ id: "email", text: "Add an email address — ATS systems reject resumes with no contact email.", severity: "fail" }); score -= 20; }
  if (!contact.phone) { issues.push({ id: "phone", text: "Add a phone number in your contact section.", severity: "warn" }); score -= 8; }
  if (!contact.fullName) { issues.push({ id: "name", text: "Add your full name — this is the first thing an ATS parses.", severity: "fail" }); score -= 20; }

  const emailLike = /\S+@\S+\.\S+/;
  if (contact.email && !emailLike.test(contact.email)) {
    issues.push({ id: "email-format", text: "Your email doesn't look valid — double check the format.", severity: "warn" });
    score -= 8;
  }

  if (resume.summary && resume.summary.length > 700) {
    issues.push({ id: "summary-long", text: "Your summary is long. Keep it to 3–4 sentences so parsers and recruiters don't skim past it.", severity: "warn" });
    score -= 5;
  }

  const hasAnyBullets = resume.experience.some((e) => e.bullets.some((b) => b.trim()));
  if (!hasAnyBullets) {
    issues.push({ id: "no-bullets", text: "Add bullet points under your experience — ATS parsers and recruiters both expect scannable bullets, not paragraphs.", severity: "fail" });
    score -= 15;
  }

  // overly long single bullets read as paragraphs, not achievements
  const longBullets = resume.experience.flatMap((e) => e.bullets).filter((b) => b.trim().split(/\s+/).length > 40);
  if (longBullets.length > 0) {
    issues.push({ id: "long-bullets", text: `${longBullets.length} bullet point(s) are too long (40+ words). Split into two punchy bullets each.`, severity: "warn" });
    score -= 5;
  }

  return { score: Math.max(0, Math.round(score)), issues };
}

function scoreContentQuality(resume) {
  const issues = [];
  let score = 100;

  const allBullets = resume.experience.flatMap((e) => e.bullets).filter(Boolean);
  const weakBulletCount = allBullets.filter((b) =>
    WEAK_VERBS.some((w) => b.toLowerCase().trim().startsWith(w))
  ).length;

  if (weakBulletCount > 0) {
    issues.push({
      id: "weak-verbs",
      text: `${weakBulletCount} bullet(s) start with a weak phrase like "helped" or "responsible for". Lead with a strong action verb instead.`,
      severity: "warn",
    });
    score -= Math.min(25, weakBulletCount * 8);
  }

  const hasNumbers = allBullets.filter((b) => /\d/.test(b)).length;
  const numberRatio = allBullets.length ? hasNumbers / allBullets.length : 0;
  if (allBullets.length > 0 && numberRatio < 0.3) {
    issues.push({
      id: "no-metrics",
      text: "Most of your bullets have no numbers. Add metrics (%, $, time saved, team size) — quantified results are what gets shortlisted.",
      severity: "warn",
    });
    score -= 15;
  }

  if (!resume.summary || resume.summary.trim().length < 40) {
    issues.push({
      id: "thin-summary",
      text: "Your summary is too short or missing. Write 2–3 sentences stating your role, years of experience, and your biggest strength.",
      severity: "warn",
    });
    score -= 10;
  }

  if (!resume.skills || resume.skills.split(",").filter((s) => s.trim()).length < 5) {
    issues.push({
      id: "thin-skills",
      text: "List at least 5–8 skills. ATS keyword matching relies heavily on this section.",
      severity: "warn",
    });
    score -= 10;
  }

  return { score: Math.max(0, Math.round(score)), issues, weakBulletCount };
}

function scoreCompleteness(resume) {
  const issues = [];
  let score = 100;
  const checks = [
    { ok: !!resume.contact.fullName, label: "Full name", pts: 10 },
    { ok: !!resume.contact.email, label: "Email", pts: 10 },
    { ok: !!resume.summary?.trim(), label: "Summary", pts: 15 },
    { ok: resume.experience.some((e) => e.role || e.company), label: "Experience", pts: 25 },
    { ok: !!resume.skills?.trim(), label: "Skills", pts: 20 },
    { ok: resume.education.some((e) => e.degree || e.school), label: "Education", pts: 20 },
  ];
  for (const c of checks) {
    if (!c.ok) {
      issues.push({ id: `missing-${c.label.toLowerCase()}`, text: `Missing section: ${c.label}.`, severity: "fail" });
      score -= c.pts;
    }
  }
  return { score: Math.max(0, Math.round(score)), issues, checks };
}

export function analyzeResume(resume, jobText) {
  const keywordResult = scoreKeywords(resume, jobText);
  const formatting = scoreFormatting(resume);
  const content = scoreContentQuality(resume);
  const completeness = scoreCompleteness(resume);

  const hasJob = keywordResult.score !== null;

  // Weighting shifts depending on whether a job description was provided.
  // With JD: Keywords 40 / Formatting 25 / Content 20 / Completeness 15
  // Without JD: Formatting 35 / Content 35 / Completeness 30 (keywords excluded)
  let overall;
  if (hasJob) {
    overall =
      keywordResult.score * 0.4 +
      formatting.score * 0.25 +
      content.score * 0.2 +
      completeness.score * 0.15;
  } else {
    overall = formatting.score * 0.35 + content.score * 0.35 + completeness.score * 0.3;
  }

  const allIssues = [
    ...completeness.issues,
    ...formatting.issues,
    ...content.issues,
  ];

  const severityRank = { fail: 0, warn: 1, info: 2 };
  allIssues.sort((a, b) => severityRank[a.severity] - severityRank[b.severity]);

  return {
    overall: Math.round(overall),
    hasJob,
    keywords: keywordResult,
    formatting,
    content,
    completeness,
    issues: allIssues,
  };
}

export function bandForScore(score) {
  if (score >= 80) return { label: "Strong", color: "pass" };
  if (score >= 55) return { label: "Needs work", color: "warn" };
  return { label: "Weak", color: "fail" };
}

export { STRONG_VERB_HINTS, WEAK_VERBS };
