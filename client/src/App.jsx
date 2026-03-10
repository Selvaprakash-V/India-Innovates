import React, { useState } from 'react'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Citizen from './pages/Citizen'

export default function App(){
  const [view, setView] = useState('dashboard')
  return (
    <Layout>
      {view === 'dashboard' && <Dashboard />}
      {view === 'citizen' && <Citizen />}
      <div className="fixed bottom-6 right-6">
        <div className="glass-soft p-3 rounded shadow-lg">Theme: Dark • Preview</div>
      </div>
    </Layout>
  )
}
