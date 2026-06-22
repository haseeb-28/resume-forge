import { jsPDF } from "jspdf";

// Generates a polished, single-column, text-based PDF. Layout follows
// ATS-format research for 2026: system sans-serif font, 0.6-0.75in margins,
// 18-22pt name / 12-14pt headers / 10-12pt body, one restrained accent color
// (navy) used only on the name, headers, and divider rules -- all body
// content stays black on white. No tables, columns, icons, or images.
const ACCENT = "#1F3864"; // navy -- safe, professional, ATS-neutral
const INK = "#1A1A1A";
const INK_SOFT = "#4A4A4A";

export function exportResumePDF(resume) {
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  const marginX = 50;
  let y = 54;
  const pageWidth = doc.internal.pageSize.getWidth();
  const maxWidth = pageWidth - marginX * 2;
  const pageHeight = doc.internal.pageSize.getHeight();

  function ensureSpace(lineHeight) {
    if (y + lineHeight > pageHeight - 46) {
      doc.addPage();
      y = 54;
    }
  }

  function text(str, opts = {}) {
    const {
      size = 10.5,
      font = "helvetica",
      style = "normal",
      gap = 13.5,
      color = INK,
      indent = 0,
    } = opts;
    doc.setFont(font, style);
    doc.setFontSize(size);
    doc.setTextColor(color);
    const lines = doc.splitTextToSize(str, maxWidth - indent);
    for (const line of lines) {
      ensureSpace(gap);
      doc.text(line, marginX + indent, y);
      y += gap;
    }
  }

  function divider(color = "#D8D8D8", weight = 0.6) {
    ensureSpace(8);
    doc.setDrawColor(color);
    doc.setLineWidth(weight);
    doc.line(marginX, y, pageWidth - marginX, y);
  }

  function heading(str) {
    ensureSpace(22);
    y += 6;
    text(str.toUpperCase(), { size: 11.5, style: "bold", gap: 4, color: ACCENT });
    y += 7;
    divider(ACCENT, 1.1);
    y += 11;
  }

  function twoCol(left, right, opts = {}) {
    const { leftStyle = "bold", leftSize = 11.5, rightSize = 9.5, gap = 14 } = opts;
    ensureSpace(gap);
    doc.setFont("helvetica", leftStyle);
    doc.setFontSize(leftSize);
    doc.setTextColor(INK);
    doc.text(left, marginX, y);
    if (right) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(rightSize);
      doc.setTextColor(INK_SOFT);
      const rightWidth = doc.getTextWidth(right);
      doc.text(right, pageWidth - marginX - rightWidth, y);
    }
    y += gap;
  }

  const { contact } = resume;

  // Name -- the one large, confident element on the page
  text(contact.fullName || "Your Name", { size: 23, style: "bold", gap: 26, color: INK });

  if (contact.title) {
    text(contact.title.toUpperCase(), { size: 10.5, style: "bold", gap: 15, color: ACCENT });
  }

  const contactBits = [contact.email, contact.phone, contact.location, contact.linkedin, contact.website]
    .filter(Boolean)
    .join("    ·    ");
  if (contactBits) {
    text(contactBits, { size: 9.5, gap: 14, color: INK_SOFT });
  }

  y += 4;
  divider("#BBBBBB", 0.75);
  y += 14;

  if (resume.summary?.trim()) {
    heading("Professional Summary");
    text(resume.summary.trim(), { gap: 13.5 });
    y += 10;
  }

  if (resume.skills?.trim()) {
    heading("Skills");
    text(resume.skills.trim(), { gap: 13.5 });
    y += 10;
  }

  const hasExperience = resume.experience.some((e) => e.role || e.company);
  if (hasExperience) {
    heading("Work Experience");
    resume.experience.forEach((exp, idx) => {
      if (!exp.role && !exp.company) return;
      const dateRange = `${exp.start || ""}${exp.start || exp.end ? " - " : ""}${exp.current ? "Present" : (exp.end || "")}`;
      twoCol(exp.role || "Role", dateRange.trim());
      if (exp.company || exp.location) {
        text([exp.company, exp.location].filter(Boolean).join("   |   "), { size: 10, style: "italic", color: INK_SOFT, gap: 13 });
      }
      y += 2;
      exp.bullets.filter((b) => b.trim()).forEach((b) => {
        text(`•   ${b.trim()}`, { gap: 13, indent: 4 });
      });
      const isLast = idx === resume.experience.length - 1;
      y += isLast ? 4 : 12;
    });
  }

  const hasEducation = resume.education.some((e) => e.degree || e.school);
  if (hasEducation) {
    heading("Education");
    resume.education.forEach((ed, idx) => {
      if (!ed.degree && !ed.school) return;
      const dateRange = `${ed.start || ""}${ed.start || ed.end ? " - " : ""}${ed.end || ""}`;
      twoCol(ed.degree || "Degree", dateRange.trim());
      if (ed.school || ed.location) {
        text([ed.school, ed.location].filter(Boolean).join("   |   "), { size: 10, style: "italic", color: INK_SOFT, gap: 13 });
      }
      if (ed.detail?.trim()) text(ed.detail.trim(), { gap: 13 });
      const isLast = idx === resume.education.length - 1;
      y += isLast ? 4 : 8;
    });
  }

  const hasCerts = resume.certifications.some((c) => c.name);
  if (hasCerts) {
    heading("Certifications");
    resume.certifications.forEach((c) => {
      if (!c.name) return;
      const line = [c.name, c.issuer, c.year].filter(Boolean).join("   |   ");
      text(line, { gap: 13.5 });
    });
    y += 10;
  }

  const hasProjects = resume.projects.some((p) => p.name);
  if (hasProjects) {
    heading("Projects & Achievements");
    resume.projects.forEach((p, idx) => {
      if (!p.name) return;
      twoCol(p.name, "");
      if (p.link) text(p.link, { size: 9.5, color: INK_SOFT, gap: 12 });
      if (p.description?.trim()) text(p.description.trim(), { gap: 13 });
      const isLast = idx === resume.projects.length - 1;
      y += isLast ? 0 : 8;
    });
  }

  const fileName = `${(contact.fullName || "resume").replace(/\s+/g, "_")}_Resume.pdf`;
  doc.save(fileName);
}

// Plaintext export -- the safest possible format for pasting directly into
// an ATS web form field, with zero formatting to be misread.
export function buildPlainText(resume) {
  const { contact } = resume;
  const lines = [];

  lines.push(contact.fullName || "Your Name");
  if (contact.title) lines.push(contact.title);
  lines.push([contact.email, contact.phone, contact.location, contact.linkedin, contact.website].filter(Boolean).join(" | "));
  lines.push("");

  if (resume.summary?.trim()) {
    lines.push("PROFESSIONAL SUMMARY");
    lines.push(resume.summary.trim());
    lines.push("");
  }

  if (resume.skills?.trim()) {
    lines.push("SKILLS");
    lines.push(resume.skills.trim());
    lines.push("");
  }

  if (resume.experience.some((e) => e.role || e.company)) {
    lines.push("WORK EXPERIENCE");
    resume.experience.forEach((exp) => {
      if (!exp.role && !exp.company) return;
      const dateRange = `${exp.start || ""}${exp.start || exp.end ? " - " : ""}${exp.current ? "Present" : (exp.end || "")}`;
      lines.push(`${exp.role || "Role"} - ${exp.company || ""}`.trim());
      const subline = [exp.location, dateRange.trim()].filter(Boolean).join(" | ");
      if (subline.trim()) lines.push(subline);
      exp.bullets.filter((b) => b.trim()).forEach((b) => lines.push(`- ${b.trim()}`));
      lines.push("");
    });
  }

  if (resume.education.some((e) => e.degree || e.school)) {
    lines.push("EDUCATION");
    resume.education.forEach((ed) => {
      if (!ed.degree && !ed.school) return;
      const dateRange = `${ed.start || ""}${ed.start || ed.end ? " - " : ""}${ed.end || ""}`;
      lines.push(`${ed.degree || "Degree"} - ${ed.school || ""}`.trim());
      const subline = [ed.location, dateRange.trim()].filter(Boolean).join(" | ");
      if (subline.trim()) lines.push(subline);
      if (ed.detail?.trim()) lines.push(ed.detail.trim());
      lines.push("");
    });
  }

  if (resume.certifications.some((c) => c.name)) {
    lines.push("CERTIFICATIONS");
    resume.certifications.forEach((c) => {
      if (!c.name) return;
      lines.push([c.name, c.issuer, c.year].filter(Boolean).join(" - "));
    });
    lines.push("");
  }

  if (resume.projects.some((p) => p.name)) {
    lines.push("PROJECTS & ACHIEVEMENTS");
    resume.projects.forEach((p) => {
      if (!p.name) return;
      lines.push(`${p.name}${p.link ? " (" + p.link + ")" : ""}`);
      if (p.description?.trim()) lines.push(p.description.trim());
    });
  }

  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

export function downloadPlainText(resume) {
  const text = buildPlainText(resume);
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${(resume.contact.fullName || "resume").replace(/\s+/g, "_")}_plaintext.txt`;
  a.click();
  URL.revokeObjectURL(url);
}
