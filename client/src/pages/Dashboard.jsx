import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function Dashboard(){
  const [bins, setBins] = useState([])
  useEffect(()=>{
    axios.get('/api/bins').then(r=>setBins(r.data)).catch(()=>{})
  },[])

  const stats = [ {name:'Empty', value: bins.filter(b=>b.status==='empty').length}, {name:'Medium', value: bins.filter(b=>b.status==='medium').length}, {name:'Full', value: bins.filter(b=>b.status==='full').length} ]

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Admin Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white/5 rounded-lg backdrop-blur-sm shadow-lg">
          <h3 className="text-sm">Waste Overview</h3>
          <div className="mt-4 text-3xl">{bins.length} bins</div>
        </div>
        <div className="p-4 bg-white/5 rounded-lg shadow-lg">
          <h3 className="text-sm">Segregation Performance</h3>
          <div style={{height:120}}>
            <ResponsiveContainer>
              <LineChart data={stats}>
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#60a5fa" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="p-4 bg-white/5 rounded-lg shadow-lg">
          <h3 className="text-sm">AI Detection</h3>
          <div className="mt-2">Live AI panel and predictions</div>
        </div>
      </div>
    </section>
  )
}
