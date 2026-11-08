import {
  Wind,
  Waves,
  Heart,
  Footprints,
  BookOpen,
  Sparkles,
  Leaf,
  Moon,
  Sun,
  Target,
  type LucideIcon,
} from "lucide-react"
import type { IconName } from "@/lib/practice-data"

const MAP: Record<IconName, LucideIcon> = {
  wind: Wind,
  waves: Waves,
  heart: Heart,
  footprints: Footprints,
  book: BookOpen,
  sparkles: Sparkles,
  leaf: Leaf,
  moon: Moon,
  sun: Sun,
  brain: Target,
}

export function PracticeIcon({
  name,
  className,
  strokeWidth = 1.5,
}: {
  name: IconName
  className?: string
  strokeWidth?: number
}) {
  const Icon = MAP[name] ?? Leaf
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />
}
