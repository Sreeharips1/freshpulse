import type { Batch, SupplyChainStage } from '@/types'
import { X, Check } from 'lucide-react'
import StatusBadge from './StatusBadge'
import StatusRing from './StatusRing'
import SensorPanel from './SensorPanel'
import { formatDate } from '@/utils/status'

const STAGES: SupplyChainStage[] = ['Manufactured', 'Dispatched', 'Transportation', 'Warehouse', 'Retail']

interface BatchJourneyPanelProps {
  batch: Batch | null
  onClose: () => void
}

export default function BatchJourneyPanel({ batch, onClose }: BatchJourneyPanelProps) {
  if (!batch) return null
  const currentIndex = STAGES.indexOf(batch.currentStage)

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative w-full max-w-md h-full bg-base-900 border-l border-base-700 overflow-y-auto">
        <div className="panel-header sticky top-0 bg-base-900 z-10">
          <div>
            <p className="kicker">Batch Journey</p>
            <p className="font-mono text-brand-400 text-sm mt-0.5">{batch.batchId}</p>
          </div>
          <button onClick={onClose} className="text-ink-500 hover:text-ink-100 transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <StatusRing hoursLeft={batch.remainingShelfLifeHours} risk={batch.spoilageRisk} size={64} />
            <div>
              <p className="text-ink-100 font-medium">{batch.productName}</p>
              <p className="text-xs text-ink-500 mb-1.5">{batch.category}</p>
              <StatusBadge risk={batch.spoilageRisk} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-xs text-ink-500 mb-1">Manufacturing Date</p>
              <p className="text-ink-100 font-mono text-xs">{formatDate(batch.manufacturingDate)}</p>
            </div>
            <div>
              <p className="text-xs text-ink-500 mb-1">Printed Expiry</p>
              <p className="text-ink-100 font-mono text-xs">{formatDate(batch.printedExpiryDate)}</p>
            </div>
          </div>

          <div>
            <p className="kicker mb-4">Supply Chain Progress</p>
            <div className="flex flex-col gap-0">
              {STAGES.map((stage, i) => {
                const done = i <= currentIndex
                const isCurrent = i === currentIndex
                return (
                  <div key={stage} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center border-2 shrink-0 ${
                          done ? 'bg-brand-500 border-brand-500' : 'border-base-700 bg-base-850'
                        } ${isCurrent ? 'ring-2 ring-brand-500/40' : ''}`}
                      >
                        {done && <Check size={13} className="text-white" strokeWidth={2.5} />}
                      </div>
                      {i < STAGES.length - 1 && (
                        <div className={`w-px flex-1 min-h-[24px] ${done ? 'bg-brand-500' : 'bg-base-700'}`} />
                      )}
                    </div>
                    <div className="pb-6">
                      <p className={`text-sm font-medium ${isCurrent ? 'text-ink-100' : done ? 'text-ink-300' : 'text-ink-500'}`}>
                        {stage}
                      </p>
                      {isCurrent && <p className="text-xs text-brand-400 mt-0.5">Current stage</p>}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <SensorPanel sensors={batch.sensors} title="Sensor Snapshot" />
        </div>
      </div>
    </div>
  )
}
