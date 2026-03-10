import React from 'react'
import { Home, MapPin, BarChart3, Users, Cpu } from 'lucide-react'

const items = [
  { key: 'dashboard', label: 'Dashboard', icon: Home },
  { key: 'map', label: 'Map', icon: MapPin },
  { key: 'analytics', label: 'Analytics', icon: BarChart3 },
  { key: 'citizens', label: 'Citizens', icon: Users },
  { key: 'ai', label: 'AI', icon: Cpu }
]

export default function Sidebar(){
  return (
    <aside className="w-72 p-4 glass h-screen sticky top-0">
      <div className="mb-6">
        <div className="text-2xl font-extrabold">Waste<span className="text-teal-300">Intel</span></div>
        <div className="text-sm muted">Smart City Control Center</div>
      </div>
      <nav className="space-y-2">
        {items.map(i=>{
          const Icon = i.icon
          return (
            <div key={i.key} className="flex items-center gap-3 p-3 rounded hover:bg-white/3 cursor-pointer">
              <Icon className="text-sky-300" />
              <div className="text-sm">{i.label}</div>
            </div>
          )
        })}
      </nav>
      <div className="mt-auto pt-6 text-xs muted">v0.1 • Live simulation</div>
    </aside>
  )
}
