import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface CardProps {
  label: string
  value: string | number
  icon?: LucideIcon
  accent?: 'default' | 'safe' | 'warning' | 'critical'
  sublabel?: string
  children?: ReactNode
}

const accentText: Record<NonNullable<CardProps['accent']>, string> = {
  default: 'text-ink-100',
  safe: 'text-status-safe',
  warning: 'text-status-warn',
  critical: 'text-status-critical',
}

export default function Card({ label, value, icon: Icon, accent = 'default', sublabel, children }: CardProps) {
  return (
    <div className="panel p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <span className="kicker">{label}</span>
        {Icon && <Icon size={16} className="text-ink-500" strokeWidth={1.75} />}
      </div>
      <div className="flex items-end justify-between">
        <span className={`font-display text-2xl font-semibold font-tabular ${accentText[accent]}`}>{value}</span>
        {sublabel && <span className="text-xs text-ink-500">{sublabel}</span>}
      </div>
      {children}
    </div>
  )
}
