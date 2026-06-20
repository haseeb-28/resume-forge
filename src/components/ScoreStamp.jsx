import { bandForScore } from "../lib/atsEngine";

const COLORS = {
  pass: { ring: "#2D5F4C", bg: "#E3ECE6", text: "#2D5F4C" },
  warn: { ring: "#9C6B1F", bg: "#F3E9D7", text: "#9C6B1F" },
  fail: { ring: "#B33A3A", bg: "#F3E2E0", text: "#B33A3A" },
};

export default function ScoreStamp({ score, size = 132 }) {
  const band = bandForScore(score);
  const c = COLORS[band.color];
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2 select-none">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 120 120" className="-rotate-90">
          <circle cx="60" cy="60" r={radius} fill="none" stroke="#E8E2D4" strokeWidth="8" />
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke={c.ring}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="stamp-ring"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono font-semibold" style={{ fontSize: size * 0.3, color: c.text, lineHeight: 1 }}>
            {score}
          </span>
          <span className="font-mono text-[10px] tracking-widest text-ink-soft uppercase mt-0.5">/ 100</span>
        </div>
      </div>
      <span
        className="font-mono text-[11px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-sm"
        style={{ background: c.bg, color: c.text }}
      >
        {band.label}
      </span>
    </div>
  );
}
