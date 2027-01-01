"use client"

import { Check } from "lucide-react"

function PatientsIllustration() {
  return (
    <svg
      viewBox="0 0 280 156"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto text-neutral-400 dark:text-zinc-600"
      aria-hidden="true"
    >
      {/* Subtle reference grid & corner ticks */}
      <path d="M16 20h8M20 16v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      <path d="M256 132h8M260 128v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      <line x1="28" y1="136" x2="252" y2="136" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 5" opacity="0.4" />

      {/* Left vertical chronological timeline */}
      <line x1="58" y1="30" x2="58" y2="124" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 4" opacity="0.65" />
      <circle cx="58" cy="40" r="5" className="fill-white dark:fill-black" stroke="#0597F1" strokeWidth="1.8" />
      <circle cx="58" cy="78" r="5" fill="#07AC86" />
      <circle cx="58" cy="114" r="5" className="fill-white dark:fill-black" stroke="currentColor" strokeWidth="1.5" />
      {/* Connector stems */}
      <line x1="63" y1="40" x2="88" y2="40" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
      <line x1="63" y1="78" x2="88" y2="78" stroke="#07AC86" strokeWidth="1" strokeOpacity="0.6" />
      <line x1="63" y1="114" x2="88" y2="114" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />

      {/* Primary report card */}
      <rect
        x="88"
        y="24"
        width="148"
        height="100"
        rx="14"
        className="fill-white dark:fill-black"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      {/* Card header */}
      <rect x="104" y="38" width="46" height="6" rx="3" fill="#0597F1" fillOpacity="0.32" />
      <circle cx="216" cy="41" r="6" fill="#07AC86" fillOpacity="0.16" stroke="#07AC86" strokeWidth="1.1" />
      <path d="M213 41l2 2 4-4" stroke="#07AC86" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Metric bar rows */}
      <line x1="104" y1="58" x2="220" y2="58" stroke="currentColor" strokeWidth="0.7" opacity="0.25" />
      <rect x="104" y="68" width="116" height="6" rx="3" fill="currentColor" fillOpacity="0.12" />
      <rect x="104" y="68" width="74" height="6" rx="3" fill="#0597F1" fillOpacity="0.72" />
      <rect x="104" y="84" width="116" height="6" rx="3" fill="currentColor" fillOpacity="0.12" />
      <rect x="104" y="84" width="96" height="6" rx="3" fill="#07AC86" fillOpacity="0.75" />
      <rect x="104" y="100" width="116" height="6" rx="3" fill="currentColor" fillOpacity="0.12" />
      <rect x="104" y="100" width="52" height="6" rx="3" fill="currentColor" fillOpacity="0.4" />

      {/* Secondary floating shadow tab */}
      <rect
        x="212"
        y="94"
        width="36"
        height="36"
        rx="10"
        className="fill-white dark:fill-black"
        stroke="#0597F1"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <path d="M222 112h6l2.5-6 3.5 11 2.5-5h4" stroke="#0597F1" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CaregiversIllustration() {
  return (
    <svg
      viewBox="0 0 280 156"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto text-neutral-400 dark:text-zinc-600"
      aria-hidden="true"
    >
      <path d="M16 20h8M20 16v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      <path d="M256 132h8M260 128v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />

      {/* Care circle orbital tracks */}
      <circle cx="140" cy="78" r="56" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 5" opacity="0.5" />
      <circle cx="140" cy="78" r="38" stroke="#07AC86" strokeWidth="0.85" strokeDasharray="2 4" opacity="0.38" />
      {/* Active adherence arc */}
      <circle
        cx="140"
        cy="78"
        r="56"
        stroke="#0597F1"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="112 352"
        transform="rotate(-90 140 78)"
        strokeOpacity="0.78"
      />

      {/* Connector spokes */}
      <line x1="140" y1="54" x2="140" y2="22" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
      <line x1="162" y1="88" x2="198" y2="108" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <line x1="118" y1="88" x2="82" y2="108" stroke="currentColor" strokeWidth="1" opacity="0.5" />

      {/* Central heart / care core */}
      <circle
        cx="140"
        cy="78"
        r="24"
        className="fill-white dark:fill-black"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M140 72.5c-3.1-3.8-9-3.8-12 0-2.8 3.6-2.4 8.8 12 16.5 14.4-7.7 14.8-12.9 12-16.5-3-3.8-8.9-3.8-12 0z"
        fill="#07AC86"
        fillOpacity="0.18"
        stroke="#07AC86"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Top node: reminder bell */}
      <circle cx="140" cy="22" r="11" className="fill-white dark:fill-black" stroke="#0597F1" strokeWidth="1.25" />
      <path d="M136.5 23.5h7l-1-3.5a2.5 2.5 0 0 0-5 0l-1 3.5zm2.2 1.8a1.5 1.5 0 0 0 2.6 0" stroke="#0597F1" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Bottom-left node: capsule schedule */}
      <g transform="translate(82, 108)">
        <circle cx="0" cy="0" r="14" className="fill-white dark:fill-black" stroke="currentColor" strokeWidth="1.2" />
        <g transform="rotate(-30)">
          <rect x="-8" y="-3.8" width="16" height="7.6" rx="3.8" stroke="#0597F1" strokeWidth="1.2" />
          <line x1="0" y1="-3.8" x2="0" y2="3.8" stroke="#0597F1" strokeWidth="1.1" />
        </g>
      </g>

      {/* Bottom-right node: visit calendar check */}
      <g transform="translate(198, 108)">
        <circle cx="0" cy="0" r="14" className="fill-white dark:fill-black" stroke="currentColor" strokeWidth="1.2" />
        <rect x="-6.5" y="-5" width="13" height="11" rx="2" stroke="#07AC86" strokeWidth="1.2" />
        <line x1="-6.5" y1="-1.5" x2="6.5" y2="-1.5" stroke="#07AC86" strokeWidth="1" />
        <path d="M-2.5 2.5l1.8 1.8 3.2-3.2" stroke="#07AC86" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Outer subtle orbit nodes */}
      <circle cx="62" cy="54" r="3" fill="#0597F1" fillOpacity="0.65" />
      <circle cx="218" cy="58" r="3" fill="#07AC86" fillOpacity="0.65" />
    </svg>
  )
}

function ProvidersIllustration() {
  return (
    <svg
      viewBox="0 0 280 156"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto text-neutral-400 dark:text-zinc-600"
      aria-hidden="true"
    >
      <path d="M16 20h8M20 16v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      <path d="M256 132h8M260 128v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />

      {/* Main clinical dashboard wireframe */}
      <rect
        x="34"
        y="24"
        width="196"
        height="108"
        rx="14"
        className="fill-white dark:fill-black"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      {/* Top chrome line */}
      <line x1="34" y1="44" x2="230" y2="44" stroke="currentColor" strokeWidth="0.9" opacity="0.35" />
      <circle cx="48" cy="34" r="2.6" fill="#0597F1" fillOpacity="0.7" />
      <circle cx="58" cy="34" r="2.6" fill="#07AC86" fillOpacity="0.7" />
      <circle cx="68" cy="34" r="2.6" fill="currentColor" fillOpacity="0.28" />

      {/* Left patient list rows */}
      <rect x="46" y="56" width="52" height="12" rx="4" fill="currentColor" fillOpacity="0.08" />
      <circle cx="54" cy="62" r="3" fill="#0597F1" fillOpacity="0.65" />
      <rect x="61" y="60.5" width="30" height="3" rx="1.5" fill="currentColor" fillOpacity="0.38" />

      <rect x="46" y="76" width="52" height="12" rx="4" fill="#0597F1" fillOpacity="0.12" stroke="#0597F1" strokeOpacity="0.4" strokeWidth="0.8" />
      <circle cx="54" cy="82" r="3" fill="#07AC86" fillOpacity="0.8" />
      <rect x="61" y="80.5" width="26" height="3" rx="1.5" fill="currentColor" fillOpacity="0.45" />

      <rect x="46" y="96" width="52" height="12" rx="4" fill="currentColor" fillOpacity="0.08" />
      <circle cx="54" cy="102" r="3" fill="currentColor" fillOpacity="0.35" />
      <rect x="61" y="100.5" width="28" height="3" rx="1.5" fill="currentColor" fillOpacity="0.32" />

      {/* Divider */}
      <line x1="110" y1="54" x2="110" y2="120" stroke="currentColor" strokeWidth="0.8" opacity="0.28" />

      {/* Right vitals trend chart */}
      <line x1="124" y1="68" x2="216" y2="68" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 4" opacity="0.35" />
      <line x1="124" y1="88" x2="216" y2="88" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 4" opacity="0.35" />
      <line x1="124" y1="108" x2="216" y2="108" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 4" opacity="0.35" />
      <path
        d="M124 100 C138 82, 152 94, 166 74 C180 58, 198 76, 214 60"
        stroke="#0597F1"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M124 106 C142 102, 156 84, 174 88 C190 92, 200 72, 214 78"
        stroke="#07AC86"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="166" cy="74" r="3" fill="#0597F1" stroke="#FFFFFF" strokeWidth="1.2" />
      <circle cx="214" cy="60" r="3" fill="#0597F1" />

      {/* Floating clinical cross badge */}
      <g transform="translate(230, 32)">
        <circle cx="0" cy="0" r="15" className="fill-white dark:fill-black" stroke="#07AC86" strokeWidth="1.25" />
        <path d="M-5.5 0h11M0 -5.5v11" stroke="#07AC86" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  )
}

const audiences = [
  {
    title: "Patients",
    summary:
      "Turn dense lab reports into structured summaries, spot flagged values quickly, and keep your full history in one place.",
    points: [
      "PDF and image report analysis",
      "Chronological health timeline",
      "CareBot context grounded in your records",
    ],
    Illustration: PatientsIllustration,
  },
  {
    title: "Caregivers & Families",
    summary:
      "Coordinate prescriptions, daily dose reminders, and upcoming doctor visits for parents or dependents without paper clutter.",
    points: [
      "Medication schedules and adherence tracking",
      "Browser push reminders for upcoming doses",
      "8-language interface with senior-friendly controls",
    ],
    Illustration: CaregiversIllustration,
  },
  {
    title: "Healthcare Providers",
    summary:
      "Review patient records before consultations, manage appointment requests, and update prescriptions synced straight to patients.",
    points: [
      "Dedicated role-isolated provider portal",
      "Structured patient directory and histories",
      "Instant appointment and prescription updates",
    ],
    Illustration: ProvidersIllustration,
  },
]

export function UseCasesSection() {
  return (
    <section id="use-cases" className="py-28 relative overflow-hidden bg-white dark:bg-black transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
            Who It&apos;s Built For
          </h2>
          <p className="text-neutral-600 dark:text-zinc-400 text-lg leading-relaxed">
            Practical workflows designed around real everyday coordination between patients, families, and clinicians.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {audiences.map(({ title, summary, points, Illustration }) => (
            <article
              key={title}
              className="group flex flex-col rounded-3xl border border-neutral-200 dark:border-zinc-800 bg-neutral-50/60 dark:bg-zinc-950 p-6 sm:p-7 hover:border-neutral-300 dark:hover:border-zinc-700 transition-colors duration-300"
            >
              <div className="rounded-2xl border border-neutral-200/80 dark:border-zinc-800/80 bg-white dark:bg-black p-4 mb-6">
                <Illustration />
              </div>

              <h3 className="text-xl font-semibold text-foreground tracking-tight mb-2.5">
                {title}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-zinc-400 leading-relaxed mb-6 flex-1">
                {summary}
              </p>

              <ul className="space-y-2.5 pt-5 border-t border-neutral-200/70 dark:border-zinc-800/80 md:min-h-[5.75rem]">
                {points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-zinc-300"
                  >
                    <Check className="h-4 w-4 text-[#07AC86] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
