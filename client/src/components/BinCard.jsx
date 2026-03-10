import React from 'react'
import { motion } from 'framer-motion'

const STATUS_COLOR = {
  full:   { bar: 'from-red-500 to-rose-600',    text: 'text-red-400',     dot: 'bg-red-400',     glow: 'neon-border-red'   },
  medium: { bar: 'from-yellow-400 to-orange-500', text: 'text-yellow-400',  dot: 'bg-yellow-400',  glow: ''                 },
  empty:  { bar: 'from-emerald-400 to-teal-500',  text: 'text-emerald-400', dot: 'bg-emerald-400', glow: 'neon-border-green' },
}

export default function BinCard({ bin, index = 0 }) {
  const s = STATUS_COLOR[bin.status] || STATUS_COLOR.empty
  const fill = Math.max(0, Math.min(100, bin.fillLevel || 0))

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -6, scale: 1.03 }}
      className={`glass rounded-2xl overflow-hidden cursor-pointer ${s.glow}`}
    >
      {/* Visual bin cylinder */}
      <div className="relative h-32 flex items-end justify-center px-8 pt-4 pb-2"
           style={{ background: 'linear-gradient(180deg, rgba(15,23,42,0.4) 0%, rgba(2,6,23,0.6) 100%)' }}>
        {/* Bin outline */}
        <div className="relative w-14 h-24 rounded-t-sm rounded-b-md overflow-hidden"
             style={{ border: '2px solid rgba(56,189,248,0.3)', background: 'rgba(2,6,23,0.6)' }}>
          {/* Fill level bar */}
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: `${fill}%` }}
            transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1], delay: index * 0.05 + 0.3 }}
            className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t ${s.bar}`}
            style={{ opacity: 0.85, boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.1)' }}
          />
          {/* Gloss overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent" />
        </div>
        {/* Bin cap */}
        <div className="absolute"
             style={{ top: 16, width: 60, height: 7, background: 'rgba(56,189,248,0.5)', borderRadius: 4 }} />
        {/* Fill % badge */}
        <div className={`absolute top-4 right-3 text-xs font-bold ${s.text}`}>{fill}%</div>
      </div>

      {/* Info */}
      <div className="p-3">
        <div className="text-sm font-semibold truncate">{bin.label}</div>
        <div className="text-xs muted truncate">{bin.ward ?? '—'}</div>
        <div className="flex items-center gap-1.5 mt-2">
          <motion.div
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className={`w-2 h-2 rounded-full ${s.dot}`}
          />
          <span className={`text-xs font-semibold capitalize ${s.text}`}>{bin.status}</span>
        </div>
      </div>
    </motion.div>
  )
}
