"use client"

import { useTheme } from "@/components/theme-provider"
import { Toaster as Sonner } from "sonner"

type ToasterProps = React.ComponentProps<typeof Sonner>

const Toaster = ({ ...props }: ToasterProps) => {
  const { resolvedTheme } = useTheme()

  // Sonner accepts "light" | "dark" | "system"; map CareFlow's "warm" theme to "light"
  const activeTheme: ToasterProps["theme"] =
    resolvedTheme === "dark" ? "dark" : "light"

  return (
    <Sonner
      theme={activeTheme}
      position="top-right"
      visibleToasts={3}
      closeButton
      duration={4500}
      offset={{ top: 16, right: 16, bottom: 16, left: 16 }}
      mobileOffset={{ top: 12, right: 12, bottom: 12, left: 12 }}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast font-sans rounded-xl border border-border/80 bg-background/95 backdrop-blur-md text-foreground shadow-[0_10px_30px_rgba(15,23,42,0.10)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)] px-4 py-3.5 text-sm",
          title: "font-semibold tracking-[-0.01em] text-foreground leading-snug",
          description: "text-xs text-muted-foreground leading-relaxed mt-0.5",
          actionButton:
            "bg-[#0597F1] text-white font-medium text-xs px-3 py-1.5 rounded-lg hover:bg-[#0484D4]",
          cancelButton:
            "bg-muted text-muted-foreground font-medium text-xs px-3 py-1.5 rounded-lg",
          closeButton:
            "bg-background border-border text-muted-foreground hover:text-foreground",
          success:
            "border-[#07AC86]/35 [&_[data-icon]]:text-[#07AC86]",
          error:
            "border-red-500/35 [&_[data-icon]]:text-red-500",
          warning:
            "border-amber-500/35 [&_[data-icon]]:text-amber-500",
          info:
            "border-[#0597F1]/35 [&_[data-icon]]:text-[#0597F1]",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
