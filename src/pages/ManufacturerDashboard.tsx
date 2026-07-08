import { useMemo, useState } from 'react'
import { Factory, PackageCheck, Truck, AlertOctagon, Snowflake } from 'lucide-react'
import type { AuthUser, Batch, ProductType } from '@/types'
import TopNav from '@/components/layout/TopNav'
import Card from '@/components/common/Card'
import ProductSelector from '@/components/common/ProductSelector'
import BatchTable from '@/components/common/BatchTable'
import SensorPanel from '@/components/common/SensorPanel'
import AlertsPanel from '@/components/common/AlertsPanel'
import BatchJourneyPanel from '@/components/common/BatchJourneyPanel'
import { generateBatches, filterByCategory, getAlerts, getDispatchInfo } from '@/data/mockData'

export default function ManufacturerDashboard({ user, onLogout }: { user: AuthUser; onLogout: () => void }) {
  const [product, setProduct] = useState<ProductType>('Milk')
  const [selectedBatch, setSelectedBatch] = useState<Batch | null>(null)

  const allBatches = useMemo(() => generateBatches('Manufactured', 12), [])
  const alerts = useMemo(() => getAlerts('Manufactured'), [])
  const dispatch = useMemo(() => getDispatchInfo(allBatches), [allBatches])
  const filtered = filterByCategory(allBatches, product)
  const criticalCount = allBatches.filter((b) => b.spoilageRisk === 'critical').length

  return (
    <div className="min-h-screen">
      <TopNav user={user} alerts={alerts} onLogout={onLogout} />
      <main className="max-w-[1400px] mx-auto px-6 py-8 flex flex-col gap-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="font-display text-xl font-semibold text-ink-100">Manufacturing Overview</h1>
            <p className="text-sm text-ink-500 mt-1">Production, cold storage and dispatch readiness.</p>
          </div>
          <ProductSelector value={product} onChange={setProduct} />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <Card label="Today's Production" value="1,240" sublabel="units" icon={Factory} />
          <Card label="Pending Dispatch" value="86" sublabel="units" icon={PackageCheck} />
          <Card label="Dispatched Products" value="4,502" sublabel="this week" icon={Truck} />
          <Card label="Critical Batches" value={criticalCount} accent="critical" icon={AlertOctagon} />
          <Card label="Cold Room Status" value="Nominal" accent="safe" icon={Snowflake} />
        </div>

        <div className="panel">
          <div className="panel-header">
            <span className="text-sm font-medium text-ink-100">Batches — {product}</span>
            <span className="text-xs text-ink-500">{filtered.length} batches</span>
          </div>
          <BatchTable batches={filtered} extraColumn="stage" onSelectBatch={setSelectedBatch} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <SensorPanel sensors={filtered[0]?.sensors ?? allBatches[0].sensors} title="Cold Storage — Live Readings" />

            <div className="panel">
              <div className="panel-header">
                <span className="text-sm font-medium text-ink-100">Dispatch Queue</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-base-700 text-left">
                      <th className="kicker px-5 py-3 font-medium">Batch ID</th>
                      <th className="kicker px-5 py-3 font-medium">Vehicle</th>
                      <th className="kicker px-5 py-3 font-medium">Driver</th>
                      <th className="kicker px-5 py-3 font-medium">Dispatch Time</th>
                      <th className="kicker px-5 py-3 font-medium">Destination</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dispatch.map((d) => (
                      <tr key={d.batchId} className="border-b border-base-800">
                        <td className="px-5 py-3 font-mono text-brand-400">{d.batchId}</td>
                        <td className="px-5 py-3 text-ink-300 font-mono text-xs">{d.assignedVehicle}</td>
                        <td className="px-5 py-3 text-ink-300">{d.driverName}</td>
                        <td className="px-5 py-3 text-ink-300 text-xs">Today, 09:40 AM</td>
                        <td className="px-5 py-3 text-ink-300">{d.destinationWarehouse}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <AlertsPanel alerts={alerts} />
        </div>
      </main>

      <BatchJourneyPanel batch={selectedBatch} onClose={() => setSelectedBatch(null)} />
    </div>
  )
}
