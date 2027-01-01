import type { MetadataRoute } from "next"
import { routing } from "@/i18n/routing"

const BASE_URL = "https://careflowhealth.vercel.app"

const PUBLIC_ROUTES = [
  { path: "", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/login", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/register", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/doctor/login", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/privacy", priority: 0.4, changeFrequency: "yearly" as const },
  { path: "/terms", priority: 0.4, changeFrequency: "yearly" as const },
  { path: "/medical-disclaimer", priority: 0.5, changeFrequency: "yearly" as const },
  { path: "/cookies", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/accessibility", priority: 0.4, changeFrequency: "yearly" as const },
  { path: "/sitemap", priority: 0.4, changeFrequency: "monthly" as const },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  const entries: MetadataRoute.Sitemap = []

  for (const route of PUBLIC_ROUTES) {
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [
        locale,
        `${BASE_URL}/${locale}${route.path}`,
      ])
    )

    for (const locale of routing.locales) {
      entries.push({
        url: `${BASE_URL}/${locale}${route.path}`,
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: {
          languages,
        },
      })
    }
  }

  return entries
}
