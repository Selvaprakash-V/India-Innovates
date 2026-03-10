import React, { useState } from 'react'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Citizen from './pages/Citizen'

const PAGE_COMPONENTS = {
  dashboard: <Dashboard />,
  citizens:  <Citizen />,
}

export default function App() {
  const [page, setPage] = useState('dashboard')
  return (
    <Layout page={page} onNavigate={setPage}>
      {PAGE_COMPONENTS[page] ?? <Dashboard />}
    </Layout>
  )
}
