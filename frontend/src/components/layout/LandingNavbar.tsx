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

 // Smooth pill transition with concentric right/top/bottom padding when scrolled
 const navMaxWidth = useTransform(scrollY, [0, 150], ["1040px", "800px"])
 const navLeftPx = useTransform(scrollY, [0, 150], ["16px", "22px"])
 const navRightPx = useTransform(scrollY, [0, 150], ["16px", "6px"])
 const navPy = useTransform(scrollY, [0, 150], ["8px", "6px"])
 const navRadius = useTransform(scrollY, [0, 150], ["12px", "9999px"])
 const btnRadius = useTransform(scrollY, [0, 150], ["8px", "9999px"])
 const bgOpacity = useTransform(scrollY, [0, 150], [0, 1])
 const navShadow = useTransform(
  scrollY,
  [0, 150],
  ["0px 0px 0px rgba(0,0,0,0)", "0px 8px 30px rgba(0,0,0,0.08)"]
 )
 const logoSize = useTransform(scrollY, [0, 150], [32, 28])

 const [isScrolled, setIsScrolled] = useState(false)
 useEffect(() => {
  // Sync immediately on mount so scroll-restoration at the footer stays pill-shaped
  setIsScrolled(scrollY.get() > 50)
  return scrollY.on("change", (latest) => {
   setIsScrolled(latest > 50)
  })
 }, [scrollY])

 const tAuth = useTranslations("Auth")

 return (
  <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
   <div className="relative mx-auto w-full max-w-[1440px] flex items-center justify-between lg:justify-center gap-2">
    {/* Primary Navbar — centered relative to the full viewport on lg+ */}
    <motion.nav
     style={{
      maxWidth: navMaxWidth,
      paddingLeft: navLeftPx,
      paddingRight: navRightPx,
      paddingTop: navPy,
      paddingBottom: navPy,
      borderRadius: navRadius,
      boxShadow: navShadow,
     }}
     className="pointer-events-auto flex-1 min-w-0 lg:flex-none lg:w-[calc(100vw-240px)] flex items-center justify-between gap-2 relative z-10"
    >
     {/* Animated background to avoid interpolating CSS variables */}
     <motion.div
      style={{
       opacity: bgOpacity,
       borderRadius: navRadius,
      }}
      className="absolute inset-0 bg-card/95 border border-border backdrop-blur-xl -z-10"
     />

     {/* Logo */}
     <Link href="/" className="flex items-center gap-1.5 sm:gap-2 shrink-0 min-w-0">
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

     {/* Nav Links — pinned dead-center on the viewport (50% of centered nav) */}
     <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 lg:absolute lg:left-1/2 lg:-translate-x-1/2 whitespace-nowrap">
      <a href="#features" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">Features</a>
      <a href="#how-it-works" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">How It Works</a>
      <a href="#testimonials" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">Stories</a>
      <a href="#faq" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">FAQ</a>
     </div>

     {/* CTA Buttons */}
     <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
      <Link
       href="/login"
       className="hidden sm:inline-flex text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors px-2.5 md:px-3.5 py-2 whitespace-nowrap text-center"
      >
       {tAuth("signIn")}
      </Link>
      <motion.div style={{ borderRadius: btnRadius }} className="overflow-hidden">
       <Link
        href="/register"
        className={cn(
         "btn-glow text-xs sm:text-sm font-semibold bg-sky-500 text-white shadow-sm hover:bg-sky-600 dark:bg-sky-500 dark:hover:bg-sky-400 transition-colors whitespace-nowrap text-center inline-flex items-center justify-center rounded-[inherit]",
         isScrolled ? "px-4 py-2" : "px-3 sm:px-5 py-2 sm:py-2.5"
        )}
       >
        {tAuth("signUp")}
       </Link>
      </motion.div>
     </div>
    </motion.nav>

    {/* Utility controls: inline on < lg, anchored right on lg+ so navbar stays centered */}
    <div className="pointer-events-auto flex items-center gap-1 sm:gap-2 shrink-0 lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 z-10">
     <ThemeToggle />
     <LanguageSwitcher />
    </div>
   </div>
  </header>
 )
}
