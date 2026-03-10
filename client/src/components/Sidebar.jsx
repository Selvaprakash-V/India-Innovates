import React from 'react'
import { motion } from 'framer-motion'
import {
  LayoutDashboard, MapPin, BarChart3, Users, Cpu, Settings, Leaf, ChevronRight
} from 'lucide-react'

const ITEMS = [
  { key: 'dashboard', label: 'Dashboard',  icon: LayoutDashboard, color: '#06b6d4' },
  { key: 'map',       label: 'Live Map',   icon: MapPin,           color: '#10b981' },
  { key: 'analytics', label: 'Analytics',  icon: BarChart3,        color: '#8b5cf6' },
  { key: 'citizens',  label: 'Citizens',   icon: Users,            color: '#f59e0b' },
  { key: 'ai',        label: 'AI Engine',  icon: Cpu,              color: '#ec4899' },
  { key: 'settings',  label: 'Settings',   icon: Settings,         color: '#64748b' },
]

export default function Sidebar({ active = 'dashboard', onNavigate }) {
  return (
    <aside className="w-64 p-5 glass h-screen sticky top-0 flex flex-col" style={{ borderRight: '1px solid rgba(255,255,255,0.06)' }}>
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-0.5">
          <div className="p-1.5 rounded-lg" style={{ background: 'rgba(16,185,129,0.15)' }}>
            <Leaf size={18} className="text-emerald-400" />
          </div>
          <div className="text-xl font-extrabold tracking-tight">
            <span className="text-gradient">WasteIntel</span>
          </div>
        </div>
        <div className="text-xs muted pl-9">Smart City Platform</div>
      </motion.div>

      {/* Nav */}
      <nav className="flex-1 space-y-1">
        {ITEMS.map((item, i) => {
          const Icon = item.icon
          const isActive = active === item.key
          return (
            <motion.button
              key={item.key}
              onClick={() => onNavigate?.(item.key)}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ x: 3 }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 relative group ${
                isActive
                  ? 'text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              style={isActive ? { background: `${item.color}18`, boxShadow: `inset 0 0 0 1px ${item.color}30` } : {}}
            >
              {isActive && (
                <motion.div
                  layoutId="activeBar"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full"
                  style={{ background: item.color }}
                />
              )}
              <Icon size={16} style={{ color: isActive ? item.color : undefined }} />
              <span className="text-sm font-medium flex-1">{item.label}</span>
              {isActive && (
                <ChevronRight size={13} style={{ color: item.color }} />
              )}
            </motion.button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="pt-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
        <div className="text-xs muted">v0.1.0 • Live simulation</div>
        <div className="mt-1 text-xs" style={{ color: '#10b981' }}>● All systems nominal</div>
      </div>
    </aside>
  )
}
