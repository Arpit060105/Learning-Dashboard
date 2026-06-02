'use client'

import { motion } from 'framer-motion'
import { Activity } from 'lucide-react'
import { tileVariants } from './AnimatedGrid'

const activityData = [
  [3, 5, 2, 0, 4, 6, 1],
  [0, 2, 5, 3, 1, 4, 2],
  [4, 1, 0, 6, 3, 2, 5],
  [2, 6, 4, 1, 5, 0, 3],
  [1, 3, 6, 4, 2, 5, 1],
  [5, 0, 3, 2, 6, 1, 4],
  [3, 4, 1, 5, 0, 3, 2],
]

function getColor(value: number): string {
  if (value === 0) return 'var(--surface-2)'
  if (value <= 2)  return '#4f46e520'
  if (value <= 4)  return '#6366f160'
  return '#818cf8'
}

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function ActivityTile() {
  return (
    <motion.article
      variants={tileVariants}
      whileHover={{
        scale: 1.02,
        boxShadow: '0 0 0 1px var(--accent), 0 0 20px var(--accent-glow)',
      }}
      className="rounded-2xl p-5"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <Activity size={16} style={{ color: 'var(--accent)' }} />
        <h2 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
          Learning Activity
        </h2>
      </div>

      {/* Day labels */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {days.map((day) => (
          <p
            key={day}
            className="text-center"
            style={{ fontSize: '10px', color: 'var(--text-secondary)' }}
          >
            {day}
          </p>
        ))}
      </div>

      {/* Activity grid */}
      <div className="flex flex-col gap-1">
        {activityData.map((week, weekIndex) => (
          <div key={weekIndex} className="grid grid-cols-7 gap-1">
            {week.map((value, dayIndex) => (
              <motion.div
                key={dayIndex}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: (weekIndex * 7 + dayIndex) * 0.008,
                  type: 'spring',
                  stiffness: 400,
                }}
                className="rounded-sm aspect-square"
                style={{ background: getColor(value) }}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4">
        <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
          Last 7 weeks
        </p>
        <div className="flex items-center gap-1">
          <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Less</p>
          {[0, 2, 4, 6].map((v) => (
            <div
              key={v}
              className="w-2.5 h-2.5 rounded-sm"
              style={{ background: getColor(v) }}
            />
          ))}
          <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>More</p>
        </div>
      </div>
    </motion.article>
  )
}