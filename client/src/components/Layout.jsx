import React from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

export default function Layout({ children, page, onNavigate }) {
  return (
    <div className="min-h-screen flex">
      <Sidebar active={page} onNavigate={onNavigate} />
      <div className="flex-1 overflow-y-auto" style={{ maxHeight: '100vh' }}>
        <div className="p-6">
          <Navbar page={page} />
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </div>
  )
}
