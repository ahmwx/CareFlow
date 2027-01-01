import { toast, type ExternalToast } from "sonner"

export type NotificationCategory =
  | "offline"
  | "network"
  | "timeout"
  | "unavailable"
  | "server"
  | "ratelimit"
  | "auth"
  | "session"
  | "validation"
  | "permission"
  | "notfound"
  | "conflict"
  | "payload"
  | "unknown"

const COOLDOWN_MS = 4000
const lastShownAt = new Map<string, number>()

function shouldSuppress(id: string | number | undefined, force = false): boolean {
  if (force || id === undefined) return false
  const key = String(id)
  const now = Date.now()
  const prev = lastShownAt.get(key)
  if (prev !== undefined && now - prev < COOLDOWN_MS) {
    return true
  }
  lastShownAt.set(key, now)
  return false
}

export function resetNotificationCooldown(id?: string): void {
  if (id) {
    lastShownAt.delete(id)
  } else {
    lastShownAt.clear()
  }
}

export function notifySuccess(
  title: string,
  description?: string,
  options?: ExternalToast
) {
  return toast.success(title, {
    description,
    duration: 4000,
    ...options,
  })
}

export function notifyInfo(
  title: string,
  description?: string,
  options?: ExternalToast
) {
  return toast.info(title, {
    description,
    duration: 4500,
    ...options,
  })
}

export function notifyWarning(
  title: string,
  description?: string,
  options?: ExternalToast
) {
  if (shouldSuppress(options?.id)) return undefined
  return toast.warning(title, {
    description,
    duration: 6000,
    ...options,
  })
}

export function notifyError(
  title: string,
  description?: string,
  options?: ExternalToast
) {
  if (shouldSuppress(options?.id)) return undefined
  return toast.error(title, {
    description,
    duration: 5500,
    ...options,
  })
}

export function notifyServiceIssue(params: {
  title: string
  message: string
  category: NotificationCategory
  retryable?: boolean
  duration?: number
}) {
  const id = `careflow-api-${params.category}`
  const isWarning =
    params.category === "offline" ||
    params.category === "timeout" ||
    params.category === "unavailable" ||
    params.category === "ratelimit"

  const duration =
    params.duration ?? (params.retryable ? 7000 : 5500)

  if (isWarning) {
    return notifyWarning(params.title, params.message, { id, duration })
  }
  return notifyError(params.title, params.message, { id, duration })
}

export function dismissNotification(id: string | number) {
  toast.dismiss(id)
  resetNotificationCooldown(String(id))
}
