"use client"

import { useEffect } from "react"
import { warmupBackend } from "@/lib/warmup"

export function BackendWarmup() {
  useEffect(() => {
    warmupBackend()
  }, [])

  return null
}
