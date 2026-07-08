import { useState } from 'react'
import { Bell, ChevronDown, LogOut, Settings, User, Waves } from 'lucide-react'
import type { Alert, AuthUser } from '@/types'

interface TopNavProps {
  user: AuthUser
  alerts: Alert[]
  onLogout: () => void
}

const severityDot = {
  info: 'bg-brand-400',
  warning: 'bg-status-warn',
  critical: 'bg-status-critical',
}

export default function TopNav({ user, alerts, onLogout }: TopNavProps) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-base-900/90 backdrop-blur border-b border-base-700">
      <div className="flex items-center justify-between px-6 h-16">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-brand-500 flex items-center justify-center">
            <Waves size={17} className="text-white" strokeWidth={2} />
          </div>
          <div className="leading-none">
            <p className="font-display font-semibold text-ink-100 text-[15px] tracking-tight">FreshPulse</p>
            <p className="text-[10px] text-ink-500 tracking-wide">{user.companyName}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              onClick={() => {
                setNotifOpen((v) => !v)
                setProfileOpen(false)
              }}
              className="relative w-9 h-9 flex items-center justify-center rounded-md hover:bg-base-800 transition-colors"
            >
              <Bell size={17} className="text-ink-300" strokeWidth={1.75} />
              {alerts.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-status-critical" />
              )}
            </button>
            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 panel overflow-hidden">
                <div className="panel-header">
                  <span className="text-sm font-medium text-ink-100">Notifications</span>
                  <span className="text-xs text-ink-500">{alerts.length} new</span>
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-base-800">
                  {alerts.length === 0 && <div className="px-4 py-5 text-sm text-ink-500">You're all caught up.</div>}
                  {alerts.map((a) => (
                    <div key={a.id} className="px-4 py-3 flex items-start gap-2.5">
                      <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${severityDot[a.severity]}`} />
                      <p className="text-xs text-ink-300 leading-snug">{a.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => {
                setProfileOpen((v) => !v)
                setNotifOpen(false)
              }}
              className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-md hover:bg-base-800 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-base-700 flex items-center justify-center">
                <User size={14} className="text-ink-300" strokeWidth={1.75} />
              </div>
              <div className="text-left leading-none hidden sm:block">
                <p className="text-xs text-ink-100">{user.name}</p>
                <p className="text-[10px] text-ink-500 capitalize">{user.role}</p>
              </div>
              <ChevronDown size={14} className="text-ink-500" />
            </button>
            {profileOpen && (
              <div className="absolute right-0 mt-2 w-52 panel overflow-hidden py-1">
                <button className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-ink-300 hover:bg-base-800 hover:text-ink-100 transition-colors">
                  <Settings size={15} strokeWidth={1.75} />
                  Account settings
                </button>
                <button
                  onClick={onLogout}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-status-critical hover:bg-base-800 transition-colors"
                >
                  <LogOut size={15} strokeWidth={1.75} />
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
