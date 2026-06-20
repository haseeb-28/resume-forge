import { useState, useMemo, useEffect } from "react";
import { defaultResume } from "./lib/defaultResume";
import { analyzeResume } from "./lib/atsEngine";
import { exportResumePDF, downloadPlainText } from "./lib/exportResume";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import AnalysisPanel from "./components/AnalysisPanel";

const DRAFT_KEY = "resume_forge_draft_v1";

function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export default function App() {
  const [resume, setResume] = useState(() => loadDraft()?.resume || defaultResume());
  const [jobText, setJobText] = useState(() => loadDraft()?.jobText || "");

  useEffect(() => {
    const handle = setTimeout(() => {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ resume, jobText }));
      } catch {
        // ignore storage errors -- app still functions in-session
      }
    }, 400);
    return () => clearTimeout(handle);
  }, [resume, jobText]);

  const analysis = useMemo(() => analyzeResume(resume, jobText), [resume, jobText]);

  return (
    <div className="min-h-screen bg-paper">
      <Header
        onExportPDF={() => exportResumePDF(resume)}
        onExportText={() => downloadPlainText(resume)}
      />

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="mb-6 sm:mb-8 max-w-2xl">
          <h2 className="font-display text-[26px] sm:text-[32px] font-semibold leading-tight tracking-tight text-ink">
            Build a resume that gets past the scanner —{" "}
            <span className="text-pass">for any job, in any field.</span>
          </h2>
          <p className="text-[14px] sm:text-[15px] text-ink-soft mt-2.5 leading-relaxed">
            Fill in the form, watch your resume take shape, and get a live ATS compatibility score with specific fixes — whether you're applying for a warehouse role, a teaching position, a trade, healthcare, retail, or an office job.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_400px] gap-5 lg:gap-6 items-start">
          <div className="bg-white rounded-xl border border-paper-line shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-5 sm:p-7">
            <ResumeForm resume={resume} setResume={setResume} />
          </div>

          <div className="lg:sticky lg:top-24">
            <p className="text-[11px] font-bold tracking-widest uppercase text-brown mb-2.5 px-1">Live preview</p>
            <ResumePreview resume={resume} />
          </div>

          <div className="lg:sticky lg:top-24">
            <AnalysisPanel analysis={analysis} jobText={jobText} setJobText={setJobText} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
