"use client"

import { useState, useEffect } from "react"
import { Link } from "@/i18n/routing"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { motion, useScroll, useSpring, useTransform } from "framer-motion"

import { ThemeToggle } from "@/components/ui/theme-toggle"
import { LanguageSwitcher } from "@/components/ui/language-switcher"
import { useTranslations } from "next-intl"

const navItems = [
 { label: "Features", href: "#features" },
 { label: "How It Works", href: "#how-it-works" },
 { label: "Use Cases", href: "#use-cases" },
 { label: "FAQ", href: "#faq" },
]

export function LandingNavbar() {
 const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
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

 // Close mobile drawer on Escape
 useEffect(() => {
  if (!mobileMenuOpen) return
  const onKeyDown = (e: KeyboardEvent) => {
   if (e.key === "Escape") setMobileMenuOpen(false)
  }
  window.addEventListener("keydown", onKeyDown)
  return () => window.removeEventListener("keydown", onKeyDown)
 }, [mobileMenuOpen])

 return (
  <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
   {/* MOBILE NAVBAR (< lg): Logo left + clean hamburger right — zero overlap at any width */}
   <div className="lg:hidden pointer-events-auto relative mx-auto w-full max-w-2xl">
    <div className="flex items-center justify-between h-14 px-4 rounded-2xl bg-white/90 dark:bg-zinc-950/90 backdrop-blur-xl border border-neutral-200/80 dark:border-zinc-800/80 shadow-sm">
     <Link
      href="/"
      onClick={() => setMobileMenuOpen(false)}
      className="flex items-center gap-2 shrink-0"
     >
      <Image
       src="/favicon.svg"
       alt="CareFlow AI Logo"
       width={28}
       height={28}
       className="h-7 w-7"
       priority
      />
      <span className="font-brand text-lg font-bold tracking-tight whitespace-nowrap text-foreground">
       CareFlow <span className="text-sky-500 dark:text-sky-400">AI</span>
      </span>
     </Link>

     <button
      type="button"
      onClick={() => setMobileMenuOpen((prev) => !prev)}
      aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
      aria-expanded={mobileMenuOpen}
      className="inline-flex items-center justify-center h-10 w-10 rounded-xl text-foreground hover:bg-neutral-100 dark:hover:bg-zinc-900 transition-colors"
     >
      {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
     </button>
    </div>

    {/* Mobile Dropdown Sheet */}
    {mobileMenuOpen && (
     <div className="mt-2 rounded-2xl border border-neutral-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl shadow-xl p-4 space-y-4">
      <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
       {navItems.map((item) => (
        <a
         key={item.href}
         href={item.href}
         onClick={() => setMobileMenuOpen(false)}
         className="px-3 py-2.5 rounded-xl text-sm font-medium text-neutral-700 dark:text-zinc-200 hover:bg-neutral-100 dark:hover:bg-zinc-900 transition-colors"
        >
         {item.label}
        </a>
       ))}
      </nav>

      <div className="flex items-center justify-between pt-3 border-t border-neutral-200 dark:border-zinc-800 px-1">
       <span className="text-xs font-medium text-neutral-500 dark:text-zinc-400">
        Appearance &amp; Language
       </span>
       <div className="flex items-center gap-2">
        <ThemeToggle />
        <LanguageSwitcher />
       </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 pt-2">
       <Link
        href="/login"
        onClick={() => setMobileMenuOpen(false)}
        className="h-10 rounded-xl border border-neutral-300 dark:border-zinc-700 text-foreground text-sm font-semibold flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-zinc-900 transition-colors"
       >
        {tAuth("signIn")}
       </Link>
       <Link
        href="/register"
        onClick={() => setMobileMenuOpen(false)}
        className="h-10 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold flex items-center justify-center transition-colors"
       >
        {tAuth("signUp")}
       </Link>
      </div>
     </div>
    )}
   </div>

   {/* DESKTOP NAVBAR (lg+): Centered spring-morphed pill + right utility controls */}
   <div className="hidden lg:flex relative mx-auto w-full max-w-[1440px] items-center justify-center gap-2">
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
     className="pointer-events-auto flex-none w-[calc(100vw-240px)] flex items-center justify-between gap-2 relative z-10 will-change-[max-width,padding,border-radius]"
    >
     <motion.div
      style={{ opacity: bgOpacity, borderRadius: navRadius }}
      className="absolute inset-0 bg-card/90 backdrop-blur-xl -z-10 will-change-[opacity,border-radius]"
     />
     <motion.div
      style={{ opacity: borderOpacity, borderRadius: navRadius }}
      className="pointer-events-none absolute inset-0 border border-border -z-10"
     />

     {/* Logo */}
     <Link href="/" className="flex items-center gap-2 shrink-0 min-w-0">
      <motion.div style={{ width: logoSize, height: logoSize }} className="relative shrink-0">
       <Image
        src="/favicon.svg"
        alt="CareFlow AI Logo"
        fill
        className="object-contain"
        priority
       />
      </motion.div>
      <span className="font-brand text-xl font-bold tracking-tight whitespace-nowrap text-foreground">
       CareFlow <span className="text-sky-500 dark:text-sky-400">AI</span>
      </span>
     </Link>

     {/* Dead-center nav links */}
     <div className="flex items-center gap-6 xl:gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 absolute left-1/2 -translate-x-1/2 whitespace-nowrap">
      {navItems.map((item) => (
       <a
        key={item.href}
        href={item.href}
        className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
       >
        {item.label}
       </a>
      ))}
     </div>

     {/* CTAs */}
     <div className="flex items-center gap-2 shrink-0">
      <Link
       href="/login"
       className="inline-flex text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors px-3.5 py-2 whitespace-nowrap text-center"
      >
       {tAuth("signIn")}
      </Link>
      <motion.div
       style={{ borderRadius: btnRadius }}
       className="btn-glow overflow-hidden will-change-[border-radius] bg-sky-500 hover:bg-sky-600 dark:bg-sky-500 dark:hover:bg-sky-400 transition-colors"
      >
       <Link
        href="/register"
        className="block text-sm font-semibold text-white shadow-sm whitespace-nowrap text-center"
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

    {/* Utility controls anchored right on lg+ */}
    <div className="pointer-events-auto flex items-center gap-2 shrink-0 absolute right-0 top-1/2 -translate-y-1/2 z-10">
     <ThemeToggle />
     <LanguageSwitcher />
    </div>
   </div>
  </header>
 )
}
