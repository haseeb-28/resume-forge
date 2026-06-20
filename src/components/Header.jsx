export default function Header({ onExportPDF, onExportText }) {
  return (
    <header className="border-b border-paper-line bg-paper/90 backdrop-blur-sm sticky top-0 z-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-ink flex items-center justify-center shrink-0">
            <span className="font-mono text-paper text-[13px] font-bold">RF</span>
          </div>
          <div>
            <h1 className="font-display text-[19px] sm:text-[21px] font-semibold leading-none tracking-tight">Resume Forge</h1>
            <p className="text-[11px] text-ink-soft mt-0.5 hidden sm:block">Build it. Score it. Ship it.</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={onExportText}
            className="text-[12.5px] sm:text-[13px] font-medium px-3 sm:px-3.5 py-2 border border-paper-line rounded-lg text-ink bg-white hover:border-brown hover:shadow-sm transition-all"
          >
            Plaintext
          </button>
          <button
            onClick={onExportPDF}
            className="text-[12.5px] sm:text-[13px] font-semibold px-3.5 sm:px-4 py-2 bg-pass text-white rounded-lg hover:bg-[#244c3e] active:scale-[0.98] shadow-sm transition-all"
          >
            Download PDF
          </button>
        </div>
      </div>
    </header>
  );
}
