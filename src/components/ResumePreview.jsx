// Resume preview -- mirrors the PDF export exactly: single column, standard
// section order (Contact, Summary, Skills, Experience, Education,
// Certifications, Projects), a system sans-serif font (Arial), and one
// restrained navy accent on the name, headers, and dividers. Body text
// stays black on white -- the design researched to parse reliably across
// Workday, Greenhouse, Lever, iCIMS, and Taleo while still looking
// considered rather than bare.

const ACCENT = "#1F3864";

function SectionHeading({ children }) {
  return (
    <h2
      className="text-[11.5px] font-bold tracking-[0.09em] uppercase pb-1.5 mb-3"
      style={{ color: ACCENT, borderBottom: `1.5px solid ${ACCENT}` }}
    >
      {children}
    </h2>
  );
}

function DateRow({ left, right }) {
  return (
    <div className="flex justify-between items-baseline gap-3">
      <span className="font-bold text-[13.5px] text-[#1a1a1a]">{left}</span>
      {right && <span className="text-[11.5px] text-[#4a4a4a] whitespace-nowrap">{right}</span>}
    </div>
  );
}

export default function ResumePreview({ resume }) {
  const { contact } = resume;
  const contactBits = [contact.email, contact.phone, contact.location, contact.linkedin, contact.website].filter(Boolean);

  const hasExperience = resume.experience.some((e) => e.role || e.company);
  const hasEducation = resume.education.some((e) => e.degree || e.school);
  const hasCerts = resume.certifications.some((c) => c.name);
  const hasProjects = resume.projects.some((p) => p.name);
  const hasSkills = resume.skills?.trim();

  return (
    <div
      id="resume-preview"
      className="bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-paper-line rounded-xl p-8 sm:p-10 text-[#1a1a1a]"
      style={{ minHeight: 600, fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      <h1 className="text-[27px] font-bold leading-tight tracking-tight">
        {contact.fullName || <span className="text-[#1a1a1a]/30">Your Name</span>}
      </h1>
      {contact.title && (
        <p className="text-[12px] font-bold uppercase tracking-wide mt-1" style={{ color: ACCENT }}>
          {contact.title}
        </p>
      )}
      {contactBits.length > 0 && (
        <p className="text-[12px] text-[#4a4a4a] mt-2">{contactBits.join("   ·   ")}</p>
      )}

      <div className="mt-3.5 mb-5 border-b border-[#bbbbbb]" />

      {resume.summary?.trim() && (
        <div className="mb-5">
          <SectionHeading>Professional Summary</SectionHeading>
          <p className="text-[13px] leading-relaxed whitespace-pre-wrap">{resume.summary}</p>
        </div>
      )}

      {hasSkills && (
        <div className="mb-5">
          <SectionHeading>Skills</SectionHeading>
          <p className="text-[13px] leading-relaxed">{resume.skills}</p>
        </div>
      )}

      {hasExperience && (
        <div className="mb-5">
          <SectionHeading>Work Experience</SectionHeading>
          {resume.experience.map((exp) => {
            if (!exp.role && !exp.company) return null;
            const dateRange = `${exp.start || ""}${exp.start || exp.end || exp.current ? " - " : ""}${exp.current ? "Present" : exp.end || ""}`;
            return (
              <div key={exp.id} className="mb-4">
                <DateRow left={exp.role || "Role"} right={dateRange.trim()} />
                {(exp.company || exp.location) && (
                  <p className="text-[12px] italic text-[#4a4a4a] mt-0.5">
                    {[exp.company, exp.location].filter(Boolean).join("   |   ")}
                  </p>
                )}
                <ul className="mt-1.5 space-y-1">
                  {exp.bullets.filter((b) => b.trim()).map((b, i) => (
                    <li key={i} className="text-[13px] leading-relaxed pl-4 relative">
                      <span className="absolute left-0">•</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}

      {hasEducation && (
        <div className="mb-5">
          <SectionHeading>Education</SectionHeading>
          {resume.education.map((ed) => {
            if (!ed.degree && !ed.school) return null;
            const dateRange = `${ed.start || ""}${ed.start || ed.end ? " - " : ""}${ed.end || ""}`;
            return (
              <div key={ed.id} className="mb-3">
                <DateRow left={ed.degree || "Degree"} right={dateRange.trim()} />
                {(ed.school || ed.location) && (
                  <p className="text-[12px] italic text-[#4a4a4a] mt-0.5">
                    {[ed.school, ed.location].filter(Boolean).join("   |   ")}
                  </p>
                )}
                {ed.detail && <p className="text-[12.5px] mt-0.5">{ed.detail}</p>}
              </div>
            );
          })}
        </div>
      )}

      {hasCerts && (
        <div className="mb-5">
          <SectionHeading>Certifications</SectionHeading>
          {resume.certifications.map((c) => c.name && (
            <p key={c.id} className="text-[13px] leading-relaxed">
              {[c.name, c.issuer, c.year].filter(Boolean).join("   |   ")}
            </p>
          ))}
        </div>
      )}

      {hasProjects && (
        <div className="mb-5">
          <SectionHeading>Projects &amp; Achievements</SectionHeading>
          {resume.projects.map((p) => p.name && (
            <div key={p.id} className="mb-2.5">
              <span className="font-bold text-[13px]">{p.name}</span>
              {p.link && <p className="text-[11.5px] text-[#4a4a4a]">{p.link}</p>}
              {p.description && <p className="text-[12.5px] leading-relaxed mt-0.5">{p.description}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
