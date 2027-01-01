import { Link } from "@/i18n/routing"
import Image from "next/image"
import { ArrowLeft, ChevronRight, Heart } from "lucide-react"
import { IN } from "country-flag-icons/react/3x2"
import { ThemeToggle } from "@/components/ui/theme-toggle"

interface LegalPageShellProps {
  eyebrow: string
  title: string
  description: string
  lastUpdated: string
  children: React.ReactNode
}

const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Disclaimer", href: "/medical-disclaimer" },
  { label: "Cookies", href: "/cookies" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Sitemap", href: "/sitemap" },
]

export function LegalPageShell({
  eyebrow,
  title,
  description,
  lastUpdated,
  children,
}: LegalPageShellProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-foreground flex flex-col font-sans transition-colors duration-300">
      {/* Clean full-width document header aligned with landing layout */}
      <header className="sticky top-0 z-40 border-b border-neutral-200 dark:border-zinc-900 bg-white/90 dark:bg-black/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="/favicon.svg"
              alt="CareFlow AI Logo"
              width={28}
              height={28}
              className="h-7 w-7"
            />
            <span className="font-brand text-lg font-bold tracking-tight text-foreground whitespace-nowrap">
              CareFlow <span className="text-sky-500 dark:text-sky-400">AI</span>
            </span>
          </Link>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-neutral-600 dark:text-zinc-400 hover:text-foreground transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 pt-12 sm:pt-16 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-zinc-500 mb-6"
          >
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">{title}</span>
          </nav>

          <header className="mb-10 pb-8 border-b border-neutral-200 dark:border-zinc-900">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-600 dark:text-sky-400 mb-3">
              {eyebrow}
            </p>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-foreground mb-4">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 dark:text-zinc-400 leading-relaxed mb-4">
              {description}
            </p>
            <p className="text-xs text-neutral-500 dark:text-zinc-500">
              Last updated: {lastUpdated}
            </p>
          </header>

          <article className="space-y-10 text-neutral-700 dark:text-zinc-300 leading-relaxed text-[15px] [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_h2]:mb-3 [&_h2]:tracking-tight [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_a]:text-sky-600 dark:[&_a]:text-sky-400 [&_a]:underline [&_a]:underline-offset-4">
            {children}
          </article>
        </div>
      </main>

      {/* Compact legal footer aligned with header */}
      <footer className="border-t border-neutral-200 dark:border-zinc-900 bg-neutral-50/70 dark:bg-black py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-5">
          <nav
            aria-label="Legal navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-600 dark:text-zinc-400"
          >
            {legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-foreground transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-neutral-500 dark:text-zinc-500">
            <p>© 2026 CareFlow Contributors · MIT License</p>
            <span className="inline-flex items-center gap-1.5">
              <span>Built with</span>
              <Heart className="h-3 w-3 text-rose-500 fill-rose-500 shrink-0" aria-label="love" />
              <span>in India</span>
              <IN title="India" className="h-3 w-4 rounded-[2px] ring-1 ring-black/10 dark:ring-white/15 shrink-0" />
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
