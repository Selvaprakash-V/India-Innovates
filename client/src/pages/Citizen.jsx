import React from 'react'
import { motion } from 'framer-motion'
import { Leaf, Recycle, AlertTriangle, Star, Upload } from 'lucide-react'
import AIUpload from '../components/AIUpload'

const GUIDE = [
  { icon: Leaf,          color: '#10b981', bg: 'rgba(16,185,129,0.1)',  title: 'Biodegradable',  examples: 'Food scraps, garden waste, paper'  },
  { icon: Recycle,       color: '#06b6d4', bg: 'rgba(6,182,212,0.1)',   title: 'Recyclable',     examples: 'Plastics, glass, metals, cardboard' },
  { icon: AlertTriangle, color: '#ef4444', bg: 'rgba(239,68,68,0.1)',   title: 'Hazardous',      examples: 'Batteries, chemicals, e-waste'      },
]

export default function Citizen() {
  return (
    <div className="space-y-6">
      {/* Score card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="gradient-border rounded-2xl p-6 flex items-center gap-6"
      >
        <div className="flex-1">
          <div className="text-xs muted uppercase tracking-widest mb-1">Your Segregation Score</div>
          <div className="text-5xl font-extrabold text-gradient">84</div>
          <div className="text-sm muted mt-1">Excellent • Top 12% in your ward</div>
        </div>
        <div className="flex gap-1">
          {[1,2,3,4,5].map(i => (
            <Star key={i} size={22} fill={i <= 4 ? '#f59e0b' : 'none'} className="text-yellow-400" />
          ))}
        </div>
        <div className="text-right">
          <div className="text-xs muted">Ward Rank</div>
          <div className="text-3xl font-bold text-sky-300">#3</div>
        </div>
      </motion.div>

      {/* AI Classifier + Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          className="glass rounded-2xl p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Upload size={14} className="text-violet-400" />
            <div className="card-title">AI Waste Classifier</div>
          </div>
          <AIUpload />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-5"
        >
          <div className="card-title mb-4">Segregation Guide</div>
          <div className="space-y-4">
            {GUIDE.map((g, i) => {
              const Icon = g.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl card-3d"
                  style={{ background: g.bg, border: `1px solid ${g.color}20` }}
                >
                  <div className="p-2 rounded-lg mt-0.5" style={{ background: `${g.color}20` }}>
                    <Icon size={18} style={{ color: g.color }} />
                  </div>
                  <div>
                    <div className="font-semibold text-sm" style={{ color: g.color }}>{g.title}</div>
                    <div className="text-xs muted mt-0.5">{g.examples}</div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

