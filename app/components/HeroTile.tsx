'use client'

import { motion } from 'framer-motion'
import { Flame, Trophy } from 'lucide-react'
import { tileVariants } from './AnimatedGrid'

export default function HeroTile() {
  return (
    <motion.article
      variants={tileVariants}
      whileHover={{
        scale: 1.01,
        boxShadow: '0 0 0 1px var(--accent), 0 0 30px var(--accent-glow)',
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative overflow-hidden rounded-2xl p-6 col-span-full"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
      }}
    >
      {/* Background glow */}
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
          transform: 'translate(30%, -30%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <p className="text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>
            Good morning 👋
          </p>
          <h1
            className="text-3xl font-bold mb-1"
            style={{ color: 'var(--text-primary)' }}
          >
            Welcome back, Arpit
          </h1>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            You have 3 courses in progress. Keep it up!
          </p>
        </div>

        {/* Streak indicator */}
        <div
          className="flex flex-col items-center gap-2 rounded-2xl p-4 shrink-0"
          style={{
            background: 'var(--surface-2)',
            border: '1px solid var(--border)',
          }}
        >
          <div className="flex items-center gap-2">
            <Flame size={20} style={{ color: '#f97316' }} />
            <span
              className="text-2xl font-bold"
              style={{ color: 'var(--text-primary)' }}
            >
              7
            </span>
          </div>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            day streak
          </p>

          {/* Streak dots */}
          <div className="flex gap-1 mt-1">
            {Array.from({ length: 7 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: i * 0.05,
                  type: 'spring',
                  stiffness: 400,
                }}
                className="w-2 h-2 rounded-full"
                style={{ background: '#f97316' }}
              />
            ))}
          </div>

          <div className="flex items-center gap-1 mt-1">
            <Trophy size={12} style={{ color: '#eab308' }} />
            <span className="text-xs" style={{ color: '#eab308' }}>
              Personal best!
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}