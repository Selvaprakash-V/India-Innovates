import React from 'react'
import AIUpload from '../components/AIUpload'

export default function Citizen(){
  return (
    <section>
      <h2 className="text-xl font-semibold mb-3">Citizen Portal</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-white/5 rounded-lg shadow-lg">
          <AIUpload />
        </div>
        <div className="p-4 bg-white/5 rounded-lg shadow-lg">
          <h3>Segregation Guide</h3>
          <p className="mt-2 text-sm text-slate-300">Quick tips and category mapping for citizens.</p>
        </div>
      </div>
    </section>
  )
}
