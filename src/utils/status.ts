import type { RiskLevel } from '@/types'

export const statusColor: Record<RiskLevel, string> = {
  safe: '#3B82F6',
  warning: '#E8B93F',
  critical: '#E5484D',
}

export const statusLabel: Record<RiskLevel, string> = {
  safe: 'Safe',
  warning: 'Warning',
  critical: 'Critical',
}

export const statusClasses: Record<RiskLevel, { text: string; bg: string; border: string; dot: string }> = {
  safe: {
    text: 'text-status-safe',
    bg: 'bg-status-safe/10',
    border: 'border-status-safe/30',
    dot: 'bg-status-safe',
  },
  warning: {
    text: 'text-status-warn',
    bg: 'bg-status-warn/10',
    border: 'border-status-warn/30',
    dot: 'bg-status-warn',
  },
  critical: {
    text: 'text-status-critical',
    bg: 'bg-status-critical/10',
    border: 'border-status-critical/30',
    dot: 'bg-status-critical',
  },
}

export function formatHours(hours: number): string {
  if (hours <= 0) return 'Expired'
  if (hours < 24) return `${hours}h`
  const days = Math.floor(hours / 24)
  const rem = hours % 24
  return rem > 0 ? `${days}d ${rem}h` : `${days}d`
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}
