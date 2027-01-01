"use client"

import { Link } from "@/i18n/routing"
import Image from "next/image"
import { ArrowLeft, ChevronRight } from "lucide-react"
import { useAuthStore } from "@/store/authStore"

export default function NotFound() {
  const user = useAuthStore((state) => state.user)
  const isDoctor =
    user?.role === "doctor" || user?.role === "provider" || user?.role === "admin"
  const dashboardHref = isDoctor ? "/doctor/dashboard" : "/dashboard"
  const homeHref = isDoctor ? "/doctor/dashboard" : "/"
  const homeText = isDoctor ? "Back to Provider Portal" : "Back to Homepage"

  return (
    <div className="min-h-[100dvh] bg-white dark:bg-black flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden font-sans transition-colors duration-300">
      {/* Subtle architectural dot backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
        aria-hidden="true"
      />

      <main className="relative z-10 w-full max-w-lg text-center flex flex-col items-center">
        {/* Bespoke CareFlow 404 technical doodle illustration */}
        <svg
          className="w-full max-w-[360px] h-auto mb-6 text-neutral-400 dark:text-zinc-600"
          viewBox="0 0 360 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Illustration of a disconnected signal and missing medical chart"
        >
          {/* Registration crosshairs */}
          <path d="M18 24h10M23 19v10" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.55" />
          <path d="M332 162h10M337 157v10" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.5" />
          <path d="M326 28h8M330 24v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />

          {/* Dashed orbital ring */}
          <ellipse cx="180" cy="96" rx="134" ry="62" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 6" opacity="0.45" />

          {/* Left disconnected ECG line */}
          <path
            d="M24 102h46l9-18 10 34 11-28 8 12h22"
            stroke="#0597F1"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.85"
          />
          <circle cx="130" cy="102" r="3.5" className="fill-white dark:fill-black" stroke="#0597F1" strokeWidth="1.8" />

          {/* Right disconnected flatline */}
          <path
            d="M230 102h106"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="4 6"
            opacity="0.65"
          />
          <circle cx="230" cy="102" r="3.5" className="fill-white dark:fill-black" stroke="#07AC86" strokeWidth="1.8" />

          {/* Center floating isometric missing report */}
          <g transform="translate(180, 92)">
            {/* Shadow plate */}
            <polygon
              points="0,48 -42,24 0,0 42,24"
              className="fill-neutral-100/80 dark:fill-zinc-950"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="3 3"
              opacity="0.7"
            />
            {/* Tilted sheet */}
            <g transform="translate(0, -18) rotate(-6)">
              <rect
                x="-32"
                y="-42"
                width="64"
                height="80"
                rx="10"
                className="fill-white dark:fill-black"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <rect x="-20" y="-28" width="26" height="5" rx="2.5" fill="#0597F1" fillOpacity="0.35" />
              <line x1="-20" y1="-12" x2="20" y2="-12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.35" />
              <line x1="-20" y1="-1" x2="12" y2="-1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.35" />
              <line x1="-20" y1="10" x2="16" y2="10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.35" />
              {/* Magnifying glass searching the empty corner */}
              <g transform="translate(18, 22)">
                <circle cx="0" cy="0" r="14" className="fill-white dark:fill-black" stroke="#07AC86" strokeWidth="2" />
                <line x1="10" y1="10" x2="21" y2="21" stroke="#07AC86" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M-4 -4l8 8M4 -4l-8 8" stroke="#0597F1" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
              </g>
            </g>
          </g>

          {/* Small floating satellite dots */}
          <circle cx="88" cy="48" r="3" fill="#07AC86" fillOpacity="0.7" />
          <circle cx="272" cy="52" r="2.5" fill="#0597F1" fillOpacity="0.7" />
          <circle cx="256" cy="146" r="3" stroke="currentColor" strokeWidth="1.1" opacity="0.5" />
        </svg>

        <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-zinc-500 mb-3">
          Error 404
        </p>

        <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-foreground tracking-tight mb-4">
          Page Not Found
        </h1>

        <p className="text-neutral-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed max-w-md mb-8">
          We could not locate this page or clinical route. The link may have moved, or the address may be incomplete. Your account and records remain safe.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
          <Link
            href={homeHref}
            className="w-full sm:w-auto px-7 py-3 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {homeText}
          </Link>

          <Link
            href={dashboardHref}
            className="w-full sm:w-auto px-7 py-3 rounded-full border border-neutral-300 dark:border-zinc-700 text-foreground font-semibold text-sm inline-flex items-center justify-center gap-1.5 hover:bg-neutral-100 dark:hover:bg-zinc-900 transition-colors"
          >
            Open Dashboard
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Footer branding & quick sitemap link */}
        <div className="mt-12 flex items-center justify-center gap-4 text-xs text-neutral-500 dark:text-zinc-500">
          <span className="inline-flex items-center gap-1.5">
            <Image src="/favicon.svg" alt="CareFlow AI" width={14} height={14} />
            <span className="font-brand font-semibold text-foreground/80">CareFlow AI</span>
          </span>
          <span aria-hidden="true">·</span>
          <Link href="/sitemap" className="hover:text-foreground transition-colors underline underline-offset-4">
            View Sitemap
          </Link>
        </div>
      </main>
    </div>
  )
}
