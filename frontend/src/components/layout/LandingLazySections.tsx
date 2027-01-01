"use client"

import dynamic from "next/dynamic"

export const LazyShowstopperFeature = dynamic(
  () =>
    import("@/components/ui/ShowstopperFeature").then(
      (mod) => mod.ShowstopperFeature
    ),
  { ssr: true }
)

export const LazyEcgLineAnimation = dynamic(
  () =>
    import("@/components/ui/EcgLineAnimation").then(
      (mod) => mod.EcgLineAnimation
    ),
  { ssr: true }
)
