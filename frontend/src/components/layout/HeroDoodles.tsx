"use client"

/**
 * Subtle, technical healthcare line-art accents flanking the hero section.
 * Rendered in low-contrast strokes so the headline remains the focal point.
 */
export function HeroDoodles() {
  return (
    <div
      className="pointer-events-none select-none absolute inset-0 overflow-hidden hidden lg:block"
      aria-hidden="true"
    >
      {/* Top-Left: Precision medical report schematic */}
      <svg
        className="absolute top-28 left-[4%] xl:left-[7%] w-44 h-48 text-neutral-400/55 dark:text-zinc-700/80"
        viewBox="0 0 180 196"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Crosshair registration ticks */}
        <path d="M12 18h10M17 13v10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M158 176h10M163 171v10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        {/* Rotated document card */}
        <g transform="rotate(-7 88 96)">
          <rect x="36" y="28" width="104" height="132" rx="14" stroke="currentColor" strokeWidth="1.25" />
          <path d="M36 56h104" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
          <circle cx="54" cy="42" r="3" fill="#0597F1" fillOpacity="0.55" />
          <circle cx="66" cy="42" r="3" stroke="currentColor" strokeWidth="1.1" />
          {/* Structured metric bars */}
          <rect x="52" y="74" width="38" height="4" rx="2" fill="currentColor" fillOpacity="0.4" />
          <rect x="52" y="88" width="72" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.1" />
          <rect x="52" y="88" width="46" height="5" rx="2.5" fill="#0597F1" fillOpacity="0.28" />
          <rect x="52" y="106" width="30" height="4" rx="2" fill="currentColor" fillOpacity="0.35" />
          <rect x="52" y="120" width="72" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.1" />
          <rect x="52" y="120" width="58" height="5" rx="2.5" fill="#07AC86" fillOpacity="0.3" />
          {/* Verified check badge */}
          <circle cx="118" cy="144" r="10" stroke="#07AC86" strokeOpacity="0.65" strokeWidth="1.25" fill="none" />
          <path d="M113.5 144l3 3 6-6" stroke="#07AC86" strokeOpacity="0.7" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* Subtle orbit arc */}
        <path d="M14 148c10 18 28 28 48 30" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
      </svg>

      {/* Bottom-Left: Minimal ECG rhythm trace */}
      <svg
        className="absolute bottom-14 left-[5%] xl:left-[9%] w-52 h-24 text-neutral-400/50 dark:text-zinc-700/75"
        viewBox="0 0 216 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line x1="8" y1="52" x2="208" y2="52" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 5" />
        <path
          d="M12 52h40l9-14 10 30 13-52 12 62 9-26h28l8-10 8 10h54"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="84" cy="16" r="3" fill="#0597F1" fillOpacity="0.6" />
        <circle cx="96" cy="78" r="2.5" fill="#07AC86" fillOpacity="0.55" />
        <circle cx="203" cy="52" r="2.5" fill="currentColor" />
      </svg>

      {/* Top-Right: Geometric molecular bond lattice */}
      <svg
        className="absolute top-28 right-[4%] xl:right-[7%] w-48 h-48 text-neutral-400/55 dark:text-zinc-700/80"
        viewBox="0 0 192 192"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M164 16h10M169 11v10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M18 164h10M23 159v10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        {/* Hexagon 1 */}
        <polygon points="88,44 122,64 122,102 88,122 54,102 54,64" stroke="currentColor" strokeWidth="1.25" />
        {/* Inner double-bond ticks */}
        <line x1="88" y1="53" x2="114" y2="68" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.6" />
        <line x1="114" y1="98" x2="88" y2="113" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.6" />
        <line x1="62" y1="98" x2="62" y2="68" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.6" />
        {/* Outer bond arms */}
        <line x1="122" y1="64" x2="152" y2="48" stroke="currentColor" strokeWidth="1.2" />
        <line x1="122" y1="102" x2="154" y2="120" stroke="currentColor" strokeWidth="1.2" />
        <line x1="54" y1="102" x2="30" y2="118" stroke="currentColor" strokeWidth="1.2" />
        <line x1="88" y1="122" x2="88" y2="156" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 4" />
        {/* Node dots */}
        <circle cx="88" cy="44" r="3.5" fill="#0597F1" fillOpacity="0.55" />
        <circle cx="152" cy="48" r="5" stroke="#07AC86" strokeOpacity="0.65" strokeWidth="1.25" />
        <circle cx="154" cy="120" r="3" fill="currentColor" />
        <circle cx="30" cy="118" r="4" stroke="#0597F1" strokeOpacity="0.55" strokeWidth="1.2" />
        <circle cx="88" cy="156" r="3" fill="#07AC86" fillOpacity="0.6" />
      </svg>

      {/* Bottom-Right: Minimal capsule + concentric radar arc */}
      <svg
        className="absolute bottom-14 right-[5%] xl:right-[9%] w-44 h-36 text-neutral-400/50 dark:text-zinc-700/75"
        viewBox="0 0 180 144"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle dashed orbit */}
        <circle cx="96" cy="72" r="54" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" />
        <circle cx="96" cy="72" r="38" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.6" />
        {/* Capsule */}
        <g transform="rotate(-32 96 72)">
          <rect x="64" y="54" width="64" height="36" rx="18" stroke="currentColor" strokeWidth="1.35" fill="none" />
          <line x1="96" y1="54" x2="96" y2="90" stroke="currentColor" strokeWidth="1.25" />
          <path d="M96 54h14a18 18 0 0 1 0 36H96V54z" fill="#0597F1" fillOpacity="0.14" />
          <line x1="76" y1="65" x2="86" y2="65" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeOpacity="0.7" />
        </g>
        {/* Small orbiting nodes */}
        <circle cx="48" cy="46" r="3" fill="#07AC86" fillOpacity="0.6" />
        <circle cx="144" cy="96" r="2.5" fill="#0597F1" fillOpacity="0.55" />
      </svg>
    </div>
  )
}
