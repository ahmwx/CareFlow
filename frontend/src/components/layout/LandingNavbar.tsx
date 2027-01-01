"use client"

import { Link } from "@/i18n/routing"
import Image from "next/image"
import { motion, useScroll, useSpring, useTransform } from "framer-motion"

import { ThemeToggle } from "@/components/ui/theme-toggle"
import { LanguageSwitcher } from "@/components/ui/language-switcher"
import { useTranslations } from "next-intl"

export function LandingNavbar() {
 const { scrollY } = useScroll()

 // Spring-damped scroll value eliminates discrete mouse-wheel stepping for silky motion
 const smoothScroll = useSpring(scrollY, {
  stiffness: 180,
  damping: 32,
  mass: 0.45,
  restDelta: 0.5,
 })

 // Continuous smooth morph from full header to concentric floating pill over 0..180px
 const navMaxWidth = useTransform(smoothScroll, [0, 180], ["1040px", "800px"])
 const navLeftPx = useTransform(smoothScroll, [0, 180], ["16px", "22px"])
 const navRightPx = useTransform(smoothScroll, [0, 180], ["16px", "6px"])
 const navPy = useTransform(smoothScroll, [0, 180], ["8px", "6px"])
 const navRadius = useTransform(smoothScroll, [0, 180], ["12px", "9999px"])
 const btnRadius = useTransform(smoothScroll, [0, 180], ["8px", "9999px"])
 const btnPx = useTransform(smoothScroll, [0, 180], ["20px", "16px"])
 const btnPy = useTransform(smoothScroll, [0, 180], ["10px", "8px"])
 const bgOpacity = useTransform(smoothScroll, [0, 140], [0, 1])
 const borderOpacity = useTransform(smoothScroll, [0, 140], [0, 1])
 const navShadow = useTransform(
  smoothScroll,
  [0, 180],
  ["0px 0px 0px rgba(0,0,0,0)", "0px 10px 34px rgba(0,0,0,0.09)"]
 )
 const logoSize = useTransform(smoothScroll, [0, 180], [32, 28])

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
     className="pointer-events-auto flex-1 min-w-0 lg:flex-none lg:w-[calc(100vw-240px)] flex items-center justify-between gap-2 relative z-10 will-change-[max-width,padding,border-radius]"
    >
     {/* Animated surface layer so backdrop-blur + border fade in fluidly */}
     <motion.div
      style={{
       opacity: bgOpacity,
       borderRadius: navRadius,
      }}
      className="absolute inset-0 bg-card/90 backdrop-blur-xl -z-10 will-change-[opacity,border-radius]"
     />
     <motion.div
      style={{
       opacity: borderOpacity,
       borderRadius: navRadius,
      }}
      className="pointer-events-none absolute inset-0 border border-border -z-10"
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

     {/* Nav Links — pinned dead-center on the viewport */}
     <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 lg:absolute lg:left-1/2 lg:-translate-x-1/2 whitespace-nowrap">
      <a href="#features" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">Features</a>
      <a href="#how-it-works" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">How It Works</a>
      <a href="#testimonials" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">Stories</a>
      <a href="#faq" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">FAQ</a>
     </div>

     {/* CTA Buttons — continuously interpolated padding & radius (zero snap on scroll or refresh) */}
     <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
      <Link
       href="/login"
       className="hidden sm:inline-flex text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors px-2.5 md:px-3.5 py-2 whitespace-nowrap text-center"
      >
       {tAuth("signIn")}
      </Link>
      <motion.div
       style={{ borderRadius: btnRadius }}
       className="btn-glow overflow-hidden will-change-[border-radius] bg-sky-500 hover:bg-sky-600 dark:bg-sky-500 dark:hover:bg-sky-400 transition-colors"
      >
       <Link
        href="/register"
        className="block text-xs sm:text-sm font-semibold text-white shadow-sm whitespace-nowrap text-center"
       >
        <motion.span
         style={{ paddingLeft: btnPx, paddingRight: btnPx, paddingTop: btnPy, paddingBottom: btnPy }}
         className="inline-flex items-center justify-center"
        >
         {tAuth("signUp")}
        </motion.span>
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
