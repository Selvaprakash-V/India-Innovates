import React from 'react'
import { Sun, Moon } from 'lucide-react'

export default function Navbar(){
  return (
    <nav className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold">City Waste Dashboard</h1>
        <div className="text-sm muted">Overview • Live • Analytics</div>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded glass"><Sun className="text-yellow-300" size={16} /></button>
        <div className="p-2 rounded glass">Admin • <span className="font-semibold">City Ops</span></div>
      </div>
    </nav>
  )
}
