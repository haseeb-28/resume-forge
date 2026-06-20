# Resume Forge

A free, browser-based resume builder with a built-in ATS (Applicant Tracking
System) compatibility scorer. Build your resume in a guided form, see a live
preview as you type, and get a real-time score -- with specific, actionable
fixes -- checked against an optional target job description.

**Live app:** _add your Vercel URL here after deploying_

## What it does

- **Resume builder** -- contact info, summary, experience (with bullet
  points), skills, education, certifications, and projects.
- **Live preview** -- a clean, single-column, ATS-safe resume layout that
  updates as you type.
- **ATS scorecard** -- a 0-100 score broken into four weighted parts:
  - Keyword match vs. a pasted job description (40%)
  - Formatting / structure checks (25%)
  - Content quality -- strong verbs, quantified results (20%)
  - Section completeness (15%)

  (If no job description is pasted, keyword matching is excluded and the
  remaining three categories are reweighted to 35/35/30.)
- **Recommendations feed** -- every score deduction is paired with a specific,
  plain-English fix (e.g. "1 bullet starts with a weak phrase like
  'helped' -- lead with a strong action verb instead").
- **Keyword match/gap lists** -- see exactly which keywords from the job
  posting you've already covered and which ones are missing.
- **Export** -- download a clean, ATS-safe PDF, or a plaintext version for
  pasting directly into an ATS web form field.
- **Autosave** -- your draft is saved to your browser's local storage, so
  refreshing the page won't lose your work.

Everything runs client-side. No backend, no database, no account, and no
resume data is ever sent to a server.

## Why I built this

I've personally gone through dozens of job applications where I had no idea
whether my resume was even getting parsed correctly by the company's ATS
before a human ever saw it. Most "ATS checker" tools online are either paid,
vague ("75% match!" with no explanation), or disconnected from the actual
resume-writing step. I wanted one tool where writing the resume and checking
it against a real job posting happen in the same place, with concrete
fixes -- not just a score.

## Tech stack

- React 19 + Vite
- Tailwind CSS v4
- jsPDF for PDF export
- No backend -- all scoring logic runs in the browser
- Deployed on Vercel (free Hobby plan)

## Running locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Built for Digital Heroes

This project was built as a trial task for Digital Heroes
([digitalheroesco.com](https://digitalheroesco.com)).

**Haseeb Ur Rehman**
haseeb.79e@gmail.com
