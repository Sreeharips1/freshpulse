import type { RiskLevel } from '@/types'
import { statusClasses, statusLabel } from '@/utils/status'

export default function StatusBadge({ risk }: { risk: RiskLevel }) {
  const c = statusClasses[risk]
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${c.bg} ${c.border} ${c.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {statusLabel[risk]}
    </span>
  )
}
