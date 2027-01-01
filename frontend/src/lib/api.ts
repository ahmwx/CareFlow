import axios from 'axios'
import { useAuthStore } from '@/store/authStore'
import {
  notifyServiceIssue,
  type NotificationCategory,
} from '@/lib/notifications'

declare module 'axios' {
  export interface AxiosRequestConfig {
    /** Set true when the caller handles displaying the error toast itself. */
    skipGlobalErrorToast?: boolean
  }
}

export interface ParsedApiError {
  title: string
  message: string
  category: NotificationCategory
  retryable: boolean
  isTimeout: boolean
  isServerWaking: boolean
  status?: number
}

interface ValidationDetailItem {
  loc?: Array<string | number>
  msg?: string
}

const LOCALE_PREFIX_RE = /^\/(en|hi|mr|ur|ta|te|bn|gu)(\/|$)/

const GLOBAL_TOAST_CATEGORIES = new Set<NotificationCategory>([
  'offline',
  'network',
  'timeout',
  'unavailable',
  'server',
  'ratelimit',
  'session',
])

function extractDetail(detail: unknown): string | undefined {
  if (typeof detail === 'string') {
    const trimmed = detail.trim()
    return trimmed || undefined
  }
  if (Array.isArray(detail) && detail.length > 0) {
    const first = detail[0] as ValidationDetailItem | string
    if (typeof first === 'string' && first.trim()) return first.trim()
    if (typeof first === 'object' && first?.msg) {
      const field = Array.isArray(first.loc)
        ? first.loc.filter(part => part !== 'body' && part !== 'query').join('.')
        : ''
      return field ? `${field}: ${first.msg}` : first.msg
    }
  }
  return undefined
}

function isAuthEndpoint(url?: string): boolean {
  if (!url) return false
  return (
    url.includes('/api/auth/login') ||
    url.includes('/api/auth/register') ||
    url.includes('/api/auth/refresh')
  )
}

function getLocaleLoginPath(): string {
  if (typeof window === 'undefined') return '/login'
  const pathname = window.location.pathname
  const match = pathname.match(LOCALE_PREFIX_RE)
  const prefix = match ? `/${match[1]}` : ''
  const isDoctorPortal = pathname.includes('/doctor')
  return `${prefix}${isDoctorPortal ? '/doctor/login' : '/login'}`
}

/**
 * Parses Axios, network, timeout, and FastAPI errors into consistent,
 * formal diagnostic messages across all portals and requests.
 */
export function parseApiError(err: unknown): ParsedApiError {
  const anyErr = err as {
    code?: string
    message?: string
    config?: { url?: string }
    response?: { status?: number; data?: { detail?: unknown; message?: string } }
  }

  const status = anyErr?.response?.status
  const url = anyErr?.config?.url
  const authRequest = isAuthEndpoint(url)
  const detail =
    extractDetail(anyErr?.response?.data?.detail) ||
    extractDetail(anyErr?.response?.data?.message)

  // 1. Browser offline
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return {
      title: 'No Internet Connection',
      message: 'Check your network connection and try again.',
      category: 'offline',
      retryable: true,
      isTimeout: false,
      isServerWaking: false,
      status,
    }
  }

  // 2. Request timeout / abort
  if (
    anyErr?.code === 'ECONNABORTED' ||
    anyErr?.code === 'ETIMEDOUT' ||
    anyErr?.message?.toLowerCase().includes('timeout')
  ) {
    return {
      title: 'Request Timed Out',
      message:
        'The server took longer than expected to respond. Please try again in a moment.',
      category: 'timeout',
      retryable: true,
      isTimeout: true,
      isServerWaking: true,
      status,
    }
  }

  // 3. Backend gateway / cold-start / outage
  if (status && [502, 503, 504].includes(status)) {
    return {
      title: 'Service Temporarily Unavailable',
      message:
        'CareFlow services are temporarily unavailable or restarting. Please wait a moment and try again.',
      category: 'unavailable',
      retryable: true,
      isTimeout: false,
      isServerWaking: true,
      status,
    }
  }

  // 4. Network error / server unreachable
  if (!anyErr?.response || anyErr?.message === 'Network Error') {
    return {
      title: 'Service Unreachable',
      message:
        'Unable to reach CareFlow services. The server may be temporarily offline or unreachable.',
      category: 'network',
      retryable: true,
      isTimeout: false,
      isServerWaking: true,
      status,
    }
  }

  // 5. Validation errors (400 / 422)
  if (status === 400 || status === 422) {
    return {
      title: 'Invalid Request',
      message: detail || 'Please review the submitted details and try again.',
      category: 'validation',
      retryable: false,
      isTimeout: false,
      isServerWaking: false,
      status,
    }
  }

  // 6. Unauthorized (401)
  if (status === 401) {
    if (authRequest) {
      return {
        title: 'Authentication Failed',
        message: detail || 'Invalid email or password. Please verify your credentials.',
        category: 'auth',
        retryable: false,
        isTimeout: false,
        isServerWaking: false,
        status: 401,
      }
    }
    return {
      title: 'Session Expired',
      message: 'Your session has expired. Please sign in again to continue.',
      category: 'session',
      retryable: false,
      isTimeout: false,
      isServerWaking: false,
      status: 401,
    }
  }

  // 7. Forbidden (403)
  if (status === 403) {
    return {
      title: 'Access Denied',
      message: detail || 'You do not have permission to perform this action.',
      category: 'permission',
      retryable: false,
      isTimeout: false,
      isServerWaking: false,
      status: 403,
    }
  }

  // 8. Not found (404)
  if (status === 404) {
    return {
      title: 'Not Found',
      message: detail || 'The requested resource could not be found.',
      category: 'notfound',
      retryable: false,
      isTimeout: false,
      isServerWaking: false,
      status: 404,
    }
  }

  // 9. Conflict (409)
  if (status === 409) {
    return {
      title: 'Request Conflict',
      message: detail || 'This request conflicts with existing data. Please refresh and try again.',
      category: 'conflict',
      retryable: false,
      isTimeout: false,
      isServerWaking: false,
      status: 409,
    }
  }

  // 10. Payload too large (413)
  if (status === 413) {
    return {
      title: 'File Too Large',
      message: detail || 'The uploaded file exceeds the maximum allowed size.',
      category: 'payload',
      retryable: false,
      isTimeout: false,
      isServerWaking: false,
      status: 413,
    }
  }

  // 11. Rate limited (429)
  if (status === 429) {
    return {
      title: 'Rate Limit Exceeded',
      message: detail || 'Too many requests. Please wait briefly before trying again.',
      category: 'ratelimit',
      retryable: true,
      isTimeout: false,
      isServerWaking: false,
      status: 429,
    }
  }

  // 12. Internal server error (500+)
  if (status !== undefined && status >= 500) {
    return {
      title: 'Server Error',
      message: 'An unexpected server error occurred. Please try again shortly.',
      category: 'server',
      retryable: true,
      isTimeout: false,
      isServerWaking: false,
      status,
    }
  }

  // 13. Fallback
  return {
    title: 'Request Failed',
    message: detail || 'Unable to complete the request. Please try again.',
    category: 'unknown',
    retryable: false,
    isTimeout: false,
    isServerWaking: false,
    status,
  }
}

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  timeout: 60000, // 60s default timeout to tolerate free-tier cold starts
})

api.interceptors.request.use(config => {
  const token = useAuthStore.getState().token
  if (token) config.headers.Authorization = `Bearer ${token}`

  // Give auth endpoints up to 90 seconds to tolerate cold-start container spins
  if (config.url?.includes('/api/auth/')) {
    config.timeout = 90000
  }

  return config
})

api.interceptors.response.use(
  res => res,
  async err => {
    const parsed = parseApiError(err)
    const url = err.config?.url || ''
    const isAuthAttempt = isAuthEndpoint(url)
    const skipToast = Boolean(err.config?.skipGlobalErrorToast)

    if (
      typeof window !== 'undefined' &&
      !skipToast &&
      GLOBAL_TOAST_CATEGORIES.has(parsed.category)
    ) {
      notifyServiceIssue({
        title: parsed.title,
        message: parsed.message,
        category: parsed.category,
        retryable: parsed.retryable,
      })
    }

    // Only redirect on 401 for authenticated app requests, NOT during login/register attempts
    if (err.response?.status === 401 && !isAuthAttempt) {
      useAuthStore.getState().logout()
      if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
        window.location.href = getLocaleLoginPath()
      }
    }

    return Promise.reject(err)
  }
)

export default api
