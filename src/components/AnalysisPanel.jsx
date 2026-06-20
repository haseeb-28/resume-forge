import ScoreStamp from "./ScoreStamp";

const SEVERITY_STYLE = {
  fail: { dot: "bg-fail", label: "Fix", text: "text-fail" },
  warn: { dot: "bg-warn", label: "Improve", text: "text-warn" },
};

function SubScore({ label, score }) {
  if (score === null) return null;
  const color = score >= 80 ? "bg-pass" : score >= 55 ? "bg-warn" : "bg-fail";
  return (
    <div className="mb-3">
      <div className="flex justify-between text-[12px] mb-1.5">
        <span className="text-ink-soft font-medium">{label}</span>
        <span className="font-mono text-ink-soft font-semibold">{score}</span>
      </div>
      <div className="h-2 bg-paper-line rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all duration-500`} style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}

export default function AnalysisPanel({ analysis, jobText, setJobText }) {
  return (
    <div className="bg-white rounded-xl border border-paper-line shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-5 sm:p-6">
      <div className="flex items-start justify-between mb-5 gap-3">
        <h2 className="font-display text-[19px] sm:text-[20px] text-ink leading-tight pt-1">ATS Scorecard</h2>
        <ScoreStamp score={analysis.overall} size={108} />
      </div>

      <div className="mb-5">
        <label className="block text-[11.5px] font-semibold tracking-wide text-ink-soft uppercase mb-1.5">
          Target job description <span className="font-normal text-ink-soft/70">(optional)</span>
        </label>
        <textarea
          className="w-full bg-paper border border-paper-line rounded-lg px-3.5 py-2.5 text-[13px] text-ink placeholder:text-ink-soft/45 focus:border-pass focus:ring-2 focus:ring-pass/15 focus:outline-none transition-all"
          rows={4}
          value={jobText}
          onChange={(e) => setJobText(e.target.value)}
          placeholder="Paste any job posting here to check keyword match against that specific role."
        />
        {!analysis.hasJob && (
          <p className="text-[11.5px] text-brown mt-1.5 leading-snug">Paste a job description to unlock keyword matching — it's 40% of your score.</p>
        )}
      </div>

      <div className="mb-5 p-4 bg-paper/60 rounded-lg border border-paper-line">
        <h3 className="text-[11px] font-bold tracking-widest uppercase text-brown mb-3">Score breakdown</h3>
        {analysis.hasJob && <SubScore label="Keyword match" score={analysis.keywords.score} />}
        <SubScore label="Formatting" score={analysis.formatting.score} />
        <SubScore label="Content quality" score={analysis.content.score} />
        <SubScore label="Section completeness" score={analysis.completeness.score} />
      </div>

      {analysis.hasJob && analysis.keywords.missing.length > 0 && (
        <div className="mb-5">
          <h3 className="text-[11px] font-bold tracking-widest uppercase text-brown mb-2">
            Missing keywords ({analysis.keywords.missing.length})
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {analysis.keywords.missing.slice(0, 18).map((kw) => (
              <span key={kw} className="font-mono text-[11px] px-2.5 py-1 bg-fail-bg text-fail rounded-full">
                {kw}
              </span>
            ))}
          </div>
          <p className="text-[11.5px] text-ink-soft mt-2 leading-snug">
            Work these into your Summary, Skills, or Experience bullets — naturally, not stuffed.
          </p>
        </div>
      )}

      {analysis.hasJob && analysis.keywords.matched.length > 0 && (
        <div className="mb-5">
          <h3 className="text-[11px] font-bold tracking-widest uppercase text-brown mb-2">
            Matched keywords ({analysis.keywords.matched.length})
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {analysis.keywords.matched.slice(0, 14).map((kw) => (
              <span key={kw} className="font-mono text-[11px] px-2.5 py-1 bg-pass-bg text-pass rounded-full">
                {kw}
              </span>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-[11px] font-bold tracking-widest uppercase text-brown mb-2.5">
          Recommendations ({analysis.issues.length})
        </h3>
        {analysis.issues.length === 0 ? (
          <p className="text-[13px] text-pass font-medium bg-pass-bg rounded-lg px-3.5 py-3">No issues found — this resume is in strong shape.</p>
        ) : (
          <ul className="space-y-2">
            {analysis.issues.map((issue) => {
              const s = SEVERITY_STYLE[issue.severity] || SEVERITY_STYLE.warn;
              return (
                <li key={issue.id} className="flex gap-2.5 text-[13px] leading-snug p-2.5 rounded-lg hover:bg-paper/60 transition-colors">
                  <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${s.dot}`} />
                  <span>
                    <span className={`font-semibold ${s.text}`}>{s.label}: </span>
                    {issue.text}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
