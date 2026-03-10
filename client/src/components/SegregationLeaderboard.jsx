import React from 'react'
import { motion } from 'framer-motion'
import { Trophy, TrendingUp, TrendingDown } from 'lucide-react'

const LEADERS = [
  { ward: 'Ward 3', score: 98, change: '+2', trend: 'up' },
  { ward: 'Ward 1', score: 94, change: '+1', trend: 'up' },
  { ward: 'Ward 7', score: 89, change: '+5', trend: 'up' },
  { ward: 'Ward 2', score: 85, change: '-1', trend: 'down' },
  { ward: 'Ward 9', score: 81, change: '+3', trend: 'up' },
  { ward: 'Ward 5', score: 76, change: '-2', trend: 'down' },
]

const RANK_STYLE = [
  { bg: 'bg-yellow-500/15', text: 'text-yellow-400', border: 'border-yellow-500/30' },
  { bg: 'bg-slate-400/15',  text: 'text-slate-300',  border: 'border-slate-400/30'  },
  { bg: 'bg-amber-700/15',  text: 'text-amber-600',  border: 'border-amber-700/30'  },
]

export default function SegregationLeaderboard() {
  return (
    <div className="glass rounded-2xl p-5 h-full">
      <div className="flex items-center gap-2 mb-5">
        <Trophy className="text-yellow-400" size={18} />
        <div className="card-title">Segregation Leaderboard</div>
      </div>

      <div className="space-y-3">
        {LEADERS.map((l, i) => {
          const rs = RANK_STYLE[i] ?? { bg: 'bg-white/5', text: 'text-slate-400', border: 'border-white/10' }
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="flex items-center gap-3"
            >
              {/* Rank badge */}
              <div className={`w-7 h-7 rounded-full border flex items-center justify-center text-xs font-bold flex-shrink-0 ${rs.bg} ${rs.text} ${rs.border}`}>
                {i + 1}
              </div>

              {/* Ward + bar */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium">{l.ward}</span>
                  <div className="flex items-center gap-1 text-xs">
                    {l.trend === 'up'
                      ? <TrendingUp size={11} className="text-emerald-400" />
                      : <TrendingDown size={11} className="text-red-400" />}
                    <span className={l.trend === 'up' ? 'text-emerald-400' : 'text-red-400'}>{l.change}</span>
                  </div>
                </div>
                <div className="fill-bar">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${l.score}%` }}
                    transition={{ duration: 1.2, delay: i * 0.1, ease: [0.34, 1.1, 0.64, 1] }}
                    className="fill-bar-inner"
                    style={{
                      background: i === 0
                        ? 'linear-gradient(90deg,#f59e0b,#ef4444)'
                        : i === 1
                        ? 'linear-gradient(90deg,#94a3b8,#cbd5e1)'
                        : 'linear-gradient(90deg,#06b6d4,#8b5cf6)'
                    }}
                  />
                </div>
              </div>

              {/* Score */}
              <div className={`text-sm font-extrabold w-8 text-right ${rs.text}`}>{l.score}</div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
