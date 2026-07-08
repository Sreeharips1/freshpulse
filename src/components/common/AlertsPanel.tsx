import type { Alert } from '@/types'
import { AlertTriangle, AlertOctagon, Info } from 'lucide-react'

const severityConfig = {
  info: { icon: Info, className: 'text-brand-400' },
  warning: { icon: AlertTriangle, className: 'text-status-warn' },
  critical: { icon: AlertOctagon, className: 'text-status-critical' },
}

export default function AlertsPanel({ alerts }: { alerts: Alert[] }) {
  return (
    <div className="panel">
      <div className="panel-header">
        <span className="text-sm font-medium text-ink-100">Alerts</span>
        <span className="text-xs text-ink-500">{alerts.length} active</span>
      </div>
      <div className="divide-y divide-base-800">
        {alerts.length === 0 && <div className="px-5 py-6 text-sm text-ink-500">No active alerts.</div>}
        {alerts.map((a) => {
          const { icon: Icon, className } = severityConfig[a.severity]
          return (
            <div key={a.id} className="px-5 py-3.5 flex items-start gap-3">
              <Icon size={16} className={`mt-0.5 shrink-0 ${className}`} strokeWidth={1.75} />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-ink-100 leading-snug">{a.message}</p>
                {a.batchId && <p className="text-xs text-ink-500 font-mono mt-0.5">{a.batchId}</p>}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
