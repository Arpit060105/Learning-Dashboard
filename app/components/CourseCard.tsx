'use client'

import { motion } from 'framer-motion'
import {
  Code,
  FileCode,
  Database,
  Palette,
  BookOpen,
  Cpu,
  Globe,
  Lock,
  LucideIcon,
} from 'lucide-react'
import type { Course } from '../lib/supabase'

// Map icon_name strings from database to actual Lucide components
const iconMap: Record<string, LucideIcon> = {
  Code,
  FileCode,
  Database,
  Palette,
  BookOpen,
  Cpu,
  Globe,
  Lock,
}

// Gradient backgrounds for cards — cycles through these
const gradients = [
  'radial-gradient(ellipse at top left, #6366f122 0%, transparent 60%)',
  'radial-gradient(ellipse at top right, #8b5cf622 0%, transparent 60%)',
  'radial-gradient(ellipse at bottom left, #06b6d422 0%, transparent 60%)',
  'radial-gradient(ellipse at top left, #f59e0b22 0%, transparent 60%)',
]

interface CourseCardProps {
  course: Course
  index: number  // used for stagger animation delay
}

export default function CourseCard({ course, index }: CourseCardProps) {
  // Get the icon component, fallback to BookOpen if not found
  const Icon = iconMap[course.icon_name] ?? BookOpen

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 20,
        delay: index * 0.1,
      }}
      whileHover={{
        scale: 1.02,
        boxShadow: '0 0 0 1px var(--accent), 0 0 20px var(--accent-glow)',
      }}
      className="relative overflow-hidden rounded-2xl p-5 flex flex-col gap-4 cursor-pointer"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        backgroundImage: gradients[index % gradients.length],
      }}
    >
      {/* Icon */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
      >
        <Icon size={18} style={{ color: 'var(--accent)' }} />
      </div>

      {/* Title */}
      <div className="flex-1">
        <h3
          className="font-semibold text-sm leading-snug"
          style={{ color: 'var(--text-primary)' }}
        >
          {course.title}
        </h3>
        <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
          {course.progress}% complete
        </p>
      </div>

      {/* Animated Progress Bar */}
      <div className="flex flex-col gap-1.5">
        <div
          className="w-full rounded-full overflow-hidden"
          style={{ height: '6px', background: 'var(--surface-2)' }}
        >
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: `${course.progress}%` }}
            transition={{
              duration: 1,
              delay: index * 0.1 + 0.3,
              ease: 'easeOut',
            }}
            className="h-full rounded-full"
            style={{
              background: 'linear-gradient(90deg, var(--accent), #818cf8)',
            }}
          />
        </div>
      </div>
    </motion.article>
  )
}