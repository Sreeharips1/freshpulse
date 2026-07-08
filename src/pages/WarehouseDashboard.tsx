import { useMemo, useState } from 'react'
import { Warehouse, PackageOpen, PackageCheck, AlertOctagon } from 'lucide-react'
import type { AuthUser, Batch, ProductType } from '@/types'
import TopNav from '@/components/layout/TopNav'
import Card from '@/components/common/Card'
import ProductSelector from '@/components/common/ProductSelector'
import BatchTable from '@/components/common/BatchTable'
import AlertsPanel from '@/components/common/AlertsPanel'
import BatchJourneyPanel from '@/components/common/BatchJourneyPanel'
import { generateBatches, filterByCategory, getAlerts } from '@/data/mockData'

const fifoOrder: Record<string, number> = { 'Sell First': 0, 'Sell Next': 1, Hold: 2, Reject: 3 }

export default function WarehouseDashboard({ user, onLogout }: { user: AuthUser; onLogout: () => void }) {
  const [product, setProduct] = useState<ProductType>('Vegetables')
  const [selectedBatch, setSelectedBatch] = useState<Batch | null>(null)

  const allBatches = useMemo(() => generateBatches('Warehouse', 12), [])
  const alerts = useMemo(() => getAlerts('Warehouse'), [])
  const filtered = filterByCategory(allBatches, product)
  const criticalCount = allBatches.filter((b) => b.spoilageRisk === 'critical').length

  const fifoGroups: Record<string, Batch[]> = { 'Sell First': [], 'Sell Next': [], Hold: [], Reject: [] }
  allBatches.forEach((b) => {
    if (b.fifoPriority) fifoGroups[b.fifoPriority].push(b)
  })

  return (
    <div className="min-h-screen">
      <TopNav user={user} alerts={alerts} onLogout={onLogout} />
      <main className="max-w-[1400px] mx-auto px-6 py-8 flex flex-col gap-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="font-display text-xl font-semibold text-ink-100">Warehouse Operations</h1>
            <p className="text-sm text-ink-500 mt-1">Storage capacity, FIFO priority and batch health.</p>
          </div>
          <ProductSelector value={product} onChange={setProduct} />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card label="Storage Capacity" value="12,000" sublabel="units" icon={Warehouse} />
          <Card label="Occupied" value="8,740" sublabel="73%" icon={PackageOpen} />
          <Card label="Available" value="3,260" sublabel="units" icon={PackageCheck} />
          <Card label="Critical Batches" value={criticalCount} accent="critical" icon={AlertOctagon} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 panel">
            <div className="panel-header">
              <span className="text-sm font-medium text-ink-100">Batches — {product}</span>
              <span className="text-xs text-ink-500">{filtered.length} batches</span>
            </div>
            <BatchTable batches={filtered} extraColumn="fifo" onSelectBatch={setSelectedBatch} />
          </div>
          <AlertsPanel alerts={alerts} />
        </div>

        <div className="panel">
          <div className="panel-header">
            <span className="text-sm font-medium text-ink-100">FIFO Priority Queue</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-base-700">
            {Object.entries(fifoGroups)
              .sort(([a], [b]) => fifoOrder[a] - fifoOrder[b])
              .map(([label, batches]) => (
                <div key={label} className="p-4">
                  <p className="kicker mb-3">{label}</p>
                  <p className="font-display text-2xl font-semibold text-ink-100 mb-3">{batches.length}</p>
                  <div className="flex flex-col gap-1.5">
                    {batches.slice(0, 3).map((b) => (
                      <button
                        key={b.batchId}
                        onClick={() => setSelectedBatch(b)}
                        className="text-left text-xs font-mono text-ink-500 hover:text-brand-400 transition-colors"
                      >
                        {b.batchId}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </main>

      <BatchJourneyPanel batch={selectedBatch} onClose={() => setSelectedBatch(null)} />
    </div>
  )
}
