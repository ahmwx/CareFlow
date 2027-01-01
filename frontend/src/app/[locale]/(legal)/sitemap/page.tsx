import type { Metadata } from "next"
import { Link } from "@/i18n/routing"
import { LegalPageShell } from "@/components/layout/LegalPageShell"

export const metadata: Metadata = {
  title: "Sitemap",
  description: "Complete directory of public pages and compliance resources on CareFlow AI.",
}

const sections = [
  {
    title: "Public Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "Patient Sign In", href: "/login" },
      { label: "Create Account", href: "/register" },
      { label: "Provider Sign In", href: "/doctor/login" },
    ],
  },
  {
    title: "Legal, Privacy & Notices",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Medical & AI Disclaimer", href: "/medical-disclaimer" },
      { label: "Cookie & Storage Policy", href: "/cookies" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
  {
    title: "Landing Sections",
    links: [
      { label: "Features", href: "/#features" },
      { label: "How It Works", href: "/#how-it-works" },
      { label: "Security & Privacy", href: "/#security" },
      { label: "Who It's Built For", href: "/#use-cases" },
      { label: "Frequently Asked Questions", href: "/#faq" },
    ],
  },
]

export default function HtmlSitemapPage() {
  return (
    <LegalPageShell
      eyebrow="Navigation"
      title="Sitemap"
      description="Directory of public pages, documentation notices, and machine-readable discovery endpoints for CareFlow AI."
      lastUpdated="January 1, 2027"
    >
      <div className="grid sm:grid-cols-2 gap-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <ul className="!list-none !pl-0 space-y-2.5">
              {section.links.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section>
          <h2>Machine-Readable Indexes</h2>
          <p className="text-xs text-neutral-500 dark:text-zinc-500 mb-3">
            These files are formatted for search engines and AI crawlers; browsers display XML files as plain text.
          </p>
          <ul className="!list-none !pl-0 space-y-2.5">
            <li><a href="/sitemap.xml" target="_blank" rel="noreferrer">XML Sitemap (/sitemap.xml)</a></li>
            <li><a href="/robots.txt" target="_blank" rel="noreferrer">Robots Policy (/robots.txt)</a></li>
            <li><a href="/llms.txt" target="_blank" rel="noreferrer">AI Overview (/llms.txt)</a></li>
            <li><a href="/manifest.webmanifest" target="_blank" rel="noreferrer">Web App Manifest (/manifest.webmanifest)</a></li>
          </ul>
        </section>
      </div>
    </LegalPageShell>
  )
}
