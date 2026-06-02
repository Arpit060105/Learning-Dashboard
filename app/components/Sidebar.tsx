'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Settings,
  ChevronLeft,
  GraduationCap,
} from 'lucide-react'

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Courses',   icon: BookOpen },
  { label: 'Progress',  icon: BarChart2 },
  { label: 'Settings',  icon: Settings },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [active, setActive] = useState('Dashboard')

  return (
    <>
      {/* ── Desktop Sidebar ── */}
      <motion.nav
        animate={{ width: collapsed ? 72 : 220 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="relative flex-col gap-2 rounded-2xl p-3 shrink-0 hidden md:flex"
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          height: 'calc(100vh - 48px)',
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-2 py-3 mb-2">
          <GraduationCap size={24} style={{ color: 'var(--accent)', flexShrink: 0 }} />
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-semibold text-sm"
              style={{ color: 'var(--text-primary)' }}
            >
              LearnSpace
            </motion.span>
          )}
        </div>

        {/* Nav items */}
        <div className="flex flex-col gap-1 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = active === item.label
            return (
              <button
                key={item.label}
                onClick={() => setActive(item.label)}
                className="relative flex items-center gap-3 px-2 py-2.5 rounded-xl text-sm w-full text-left cursor-pointer"
                style={{
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  background: 'transparent',
                  border: 'none',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-xl"
                    style={{ background: 'var(--accent-glow)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon size={18} style={{ flexShrink: 0, position: 'relative', zIndex: 1 }} />
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{ position: 'relative', zIndex: 1 }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </button>
            )
          })}
        </div>

        {/* Collapse button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center rounded-xl p-2 cursor-pointer"
          style={{
            background: 'transparent',
            border: '1px solid var(--border)',
            color: 'var(--text-secondary)',
          }}
        >
          <motion.div
            animate={{ rotate: collapsed ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <ChevronLeft size={16} />
          </motion.div>
        </button>
      </motion.nav>

      {/* ── Mobile Bottom Navigation ── */}
      <nav className="fixed bottom-0 left-0 right-0 flex md:hidden z-50 px-4 pb-4">
        <div
          className="flex items-center justify-around w-full rounded-2xl px-2 py-3"
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
          }}
        >
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = active === item.label
            return (
              <button
                key={item.label}
                onClick={() => setActive(item.label)}
                className="relative flex flex-col items-center gap-1 px-3 py-1 rounded-xl cursor-pointer"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-active"
                    className="absolute inset-0 rounded-xl"
                    style={{ background: 'var(--accent-glow)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon size={20} style={{ position: 'relative', zIndex: 1 }} />
                <span style={{ fontSize: '10px', position: 'relative', zIndex: 1 }}>
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}