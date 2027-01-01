import { Suspense } from "react"
import type { Metadata } from "next"
import Script from "next/script"
import { Outfit, Manrope, Plus_Jakarta_Sans, JetBrains_Mono, Noto_Sans_Devanagari, Noto_Nastaliq_Urdu, Noto_Sans_Telugu, Noto_Sans_Gujarati, Noto_Sans_Tamil, Noto_Sans_Bengali } from "next/font/google"
import { Toaster } from "@/components/ui/sonner"
import { ConnectionStatusMonitor } from "@/components/layout/ConnectionStatusMonitor"
import { CookieConsent } from "@/components/layout/CookieConsent"
import { PageTransition } from "@/components/ui/page-transition"
import { PageTitleSync } from "@/components/layout/PageTitleSync"
import "../globals.css"

const manrope = Manrope({
 subsets: ["latin"],
 variable: "--font-manrope",
 display: "swap",
})

const jakarta = Plus_Jakarta_Sans({
 subsets: ["latin"],
 variable: "--font-jakarta",
 display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
 subsets: ["latin"],
 variable: "--font-jetbrains",
 display: "swap",
})

const outfit = Outfit({
 subsets: ["latin"],
 variable: "--font-outfit",
 display: "swap",
})

const notoSansDevanagari = Noto_Sans_Devanagari({
 subsets: ["devanagari"],
 variable: "--font-devanagari",
 display: "swap",
 preload: false,
})

const notoNastaliqUrdu = Noto_Nastaliq_Urdu({
 weight: ["400", "700"],
 subsets: ["arabic"],
 variable: "--font-urdu",
 display: "swap",
 preload: false,
})

const notoSansTelugu = Noto_Sans_Telugu({
 subsets: ["telugu"],
 variable: "--font-telugu",
 display: "swap",
 preload: false,
})

const notoSansGujarati = Noto_Sans_Gujarati({
 subsets: ["gujarati"],
 variable: "--font-gujarati",
 display: "swap",
 preload: false,
})

const notoSansTamil = Noto_Sans_Tamil({
 subsets: ["tamil"],
 variable: "--font-tamil",
 display: "swap",
 preload: false,
})

const notoSansBengali = Noto_Sans_Bengali({
 subsets: ["bengali"],
 variable: "--font-bengali",
 display: "swap",
 preload: false,
})

import { routing } from "@/i18n/routing"

const BASE_URL = "https://careflowhealth.vercel.app"

export async function generateMetadata({
 params,
}: {
 params: Promise<{ locale: string }>
}): Promise<Metadata> {
 const { locale } = await params
 const languages = Object.fromEntries(
  routing.locales.map((l) => [l, `/${l}`])
 )

 return {
  metadataBase: new URL(BASE_URL),
  title: {
   default: "CareFlow AI",
   template: "%s · CareFlow AI",
  },
  description:
   "AI-assisted health management platform for medical records, lab report analysis, medication tracking, and care coordination.",
  keywords: [
   "CareFlow AI",
   "healthcare",
   "health management",
   "lab reports",
   "medication tracking",
   "PM-JAY",
   "India",
   "AI health",
  ],
  authors: [{ name: "CareFlow Contributors" }],
  alternates: {
   canonical: `/${locale}`,
   languages,
  },
  openGraph: {
   title: "CareFlow AI — Health Management Platform",
   description:
    "Upload lab reports, review structured AI summaries, track medications, and coordinate care in one place.",
   url: `/${locale}`,
   type: "website",
   locale,
   siteName: "CareFlow AI",
   images: [
    {
     url: "/og-image.png",
     width: 1280,
     height: 640,
     alt: "CareFlow AI — Health Management Platform",
    },
   ],
  },
  twitter: {
   card: "summary_large_image",
   title: "CareFlow AI",
   description:
    "AI-assisted health management platform for medical records, report analysis, and care coordination.",
   images: ["/og-image.png"],
  },
  icons: {
   icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
   apple: "/favicon.svg",
  },
 }
}

const structuredData = {
 "@context": "https://schema.org",
 "@graph": [
  {
   "@type": "Organization",
   name: "CareFlow AI",
   url: BASE_URL,
   logo: `${BASE_URL}/favicon.svg`,
   sameAs: ["https://github.com/ahmwx/CareFlow"],
  },
  {
   "@type": "SoftwareApplication",
   name: "CareFlow AI",
   applicationCategory: "HealthApplication",
   operatingSystem: "Web",
   url: BASE_URL,
   description:
    "AI-assisted health management platform for medical records, lab report analysis, medication tracking, and care coordination.",
   inLanguage: routing.locales,
   offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
   },
  },
 ],
}

import { ThemeProvider } from "@/components/theme-provider"
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'

export default async function RootLayout({
 children,
 params
}: Readonly<{
 children: React.ReactNode
 params: Promise<{ locale: string }>
}>) {
 const { locale } = await params
 const messages = await getMessages()

 return (
  <html lang={locale} dir={locale === 'ur' ? 'rtl' : 'ltr'} suppressHydrationWarning data-scroll-behavior="smooth">
   <head>
     <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
     />
     {/* Manual cookie logic removed to prevent overriding Google Translate widget state */}
    <style>{`
     iframe.skiptranslate { display: none !important; }
     body { top: 0px !important; }
     .VIpgJd-ZVi9od-ORHb-OEVmcd { display: none !important; }
    `}</style>
   </head>
   <body className={`${manrope.variable} ${jakarta.variable} ${jetbrainsMono.variable} ${outfit.variable} ${notoSansDevanagari.variable} ${notoNastaliqUrdu.variable} ${notoSansTelugu.variable} ${notoSansGujarati.variable} ${notoSansTamil.variable} ${notoSansBengali.variable} ${
    locale === 'hi' || locale === 'mr' ? 'font-devanagari' : 
    locale === 'ur' ? 'font-urdu' : 
    locale === 'te' ? 'font-telugu' :
    locale === 'gu' ? 'font-gujarati' :
    locale === 'ta' ? 'font-tamil' :
    locale === 'bn' ? 'font-bengali' : 'font-sans'
   } antialiased`} suppressHydrationWarning>
    {locale !== "en" && (
     <>
      <Script
       src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
       strategy="lazyOnload"
      />
      <Script
       id="google-translate-init"
       strategy="lazyOnload"
       dangerouslySetInnerHTML={{
        __html: `
         function googleTranslateElementInit() {
          new google.translate.TranslateElement({
           pageLanguage: 'en',
           autoDisplay: false
          }, 'google_translate_element');
         }
        `,
       }}
      />
     </>
    )}
    <ThemeProvider
     attribute="class"
     defaultTheme="system"
     enableSystem
     disableTransitionOnChange
    >
     <NextIntlClientProvider messages={messages}>
      <div id="google_translate_element" style={{ display: 'none' }}></div>
      <Suspense fallback={null}>
       <PageTitleSync />
       <PageTransition />
      </Suspense>
      {children}
      <ConnectionStatusMonitor />
      <CookieConsent />
      <Toaster />
     </NextIntlClientProvider>
    </ThemeProvider>
   </body>
  </html>
 )
}
