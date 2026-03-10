import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { motion } from 'framer-motion'

export default function Dashboard(){
  const [bins, setBins] = useState([])
  useEffect(()=>{
    axios.get('/api/bins').then(r=>setBins(r.data)).catch(()=>{})
  },[])

  const empty = bins.filter(b=>b.status==='empty').length
  const medium = bins.filter(b=>b.status==='medium').length
  const full = bins.filter(b=>b.status==='full').length

  const chartData = [
    { name: 'Mon', value: Math.max(10, Math.floor(Math.random()*100)) },
    { name: 'Tue', value: Math.max(10, Math.floor(Math.random()*100)) },
    { name: 'Wed', value: Math.max(10, Math.floor(Math.random()*100)) },
    { name: 'Thu', value: Math.max(10, Math.floor(Math.random()*100)) },
    { name: 'Fri', value: Math.max(10, Math.floor(Math.random()*100)) },
    { name: 'Sat', value: Math.max(10, Math.floor(Math.random()*100)) },
    { name: 'Sun', value: Math.max(10, Math.floor(Math.random()*100)) }
  ]

  return (
    <section>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">City Waste Control Center</h2>
          <div className="text-sm muted">Live monitoring • AI insights • Route optimization</div>
        </div>
        <div className="glass-soft p-3 rounded flex items-center gap-4">
          <div className="text-xs muted">Overall Bins</div>
          <div className="metric">{bins.length}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-6">
        <motion.div initial={{opacity:0, y:8}} animate={{opacity:1,y:0}} className="glass p-5 rounded-lg">
          <div className="flex justify-between items-start">
            <div>
              <div className="card-title">Fill Level (avg)</div>
              <div className="metric">{bins.length ? Math.round(bins.reduce((s,b)=>s+b.fillLevel,0)/bins.length) : 0}%</div>
              <div className="muted text-sm mt-2">Real-time average across wards</div>
            </div>
            <div className="p-3 rounded glow">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#7dd3fc" strokeWidth="1.5"><circle cx="12" cy="12" r="9"/></svg>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{opacity:0, y:8}} animate={{opacity:1,y:0}} className="glass p-5 rounded-lg">
          <div className="card-title">Segregation Performance</div>
          <div style={{height:90}} className="mt-3">
            <ResponsiveContainer>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#60a5fa" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#9fb1cc" />
                <YAxis stroke="#9fb1cc" />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#60a5fa" fillOpacity={1} fill="url(#colorUv)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{opacity:0, y:8}} animate={{opacity:1,y:0}} className="glass p-5 rounded-lg">
          <div className="card-title">Full Bins</div>
          <div className="metric text-emerald-300">{full}</div>
          <div className="muted text-sm mt-2">Bins requiring collection</div>
        </motion.div>

        <motion.div initial={{opacity:0, y:8}} animate={{opacity:1,y:0}} className="glass p-5 rounded-lg">
          <div className="card-title">Average Collection Time</div>
          <div className="metric">{Math.floor(Math.random()*6)+2} hrs</div>
          <div className="muted text-sm mt-2">Efficiency metrics</div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="col-span-2 glass p-4 rounded-lg">
          <div className="flex justify-between items-center mb-3">
            <div className="card-title">Waste Hotspot Map</div>
            <div className="text-sm muted">Heatmap of high-generation areas</div>
          </div>
          <div className="h-96 bg-gradient-to-br from-slate-800 to-slate-900 rounded"></div>
        </div>

        <div className="glass p-4 rounded-lg">
          <div className="card-title">AI Detection Panel</div>
          <div className="mt-3 muted text-sm">Recent predictions</div>
          <div className="mt-3">
            <ul className="space-y-2">
              <li className="p-3 bg-white/2 rounded">Plastic Bottle • <span className="font-semibold">Recyclable</span> <span className="muted">• 0.92</span></li>
              <li className="p-3 bg-white/2 rounded">Banana Peel • <span className="font-semibold">Biodegradable</span> <span className="muted">• 0.88</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
