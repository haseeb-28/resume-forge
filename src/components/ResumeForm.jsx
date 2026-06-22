import { emptyExperience, emptyEducation, emptyCertification, emptyProject } from "../lib/defaultResume";

function RemoveIconButton({ onClick, label = "Remove" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-ink-soft hover:bg-fail-bg hover:text-fail transition-colors"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </button>
  );
}

function Field({ label, children, hint }) {
  return (
    <label className="block mb-3.5">
      <span className="block text-[11.5px] font-semibold tracking-wide text-ink-soft uppercase mb-1.5">{label}</span>
      {children}
      {hint && <span className="block text-[11.5px] text-brown mt-1 leading-snug">{hint}</span>}
    </label>
  );
}

const inputClass =
  "w-full bg-white border border-paper-line rounded-lg px-3.5 py-2.5 text-[14.5px] text-ink placeholder:text-ink-soft/45 focus:border-pass focus:ring-2 focus:ring-pass/15 focus:outline-none transition-all";

function Section({ title, step, children, action }) {
  return (
    <section className="mb-9">
      <div className="flex items-baseline justify-between mb-4 pb-2.5 border-b border-paper-line">
        <h2 className="font-display text-[18px] sm:text-[19px] text-ink flex items-baseline gap-2.5">
          <span className="font-mono text-[11px] text-white bg-brown/80 rounded-full px-2 py-0.5">{step}</span>
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export default function ResumeForm({ resume, setResume }) {
  function updateContact(field, value) {
    setResume((r) => ({ ...r, contact: { ...r.contact, [field]: value } }));
  }

  function updateExperience(id, field, value) {
    setResume((r) => ({
      ...r,
      experience: r.experience.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    }));
  }

  function updateBullet(expId, index, value) {
    setResume((r) => ({
      ...r,
      experience: r.experience.map((e) =>
        e.id === expId ? { ...e, bullets: e.bullets.map((b, i) => (i === index ? value : b)) } : e
      ),
    }));
  }

  function addBullet(expId) {
    setResume((r) => ({
      ...r,
      experience: r.experience.map((e) => (e.id === expId ? { ...e, bullets: [...e.bullets, ""] } : e)),
    }));
  }

  function removeBullet(expId, index) {
    setResume((r) => ({
      ...r,
      experience: r.experience.map((e) =>
        e.id === expId ? { ...e, bullets: e.bullets.filter((_, i) => i !== index) } : e
      ),
    }));
  }

  function addExperience() {
    setResume((r) => ({ ...r, experience: [...r.experience, emptyExperience()] }));
  }

  function removeExperience(id) {
    setResume((r) => ({ ...r, experience: r.experience.filter((e) => e.id !== id) }));
  }

  function updateEducation(id, field, value) {
    setResume((r) => ({
      ...r,
      education: r.education.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    }));
  }
  function addEducation() {
    setResume((r) => ({ ...r, education: [...r.education, emptyEducation()] }));
  }
  function removeEducation(id) {
    setResume((r) => ({ ...r, education: r.education.filter((e) => e.id !== id) }));
  }

  function updateCert(id, field, value) {
    setResume((r) => ({
      ...r,
      certifications: r.certifications.map((c) => (c.id === id ? { ...c, [field]: value } : c)),
    }));
  }
  function addCert() {
    setResume((r) => ({ ...r, certifications: [...r.certifications, emptyCertification()] }));
  }
  function removeCert(id) {
    setResume((r) => ({ ...r, certifications: r.certifications.filter((c) => c.id !== id) }));
  }

  function updateProject(id, field, value) {
    setResume((r) => ({
      ...r,
      projects: r.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    }));
  }
  function addProject() {
    setResume((r) => ({ ...r, projects: [...r.projects, emptyProject()] }));
  }
  function removeProject(id) {
    setResume((r) => ({ ...r, projects: r.projects.filter((p) => p.id !== id) }));
  }

  return (
    <div>
      <Section title="Contact" step="01">
        <div className="grid grid-cols-2 gap-x-4">
          <Field label="Full name">
            <input className={inputClass} value={resume.contact.fullName} onChange={(e) => updateContact("fullName", e.target.value)} placeholder="Jordan Avery" />
          </Field>
          <Field label="Target job title">
            <input className={inputClass} value={resume.contact.title} onChange={(e) => updateContact("title", e.target.value)} placeholder="e.g. Registered Nurse, Electrician, Retail Manager" />
          </Field>
          <Field label="Email">
            <input className={inputClass} value={resume.contact.email} onChange={(e) => updateContact("email", e.target.value)} placeholder="you@email.com" />
          </Field>
          <Field label="Phone">
            <input className={inputClass} value={resume.contact.phone} onChange={(e) => updateContact("phone", e.target.value)} placeholder="+1 555 000 1234" />
          </Field>
          <Field label="Location">
            <input className={inputClass} value={resume.contact.location} onChange={(e) => updateContact("location", e.target.value)} placeholder="Austin, TX" />
          </Field>
          <Field label="LinkedIn / Portfolio">
            <input className={inputClass} value={resume.contact.linkedin} onChange={(e) => updateContact("linkedin", e.target.value)} placeholder="linkedin.com/in/you" />
          </Field>
        </div>
      </Section>

      <Section title="Summary" step="02">
        <Field label="2–3 sentences: role, years of experience, your strongest skill" hint="This is the first thing both a recruiter and an ATS reads — make it count.">
          <textarea
            className={inputClass}
            rows={4}
            value={resume.summary}
            onChange={(e) => setResume((r) => ({ ...r, summary: e.target.value }))}
            placeholder="Dedicated and reliable professional with 5 years of experience in customer-facing roles, known for solving problems quickly and building trust with clients."
          />
        </Field>
      </Section>

      <Section title="Skills" step="03">
        <Field label="Comma-separated" hint="Aim for 8–15 skills relevant to the role — mix tools, certifications, and strengths.">
          <textarea
            className={inputClass}
            rows={3}
            value={resume.skills}
            onChange={(e) => setResume((r) => ({ ...r, skills: e.target.value }))}
            placeholder="e.g. Customer Service, Inventory Management, Microsoft Excel, Team Leadership, First Aid Certified, Bilingual (English/Spanish), Time Management"
          />
        </Field>
      </Section>

      <Section
        title="Experience"
        step="04"
        action={
          <button onClick={addExperience} className="text-[12px] font-semibold text-pass hover:underline">
            + Add role
          </button>
        }
      >
        {resume.experience.map((exp, idx) => (
          <div key={exp.id} className="mb-5 p-4 sm:p-5 bg-paper/70 border border-paper-line rounded-xl hover:border-brown/40 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[11px] font-mono text-brown">Role {idx + 1}</span>
              {resume.experience.length > 1 && (
                <button onClick={() => removeExperience(exp.id)} className="text-[11px] text-fail hover:underline">
                  Remove
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-x-4">
              <Field label="Job title">
                <input className={inputClass} value={exp.role} onChange={(e) => updateExperience(exp.id, "role", e.target.value)} placeholder="e.g. Store Supervisor, Teacher, Warehouse Associate" />
              </Field>
              <Field label="Company">
                <input className={inputClass} value={exp.company} onChange={(e) => updateExperience(exp.id, "company", e.target.value)} placeholder="Company or organization name" />
              </Field>
              <Field label="Start date">
                <input className={inputClass} value={exp.start} onChange={(e) => updateExperience(exp.id, "start", e.target.value)} placeholder="Jan 2022" />
              </Field>
              <Field label="End date">
                <input
                  className={inputClass}
                  value={exp.current ? "" : exp.end}
                  disabled={exp.current}
                  onChange={(e) => updateExperience(exp.id, "end", e.target.value)}
                  placeholder={exp.current ? "Present" : "Mar 2024"}
                />
              </Field>
            </div>
            <label className="flex items-center gap-2 text-[13px] text-ink-soft mb-3 cursor-pointer">
              <input type="checkbox" checked={exp.current} onChange={(e) => updateExperience(exp.id, "current", e.target.checked)} />
              I currently work here
            </label>

            <span className="block text-[12px] font-semibold tracking-wide text-ink-soft uppercase mb-1.5">Bullet points</span>
            {exp.bullets.map((b, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input
                  className={inputClass}
                  value={b}
                  onChange={(e) => updateBullet(exp.id, i, e.target.value)}
                  placeholder="Trained 4 new team members, reducing onboarding time by two weeks"
                />
                {exp.bullets.length > 1 && (
                  <RemoveIconButton onClick={() => removeBullet(exp.id, i)} label="Remove bullet" />
                )}
              </div>
            ))}
            <button onClick={() => addBullet(exp.id)} className="text-[12px] font-semibold text-pass hover:underline mt-1">
              + Add bullet
            </button>
          </div>
        ))}
      </Section>

      <Section
        title="Education"
        step="05"
        action={
          <button onClick={addEducation} className="text-[12px] font-semibold text-pass hover:underline">
            + Add school
          </button>
        }
      >
        {resume.education.map((ed, idx) => (
          <div key={ed.id} className="mb-4 p-4 sm:p-5 bg-paper/70 border border-paper-line rounded-xl hover:border-brown/40 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[11px] font-mono text-brown">School {idx + 1}</span>
              {resume.education.length > 1 && (
                <button onClick={() => removeEducation(ed.id)} className="text-[11px] text-fail hover:underline">
                  Remove
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-x-4">
              <Field label="Degree">
                <input className={inputClass} value={ed.degree} onChange={(e) => updateEducation(ed.id, "degree", e.target.value)} placeholder="e.g. High School Diploma, B.A. Business, Trade Certificate" />
              </Field>
              <Field label="School">
                <input className={inputClass} value={ed.school} onChange={(e) => updateEducation(ed.id, "school", e.target.value)} placeholder="School, college, or training institute" />
              </Field>
              <Field label="Start">
                <input className={inputClass} value={ed.start} onChange={(e) => updateEducation(ed.id, "start", e.target.value)} placeholder="2018" />
              </Field>
              <Field label="End">
                <input className={inputClass} value={ed.end} onChange={(e) => updateEducation(ed.id, "end", e.target.value)} placeholder="2022" />
              </Field>
            </div>
            <Field label="Detail (optional)">
              <input className={inputClass} value={ed.detail} onChange={(e) => updateEducation(ed.id, "detail", e.target.value)} placeholder="Honors, relevant coursework, or activities (optional)" />
            </Field>
          </div>
        ))}
      </Section>

      <Section
        title="Certifications"
        step="06"
        action={
          <button onClick={addCert} className="text-[12px] font-semibold text-pass hover:underline">
            + Add
          </button>
        }
      >
        {resume.certifications.length === 0 && (
          <p className="text-[13px] text-ink-soft mb-2">Optional — add any relevant certifications.</p>
        )}
        {resume.certifications.map((c) => (
          <div key={c.id} className="mb-3 p-3.5 bg-paper/70 border border-paper-line rounded-xl grid grid-cols-3 gap-2 items-end hover:border-brown/40 transition-colors">
            <Field label="Name">
              <input className={inputClass} value={c.name} onChange={(e) => updateCert(c.id, "name", e.target.value)} placeholder="e.g. CPR Certified, Forklift License, PMP" />
            </Field>
            <Field label="Issuer">
              <input className={inputClass} value={c.issuer} onChange={(e) => updateCert(c.id, "issuer", e.target.value)} placeholder="Issuing organization" />
            </Field>
            <div className="flex gap-1 items-center">
              <input className={inputClass} value={c.year} onChange={(e) => updateCert(c.id, "year", e.target.value)} placeholder="2023" />
              <RemoveIconButton onClick={() => removeCert(c.id)} label="Remove certification" />
            </div>
          </div>
        ))}
      </Section>

      <Section
        title="Projects & Achievements"
        step="07"
        action={
          <button onClick={addProject} className="text-[12px] font-semibold text-pass hover:underline">
            + Add
          </button>
        }
      >
        {resume.projects.length === 0 && (
          <p className="text-[13px] text-ink-soft mb-2">Optional — for any project, initiative, award, or volunteer effort worth highlighting, in any field.</p>
        )}
        {resume.projects.map((p) => (
          <div key={p.id} className="mb-3 p-3.5 bg-paper/70 border border-paper-line rounded-xl hover:border-brown/40 transition-colors">
            <div className="flex justify-end mb-1">
              <button onClick={() => removeProject(p.id)} className="text-[11px] text-fail hover:underline">Remove</button>
            </div>
            <div className="grid grid-cols-2 gap-x-4">
              <Field label="Name">
                <input className={inputClass} value={p.name} onChange={(e) => updateProject(p.id, "name", e.target.value)} placeholder="e.g. Community Food Drive, Sales Award, Process Improvement" />
              </Field>
              <Field label="Link (optional)">
                <input className={inputClass} value={p.link} onChange={(e) => updateProject(p.id, "link", e.target.value)} placeholder="Link to view, if any" />
              </Field>
            </div>
            <Field label="Description">
              <input className={inputClass} value={p.description} onChange={(e) => updateProject(p.id, "description", e.target.value)} placeholder="What you did and the result, in a sentence or two." />
            </Field>
          </div>
        ))}
      </Section>
    </div>
  );
}
