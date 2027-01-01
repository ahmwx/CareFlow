"use client"

/**
 * Isometric technical line-art schematics flanking the hero section.
 * Uses crisp hairline strokes, opaque theme-aware planes, and terse
 * technical annotations so every piece sits cleanly inside 100svh.
 */
export function HeroDoodles() {
  return (
    <div
      className="pointer-events-none select-none absolute inset-0 overflow-hidden hidden lg:block"
      aria-hidden="true"
    >
      {/* Top-Left: Fig 01 — Isometric Lab Report Stack */}
      <figure className="absolute top-24 xl:top-28 left-[2.5%] xl:left-[5%] w-48 xl:w-56 text-neutral-400/75 dark:text-zinc-600">
        <div className="flex items-center justify-between text-[9px] font-mono tracking-[0.14em] uppercase opacity-75 mb-1.5 px-1">
          <span>Fig 01</span>
          <span>Report OCR</span>
        </div>
        <svg
          viewBox="0 0 220 156"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          {/* Registration crosshair */}
          <path d="M6 12h8M10 8v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
          <path d="M206 140h8M210 136v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6" />

          {/* Lower isometric shadow plate */}
          <polygon
            points="108,136 42,98 112,58 178,96"
            className="fill-neutral-100/70 dark:fill-zinc-950"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.7"
          />

          {/* Stacked sheet 2 (mid) */}
          <polygon
            points="108,120 42,82 112,42 178,80"
            className="fill-white dark:fill-black"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <polygon
            points="42,82 42,88 108,126 108,120"
            className="fill-neutral-50 dark:fill-zinc-950"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <polygon
            points="108,120 108,126 178,86 178,80"
            className="fill-neutral-100 dark:fill-zinc-900"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinejoin="round"
          />

          {/* Top isometric lab sheet with true plane projection */}
          <polygon
            points="108,104 42,66 112,26 178,64"
            className="fill-white dark:fill-black"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <g transform="matrix(0.75 0.433 -0.75 0.433 112 34)">
            {/* Header rule */}
            <rect x="6" y="4" width="66" height="8" rx="2" fill="#0597F1" fillOpacity="0.16" stroke="#0597F1" strokeOpacity="0.55" strokeWidth="0.9" />
            {/* Biomarker bars */}
            <line x1="6" y1="22" x2="72" y2="22" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" />
            <rect x="6" y="28" width="44" height="5" rx="2.5" fill="#0597F1" fillOpacity="0.45" />
            <line x1="6" y1="41" x2="72" y2="41" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" />
            <rect x="6" y="47" width="56" height="5" rx="2.5" fill="#07AC86" fillOpacity="0.5" />
            <line x1="6" y1="60" x2="72" y2="60" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" />
            <rect x="6" y="66" width="32" height="5" rx="2.5" fill="currentColor" fillOpacity="0.35" />
            {/* Verified check */}
            <circle cx="64" cy="68" r="7" fill="#07AC86" fillOpacity="0.16" stroke="#07AC86" strokeWidth="1" strokeOpacity="0.8" />
            <path d="M60.5 68l2.5 2.5 4.5-4.5" stroke="#07AC86" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Subtle elevation callout */}
          <line x1="178" y1="64" x2="196" y2="54" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 3" />
          <circle cx="198" cy="53" r="2.2" fill="#07AC86" fillOpacity="0.8" />
        </svg>
      </figure>

      {/* Bottom-Left: Fig 02 — Vital Waveform Monitor Plate */}
      <figure className="absolute bottom-8 xl:bottom-11 left-[2.5%] xl:left-[5%] w-48 xl:w-56 text-neutral-400/75 dark:text-zinc-600">
        <svg
          viewBox="0 0 220 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <rect
            x="6"
            y="8"
            width="208"
            height="92"
            rx="12"
            className="fill-white/75 dark:fill-black/80"
            stroke="currentColor"
            strokeWidth="1.15"
          />
          {/* Subtle calibrated grid */}
          <line x1="6" y1="34" x2="214" y2="34" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 4" opacity="0.55" />
          <line x1="6" y1="58" x2="214" y2="58" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 4" opacity="0.55" />
          <line x1="6" y1="80" x2="214" y2="80" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 4" opacity="0.55" />
          <line x1="56" y1="8" x2="56" y2="100" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 4" opacity="0.35" />
          <line x1="112" y1="8" x2="112" y2="100" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 4" opacity="0.35" />
          <line x1="168" y1="8" x2="168" y2="100" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 4" opacity="0.35" />

          {/* Status row */}
          <circle cx="22" cy="22" r="2.8" fill="#07AC86" fillOpacity="0.85" />
          <rect x="31" y="20" width="38" height="4" rx="2" fill="currentColor" fillOpacity="0.3" />
          <text x="196" y="25" textAnchor="end" fontSize="9" fontFamily="monospace" fill="currentColor" opacity="0.75">
            64 BPM
          </text>

          {/* Crisp ECG waveform */}
          <path
            d="M14 62h38l8-11 9 23 12-40 11 49 9-21h22l6-8 6 8h64"
            stroke="#0597F1"
            strokeOpacity="0.8"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="81" cy="34" r="3" fill="#0597F1" />
          <circle cx="81" cy="34" r="7" stroke="#0597F1" strokeWidth="0.8" strokeOpacity="0.35" />
          <circle cx="199" cy="62" r="2.2" fill="currentColor" />
        </svg>
        <div className="flex items-center justify-between text-[9px] font-mono tracking-[0.14em] uppercase opacity-75 mt-1.5 px-1">
          <span>Fig 02</span>
          <span>Live Vitals</span>
        </div>
      </figure>

      {/* Top-Right: Fig 03 — Isometric Molecule & CareBot Node Graph */}
      <figure className="absolute top-24 xl:top-28 right-[2.5%] xl:right-[5%] w-48 xl:w-56 text-neutral-400/75 dark:text-zinc-600">
        <div className="flex items-center justify-between text-[9px] font-mono tracking-[0.14em] uppercase opacity-75 mb-1.5 px-1">
          <span>Fig 03</span>
          <span>AI Context</span>
        </div>
        <svg
          viewBox="0 0 220 156"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path d="M206 12h8M210 8v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
          <path d="M6 140h8M10 136v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6" />

          {/* Subtle dashed orbital frame */}
          <ellipse cx="110" cy="78" rx="84" ry="44" stroke="currentColor" strokeWidth="0.85" strokeDasharray="3 5" opacity="0.55" />

          {/* Isometric hexagonal bond core */}
          <polygon
            points="110,40 144,58 144,96 110,114 76,96 76,58"
            className="fill-white/80 dark:fill-black/80"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <line x1="110" y1="49" x2="136" y2="63" stroke="currentColor" strokeWidth="0.85" opacity="0.55" />
          <line x1="136" y1="91" x2="110" y2="105" stroke="currentColor" strokeWidth="0.85" opacity="0.55" />
          <line x1="84" y1="91" x2="84" y2="63" stroke="currentColor" strokeWidth="0.85" opacity="0.55" />

          {/* Spokes to orbiting data nodes */}
          <line x1="110" y1="40" x2="110" y2="16" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
          <line x1="144" y1="58" x2="180" y2="44" stroke="currentColor" strokeWidth="1" />
          <line x1="144" y1="96" x2="178" y2="114" stroke="currentColor" strokeWidth="1" />
          <line x1="76" y1="58" x2="40" y2="46" stroke="currentColor" strokeWidth="1" />
          <line x1="76" y1="96" x2="42" y2="116" stroke="currentColor" strokeWidth="1" />

          {/* Nodes */}
          <circle cx="110" cy="77" r="10" fill="#0597F1" fillOpacity="0.14" stroke="#0597F1" strokeWidth="1.2" strokeOpacity="0.75" />
          <circle cx="110" cy="77" r="3.5" fill="#07AC86" fillOpacity="0.9" />
          <circle cx="110" cy="14" r="3.5" fill="#0597F1" fillOpacity="0.75" />
          <circle cx="182" cy="43" r="5" className="fill-white dark:fill-black" stroke="#07AC86" strokeWidth="1.25" />
          <circle cx="180" cy="115" r="3.5" fill="currentColor" />
          <circle cx="38" cy="45" r="4.5" className="fill-white dark:fill-black" stroke="#0597F1" strokeWidth="1.2" />
          <circle cx="40" cy="117" r="3.5" fill="#07AC86" fillOpacity="0.7" />
        </svg>
      </figure>

      {/* Bottom-Right: Fig 04 — Medication Adherence Ring & Capsule */}
      <figure className="absolute bottom-8 xl:bottom-11 right-[2.5%] xl:right-[5%] w-48 xl:w-56 text-neutral-400/75 dark:text-zinc-600">
        <svg
          viewBox="0 0 220 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <rect
            x="6"
            y="8"
            width="208"
            height="92"
            rx="12"
            className="fill-white/75 dark:fill-black/80"
            stroke="currentColor"
            strokeWidth="1.15"
          />

          {/* Adherence radial dial */}
          <g transform="translate(56, 54)">
            <circle cx="0" cy="0" r="28" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" opacity="0.55" />
            <circle cx="0" cy="0" r="22" stroke="currentColor" strokeWidth="3.2" strokeOpacity="0.18" />
            <circle
              cx="0"
              cy="0"
              r="22"
              stroke="#07AC86"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray="124 138"
              transform="rotate(-90)"
              strokeOpacity="0.85"
            />
            <text x="0" y="3.5" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="600" fill="currentColor">
              96%
            </text>
          </g>

          {/* Capsule schematic */}
          <g transform="translate(148, 42) rotate(-22)">
            <rect x="-24" y="-11" width="48" height="22" rx="11" className="fill-white dark:fill-black" stroke="currentColor" strokeWidth="1.25" />
            <line x1="0" y1="-11" x2="0" y2="11" stroke="currentColor" strokeWidth="1.1" />
            <path d="M0 -11h13a11 11 0 0 1 0 22H0V-11z" fill="#0597F1" fillOpacity="0.2" />
            <line x1="-15" y1="-3" x2="-6" y2="-3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.65" />
          </g>

          {/* Schedule ticks */}
          <line x1="106" y1="74" x2="196" y2="74" stroke="currentColor" strokeWidth="1" opacity="0.25" />
          <circle cx="116" cy="74" r="3" fill="#07AC86" fillOpacity="0.85" />
          <circle cx="146" cy="74" r="3" fill="#07AC86" fillOpacity="0.85" />
          <circle cx="176" cy="74" r="3" className="fill-white dark:fill-black" stroke="#0597F1" strokeWidth="1.2" />
        </svg>
        <div className="flex items-center justify-between text-[9px] font-mono tracking-[0.14em] uppercase opacity-75 mt-1.5 px-1">
          <span>Fig 04</span>
          <span>Adherence</span>
        </div>
      </figure>
    </div>
  )
}
