export function Footer() {
  return (
    <footer className="border-t border-[#E2E2DC] bg-[#F1F1ED]/55">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <div className="flex flex-col gap-1">
          <a
            href="#top"
            className="font-display text-base font-bold tracking-[-0.03em] text-[#141413] whitespace-nowrap"
          >
            Northfield
          </a>
          <p className="text-xs text-[#575752]">
            © 2026 Northfield Studio · Seattle &amp; Zurich
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6 text-sm text-[#575752]">
          <a href="#work" className="hover:text-[#141413] transition-colors whitespace-nowrap">
            Work
          </a>
          <a href="#services" className="hover:text-[#141413] transition-colors whitespace-nowrap">
            Services
          </a>
          <a href="#studio" className="hover:text-[#141413] transition-colors whitespace-nowrap">
            Studio
          </a>
          <a href="#contact" className="hover:text-[#141413] transition-colors whitespace-nowrap">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
