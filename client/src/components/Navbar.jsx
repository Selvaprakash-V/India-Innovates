import React from 'react'
import { motion } from 'framer-motion'
import { Bell, Search, Sun } from 'lucide-react'

export default function Navbar({ page }) {
  const PAGE_TITLES = {
    dashboard: { title: 'City Waste Dashboard', sub: 'Live monitoring • AI insights • Route optimization' },
    map:       { title: 'Live Map',             sub: 'Real-time bin locations and heatmaps'               },
    analytics: { title: 'Analytics',            sub: 'Trends, reports, and waste forecasting'             },
    citizens:  { title: 'Citizen Portal',       sub: 'Upload waste, track score, view guides'             },
    ai:        { title: 'AI Engine',            sub: 'Model inference logs and accuracy metrics'          },
    settings:  { title: 'Settings',             sub: 'Platform configuration'                             },
  }
  const { title, sub } = PAGE_TITLES[page] || PAGE_TITLES.dashboard

  return (
    <motion.nav
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between gap-4"
    >
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">{title}</h1>
        <div className="text-xs muted mt-0.5">{sub}</div>
      </div>

      <div className="flex items-center gap-3">
        {/* Search bar */}
        <div className="hidden md:flex items-center gap-2 px-3 py-2 glass rounded-xl text-sm">
          <Search size={13} className="muted" />
          <span className="muted text-xs">Search wards, bins...</span>
        </div>

        {/* Notification bell */}
        <div className="relative p-2.5 glass rounded-xl cursor-pointer hover:bg-white/5 transition">
          <Bell size={15} />
          <motion.span
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500"
          />
        </div>

        {/* Theme toggle */}
        <div className="p-2.5 glass rounded-xl cursor-pointer hover:bg-white/5 transition">
          <Sun size={15} className="text-yellow-300" />
        </div>

        {/* Avatar */}
        <div className="flex items-center gap-2 px-3 py-2 glass rounded-xl">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xs font-bold">A</div>
          <div className="text-xs"><span className="font-semibold">Admin</span><span className="muted"> • City Ops</span></div>
        </div>
      </div>
    </motion.nav>
  )
}
