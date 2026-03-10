import React, { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, RadialBarChart, RadialBar, Legend
} from 'recharts'
import {
  Trash2, Recycle, AlertTriangle, TrendingUp, Activity,
  Cpu, Zap, MapPin, BarChart3, RefreshCw
} from 'lucide-react'
import Globe3D from '../components/Globe3D'
import WasteBin3D from '../components/WasteBin3D'
import AnimatedStat from '../components/AnimatedStat'
import BinCard from '../components/BinCard'
import SegregationLeaderboard from '../components/SegregationLeaderboard'

const WEEKLY = [
  { day: 'Mon', bio: 45, recycle: 30, haz: 5  },
  { day: 'Tue', bio: 52, recycle: 28, haz: 8  },
  { day: 'Wed', bio: 38, recycle: 42, haz: 3  },
  { day: 'Thu', bio: 65, recycle: 35, haz: 12 },
  { day: 'Fri', bio: 48, recycle: 51, haz: 6  },
  { day: 'Sat', bio: 70, recycle: 44, haz: 9  },
  { day: 'Sun', bio: 55, recycle: 38, haz: 4  },
]
const PIE_DATA = [
  { name: 'Biodegradable', value: 55, color: '#10b981' },
  { name: 'Recyclable',    value: 35, color: '#06b6d4' },
  { name: 'Hazardous',     value: 10, color: '#ef4444' },
]
const AI_DETECTIONS = [
  { label: 'Plastic Bottle', cat: 'recyclable',    conf: 0.92, color: '#06b6d4' },
  { label: 'Banana Peel',    cat: 'biodegradable', conf: 0.88, color: '#10b981' },
  { label: 'Car Battery',    cat: 'hazardous',     conf: 0.95, color: '#ef4444' },
  { label: 'Glass Jar',      cat: 'recyclable',    conf: 0.81, color: '#06b6d4' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="glass rounded-xl p-3 text-xs">
      <div className="font-bold mb-1">{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color }}>{p.name}: {p.value} kg</div>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const [bins, setBins]           = useState([])
  const [selected3DBin, setSelected3DBin] = useState(null)
  const [liveDetect, setLiveDetect] = useState(AI_DETECTIONS[0])
  const [tick, setTick]           = useState(0)

  useEffect(() => {
    axios.get('/api/bins').then(r => setBins(r.data)).catch(() => {})
  }, [])

  // Rotate live AI detection every 3 s
  useEffect(() => {
    const id = setInterval(() => {
      setTick(t => t + 1)
      setLiveDetect(AI_DETECTIONS[Math.floor(Math.random() * AI_DETECTIONS.length)])
    }, 3000)
    return () => clearInterval(id)
  }, [])

  const stats = useMemo(() => [
    {
      title: 'Total Bins',
      value: bins.length,
      suffix: '',
      icon: Trash2,
      gradient: 'from-cyan-500 to-blue-600',
      glow: 'rgba(6,182,212,0.15)',
    },
    {
      title: 'Critical',
      value: bins.filter(b => b.status === 'full').length,
      suffix: '',
      icon: AlertTriangle,
      gradient: 'from-red-500 to-rose-600',
      glow: 'rgba(239,68,68,0.15)',
    },
    {
      title: 'Recyclable',
      value: 35,
      suffix: '%',
      icon: Recycle,
      gradient: 'from-emerald-400 to-teal-500',
      glow: 'rgba(16,185,129,0.15)',
    },
    {
      title: 'Efficiency',
      value: 87,
      suffix: '%',
      icon: TrendingUp,
      gradient: 'from-violet-500 to-purple-600',
      glow: 'rgba(139,92,246,0.15)',
    },
  ], [bins])

  const avgFill = bins.length
    ? Math.round(bins.reduce((s, b) => s + (b.fillLevel || 0), 0) / bins.length)
    : 72

  return (
    <div className="space-y-6 relative">
      {/* Background grid */}
      <div className="pointer-events-none fixed inset-0 bg-grid opacity-40" />

      {/* Live indicator */}
      <div className="flex items-center gap-3">
        <motion.div
          animate={{ opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex items-center gap-1.5 text-emerald-400"
        >
          <Activity size={13} />
          <span className="text-xs font-semibold">LIVE</span>
        </motion.div>
        <span className="text-xs muted">City Waste Intelligence Platform</span>
      </div>

      {/* ── Stat Cards ─────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => {
          const Icon = s.icon
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass rounded-2xl p-5 relative overflow-hidden card-3d"
              style={{ boxShadow: `0 8px 32px ${s.glow}` }}
            >
              {/* Gradient tint */}
              <div className={`absolute inset-0 bg-gradient-to-br ${s.gradient} opacity-5 rounded-2xl`} />
              <div className={`absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl ${s.gradient} opacity-5 rounded-full blur-2xl`} />

              <div className="relative flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs muted mb-2 uppercase tracking-wider">{s.title}</div>
                  <div className="metric">
                    <AnimatedStat value={s.value} suffix={s.suffix} />
                  </div>
                </div>
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${s.gradient} bg-opacity-20 flex-shrink-0`}>
                  <Icon size={17} className="text-white" />
                </div>
              </div>

              <div className="relative mt-3 fill-bar">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, s.value + 20)}%` }}
                  transition={{ duration: 1.4, delay: i * 0.1 + 0.4 }}
                  className={`fill-bar-inner bg-gradient-to-r ${s.gradient}`}
                />
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* ── Main Row: Globe + Info panels ─────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* 3D Globe */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-3 glass rounded-2xl relative overflow-hidden scanline-overlay"
          style={{ minHeight: 440 }}
        >
          <div className="absolute top-4 left-4 z-10">
            <div className="flex items-center gap-2 mb-0.5">
              <MapPin size={14} className="text-cyan-400" />
              <span className="card-title">Waste Hotspot Globe</span>
            </div>
            <div className="text-xs muted">Interactive city-wide bin locations</div>
          </div>
          {/* Legend dots */}
          <div className="absolute bottom-4 left-4 z-10 flex gap-3">
            {[['#ef4444','Full'],['#f59e0b','Medium'],['#10b981','Empty']].map(([c,l]) => (
              <div key={l} className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full" style={{ background: c }} />
                <span className="text-xs muted">{l}</span>
              </div>
            ))}
          </div>
          <Globe3D />
        </motion.div>

        {/* Right column */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {/* Waste Composition Pie */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 size={14} className="text-sky-400" />
              <div className="card-title">Waste Composition</div>
            </div>
            <div className="flex items-center gap-4">
              <div style={{ height: 140, width: 140, flexShrink: 0 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={PIE_DATA}
                      cx="50%" cy="50%"
                      innerRadius={36} outerRadius={56}
                      dataKey="value"
                      paddingAngle={4}
                      strokeWidth={0}
                    >
                      {PIE_DATA.map((e, idx) => (
                        <Cell key={idx} fill={e.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 8 }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2.5 flex-1">
                {PIE_DATA.map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex items-center gap-2"
                  >
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: p.color }} />
                    <div className="text-xs flex-1">{p.name}</div>
                    <div className="text-xs font-bold" style={{ color: p.color }}>{p.value}%</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Live AI Detection Feed */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45 }}
            className="glass rounded-2xl p-5 flex-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <Cpu size={14} className="text-violet-400" />
              <div className="card-title">Live AI Detection</div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="ml-auto"
              >
                <RefreshCw size={12} className="text-slate-500" />
              </motion.div>
            </div>

            {/* Active detection */}
            <AnimatePresence mode="wait">
              <motion.div
                key={tick}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="rounded-xl p-4 mb-3 border"
                style={{ background: `${liveDetect.color}10`, borderColor: `${liveDetect.color}30` }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full pulse-glow" style={{ background: liveDetect.color }} />
                  <div className="flex-1">
                    <div className="font-semibold text-sm">{liveDetect.label}</div>
                    <div className="text-xs muted capitalize">{liveDetect.cat}</div>
                  </div>
                  <div className="text-sm font-extrabold" style={{ color: liveDetect.color }}>
                    {Math.round(liveDetect.conf * 100)}%
                  </div>
                </div>
                <div className="mt-2 fill-bar">
                  <motion.div
                    key={`conf-${tick}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${liveDetect.conf * 100}%` }}
                    transition={{ duration: 0.8 }}
                    className="fill-bar-inner"
                    style={{ background: liveDetect.color }}
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* History list */}
            <div className="space-y-2">
              {AI_DETECTIONS.slice(0, 3).map((d, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 + 0.5 }}
                  className="flex items-center gap-2 text-xs p-2 rounded-lg"
                  style={{ background: 'rgba(255,255,255,0.02)' }}
                >
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: d.color }} />
                  <span className="flex-1">{d.label}</span>
                  <span className="muted capitalize">{d.cat}</span>
                  <span className="font-bold" style={{ color: d.color }}>{Math.round(d.conf * 100)}%</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── 3D Bin Viewer + Area Chart ──────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Area chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-3 glass rounded-2xl p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Zap size={14} className="text-yellow-400" />
            <div className="card-title">Weekly Waste Generation (kg)</div>
          </div>
          <div className="flex gap-4 mb-4">
            {[['#10b981','Biodegradable'],['#06b6d4','Recyclable'],['#ef4444','Hazardous']].map(([c,l]) => (
              <div key={l} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: c }} />
                <span className="text-xs muted">{l}</span>
              </div>
            ))}
          </div>
          <div style={{ height: 220 }}>
            <ResponsiveContainer>
              <AreaChart data={WEEKLY}>
                <defs>
                  {[['bio','#10b981'],['recycle','#06b6d4'],['haz','#ef4444']].map(([key, c]) => (
                    <linearGradient key={key} id={`g_${key}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor={c} stopOpacity={0.5}/>
                      <stop offset="95%" stopColor={c} stopOpacity={0}/>
                    </linearGradient>
                  ))}
                </defs>
                <XAxis dataKey="day" stroke="#334155" tick={{ fill: '#64748b', fontSize: 11 }} />
                <YAxis stroke="#334155" tick={{ fill: '#64748b', fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="bio"     name="Biodegradable" stroke="#10b981" fill="url(#g_bio)"     strokeWidth={2} />
                <Area type="monotone" dataKey="recycle" name="Recyclable"    stroke="#06b6d4" fill="url(#g_recycle)" strokeWidth={2} />
                <Area type="monotone" dataKey="haz"     name="Hazardous"     stroke="#ef4444" fill="url(#g_haz)"     strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* 3D Bin viewer + leaderboard */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55 }}
            className="glass rounded-2xl overflow-hidden"
            style={{ height: 280 }}
          >
            <div className="px-4 pt-4 flex justify-between items-center">
              <div className="card-title">3D Bin Viewer</div>
              <div className="text-xs muted">Avg fill: <span className="font-bold text-sky-300">{avgFill}%</span></div>
            </div>
            <WasteBin3D fillLevel={avgFill} height={220} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <SegregationLeaderboard />
          </motion.div>
        </div>
      </div>

      {/* ── Smart Bin Grid ──────────────────────────────────── */}
      {bins.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Trash2 size={15} className="text-sky-400" />
            <div className="card-title">Smart Bin Status</div>
            <div className="ml-auto text-xs muted">{bins.length} bins registered</div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {bins.slice(0, 12).map((b, i) => (
              <BinCard key={b._id || i} bin={b} index={i} />
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
