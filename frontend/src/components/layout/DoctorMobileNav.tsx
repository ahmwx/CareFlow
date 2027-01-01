"use client"

import { Link, usePathname } from "@/i18n/routing"
import { LayoutDashboard, Users, Pill, Settings } from "lucide-react"

const doctorMobileNavItems = [
  { label: "Dashboard", href: "/doctor/dashboard", icon: LayoutDashboard },
  { label: "Patients", href: "/doctor/patients", icon: Users },
  { label: "Medications", href: "/doctor/medications", icon: Pill },
  { label: "Settings", href: "/doctor/settings", icon: Settings },
]

export function DoctorMobileNav() {
  const pathname = usePathname()

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-t border-border shadow-[0_-4px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_-4px_16px_rgba(0,0,0,0.4)] pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-stretch h-16">
        {doctorMobileNavItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/doctor/dashboard" && pathname.startsWith(item.href))

          return (
            <Link
              key={item.href}
              href={item.href}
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
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
