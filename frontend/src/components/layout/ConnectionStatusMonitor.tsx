"use client"

import { useEffect } from "react"
import {
  dismissNotification,
  notifySuccess,
  notifyWarning,
} from "@/lib/notifications"

const OFFLINE_TOAST_ID = "careflow-network-offline"

/**
 * Monitors browser connectivity and emits formal, non-duplicating
 * status notifications when the network connection drops or recovers.
 */
export function ConnectionStatusMonitor() {
  useEffect(() => {
    const handleOffline = () => {
      notifyWarning(
        "No Internet Connection",
        "Your device appears to be offline. Changes cannot be saved until connectivity is restored.",
        {
          id: OFFLINE_TOAST_ID,
          duration: Infinity,
        }
      )
    }

    const handleOnline = () => {
      dismissNotification(OFFLINE_TOAST_ID)
      notifySuccess(
        "Connection Restored",
        "Your internet connection is active again.",
        {
          id: "careflow-network-online",
          duration: 3500,
        }
      )
    }

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      handleOffline()
    }

    window.addEventListener("offline", handleOffline)
    window.addEventListener("online", handleOnline)

    return () => {
      window.removeEventListener("offline", handleOffline)
      window.removeEventListener("online", handleOnline)
    }
  }, [])

  return null
}
