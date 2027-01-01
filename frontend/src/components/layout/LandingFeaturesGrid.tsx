"use client"

import {
  FileText,
  MessageSquare,
  Pill,
  Shield,
  CalendarDays,
  Stethoscope,
} from "lucide-react"
import { TiltFeatureCard } from "@/components/ui/TiltFeatureCard"

interface FeatureItem {
  title: string
  desc: string
}

const iconSequence = [
  FileText,
  MessageSquare,
  Pill,
  Shield,
  CalendarDays,
  Stethoscope,
]

export function LandingFeaturesGrid({ items }: { items: FeatureItem[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, idx) => (
        <TiltFeatureCard
          key={item.title}
          icon={iconSequence[idx] || FileText}
          title={item.title}
          desc={item.desc}
        />
      ))}
    </div>
  )
}
