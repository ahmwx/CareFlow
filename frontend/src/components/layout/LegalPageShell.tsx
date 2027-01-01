import { Link } from "@/i18n/routing"
import { ChevronRight } from "lucide-react"
import { LandingNavbar } from "@/components/layout/LandingNavbar"
import { LandingFooter } from "@/components/layout/LandingFooter"

interface LegalPageShellProps {
  eyebrow: string
  title: string
  description: string
  lastUpdated: string
  children: React.ReactNode
}

export function LegalPageShell({
  eyebrow,
  title,
  description,
  lastUpdated,
  children,
}: LegalPageShellProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-foreground flex flex-col font-sans transition-colors duration-300">
      <LandingNavbar />

      <main className="flex-1 pt-28 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-zinc-500 mb-8"
          >
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">{title}</span>
          </nav>

          <header className="mb-12 pb-8 border-b border-neutral-200 dark:border-zinc-900">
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

      <LandingFooter />
    </div>
  )
}
