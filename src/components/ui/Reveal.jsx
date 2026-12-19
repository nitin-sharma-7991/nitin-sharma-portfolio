import { motion } from 'motion/react'

export const EASE = [0.22, 1, 0.36, 1]

/** Quiet fade-and-rise on first view. Transforms are skipped automatically with reduced motion. */
export default function Reveal({ children, delay = 0, y = 24, className = '', as = 'div', amount = 0.3 }) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Comp>
  )
}
