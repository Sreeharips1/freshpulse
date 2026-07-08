import type { SensorReading } from '@/types'
import { Thermometer, Droplets, Wind, Gauge } from 'lucide-react'

export default function SensorPanel({ sensors, title = 'Live Sensor Readings' }: { sensors: SensorReading; title?: string }) {
  const items = [
    { key: 'temp', label: 'Temperature', value: `${sensors.temperatureC}°C`, icon: Thermometer },
    sensors.humidityPct !== undefined
      ? { key: 'hum', label: 'Humidity', value: `${sensors.humidityPct}%`, icon: Droplets }
      : null,
    { key: 'co2', label: 'CO₂', value: `${sensors.co2Ppm} ppm`, icon: Wind },
    sensors.pressureHpa !== undefined
      ? { key: 'pressure', label: 'Pressure', value: `${sensors.pressureHpa} hPa`, icon: Gauge }
      : null,
  ].filter(Boolean) as { key: string; label: string; value: string; icon: typeof Thermometer }[]

  return (
    <div className="panel">
      <div className="panel-header">
        <span className="text-sm font-medium text-ink-100">{title}</span>
        <span className="flex items-center gap-1.5 text-xs text-ink-500">
          <span className="w-1.5 h-1.5 rounded-full bg-status-safe animate-pulse" />
          Simulated feed
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-base-700">
        {items.map(({ key, label, value, icon: Icon }) => (
          <div key={key} className="bg-base-850 p-4 flex flex-col gap-2">
            <Icon size={16} className="text-brand-400" strokeWidth={1.75} />
            <span className="text-xs text-ink-500">{label}</span>
            <span className="font-mono font-tabular text-lg text-ink-100">{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
