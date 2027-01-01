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
 * Clean, formal cookie and browser storage consent banner.
 * Discloses essential vs. preference storage without dark patterns.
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
      className="fixed bottom-20 md:bottom-5 left-3 right-3 sm:left-auto sm:right-5 sm:max-w-md z-50 rounded-2xl border border-neutral-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md p-5 shadow-[0_16px_48px_rgba(15,23,42,0.12)] dark:shadow-[0_18px_52px_rgba(0,0,0,0.6)]"
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 h-9 w-9 rounded-xl bg-neutral-100 dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 flex items-center justify-center shrink-0">
          <Cookie className="h-4 w-4 text-neutral-700 dark:text-zinc-300" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold text-foreground mb-1">
            Cookies &amp; Local Storage
          </h2>
          <p className="text-xs text-neutral-600 dark:text-zinc-400 leading-relaxed">
            CareFlow AI uses essential cookies and browser storage for sign-in sessions, language preference, and security. Optional preference storage remembers your theme and translation settings. We do not use advertising trackers.{" "}
            <Link
              href="/cookies"
              className="text-sky-600 dark:text-sky-400 underline underline-offset-2 hover:opacity-80"
            >
              Cookie Policy
            </Link>{" "}
            ·{" "}
            <Link
              href="/privacy"
              className="text-sky-600 dark:text-sky-400 underline underline-offset-2 hover:opacity-80"
            >
              Privacy
            </Link>
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleChoice("essential")}
          className="px-3.5 py-2 rounded-lg text-xs font-medium border border-neutral-300 dark:border-zinc-700 text-foreground hover:bg-neutral-100 dark:hover:bg-zinc-900 transition-colors"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => handleChoice("all")}
          className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
        >
          Accept All
        </button>
      </div>
    </div>
  )
}
