import { useMemo, useState } from 'react'
import { Truck, User2, MapPin, Flag, Clock } from 'lucide-react'
import type { AuthUser, Batch, ProductType } from '@/types'
import TopNav from '@/components/layout/TopNav'
import Card from '@/components/common/Card'
import ProductSelector from '@/components/common/ProductSelector'
import BatchTable from '@/components/common/BatchTable'
import SensorPanel from '@/components/common/SensorPanel'
import AlertsPanel from '@/components/common/AlertsPanel'
import BatchJourneyPanel from '@/components/common/BatchJourneyPanel'
import { generateBatches, filterByCategory, getAlerts, getRouteInfo } from '@/data/mockData'

export default function TransportationDashboard({ user, onLogout }: { user: AuthUser; onLogout: () => void }) {
  const [product, setProduct] = useState<ProductType>('Fruits')
  const [selectedBatch, setSelectedBatch] = useState<Batch | null>(null)

  const allBatches = useMemo(() => generateBatches('Transportation', 10), [])
  const alerts = useMemo(() => getAlerts('Transportation'), [])
  const route = useMemo(() => getRouteInfo(), [])
  const filtered = filterByCategory(allBatches, product)

  return (
    <div className="min-h-screen">
      <TopNav user={user} alerts={alerts} onLogout={onLogout} />
      <main className="max-w-[1400px] mx-auto px-6 py-8 flex flex-col gap-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="font-display text-xl font-semibold text-ink-100">In-Transit Monitoring</h1>
            <p className="text-sm text-ink-500 mt-1">Live route, vehicle and cargo condition tracking.</p>
          </div>
          <ProductSelector value={product} onChange={setProduct} />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <Card label="Vehicle Number" value={route.vehicleNumber} icon={Truck} />
          <Card label="Driver" value={route.driverName} icon={User2} />
          <Card label="Current Location" value="Edappally" sublabel="NH66" icon={MapPin} />
          <Card label="Destination" value="Aluva Hub" icon={Flag} />
          <Card label="ETA" value={route.eta} accent="safe" icon={Clock} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 panel">
            <div className="panel-header">
              <span className="text-sm font-medium text-ink-100">Route</span>
              <span className="inline-flex items-center gap-1.5 text-xs text-status-safe">
                <span className="w-1.5 h-1.5 rounded-full bg-status-safe" />
                {route.routeStatus}
              </span>
            </div>
            {/* Placeholder map — swap for a real map SDK (Mapbox/Google Maps)
                once live GPS data is available from the vehicle telemetry unit. */}
            <div className="relative h-64 bg-base-900 flex items-center justify-center overflow-hidden">
              <svg width="100%" height="100%" viewBox="0 0 400 200" className="absolute inset-0 opacity-40">
                <path d="M20,160 C100,60 180,180 260,80 S 380,40 390,30" fill="none" stroke="#4C7EC7" strokeWidth="2" strokeDasharray="6 6" />
              </svg>
              <div className="relative z-10 flex flex-col items-center gap-2 text-center px-6">
                <MapPin size={20} className="text-brand-400" />
                <p className="text-xs text-ink-500">Live map integration placeholder</p>
                <p className="text-[11px] text-ink-500">{route.origin} → {route.destination}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 divide-x divide-base-700 border-t border-base-700">
              <div className="p-4">
                <p className="text-xs text-ink-500 mb-1">Origin</p>
                <p className="text-sm text-ink-100">{route.origin}</p>
              </div>
              <div className="p-4">
                <p className="text-xs text-ink-500 mb-1">Current Location</p>
                <p className="text-sm text-ink-100">{route.currentLocation}</p>
              </div>
              <div className="p-4">
                <p className="text-xs text-ink-500 mb-1">Destination</p>
                <p className="text-sm text-ink-100">{route.destination}</p>
              </div>
            </div>
          </div>

          <AlertsPanel alerts={alerts} />
        </div>

        <SensorPanel sensors={filtered[0]?.sensors ?? allBatches[0].sensors} title="Trailer Sensor Panel" />

        <div className="panel">
          <div className="panel-header">
            <span className="text-sm font-medium text-ink-100">Cargo Manifest — {product}</span>
            <span className="text-xs text-ink-500">{filtered.length} batches</span>
          </div>
          <BatchTable batches={filtered} extraColumn="quantity" onSelectBatch={setSelectedBatch} />
        </div>
      </main>

      <BatchJourneyPanel batch={selectedBatch} onClose={() => setSelectedBatch(null)} />
    </div>
  )
}
