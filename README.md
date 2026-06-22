<div align="center">

# Resume Forge

**Build a resume. Score it against any job. Download it ATS-ready — in one place.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-resume--forge--five--ruddy.vercel.app-1F3864?style=for-the-badge)](https://resume-forge-five-ruddy.vercel.app/)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://resume-forge-five-ruddy.vercel.app/)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
![No Backend](https://img.shields.io/badge/Backend-None%20needed-2D5F4C?style=flat-square)
[![License](https://img.shields.io/badge/License-MIT-8B7355?style=flat-square)](LICENSE)

**[Try it live →](https://resume-forge-five-ruddy.vercel.app/)**

</div>

---

## Overview

Resume Forge is a single-page tool that does two things most resume builders keep separate: **writing** the resume and **checking** it against a real job posting. Fill in a guided form, watch a clean, ATS-safe resume render live next to it, and get a real-time compatibility score with specific, plain-English fixes — not just a vague percentage.

It works for any role, in any industry — retail, healthcare, education, trades, hospitality, or office work. No account, no paywall, no resume data ever leaves your browser.

<div align="center">

| Build | Score | Export |
|:---:|:---:|:---:|
| Guided form with live preview | 0–100 ATS compatibility score | ATS-safe PDF + plaintext |

</div>

---

## ✦ Features

### Resume Builder
- Contact info, professional summary, skills, work experience (with bullet points), education, certifications, and a flexible projects/achievements section
- Live preview that updates as you type, styled to match the exported PDF exactly
- Autosaves to your browser's local storage — refresh the page without losing work

### ATS Scorecard
A 0–100 score, broken into four weighted parts:

| Category | Weight (with job description) | Weight (without) |
|---|---:|---:|
| Keyword match vs. job posting | 40% | — |
| Formatting & structure | 25% | 35% |
| Content quality (strong verbs, quantified results) | 20% | 35% |
| Section completeness | 15% | 30% |

Paste any job description and instantly see which keywords you're already covering and which ones are missing — so you know exactly what to add, and where.

### Recommendations
Every point lost on the score is paired with a specific, actionable fix — e.g. *"1 bullet starts with a weak phrase like 'helped' — lead with a strong action verb instead."* No generic advice, no vague scores.

### Export
- **PDF** — single-column, Arial-based layout with a restrained navy accent, designed to parse cleanly across Workday, Greenhouse, Lever, iCIMS, and Taleo while still looking polished
- **Plaintext** — for pasting directly into an ATS web form field with zero formatting risk

---

## Why this exists

Most "ATS checker" tools are either paywalled, vague ("75% match!" with no explanation), or completely disconnected from the resume-writing step itself — you write your resume somewhere else, then paste it into a separate checker. Resume Forge keeps both in the same place, with feedback specific enough to actually act on.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 19 + Vite |
| Styling | Tailwind CSS v4 |
| PDF generation | jsPDF |
| Data storage | Browser `localStorage` only — no backend, no database |
| Hosting | Vercel (Hobby/free plan) |

All scoring logic — keyword extraction, formatting checks, content analysis — runs as plain JavaScript in the browser. Nothing is sent to a server.

---

## Running Locally

```bash
git clone https://github.com/haseeb-28/resume-forge.git
cd resume-forge
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

---

## Project Structure

```
src/
├── components/        # ResumeForm, ResumePreview, AnalysisPanel, ScoreStamp, Header, Footer
├── lib/
│   ├── atsEngine.js     # Scoring logic — keywords, formatting, content, completeness
│   ├── exportResume.js  # PDF + plaintext generation
│   ├── defaultResume.js # Resume data model
│   └── storage.js       # localStorage persistence
└── App.jsx             # Layout + state
```

---

## Built for Digital Heroes

This project was built as a trial task for **[Digital Heroes](https://digitalheroesco.com)**.

<div align="center">

**Haseeb Ur Rehman**
[haseeb.79e@gmail.com](mailto:haseeb.79e@gmail.com) · [GitHub](https://github.com/haseeb-28) · [LinkedIn](https://linkedin.com/in/haseeb-ur-rehman-40b00930b/)

</div>
