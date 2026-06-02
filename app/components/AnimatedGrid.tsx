'use client'

import { motion, Variants } from 'framer-motion'

// Adding the Variants type fixes the TypeScript error
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

export const tileVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 20,
    },
  },
}

interface AnimatedGridProps {
  children: React.ReactNode
}

export default function AnimatedGrid({ children }: AnimatedGridProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid gap-4 w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
    >
      {children}
    </motion.div>
  )
}