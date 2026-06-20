export default function Footer() {
  return (
    <footer className="border-t border-paper-line mt-12">
      <div className="max-w-[1400px] mx-auto px-6 py-8 flex flex-col items-center gap-4 text-center">
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-[13px] font-semibold px-5 py-2.5 bg-ink text-paper rounded-sm hover:bg-ink/85 transition-colors"
        >
          Built for Digital Heroes
        </a>
        <div className="text-[13px] text-ink-soft">
          <p className="font-medium text-ink">Haseeb Ur Rehman</p>
          <p>
            <a href="mailto:haseeb.79e@gmail.com" className="hover:underline">
              haseeb.79e@gmail.com
            </a>
          </p>
        </div>
        <p className="text-[11px] text-ink-soft/70 max-w-md">
          Resume Forge runs entirely in your browser — no resume data is sent to or stored on any server.
        </p>
      </div>
    </footer>
  );
}
