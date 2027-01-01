"use client"

/**
 * Pure floating isometric/technical healthcare illustrations flanking the hero.
 * No captions, no bounding boxes — crisp hairline strokes with subtle brand accents
 * sized to remain comfortably inside 100svh across laptop and desktop screens.
 */
export function HeroDoodles() {
  return (
    <div
      className="pointer-events-none select-none absolute inset-0 overflow-hidden hidden lg:block"
      aria-hidden="true"
    >
      {/* Top-Left: Stacked isometric lab report sheets */}
      <svg
        className="absolute top-24 xl:top-28 left-[3%] xl:left-[5.5%] w-48 xl:w-56 h-auto text-neutral-400/75 dark:text-zinc-600"
        viewBox="0 0 220 156"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Crosshair registration ticks */}
        <path d="M8 16h8M12 12v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
        <path d="M204 136h8M208 132v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.55" />
        {/* Dashed guide baseline */}
        <polygon
          points="108,136 42,98 112,58 178,96"
          className="fill-neutral-100/60 dark:fill-zinc-950"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.7"
        />
        {/* Mid sheet */}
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
          <rect x="6" y="4" width="66" height="8" rx="2" fill="#0597F1" fillOpacity="0.16" stroke="#0597F1" strokeOpacity="0.55" strokeWidth="0.9" />
          <line x1="6" y1="22" x2="72" y2="22" stroke="currentColor" strokeWidth="1" strokeOpacity="0.28" />
          <rect x="6" y="28" width="44" height="5" rx="2.5" fill="#0597F1" fillOpacity="0.48" />
          <line x1="6" y1="41" x2="72" y2="41" stroke="currentColor" strokeWidth="1" strokeOpacity="0.28" />
          <rect x="6" y="47" width="56" height="5" rx="2.5" fill="#07AC86" fillOpacity="0.52" />
          <line x1="6" y1="60" x2="72" y2="60" stroke="currentColor" strokeWidth="1" strokeOpacity="0.28" />
          <rect x="6" y="66" width="32" height="5" rx="2.5" fill="currentColor" fillOpacity="0.35" />
          <circle cx="64" cy="68" r="7" fill="#07AC86" fillOpacity="0.16" stroke="#07AC86" strokeWidth="1" strokeOpacity="0.82" />
          <path d="M60.5 68l2.5 2.5 4.5-4.5" stroke="#07AC86" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* Floating callout node */}
        <line x1="178" y1="64" x2="196" y2="52" stroke="currentColor" strokeWidth="0.85" strokeDasharray="2 3" />
        <circle cx="198" cy="50" r="2.5" fill="#07AC86" fillOpacity="0.85" />
        <circle cx="34" cy="58" r="2" fill="#0597F1" fillOpacity="0.65" />
      </svg>

      {/* Bottom-Left: Free-floating calibrated ECG waveform + pulse beacon */}
      <svg
        className="absolute bottom-8 xl:bottom-12 left-[3%] xl:left-[5.5%] w-52 xl:w-60 h-auto text-neutral-400/75 dark:text-zinc-600"
        viewBox="0 0 240 116"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Delicate crosshair ticks */}
        <path d="M12 18h8M16 14v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.55" />
        <path d="M220 94h8M224 90v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        {/* Calibrated ruler ticks beneath baseline */}
        <line x1="10" y1="64" x2="228" y2="64" stroke="currentColor" strokeWidth="0.85" strokeDasharray="2 5" opacity="0.6" />
        <line x1="10" y1="88" x2="192" y2="88" stroke="currentColor" strokeWidth="0.7" opacity="0.28" />
        <line x1="28" y1="84" x2="28" y2="88" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
        <line x1="56" y1="82" x2="56" y2="88" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
        <line x1="84" y1="84" x2="84" y2="88" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
        <line x1="112" y1="81" x2="112" y2="88" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
        <line x1="140" y1="84" x2="140" y2="88" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
        <line x1="168" y1="82" x2="168" y2="88" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
        {/* Subtle secondary echo wave */}
        <path
          d="M12 64h40l9-10 8 18 11-31 10 38 9-15h24l6-6 6 6h68"
          stroke="#07AC86"
          strokeOpacity="0.24"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(0, 6)"
        />
        {/* Primary crisp ECG waveform */}
        <path
          d="M12 64h40l9-13 10 27 12-46 11 54 10-22h22l7-10 7 10h86"
          stroke="#0597F1"
          strokeOpacity="0.82"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Concentric pulse peak */}
        <circle cx="83" cy="32" r="3" fill="#0597F1" />
        <circle cx="83" cy="32" r="7.5" stroke="#0597F1" strokeWidth="0.85" strokeOpacity="0.4" />
        <circle cx="83" cy="32" r="13" stroke="#0597F1" strokeWidth="0.7" strokeDasharray="2 3" strokeOpacity="0.28" />
        {/* End & baseline anchor nodes */}
        <circle cx="94" cy="86" r="2.2" fill="#07AC86" fillOpacity="0.75" />
        <circle cx="226" cy="64" r="2.6" className="fill-white dark:fill-black" stroke="currentColor" strokeWidth="1.2" />
        {/* Small floating heart contour */}
        <path
          d="M44 26c-2.2-2.6-6.2-2.6-8.4 0-2 2.4-1.8 6.2 8.4 12.2 10.2-6 10.4-9.8 8.4-12.2-2.2-2.6-6.2-2.6-8.4 0z"
          stroke="#07AC86"
          strokeOpacity="0.55"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
      </svg>

      {/* Top-Right: Precision molecular lattice & neural context core */}
      <svg
        className="absolute top-24 xl:top-28 right-[3%] xl:right-[5.5%] w-52 xl:w-60 h-auto text-neutral-400/75 dark:text-zinc-600"
        viewBox="0 0 240 168"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Corner architectural registration marks */}
        <path d="M218 14h8M222 10v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
        <path d="M12 148h8M16 144v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.55" />
        <path d="M24 22h5M26.5 19.5v5" stroke="#0597F1" strokeWidth="0.9" strokeLinecap="round" opacity="0.45" />

        {/* Layered orbital tracks with subtle calibration ticks */}
        <ellipse cx="122" cy="84" rx="96" ry="44" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 5" opacity="0.46" />
        <ellipse cx="122" cy="84" rx="82" ry="30" stroke="#0597F1" strokeWidth="0.75" strokeDasharray="2 5" opacity="0.34" transform="rotate(-22 122 84)" />
        <ellipse cx="122" cy="84" rx="68" ry="24" stroke="#07AC86" strokeWidth="0.7" strokeDasharray="1.5 5" opacity="0.28" transform="rotate(20 122 84)" />

        {/* Subtle orbit degree ticks */}
        <line x1="122" y1="36" x2="122" y2="42" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
        <line x1="122" y1="126" x2="122" y2="132" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
        <line x1="22" y1="84" x2="28" y2="84" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
        <line x1="216" y1="84" x2="222" y2="84" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />

        {/* Subtle curved synaptic bridge arcs connecting outer clusters */}
        <path d="M46 52 Q 80 18 122 20" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 4" opacity="0.45" />
        <path d="M122 146 Q 168 148 196 116" stroke="#07AC86" strokeWidth="0.75" strokeDasharray="2 4" opacity="0.4" />

        {/* Secondary distant satellite ring (right-top) */}
        <g transform="translate(194, 48)">
          <polygon
            points="0,-16 14,-8 14,8 0,16 -14,8 -14,-8"
            className="fill-white/70 dark:fill-black/75"
            stroke="#07AC86"
            strokeOpacity="0.55"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="0" r="4.5" fill="#07AC86" fillOpacity="0.22" stroke="#07AC86" strokeWidth="0.9" strokeOpacity="0.75" />
        </g>

        {/* Secondary distant satellite ring (left-bottom) */}
        <g transform="translate(46, 118)">
          <polygon
            points="0,-13 11,-6.5 11,6.5 0,13 -11,6.5 -11,-6.5"
            className="fill-white/70 dark:fill-black/75"
            stroke="#0597F1"
            strokeOpacity="0.52"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="0" r="3" fill="#0597F1" fillOpacity="0.7" />
        </g>

        {/* Isometric bond arms from primary core */}
        <line x1="122" y1="42" x2="122" y2="20" stroke="currentColor" strokeWidth="1.05" strokeDasharray="2 2.5" />
        <line x1="158" y1="62" x2="180" y2="54" stroke="currentColor" strokeWidth="1.15" />
        <line x1="158" y1="104" x2="192" y2="116" stroke="currentColor" strokeWidth="1.1" />
        <line x1="86" y1="62" x2="48" y2="52" stroke="currentColor" strokeWidth="1.1" />
        <line x1="86" y1="104" x2="57" y2="114" stroke="currentColor" strokeWidth="1.15" />
        <line x1="122" y1="124" x2="122" y2="146" stroke="currentColor" strokeWidth="1.05" strokeDasharray="2 2.5" />

        {/* Primary 3D isometric molecular prism */}
        <polygon
          points="122,42 158,62 158,104 122,124 86,104 86,62"
          className="fill-white/90 dark:fill-black/90"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {/* Internal isometric depth facets */}
        <line x1="122" y1="42" x2="122" y2="62" stroke="currentColor" strokeWidth="0.75" opacity="0.32" />
        <line x1="158" y1="104" x2="140" y2="94" stroke="currentColor" strokeWidth="0.75" opacity="0.32" />
        <line x1="86" y1="104" x2="104" y2="94" stroke="currentColor" strokeWidth="0.75" opacity="0.32" />

        {/* Double-bond parallel inner ticks */}
        <line x1="122" y1="51" x2="150" y2="67" stroke="#0597F1" strokeWidth="0.95" strokeOpacity="0.45" />
        <line x1="150" y1="99" x2="122" y2="115" stroke="#07AC86" strokeWidth="0.95" strokeOpacity="0.45" />
        <line x1="94" y1="99" x2="94" y2="67" stroke="currentColor" strokeWidth="0.95" strokeOpacity="0.42" />

        {/* Central resonance ring & precision AI core */}
        <circle cx="122" cy="83" r="21" stroke="currentColor" strokeWidth="0.85" strokeDasharray="2 3" opacity="0.42" />
        <circle cx="122" cy="83" r="13.5" fill="#0597F1" fillOpacity="0.12" stroke="#0597F1" strokeWidth="1.25" strokeOpacity="0.82" />
        <path d="M122 65v6M122 95v6M104 83h6M134 83h6" stroke="#0597F1" strokeWidth="0.85" strokeOpacity="0.45" strokeLinecap="round" />
        <circle cx="122" cy="83" r="5" fill="#07AC86" fillOpacity="0.22" stroke="#07AC86" strokeWidth="1.1" strokeOpacity="0.9" />
        <circle cx="122" cy="83" r="2.2" fill="#07AC86" />

        {/* Primary vertex nodes */}
        <circle cx="122" cy="42" r="2.4" className="fill-white dark:fill-black" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="158" cy="62" r="2.4" className="fill-white dark:fill-black" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="158" cy="104" r="2.4" className="fill-white dark:fill-black" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="122" cy="124" r="2.4" className="fill-white dark:fill-black" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="86" cy="104" r="2.4" className="fill-white dark:fill-black" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="86" cy="62" r="2.4" className="fill-white dark:fill-black" stroke="currentColor" strokeWidth="1.1" />

        {/* Outer terminal nodes */}
        <circle cx="122" cy="20" r="3.6" fill="#0597F1" fillOpacity="0.82" />
        <circle cx="122" cy="20" r="6.5" stroke="#0597F1" strokeWidth="0.7" strokeOpacity="0.32" />
        <circle cx="46" cy="52" r="4.5" className="fill-white dark:fill-black" stroke="#0597F1" strokeWidth="1.2" />
        <circle cx="46" cy="52" r="1.8" fill="#0597F1" fillOpacity="0.8" />
        <circle cx="195" cy="117" r="3.6" fill="#07AC86" fillOpacity="0.78" />
        <rect x="119" y="143" width="6" height="6" rx="1" transform="rotate(45 122 146)" className="fill-white dark:fill-black" stroke="#07AC86" strokeWidth="1.15" />
      </svg>

      {/* Bottom-Right: Free-floating radial adherence dial + floating capsule */}
      <svg
        className="absolute bottom-8 xl:bottom-12 right-[3%] xl:right-[5.5%] w-48 xl:w-56 h-auto text-neutral-400/75 dark:text-zinc-600"
        viewBox="0 0 220 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Crosshair ticks */}
        <path d="M10 18h8M14 14v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.55" />
        <path d="M202 106h8M206 102v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />

        {/* Concentric compass rings (borderless, floating) */}
        <circle cx="112" cy="64" r="52" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 5" opacity="0.45" />
        <circle cx="112" cy="64" r="41" stroke="currentColor" strokeWidth="1" strokeOpacity="0.22" />
        {/* Teal progress arc */}
        <circle
          cx="112"
          cy="64"
          r="41"
          stroke="#07AC86"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="192 258"
          transform="rotate(-110 112 64)"
          strokeOpacity="0.78"
        />
        {/* Radial clock ticks */}
        <line x1="112" y1="8" x2="112" y2="14" stroke="currentColor" strokeWidth="1" opacity="0.55" />
        <line x1="112" y1="114" x2="112" y2="120" stroke="currentColor" strokeWidth="1" opacity="0.55" />
        <line x1="56" y1="64" x2="62" y2="64" stroke="currentColor" strokeWidth="1" opacity="0.55" />
        <line x1="162" y1="64" x2="168" y2="64" stroke="currentColor" strokeWidth="1" opacity="0.55" />

        {/* Floating tilted medical capsule */}
        <g transform="translate(112, 64) rotate(-28)">
          <rect
            x="-28"
            y="-13"
            width="56"
            height="26"
            rx="13"
            className="fill-white dark:fill-black"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <path d="M0 -13h15a13 13 0 0 1 0 26H0V-13z" fill="#0597F1" fillOpacity="0.18" />
          <line x1="0" y1="-13" x2="0" y2="13" stroke="currentColor" strokeWidth="1.2" />
          <line x1="-18" y1="-4.5" x2="-7" y2="-4.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.65" />
          <circle cx="14" cy="-2" r="2" fill="#0597F1" fillOpacity="0.65" />
        </g>

        {/* Orbiting schedule satellite nodes */}
        <circle cx="62" cy="30" r="3" fill="#07AC86" fillOpacity="0.82" />
        <circle cx="164" cy="40" r="3.5" className="fill-white dark:fill-black" stroke="#0597F1" strokeWidth="1.2" />
        <circle cx="152" cy="108" r="2.5" fill="#0597F1" fillOpacity="0.65" />
        <circle cx="70" cy="98" r="2" fill="currentColor" opacity="0.55" />
      </svg>
    </div>
  )
}
