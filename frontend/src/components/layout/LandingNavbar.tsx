"use client"

import { useState, useEffect } from "react"
import { Link } from "@/i18n/routing"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { motion, useScroll, useTransform } from "framer-motion"

import { ThemeToggle } from "@/components/ui/theme-toggle"
import { LanguageSwitcher } from "@/components/ui/language-switcher"
import { useTranslations } from "next-intl"

export function LandingNavbar() {
 const { scrollY } = useScroll()

 // Interpolate width smoothly while keeping space for utility controls
 const navMaxWidth = useTransform(scrollY, [0, 150], ["1152px", "880px"])
 const navPx = useTransform(scrollY, [0, 150], ["12px", "24px"])
 const navPy = useTransform(scrollY, [0, 150], ["8px", "10px"])
 const navRadius = useTransform(scrollY, [0, 150], ["12px", "9999px"])
 const bgOpacity = useTransform(scrollY, [0, 150], [0, 1])
 const navShadow = useTransform(scrollY, [0, 150], ["0px 0px 0px rgba(0,0,0,0)", "0px 8px 30px rgba(0,0,0,0.06)"])
 const logoSize = useTransform(scrollY, [0, 150], [32, 28])

 const [isScrolled, setIsScrolled] = useState(false)
 useEffect(() => {
  return scrollY.on("change", (latest) => {
   setIsScrolled(latest > 50)
  })
 }, [scrollY])

 const tAuth = useTranslations("Auth")

 return (
  <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
   <div className="mx-auto flex items-center justify-center gap-1.5 sm:gap-3 w-full max-w-[1360px]">
    {/* Primary Navbar */}
    <motion.nav
     style={{
      maxWidth: navMaxWidth,
      paddingLeft: navPx,
      paddingRight: navPx,
      paddingTop: navPy,
      paddingBottom: navPy,
      borderRadius: navRadius,
      boxShadow: navShadow,
     }}
     className="pointer-events-auto flex-1 min-w-0 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-2 lg:gap-4 relative z-10"
    >
     {/* Animated background to avoid interpolating CSS variables */}
     <motion.div
      style={{
       opacity: bgOpacity,
       borderRadius: navRadius,
      }}
      className="absolute inset-0 bg-card/95 border border-border backdrop-blur-xl -z-10"
     />

     {/* Logo (left column) */}
     <Link href="/" className="flex items-center gap-1.5 sm:gap-2 shrink-0 justify-self-start min-w-0">
      <motion.div style={{ width: logoSize, height: logoSize }} className="relative shrink-0">
       <Image
        src="/favicon.svg"
        alt="CareFlow AI Logo"
        fill
        className="object-contain"
        priority
       />
      </motion.div>
      <span className="font-brand text-base sm:text-xl font-bold tracking-tight whitespace-nowrap text-foreground">
       CareFlow <span className="text-sky-500 dark:text-sky-400">AI</span>
      </span>
     </Link>

     {/* Nav Links (mathematically centered middle column on lg+) */}
     <div className="hidden lg:flex items-center justify-center gap-6 xl:gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 justify-self-center whitespace-nowrap">
      <a href="#features" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">Features</a>
      <a href="#how-it-works" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">How It Works</a>
      <a href="#testimonials" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">Stories</a>
      <a href="#faq" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">FAQ</a>
     </div>

     {/* CTA Buttons (right column) */}
     <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 justify-self-end">
      <Link
       href="/login"
       className="hidden sm:inline-flex text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors px-2.5 md:px-3.5 py-2 whitespace-nowrap text-center"
      >
       {tAuth("signIn")}
      </Link>
      <Link
       href="/register"
       className={cn(
        "btn-glow text-xs sm:text-sm font-semibold bg-sky-500 text-white shadow-sm hover:bg-sky-600 dark:bg-sky-500 dark:hover:bg-sky-400 transition-all whitespace-nowrap text-center",
        isScrolled ? "px-3 sm:px-4 py-1.5 sm:py-2 rounded-full" : "px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg"
       )}
      >
       {tAuth("signUp")}
      </Link>
     </div>
    </motion.nav>

    {/* Utility controls kept inline so they never overlap CTA buttons */}
    <div className="pointer-events-auto flex items-center gap-1 sm:gap-2 shrink-0 z-10">
     <ThemeToggle />
     <LanguageSwitcher />
    </div>
   </div>
  </header>
 )
}
