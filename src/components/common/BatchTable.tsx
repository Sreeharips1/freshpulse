import type { Batch } from '@/types'
import StatusBadge from './StatusBadge'
import StatusRing from './StatusRing'
import { formatDate } from '@/utils/status'

type ColumnKey = 'fifo' | 'recommendation' | 'quantity' | 'stage'

interface BatchTableProps {
  batches: Batch[]
  extraColumn?: ColumnKey
  onSelectBatch: (batch: Batch) => void
}

const columnLabel: Record<ColumnKey, string> = {
  fifo: 'FIFO Priority',
  recommendation: 'Recommended Action',
  quantity: 'Quantity',
  stage: 'Stage',
}

export default function BatchTable({ batches, extraColumn, onSelectBatch }: BatchTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-base-700 text-left">
            <th className="kicker px-5 py-3 font-medium">Batch ID</th>
            <th className="kicker px-5 py-3 font-medium">Product</th>
            <th className="kicker px-5 py-3 font-medium">Mfg. Date</th>
            <th className="kicker px-5 py-3 font-medium">Printed Expiry</th>
            <th className="kicker px-5 py-3 font-medium">RSL</th>
            <th className="kicker px-5 py-3 font-medium">Risk</th>
            {extraColumn && <th className="kicker px-5 py-3 font-medium">{columnLabel[extraColumn]}</th>}
          </tr>
        </thead>
        <tbody>
          {batches.map((b) => (
            <tr
              key={b.batchId}
              onClick={() => onSelectBatch(b)}
              className="border-b border-base-800 hover:bg-base-800/60 cursor-pointer transition-colors"
            >
              <td className="px-5 py-3 font-mono text-brand-400">{b.batchId}</td>
              <td className="px-5 py-3">
                <div className="text-ink-100">{b.productName}</div>
                <div className="text-xs text-ink-500">{b.category}</div>
              </td>
              <td className="px-5 py-3 text-ink-300 font-mono text-xs">{formatDate(b.manufacturingDate)}</td>
              <td className="px-5 py-3 text-ink-300 font-mono text-xs">{formatDate(b.printedExpiryDate)}</td>
              <td className="px-5 py-3">
                <StatusRing hoursLeft={b.remainingShelfLifeHours} risk={b.spoilageRisk} size={44} />
              </td>
              <td className="px-5 py-3">
                <StatusBadge risk={b.spoilageRisk} />
              </td>
              {extraColumn === 'fifo' && <td className="px-5 py-3 text-ink-300">{b.fifoPriority}</td>}
              {extraColumn === 'recommendation' && (
                <td className="px-5 py-3 text-ink-100 font-medium text-xs">{b.recommendedAction}</td>
              )}
              {extraColumn === 'quantity' && <td className="px-5 py-3 text-ink-300 font-mono">{b.quantityUnits} units</td>}
              {extraColumn === 'stage' && <td className="px-5 py-3 text-ink-300">{b.currentStage}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
