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

      <main className="max-w-[1400px] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_420px] gap-6 items-start">
          <div className="bg-white/40 border border-paper-line p-6">
            <ResumeForm resume={resume} setResume={setResume} />
          </div>

          <div className="lg:sticky lg:top-24">
            <p className="text-[11px] font-bold tracking-widest uppercase text-brown mb-2">Live preview</p>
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
