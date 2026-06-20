import { jsPDF } from "jspdf";

// Generates a clean, single-column, text-based PDF (no tables/columns/images)
// which is the safest layout for ATS parsers to read correctly.
export function exportResumePDF(resume) {
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  const marginX = 54;
  let y = 56;
  const pageWidth = doc.internal.pageSize.getWidth();
  const maxWidth = pageWidth - marginX * 2;
  const pageHeight = doc.internal.pageSize.getHeight();

  function ensureSpace(lineHeight) {
    if (y + lineHeight > pageHeight - 50) {
      doc.addPage();
      y = 56;
    }
  }

  function text(str, opts = {}) {
    const {
      size = 10.5,
      font = "helvetica",
      style = "normal",
      gap = 14,
      color = "#1A1A1A",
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

  function divider() {
    ensureSpace(10);
    doc.setDrawColor("#999999");
    doc.setLineWidth(0.5);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 12;
  }

  function heading(str) {
    ensureSpace(20);
    y += 4;
    text(str.toUpperCase(), { size: 11, style: "bold", gap: 14, color: "#1A1A1A" });
    y += 1;
    divider();
  }

  const { contact } = resume;

  // Name
  text(contact.fullName || "Your Name", { size: 20, style: "bold", gap: 24 });

  // Title
  if (contact.title) {
    text(contact.title, { size: 11.5, style: "normal", gap: 16, color: "#444444" });
  }

  // Contact line
  const contactBits = [contact.email, contact.phone, contact.location, contact.linkedin, contact.website]
    .filter(Boolean)
    .join("   |   ");
  if (contactBits) {
    text(contactBits, { size: 9.5, gap: 16, color: "#444444" });
  }
  y += 6;

  if (resume.summary?.trim()) {
    heading("Professional Summary");
    text(resume.summary.trim(), { gap: 13.5 });
    y += 4;
  }

  if (resume.skills?.trim()) {
    heading("Skills");
    text(resume.skills.trim(), { gap: 13.5 });
    y += 4;
  }

  const hasExperience = resume.experience.some((e) => e.role || e.company);
  if (hasExperience) {
    heading("Work Experience");
    resume.experience.forEach((exp) => {
      if (!exp.role && !exp.company) return;
      const dateRange = `${exp.start || ""}${exp.start || exp.end ? " - " : ""}${exp.current ? "Present" : (exp.end || "")}`;
      text(`${exp.role || "Role"}${exp.company ? " - " + exp.company : ""}`, { style: "bold", size: 11, gap: 14 });
      const subline = [exp.location, dateRange.trim()].filter(Boolean).join("   ");
      if (subline.trim()) {
        text(subline, { size: 9.5, color: "#555555", gap: 13 });
      }
      exp.bullets.filter((b) => b.trim()).forEach((b) => {
        text(`•  ${b.trim()}`, { gap: 13, indent: 4 });
      });
      y += 6;
    });
  }

  const hasEducation = resume.education.some((e) => e.degree || e.school);
  if (hasEducation) {
    heading("Education");
    resume.education.forEach((ed) => {
      if (!ed.degree && !ed.school) return;
      const dateRange = `${ed.start || ""}${ed.start || ed.end ? " - " : ""}${ed.end || ""}`;
      text(`${ed.degree || "Degree"}${ed.school ? " - " + ed.school : ""}`, { style: "bold", size: 11, gap: 14 });
      const subline = [ed.location, dateRange.trim()].filter(Boolean).join("   ");
      if (subline.trim()) text(subline, { size: 9.5, color: "#555555", gap: 13 });
      if (ed.detail?.trim()) text(ed.detail.trim(), { gap: 13 });
      y += 4;
    });
  }

  const hasCerts = resume.certifications.some((c) => c.name);
  if (hasCerts) {
    heading("Certifications");
    resume.certifications.forEach((c) => {
      if (!c.name) return;
      const line = [c.name, c.issuer, c.year].filter(Boolean).join("  -  ");
      text(line, { gap: 13.5 });
    });
    y += 4;
  }

  const hasProjects = resume.projects.some((p) => p.name);
  if (hasProjects) {
    heading("Projects & Achievements");
    resume.projects.forEach((p) => {
      if (!p.name) return;
      text(`${p.name}${p.link ? "  (" + p.link + ")" : ""}`, { style: "bold", size: 10.5, gap: 14 });
      if (p.description?.trim()) text(p.description.trim(), { gap: 13 });
      y += 4;
    });
  }

  const fileName = `${(contact.fullName || "resume").replace(/\s+/g, "_")}_Resume.pdf`;
  doc.save(fileName);
}

// Plaintext export — the safest possible format for pasting directly into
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
