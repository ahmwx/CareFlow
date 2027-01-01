import { Link } from "@/i18n/routing"
import Image from "next/image"
import { Heart, Mail } from "lucide-react"
import { IN } from "country-flag-icons/react/3x2"

export function LandingFooter() {
 return (
  <footer className="bg-neutral-50 dark:bg-black pt-20 pb-10 border-t border-neutral-200 dark:border-zinc-900 transition-colors duration-300">
   <div className="max-w-6xl mx-auto px-6">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
     {/* Brand Column */}
     <div className="col-span-1">
      <Link href="/" className="flex items-center gap-2.5 mb-5">
       <Image
        src="/favicon.svg"
        alt="CareFlow AI Logo"
        width={32}
        height={32}
        className="h-8 w-8"
       />
       <span className="font-brand text-xl font-bold text-foreground tracking-tight">
        CareFlow <span className="text-sky-500 dark:text-sky-400">AI</span>
       </span>
      </Link>
      <p className="text-neutral-600 dark:text-zinc-400 text-sm leading-relaxed mb-6">
       AI-assisted health management platform for medical records, report analysis, medication tracking, and care coordination.
      </p>
      <div className="space-y-2.5">
       <div className="flex items-center gap-2 text-neutral-600 dark:text-zinc-400 text-sm">
        <span>Built with</span>
        <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500 shrink-0" aria-label="love" />
        <span>in India</span>
        <IN title="India" className="h-3.5 w-5 rounded-[2px] ring-1 ring-black/10 dark:ring-white/15 shrink-0" />
       </div>
       <div className="flex items-center gap-2 text-neutral-600 dark:text-zinc-400 text-sm">
        <Mail className="h-4 w-4 text-neutral-500 dark:text-zinc-500 shrink-0" />
        <a href="mailto:support@careflow.ai" className="hover:text-foreground transition-colors">
         support@careflow.ai
        </a>
       </div>
      </div>
     </div>

     {/* Platform Column */}
     <div>
      <h3 className="text-foreground font-semibold mb-5 text-sm uppercase tracking-wider">Platform</h3>
      <ul className="space-y-3.5">
       <li><Link href="/#features" className="text-neutral-600 dark:text-zinc-400 hover:text-foreground text-sm transition-colors">Features</Link></li>
       <li><Link href="/#how-it-works" className="text-neutral-600 dark:text-zinc-400 hover:text-foreground text-sm transition-colors">How It Works</Link></li>
       <li><Link href="/#security" className="text-neutral-600 dark:text-zinc-400 hover:text-foreground text-sm transition-colors">Security &amp; Privacy</Link></li>
       <li><Link href="/#faq" className="text-neutral-600 dark:text-zinc-400 hover:text-foreground text-sm transition-colors">FAQ</Link></li>
      </ul>
     </div>

     {/* Compliance & Notices Column */}
     <div>
      <h3 className="text-foreground font-semibold mb-5 text-sm uppercase tracking-wider">Legal &amp; Notices</h3>
      <ul className="space-y-3.5">
       <li><Link href="/privacy" className="text-neutral-600 dark:text-zinc-400 hover:text-foreground text-sm transition-colors">Privacy Policy</Link></li>
       <li><Link href="/terms" className="text-neutral-600 dark:text-zinc-400 hover:text-foreground text-sm transition-colors">Terms of Service</Link></li>
       <li><Link href="/medical-disclaimer" className="text-neutral-600 dark:text-zinc-400 hover:text-foreground text-sm transition-colors">Medical Disclaimer</Link></li>
       <li><Link href="/cookies" className="text-neutral-600 dark:text-zinc-400 hover:text-foreground text-sm transition-colors">Cookie &amp; Storage Policy</Link></li>
      </ul>
     </div>

     {/* Resources Column */}
     <div>
      <h3 className="text-foreground font-semibold mb-5 text-sm uppercase tracking-wider">Resources</h3>
      <ul className="space-y-3.5">
       <li><Link href="/accessibility" className="text-neutral-600 dark:text-zinc-400 hover:text-foreground text-sm transition-colors">Accessibility</Link></li>
       <li><Link href="/sitemap" className="text-neutral-600 dark:text-zinc-400 hover:text-foreground text-sm transition-colors">Sitemap</Link></li>
       <li>
        <a
         href="https://github.com/ahmwx/CareFlow"
         target="_blank"
         rel="noreferrer"
         className="text-neutral-600 dark:text-zinc-400 hover:text-foreground text-sm transition-colors"
        >
         GitHub Repository
        </a>
       </li>
       <li><Link href="/register" className="text-neutral-600 dark:text-zinc-400 hover:text-foreground text-sm transition-colors">Create Account</Link></li>
      </ul>
     </div>
    </div>

    <div className="pt-8 border-t border-neutral-200 dark:border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4">
     <p className="text-neutral-500 dark:text-zinc-500 text-sm text-center sm:text-left">
      © 2026 CareFlow Contributors. Released under the MIT License.
     </p>
     <div className="flex flex-wrap justify-center gap-6 text-sm text-neutral-500 dark:text-zinc-500">
      <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
      <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
      <Link href="/medical-disclaimer" className="hover:text-foreground transition-colors">Disclaimer</Link>
      <Link href="/sitemap" className="hover:text-foreground transition-colors">Sitemap</Link>
     </div>
    </div>
   </div>
  </footer>
 )
}
