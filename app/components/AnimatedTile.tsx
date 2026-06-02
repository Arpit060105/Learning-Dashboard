'use client'

import { motion } from 'framer-motion'
import { tileVariants } from './AnimatedGrid'

interface AnimatedTileProps {
  children: React.ReactNode
  className?: string
}

export default function AnimatedTile({ children, className }: AnimatedTileProps) {
  return (
    <motion.div variants={tileVariants} className={className}>
      {children}
    </motion.div>
  )
}