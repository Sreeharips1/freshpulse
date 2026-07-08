// ============================================================
// FreshPulse — Shared domain types
// These types define the contract between frontend and the
// future backend (AWS IoT Core → Lambda → ML model → API).
// Keep this file as the single source of truth when wiring
// real data in later.
// ============================================================

export type UserRole = 'manufacturer' | 'transportation' | 'warehouse' | 'retailer'

export interface AuthUser {
  name: string
  email: string
  role: UserRole
  companyName: string
}

export type ProductType = 'Milk' | 'Fruits' | 'Vegetables' | 'Meat'

export type RiskLevel = 'safe' | 'warning' | 'critical'

export type SupplyChainStage =
  | 'Manufactured'
  | 'Dispatched'
  | 'Transportation'
  | 'Warehouse'
  | 'Retail'

export interface SensorReading {
  temperatureC: number
  humidityPct?: number // omitted for products where humidity isn't tracked (e.g. Milk)
  co2Ppm: number
  pressureHpa?: number
}

export interface Batch {
  batchId: string
  productName: string
  category: ProductType
  manufacturingDate: string // ISO date
  printedExpiryDate: string // ISO date
  remainingShelfLifeHours: number
  spoilageRisk: RiskLevel
  currentStage: SupplyChainStage
  sensors: SensorReading
  quantityUnits: number
  fifoPriority?: 'Sell First' | 'Sell Next' | 'Hold' | 'Reject'
  recommendedAction?: 'SELL TODAY' | 'SELL WITHIN 24 HOURS' | 'SAFE' | 'REMOVE FROM SHELF'
}

export type AlertSeverity = 'info' | 'warning' | 'critical'

export interface Alert {
  id: string
  message: string
  severity: AlertSeverity
  timestamp: string
  batchId?: string
}

export interface DispatchInfo {
  batchId: string
  assignedVehicle: string
  driverName: string
  dispatchTime: string
  destinationWarehouse: string
}

export interface RouteInfo {
  vehicleNumber: string
  driverName: string
  origin: string
  destination: string
  currentLocation: string
  eta: string
  routeStatus: 'On Schedule' | 'Delayed' | 'Arriving Soon'
}
