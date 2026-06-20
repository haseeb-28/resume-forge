import ScoreStamp from "./ScoreStamp";

const SEVERITY_STYLE = {
  fail: { dot: "bg-fail", label: "Fix", text: "text-fail" },
  warn: { dot: "bg-warn", label: "Improve", text: "text-warn" },
};

function SubScore({ label, score }) {
  if (score === null) return null;
  const color = score >= 80 ? "bg-pass" : score >= 55 ? "bg-warn" : "bg-fail";
  return (
    <div className="mb-2.5">
      <div className="flex justify-between text-[12px] mb-1">
        <span className="text-ink-soft font-medium">{label}</span>
        <span className="font-mono text-ink-soft">{score}</span>
      </div>
      <div className="h-1.5 bg-paper-line rounded-full overflow-hidden">
        <div className={`h-full ${color} transition-all duration-500`} style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}

export default function AnalysisPanel({ analysis, jobText, setJobText }) {
  return (
    <div className="bg-white border border-paper-line p-6">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h2 className="font-display text-[20px] text-ink mb-1">ATS Scorecard</h2>
          <p className="text-[12.5px] text-ink-soft">Updates automatically as you type.</p>
        </div>
        <ScoreStamp score={analysis.overall} />
      </div>

      <div className="mb-5">
        <label className="block text-[12px] font-semibold tracking-wide text-ink-soft uppercase mb-1.5">
          Target job description (optional)
        </label>
        <textarea
          className="w-full bg-paper border border-paper-line rounded-sm px-3 py-2 text-[13px] text-ink placeholder:text-ink-soft/50 focus:border-pass focus:outline-none transition-colors"
          rows={4}
          value={jobText}
          onChange={(e) => setJobText(e.target.value)}
          placeholder="Paste the job posting here to check keyword match against this specific role."
        />
        {!analysis.hasJob && (
          <p className="text-[11px] text-brown mt-1">Paste a job description to unlock keyword matching — it's 40% of your score.</p>
        )}
      </div>

      <div className="mb-5">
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
              <span key={kw} className="font-mono text-[11px] px-2 py-0.5 bg-fail-bg text-fail rounded-sm">
                {kw}
              </span>
            ))}
          </div>
          <p className="text-[11.5px] text-ink-soft mt-2">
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
              <span key={kw} className="font-mono text-[11px] px-2 py-0.5 bg-pass-bg text-pass rounded-sm">
                {kw}
              </span>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-[11px] font-bold tracking-widest uppercase text-brown mb-2">
          Recommendations ({analysis.issues.length})
        </h3>
        {analysis.issues.length === 0 ? (
          <p className="text-[13px] text-pass font-medium">No issues found — this resume is in strong shape.</p>
        ) : (
          <ul className="space-y-2.5">
            {analysis.issues.map((issue) => {
              const s = SEVERITY_STYLE[issue.severity] || SEVERITY_STYLE.warn;
              return (
                <li key={issue.id} className="flex gap-2.5 text-[13px] leading-snug">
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
