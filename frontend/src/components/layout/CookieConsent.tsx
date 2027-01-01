"use client"

import { useEffect, useState } from "react"
import { Link } from "@/i18n/routing"
import { Cookie } from "lucide-react"

const STORAGE_KEY = "careflow-consent"
const COOKIE_NAME = "careflow-consent"

export type ConsentChoice = "all" | "essential"

function saveConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(STORAGE_KEY, choice)
  } catch {
    // Storage may be unavailable in restricted contexts
  }
  const maxAge = 60 * 60 * 24 * 365
  document.cookie = `${COOKIE_NAME}=${choice}; path=/; max-age=${maxAge}; SameSite=Lax`
}

function readConsent(): ConsentChoice | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === "all" || stored === "essential") return stored
  } catch {
    // Fallback to cookie
  }
  const match = document.cookie.match(/(?:^|;\s*)careflow-consent=(all|essential)/)
  return match ? (match[1] as ConsentChoice) : null
}

/**
 * Low-profile, formal cookie and browser storage consent bar.
 * Sits centered along the bottom edge so it never obscures hero CTAs or badges.
 */
export function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const existing = readConsent()
    if (!existing) {
      setVisible(true)
    }

    const handleOpen = () => setVisible(true)
    window.addEventListener("careflow-open-consent", handleOpen)
    return () => window.removeEventListener("careflow-open-consent", handleOpen)
  }, [])

  const handleChoice = (choice: ConsentChoice) => {
    saveConsent(choice)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie and storage notice"
      className="fixed bottom-20 md:bottom-4 left-3 right-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[min(780px,calc(100vw-2rem))] z-50 rounded-2xl border border-neutral-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md px-4 py-3 shadow-[0_12px_36px_rgba(15,23,42,0.12)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.65)]"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
        <div className="flex items-start sm:items-center gap-2.5 min-w-0 flex-1">
          <Cookie className="h-4 w-4 text-neutral-600 dark:text-zinc-400 shrink-0 mt-0.5 sm:mt-0" />
          <p className="text-xs text-neutral-600 dark:text-zinc-400 leading-relaxed">
            Essential cookies &amp; storage keep sign-in and language settings working; preferences remember your theme. No ad trackers.{" "}
            <Link
              href="/cookies"
              className="text-sky-600 dark:text-sky-400 underline underline-offset-2 hover:opacity-80 whitespace-nowrap"
            >
              Cookie Policy
            </Link>{" "}
            ·{" "}
            <Link
              href="/privacy"
              className="text-sky-600 dark:text-sky-400 underline underline-offset-2 hover:opacity-80 whitespace-nowrap"
            >
              Privacy
            </Link>
          </p>
        </div>

        <div className="flex items-center justify-end gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleChoice("essential")}
            className="px-3 py-1.5 rounded-lg text-xs font-medium border border-neutral-300 dark:border-zinc-700 text-foreground hover:bg-neutral-100 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => handleChoice("all")}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors whitespace-nowrap"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  )
}
