// ============================================================
// FreshPulse — Mock data source
// ------------------------------------------------------------
// This file simulates what will eventually come from:
//   NodeMCU → MQTT → AWS IoT Core → Lambda → ML model → API
//
// Every dashboard page currently imports data from HERE.
// To go live later, replace the functions in this file with
// calls to `src/hooks/useLiveData.ts` (already stubbed out)
// without changing any component code.
// ============================================================

import type { Alert, Batch, DispatchInfo, ProductType, RouteInfo, RiskLevel } from '@/types'

const PRODUCT_NAMES: Record<ProductType, string[]> = {
  Milk: ['Whole Milk 1L', 'Toned Milk 500ml', 'Skimmed Milk 1L'],
  Fruits: ['Alphonso Mangoes', 'Fuji Apples', 'Cavendish Bananas'],
  Vegetables: ['Roma Tomatoes', 'Baby Spinach', 'Bell Peppers'],
  Meat: ['Chicken Breast', 'Mutton Curry Cut', 'Fish Fillet'],
}

function pad(n: number, len = 4) {
  return n.toString().padStart(len, '0')
}

function daysAgo(days: number) {
  const d = new Date()
  d.setDate(d.getDate() - days)
  return d.toISOString()
}

function daysFromNow(days: number) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toISOString()
}

function riskFromRSL(hoursLeft: number): RiskLevel {
  if (hoursLeft <= 12) return 'critical'
  if (hoursLeft <= 48) return 'warning'
  return 'safe'
}

function recommendedAction(risk: RiskLevel, hoursLeft: number): Batch['recommendedAction'] {
  if (risk === 'critical' && hoursLeft <= 0) return 'REMOVE FROM SHELF'
  if (risk === 'critical') return 'SELL TODAY'
  if (risk === 'warning') return 'SELL WITHIN 24 HOURS'
  return 'SAFE'
}

function fifoFromRisk(risk: RiskLevel): Batch['fifoPriority'] {
  if (risk === 'critical') return 'Sell First'
  if (risk === 'warning') return 'Sell Next'
  return 'Hold'
}

function sensorsFor(category: ProductType, risk: RiskLevel): Batch['sensors'] {
  const stressed = risk !== 'safe'
  const base = {
    Milk: { temperatureC: 4.2, co2Ppm: 620 },
    Fruits: { temperatureC: 8.5, humidityPct: 88, co2Ppm: 900 },
    Vegetables: { temperatureC: 6.0, humidityPct: 92, co2Ppm: 850 },
    Meat: { temperatureC: 1.5, humidityPct: 82, co2Ppm: 700, pressureHpa: 1012 },
  }[category]

  return {
    ...base,
    temperatureC: +(base.temperatureC + (stressed ? 2.4 : 0.1)).toFixed(1),
    co2Ppm: Math.round(base.co2Ppm + (stressed ? 380 : 20)),
    ...(('humidityPct' in base) && { humidityPct: Math.round((base as any).humidityPct - (stressed ? 6 : 1)) }),
  } as Batch['sensors']
}

let batchCounter = 1000

function makeBatch(category: ProductType, stage: Batch['currentStage'], hoursLeft: number, ageDays: number): Batch {
  batchCounter += 1
  const risk = riskFromRSL(hoursLeft)
  const names = PRODUCT_NAMES[category]
  const productName = names[batchCounter % names.length]

  return {
    batchId: `FP-${category.slice(0, 2).toUpperCase()}-${pad(batchCounter)}`,
    productName,
    category,
    manufacturingDate: daysAgo(ageDays),
    printedExpiryDate: daysFromNow(Math.max(1, Math.round(hoursLeft / 24) + 2)),
    remainingShelfLifeHours: hoursLeft,
    spoilageRisk: risk,
    currentStage: stage,
    sensors: sensorsFor(category, risk),
    quantityUnits: 50 + (batchCounter % 12) * 25,
    fifoPriority: fifoFromRisk(risk),
    recommendedAction: recommendedAction(risk, hoursLeft),
  }
}

const CATEGORIES: ProductType[] = ['Milk', 'Fruits', 'Vegetables', 'Meat']

export function generateBatches(stage: Batch['currentStage'], count = 8): Batch[] {
  const hoursPool = [4, 9, 18, 30, 40, 60, 96, 140, 210]
  const batches: Batch[] = []
  for (let i = 0; i < count; i++) {
    const category = CATEGORIES[i % CATEGORIES.length]
    const hoursLeft = hoursPool[i % hoursPool.length]
    batches.push(makeBatch(category, stage, hoursLeft, 2 + (i % 5)))
  }
  return batches
}

export function filterByCategory(batches: Batch[], category: ProductType) {
  return batches.filter((b) => b.category === category)
}

export function getAlerts(stage: Batch['currentStage']): Alert[] {
  const alertsByStage: Record<Batch['currentStage'], Alert[]> = {
    Manufactured: [
      { id: 'a1', message: 'Cold Room 2 temperature trending high (6.8°C)', severity: 'warning', timestamp: daysAgo(0) },
      { id: 'a2', message: 'Batch FP-ME-1042 approaching critical shelf life', severity: 'critical', timestamp: daysAgo(0) },
      { id: 'a3', message: 'Dispatch for Batch FP-FR-1038 delayed by 40 min', severity: 'warning', timestamp: daysAgo(0) },
    ],
    Dispatched: [],
    Transportation: [
      { id: 'a4', message: 'Refrigeration unit efficiency drop on Vehicle KA-05-AX-2291', severity: 'critical', timestamp: daysAgo(0) },
      { id: 'a5', message: 'High CO₂ reading in trailer bay 2', severity: 'warning', timestamp: daysAgo(0) },
      { id: 'a6', message: 'Route delay near Hosur due to traffic', severity: 'info', timestamp: daysAgo(0) },
    ],
    Warehouse: [
      { id: 'a7', message: 'Move Batch FP-VE-1051 to front of FIFO queue', severity: 'warning', timestamp: daysAgo(0) },
      { id: 'a8', message: 'Cold Storage Zone C temperature high (7.4°C)', severity: 'critical', timestamp: daysAgo(0) },
    ],
    Retail: [
      { id: 'a9', message: '3 items require removal from shelf today', severity: 'critical', timestamp: daysAgo(0) },
      { id: 'a10', message: 'FIFO alert: older milk batch still on shelf', severity: 'warning', timestamp: daysAgo(0) },
    ],
  }
  return alertsByStage[stage]
}

export function getDispatchInfo(batches: Batch[]): DispatchInfo[] {
  const vehicles = ['KA-05-AX-2291', 'KA-01-BZ-7743', 'TN-09-CD-1120']
  const drivers = ['R. Suresh', 'A. Fernandes', 'M. Iqbal']
  const warehouses = ['Kakkanad Cold Hub', 'Aluva Distribution Center', 'Trivandrum Warehouse']
  return batches.slice(0, 5).map((b, i) => ({
    batchId: b.batchId,
    assignedVehicle: vehicles[i % vehicles.length],
    driverName: drivers[i % drivers.length],
    dispatchTime: daysAgo(0),
    destinationWarehouse: warehouses[i % warehouses.length],
  }))
}

export function getRouteInfo(): RouteInfo {
  return {
    vehicleNumber: 'KA-05-AX-2291',
    driverName: 'R. Suresh',
    origin: 'FreshPulse Manufacturing Plant, Kochi',
    destination: 'Aluva Distribution Center',
    currentLocation: 'NH66, near Edappally',
    eta: '48 minutes',
    routeStatus: 'On Schedule',
  }
}

export function getJourneyStages(): { stage: Batch['currentStage']; done: boolean }[] {
  return [
    { stage: 'Manufactured', done: true },
    { stage: 'Dispatched', done: true },
    { stage: 'Transportation', done: true },
    { stage: 'Warehouse', done: false },
    { stage: 'Retail', done: false },
  ]
}
