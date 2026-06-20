export default function Footer() {
  return (
    <footer className="border-t border-paper-line mt-10 sm:mt-14">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-10 sm:py-12 flex flex-col items-center gap-5 text-center">
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-[13.5px] font-semibold px-6 py-3 bg-ink text-paper rounded-full hover:bg-ink/85 active:scale-[0.98] shadow-sm transition-all"
        >
          Built for Digital Heroes
        </a>
        <div className="text-[13px] text-ink-soft">
          <p className="font-semibold text-ink text-[14px]">Haseeb Ur Rehman</p>
          <p className="mt-0.5">
            <a href="mailto:haseeb.79e@gmail.com" className="hover:underline hover:text-ink transition-colors">
              haseeb.79e@gmail.com
            </a>
          </p>
        </div>
        <p className="text-[11.5px] text-ink-soft/70 max-w-md leading-relaxed">
          Resume Forge runs entirely in your browser — no resume data is sent to or stored on any server.
        </p>
      </div>
    </footer>
  );
}
