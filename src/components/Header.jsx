export default function Header({ onExportPDF, onExportText }) {
  return (
    <header className="border-b border-paper-line bg-paper/90 backdrop-blur-sm sticky top-0 z-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3 flex-wrap">
        <h1 className="font-display text-[20px] sm:text-[22px] font-semibold leading-none tracking-tight text-ink">
          Resume Forge
        </h1>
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
