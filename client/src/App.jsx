import React from 'react'
import Dashboard from './pages/Dashboard'
import Citizen from './pages/Citizen'

export default function App(){
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <header className="p-4 border-b border-slate-800">AI Circular Waste Intelligence</header>
      <main className="p-6">
        <Dashboard />
        <hr className="my-6" />
        <Citizen />
      </main>
    </div>
  )
}
