export function ArchitecturalDrawing({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#1D2421] p-6 sm:p-8 ${className}`}
      role="img"
      aria-label="Architectural longitudinal section drawing of the Limmat Archive timber reading bays and masonry shell"
    >
      <svg
        viewBox="0 0 640 420"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="draftGrid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect width="640" height="420" fill="url(#draftGrid)" />

        {/* Outer ground line and dimension rails */}
        <line x1="48" y1="326" x2="592" y2="326" stroke="#D8DBD6" strokeWidth="1.5" />
        <line x1="88" y1="74" x2="552" y2="74" stroke="rgba(216,219,214,0.35)" strokeWidth="1" />
        <line x1="88" y1="68" x2="88" y2="80" stroke="rgba(216,219,214,0.6)" strokeWidth="1" />
        <line x1="242" y1="68" x2="242" y2="80" stroke="rgba(216,219,214,0.6)" strokeWidth="1" />
        <line x1="398" y1="68" x2="398" y2="80" stroke="rgba(216,219,214,0.6)" strokeWidth="1" />
        <line x1="552" y1="68" x2="552" y2="80" stroke="rgba(216,219,214,0.6)" strokeWidth="1" />

        {/* Historic masonry outer shell */}
        <path
          d="M88 326 V132 L148 96 H492 L552 132 V326"
          stroke="#ECEEE9"
          strokeWidth="2"
        />
        <line x1="104" y1="326" x2="104" y2="142" stroke="rgba(236,238,233,0.45)" strokeWidth="1" />
        <line x1="536" y1="326" x2="536" y2="142" stroke="rgba(236,238,233,0.45)" strokeWidth="1" />

        {/* Sawtooth clerestory skylights */}
        <path
          d="M178 136 L242 108 V136 M242 136 L306 108 V136 M306 136 L370 108 V136 M370 136 L434 108 V136"
          stroke="#B7C9BE"
          strokeWidth="1.25"
        />

        {/* Freestanding Douglas fir archive bays */}
        <rect x="132" y="168" width="96" height="158" stroke="#D7E0DA" strokeWidth="1.5" fill="rgba(183,201,190,0.08)" />
        <rect x="244" y="196" width="152" height="130" stroke="#D7E0DA" strokeWidth="1.2" fill="rgba(183,201,190,0.04)" />
        <rect x="412" y="168" width="96" height="158" stroke="#D7E0DA" strokeWidth="1.5" fill="rgba(183,201,190,0.08)" />

        {/* Horizontal shelf rhythms */}
        {[200, 232, 264, 296].map((y) => (
          <g key={y}>
            <line x1="138" y1={y} x2="222" y2={y} stroke="rgba(215,224,218,0.5)" strokeWidth="1" />
            <line x1="418" y1={y} x2="502" y2={y} stroke="rgba(215,224,218,0.5)" strokeWidth="1" />
          </g>
        ))}

        {/* Reading tables in central acoustic hall */}
        <line x1="266" y1="286" x2="310" y2="286" stroke="#ECEEE9" strokeWidth="1.5" />
        <line x1="274" y1="286" x2="274" y2="326" stroke="#ECEEE9" strokeWidth="1" />
        <line x1="302" y1="286" x2="302" y2="326" stroke="#ECEEE9" strokeWidth="1" />
        <line x1="330" y1="286" x2="374" y2="286" stroke="#ECEEE9" strokeWidth="1.5" />
        <line x1="338" y1="286" x2="338" y2="326" stroke="#ECEEE9" strokeWidth="1" />
        <line x1="366" y1="286" x2="366" y2="326" stroke="#ECEEE9" strokeWidth="1" />

        {/* Hanging linear light bars */}
        <line x1="288" y1="136" x2="288" y2="224" stroke="rgba(215,224,218,0.45)" strokeWidth="1" />
        <line x1="268" y1="224" x2="308" y2="224" stroke="#E2E8E4" strokeWidth="1.5" />
        <line x1="352" y1="136" x2="352" y2="224" stroke="rgba(215,224,218,0.45)" strokeWidth="1" />
        <line x1="332" y1="224" x2="372" y2="224" stroke="#E2E8E4" strokeWidth="1.5" />

        {/* Lower scale caption */}
        <text
          x="88"
          y="366"
          fill="rgba(236,238,233,0.72)"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="11"
          letterSpacing="0.06em"
        >
          SECTION A-A · LIMMAT ARCHIVE · 1:100
        </text>
        <text
          x="552"
          y="366"
          textAnchor="end"
          fill="rgba(236,238,233,0.52)"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="11"
        >
          4,200 SQ FT
        </text>
      </svg>
    </div>
  );
}
