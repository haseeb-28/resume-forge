// Resume preview -- renders using the same ATS-safe layout rules as the
// PDF/plaintext export: single column, standard section order (Contact,
// Summary, Skills, Experience, Education, Certifications, Projects),
// plain bold uppercase headers, and a system sans-serif font (Arial),
// which parses reliably across Workday, Greenhouse, Lever, iCIMS, and Taleo.

function SectionHeading({ children }) {
  return (
    <h2 className="text-[12px] font-bold tracking-[0.08em] uppercase text-[#1a1a1a] border-b-[1.5px] border-[#1a1a1a] pb-1 mb-2">
      {children}
    </h2>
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
      className="bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)] border border-paper-line rounded-xl p-7 sm:p-9 text-[#1a1a1a]"
      style={{ minHeight: 600, fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      <h1 className="text-[24px] font-bold leading-tight tracking-tight">
        {contact.fullName || <span className="text-[#1a1a1a]/30">Your Name</span>}
      </h1>
      {contact.title && <p className="text-[13.5px] mt-0.5">{contact.title}</p>}
      {contactBits.length > 0 && (
        <p className="text-[12px] mt-1.5">{contactBits.join("   |   ")}</p>
      )}

      {resume.summary?.trim() && (
        <div className="mt-5">
          <SectionHeading>Professional Summary</SectionHeading>
          <p className="text-[13px] leading-relaxed whitespace-pre-wrap">{resume.summary}</p>
        </div>
      )}

      {hasSkills && (
        <div className="mt-5">
          <SectionHeading>Skills</SectionHeading>
          <p className="text-[13px] leading-relaxed">{resume.skills}</p>
        </div>
      )}

      {hasExperience && (
        <div className="mt-5">
          <SectionHeading>Work Experience</SectionHeading>
          {resume.experience.map((exp) => {
            if (!exp.role && !exp.company) return null;
            const dateRange = `${exp.start || ""}${exp.start || exp.end || exp.current ? " - " : ""}${exp.current ? "Present" : exp.end || ""}`;
            return (
              <div key={exp.id} className="mb-3.5">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-[13.5px]">
                    {exp.role || "Role"}
                    {exp.company && <span className="font-normal"> - {exp.company}</span>}
                  </span>
                  <span className="text-[12px] whitespace-nowrap ml-3">{dateRange.trim()}</span>
                </div>
                {exp.location && <p className="text-[12px]">{exp.location}</p>}
                <ul className="mt-1 space-y-0.5">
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
        <div className="mt-5">
          <SectionHeading>Education</SectionHeading>
          {resume.education.map((ed) => {
            if (!ed.degree && !ed.school) return null;
            const dateRange = `${ed.start || ""}${ed.start || ed.end ? " - " : ""}${ed.end || ""}`;
            return (
              <div key={ed.id} className="mb-2.5">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-[13.5px]">
                    {ed.degree || "Degree"}
                    {ed.school && <span className="font-normal"> - {ed.school}</span>}
                  </span>
                  <span className="text-[12px] whitespace-nowrap ml-3">{dateRange.trim()}</span>
                </div>
                {ed.detail && <p className="text-[12.5px]">{ed.detail}</p>}
              </div>
            );
          })}
        </div>
      )}

      {hasCerts && (
        <div className="mt-5">
          <SectionHeading>Certifications</SectionHeading>
          {resume.certifications.map((c) => c.name && (
            <p key={c.id} className="text-[13px] leading-relaxed">
              {[c.name, c.issuer, c.year].filter(Boolean).join("  -  ")}
            </p>
          ))}
        </div>
      )}

      {hasProjects && (
        <div className="mt-5">
          <SectionHeading>Projects &amp; Achievements</SectionHeading>
          {resume.projects.map((p) => p.name && (
            <div key={p.id} className="mb-2">
              <span className="font-bold text-[13px]">{p.name}</span>
              {p.description && <p className="text-[12.5px] leading-relaxed">{p.description}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
