import type { MetadataRoute } from "next"

const BASE_URL = "https://careflowhealth.vercel.app"

const PRIVATE_PATHS = [
  "/*/dashboard",
  "/*/reports",
  "/*/medications",
  "/*/appointments",
  "/*/memos",
  "/*/insurance",
  "/*/timeline",
  "/*/care-team",
  "/*/chat",
  "/*/profile",
  "/*/settings",
  "/*/onboarding",
  "/*/doctor/dashboard",
  "/*/doctor/patients",
  "/*/doctor/appointments",
  "/*/doctor/medications",
  "/*/doctor/profile",
  "/*/doctor/settings",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ClaudeBot",
          "PerplexityBot",
          "Google-Extended",
        ],
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  }
}
