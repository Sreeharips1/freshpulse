import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import type { AuthUser } from '@/types'
import Login from '@/pages/Login'
import ManufacturerDashboard from '@/pages/ManufacturerDashboard'
import TransportationDashboard from '@/pages/TransportationDashboard'
import WarehouseDashboard from '@/pages/WarehouseDashboard'
import RetailDashboard from '@/pages/RetailDashboard'

export default function App() {
  const [user, setUser] = useState<AuthUser | null>(null)

  const handleLogout = () => setUser(null)

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to={`/${user.role}`} replace /> : <Login onLogin={setUser} />} />

      <Route
        path="/manufacturer"
        element={user ? <ManufacturerDashboard user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />}
      />
      <Route
        path="/transportation"
        element={user ? <TransportationDashboard user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />}
      />
      <Route
        path="/warehouse"
        element={user ? <WarehouseDashboard user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />}
      />
      <Route
        path="/retailer"
        element={user ? <RetailDashboard user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />}
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
