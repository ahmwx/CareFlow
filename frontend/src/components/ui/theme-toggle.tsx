"use client"

import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "@/components/theme-provider"

export function ThemeToggle() {
 const { resolvedTheme, setTheme } = useTheme()
 const [mounted, setMounted] = useState(false)

 useEffect(() => {
  setMounted(true)
 }, [])

 const toggle = () => {
  setTheme(resolvedTheme === "light" ? "dark" : "light")
 }

 const isDark = mounted && resolvedTheme === "dark"

 return (
  <button
   type="button"
   onClick={toggle}
   aria-label={isDark ? "Switch to Light mode" : "Switch to Dark mode"}
   className="inline-flex items-center justify-center rounded-full w-10 h-10 bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-zinc-700 focus:outline-none transition-colors cursor-pointer"
  >
   {isDark ? (
    <Moon className="h-5 w-5" />
   ) : (
    <Sun className="h-5 w-5" />
   )}
   <span className="sr-only">Toggle theme</span>
  </button>
 )
}
