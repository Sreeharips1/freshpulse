import { useMemo, useState } from 'react'
import { Store, AlertOctagon, Clock, ShieldCheck } from 'lucide-react'
import type { AuthUser, Batch, ProductType } from '@/types'
import TopNav from '@/components/layout/TopNav'
import Card from '@/components/common/Card'
import ProductSelector from '@/components/common/ProductSelector'
import BatchTable from '@/components/common/BatchTable'
import AlertsPanel from '@/components/common/AlertsPanel'
import BatchJourneyPanel from '@/components/common/BatchJourneyPanel'
import { generateBatches, filterByCategory, getAlerts } from '@/data/mockData'

export default function RetailDashboard({ user, onLogout }: { user: AuthUser; onLogout: () => void }) {
  const [product, setProduct] = useState<ProductType>('Milk')
  const [selectedBatch, setSelectedBatch] = useState<Batch | null>(null)

  const allBatches = useMemo(() => generateBatches('Retail', 12), [])
  const alerts = useMemo(() => getAlerts('Retail'), [])
  const filtered = filterByCategory(allBatches, product)

  const critical = allBatches.filter((b) => b.spoilageRisk === 'critical').length
  const sellToday = allBatches.filter((b) => b.recommendedAction === 'SELL TODAY').length
  const safe = allBatches.filter((b) => b.spoilageRisk === 'safe').length

  return (
    <div className="min-h-screen">
      <TopNav user={user} alerts={alerts} onLogout={onLogout} />
      <main className="max-w-[1400px] mx-auto px-6 py-8 flex flex-col gap-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="font-display text-xl font-semibold text-ink-100">Shelf Overview</h1>
            <p className="text-sm text-ink-500 mt-1">Freshness status and sell-through recommendations.</p>
          </div>
          <ProductSelector value={product} onChange={setProduct} />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card label="Products Available" value={allBatches.length} icon={Store} />
          <Card label="Critical Items" value={critical} accent="critical" icon={AlertOctagon} />
          <Card label="Sell Today" value={sellToday} accent="warning" icon={Clock} />
          <Card label="Safe Items" value={safe} accent="safe" icon={ShieldCheck} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 panel">
            <div className="panel-header">
              <span className="text-sm font-medium text-ink-100">Shelf — {product}</span>
              <span className="text-xs text-ink-500">{filtered.length} items</span>
            </div>
            <BatchTable batches={filtered} extraColumn="recommendation" onSelectBatch={setSelectedBatch} />
          </div>
          <AlertsPanel alerts={alerts} />
        </div>
      </main>

      <BatchJourneyPanel batch={selectedBatch} onClose={() => setSelectedBatch(null)} />
    </div>
  )
}
