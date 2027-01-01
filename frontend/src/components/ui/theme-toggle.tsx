"use client"

import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"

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
  <Button
   variant="ghost"
   size="icon"
   onClick={toggle}
   aria-label={isDark ? "Switch to Light mode" : "Switch to Dark mode"}
   className="rounded-full w-10 h-10 bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors"
  >
   {isDark ? (
    <Moon className="h-[1.15rem] w-[1.15rem]" />
   ) : (
    <Sun className="h-[1.15rem] w-[1.15rem]" />
   )}
   <span className="sr-only">Toggle theme</span>
  </Button>
 )
}
