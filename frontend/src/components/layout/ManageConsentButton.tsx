"use client"

import { SlidersHorizontal } from "lucide-react"

export function ManageConsentButton() {
  const openBanner = () => {
    window.dispatchEvent(new Event("careflow-open-consent"))
  }

  return (
    <button
      type="button"
      onClick={openBanner}
      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-neutral-300 dark:border-zinc-700 text-foreground hover:bg-neutral-100 dark:hover:bg-zinc-900 transition-colors"
    >
      <SlidersHorizontal className="h-4 w-4" />
      Manage Cookie Preferences
    </button>
  )
}
