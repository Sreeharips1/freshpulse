import type { RiskLevel } from '@/types'
import { statusColor, formatHours } from '@/utils/status'

interface StatusRingProps {
  hoursLeft: number
  maxHours?: number
  risk: RiskLevel
  size?: number
}

// Industrial gauge-style ring, reminiscent of a pressure/temperature
// dial — the recurring "instrument readout" motif used across
// every dashboard wherever Remaining Shelf Life is shown.
export default function StatusRing({ hoursLeft, maxHours = 240, risk, size = 64 }: StatusRingProps) {
  const radius = (size - 8) / 2
  const circumference = 2 * Math.PI * radius
  const pct = Math.max(0, Math.min(1, hoursLeft / maxHours))
  const offset = circumference * (1 - pct)
  const color = statusColor[risk]

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#232A35"
          strokeWidth={4}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={4}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono font-tabular text-[13px] leading-none" style={{ color }}>
          {formatHours(hoursLeft)}
        </span>
      </div>
    </div>
  )
}
