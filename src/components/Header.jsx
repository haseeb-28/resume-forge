export default function Header({ onExportPDF, onExportText }) {
  return (
    <header className="border-b border-paper-line bg-paper sticky top-0 z-10">
      <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-[24px] font-semibold leading-none">Resume Forge</h1>
          <p className="text-[12px] text-ink-soft mt-0.5">Build it. Score it. Ship it.</p>
        </div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={onExportText}
            className="text-[13px] font-medium px-3.5 py-2 border border-paper-line rounded-sm text-ink hover:border-brown transition-colors"
          >
            Download plaintext
          </button>
          <button
            onClick={onExportPDF}
            className="text-[13px] font-semibold px-3.5 py-2 bg-ink text-paper rounded-sm hover:bg-ink/85 transition-colors"
          >
            Download PDF
          </button>
        </div>
      </div>
    </header>
  );
}
