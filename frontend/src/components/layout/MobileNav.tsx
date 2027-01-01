"use client"

import { useState } from "react"
import { Link, usePathname } from "@/i18n/routing"
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  Pill,
  Menu,
  X,
  Shield,
  Clock,
  CalendarDays,
  ClipboardList,
  Stethoscope,
  Settings,
  User,
  LogOut,
} from "lucide-react"
import { useTranslations } from "next-intl"
import { useAuthStore } from "@/store/authStore"
import { notifySuccess } from "@/lib/notifications"

const primaryTabs = [
  { key: "dashboard", label: "Home", href: "/dashboard", icon: LayoutDashboard },
  { key: "reports", label: "Reports", href: "/reports", icon: FileText },
  { key: "chat", label: "AI Chat", href: "/chat", icon: MessageSquare },
  { key: "medications", label: "Meds", href: "/medications", icon: Pill },
]

const moreLinks = [
  { label: "My Care Team", href: "/care-team", icon: Stethoscope },
  { label: "Appointments", href: "/appointments", icon: CalendarDays },
  { label: "Clinical Notes", href: "/memos", icon: ClipboardList },
  { label: "Insurance Navigator", href: "/insurance", icon: Shield },
  { label: "My Timeline", href: "/timeline", icon: Clock },
  { label: "Profile", href: "/profile", icon: User },
  { label: "Settings", href: "/settings", icon: Settings },
]

export function MobileNav() {
  const t = useTranslations("Navigation")
  const pathname = usePathname()
  const logout = useAuthStore((state) => state.logout)
  const [moreOpen, setMoreOpen] = useState(false)

  const isMoreActive = moreLinks.some(
    (item) => pathname === item.href || pathname.startsWith(item.href)
  )

  const handleLogout = async () => {
    setMoreOpen(false)
    const { useNotificationStore } = await import("@/store/notificationStore")
    useNotificationStore.getState().saveAndEject()
    logout()
    notifySuccess("Signed Out", "You have been securely logged out.", {
      duration: 3000,
    })
    window.location.href = "/login"
  }

  return (
    <>
      {/* Bottom Sheet Drawer for all secondary patient pages */}
      {moreOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="More navigation options"
        >
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMoreOpen(false)}
          />
          <div className="relative z-10 rounded-t-3xl border-t border-border bg-card px-4 pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-2xl max-h-[82dvh] overflow-y-auto">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border" />
            <div className="flex items-center justify-between px-1 mb-3">
              <h2 className="text-sm font-semibold text-foreground">All Pages</h2>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label="Close menu"
                className="h-8 w-8 rounded-full inline-flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {moreLinks.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMoreOpen(false)}
                    className={`flex items-center gap-2.5 rounded-xl border px-3 py-3 text-xs font-medium transition-colors min-h-[46px] ${
                      active
                        ? "border-sky-500/40 bg-sky-500/10 text-sky-600 dark:text-sky-400"
                        : "border-border bg-background hover:bg-muted text-foreground"
                    }`}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                )
              })}
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="mt-3 w-full flex items-center justify-center gap-2 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50/70 dark:bg-red-950/30 py-3 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-100/70 dark:hover:bg-red-950/50 transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>
      )}

      {/* Primary Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-md border-t border-border shadow-[0_-4px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_-4px_16px_rgba(0,0,0,0.4)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="flex items-stretch h-16">
          {primaryTabs.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href))
            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMoreOpen(false)}
                className={`relative flex-1 flex flex-col items-center justify-center gap-1 pt-1 min-w-0 min-h-[44px] transition-colors duration-200 ${
                  isActive
                    ? "text-sky-600 dark:text-sky-400"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <span className="absolute top-0 h-0.5 w-8 bg-sky-500 rounded-full" />
                )}
                <item.icon className={`h-5 w-5 ${isActive ? "text-sky-500" : ""}`} />
                <span className="text-[10px] font-medium text-center leading-tight truncate w-full px-1">
                  {item.label || t(item.key as any)}
                </span>
              </Link>
            )
          })}

          <button
            type="button"
            onClick={() => setMoreOpen((prev) => !prev)}
            aria-expanded={moreOpen}
            className={`relative flex-1 flex flex-col items-center justify-center gap-1 pt-1 min-w-0 min-h-[44px] transition-colors duration-200 ${
              isMoreActive || moreOpen
                ? "text-sky-600 dark:text-sky-400"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {(isMoreActive || moreOpen) && (
              <span className="absolute top-0 h-0.5 w-8 bg-sky-500 rounded-full" />
            )}
            {moreOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="text-[10px] font-medium text-center leading-tight truncate w-full px-1">
              More
            </span>
          </button>
        </div>
      </nav>
    </>
  )
}
