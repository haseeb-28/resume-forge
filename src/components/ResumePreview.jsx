export default function ResumePreview({ resume }) {
  const { contact } = resume;
  const contactBits = [contact.email, contact.phone, contact.location, contact.linkedin, contact.website].filter(Boolean);

  const hasExperience = resume.experience.some((e) => e.role || e.company);
  const hasEducation = resume.education.some((e) => e.degree || e.school);
  const hasCerts = resume.certifications.some((c) => c.name);
  const hasProjects = resume.projects.some((p) => p.name);

  return (
    <div id="resume-preview" className="bg-white shadow-sm border border-paper-line p-9 font-body text-ink" style={{ minHeight: 600 }}>
      <h1 className="font-display text-[26px] font-semibold leading-tight">
        {contact.fullName || <span className="text-ink-soft/40">Your Name</span>}
      </h1>
      {contact.title && <p className="text-[14px] text-ink-soft mt-0.5">{contact.title}</p>}
      {contactBits.length > 0 && (
        <p className="text-[12px] text-ink-soft mt-1.5">{contactBits.join("  ·  ")}</p>
      )}

      {resume.summary?.trim() && (
        <div className="mt-5">
          <h2 className="text-[11px] font-bold tracking-widest uppercase text-brown border-b border-paper-line pb-1 mb-2">Summary</h2>
          <p className="text-[13.5px] leading-relaxed whitespace-pre-wrap">{resume.summary}</p>
        </div>
      )}

      {hasExperience && (
        <div className="mt-5">
          <h2 className="text-[11px] font-bold tracking-widest uppercase text-brown border-b border-paper-line pb-1 mb-2">Experience</h2>
          {resume.experience.map((exp) => {
            if (!exp.role && !exp.company) return null;
            const dateRange = `${exp.start || ""}${exp.start || exp.end || exp.current ? " – " : ""}${exp.current ? "Present" : exp.end || ""}`;
            return (
              <div key={exp.id} className="mb-3.5">
                <div className="flex justify-between items-baseline">
                  <span className="font-semibold text-[14px]">
                    {exp.role || "Role"}
                    {exp.company && <span className="font-normal"> — {exp.company}</span>}
                  </span>
                  <span className="text-[11.5px] text-ink-soft font-mono whitespace-nowrap ml-3">{dateRange.trim()}</span>
                </div>
                {exp.location && <p className="text-[11.5px] text-ink-soft">{exp.location}</p>}
                <ul className="mt-1 space-y-0.5">
                  {exp.bullets.filter((b) => b.trim()).map((b, i) => (
                    <li key={i} className="text-[13.5px] leading-relaxed pl-4 relative">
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

      {resume.skills?.trim() && (
        <div className="mt-5">
          <h2 className="text-[11px] font-bold tracking-widest uppercase text-brown border-b border-paper-line pb-1 mb-2">Skills</h2>
          <p className="text-[13.5px] leading-relaxed">{resume.skills}</p>
        </div>
      )}

      {hasEducation && (
        <div className="mt-5">
          <h2 className="text-[11px] font-bold tracking-widest uppercase text-brown border-b border-paper-line pb-1 mb-2">Education</h2>
          {resume.education.map((ed) => {
            if (!ed.degree && !ed.school) return null;
            const dateRange = `${ed.start || ""}${ed.start || ed.end ? " – " : ""}${ed.end || ""}`;
            return (
              <div key={ed.id} className="mb-2.5">
                <div className="flex justify-between items-baseline">
                  <span className="font-semibold text-[14px]">
                    {ed.degree || "Degree"}
                    {ed.school && <span className="font-normal"> — {ed.school}</span>}
                  </span>
                  <span className="text-[11.5px] text-ink-soft font-mono whitespace-nowrap ml-3">{dateRange.trim()}</span>
                </div>
                {ed.detail && <p className="text-[13px] text-ink-soft">{ed.detail}</p>}
              </div>
            );
          })}
        </div>
      )}

      {hasCerts && (
        <div className="mt-5">
          <h2 className="text-[11px] font-bold tracking-widest uppercase text-brown border-b border-paper-line pb-1 mb-2">Certifications</h2>
          {resume.certifications.map((c) => c.name && (
            <p key={c.id} className="text-[13.5px] leading-relaxed">
              {[c.name, c.issuer, c.year].filter(Boolean).join("  —  ")}
            </p>
          ))}
        </div>
      )}

      {hasProjects && (
        <div className="mt-5">
          <h2 className="text-[11px] font-bold tracking-widest uppercase text-brown border-b border-paper-line pb-1 mb-2">Projects</h2>
          {resume.projects.map((p) => p.name && (
            <div key={p.id} className="mb-2">
              <span className="font-semibold text-[13.5px]">{p.name}</span>
              {p.description && <p className="text-[13px] text-ink-soft leading-relaxed">{p.description}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
