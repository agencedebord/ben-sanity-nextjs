import { useRef } from 'react'
import { motion, inView, animate, useInView } from 'framer-motion'

export const SoftEaseIn = ({ children }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  return (
    <div
      style={{
        transform: isInView ? 'none' : 'scale(1.1)',
        opacity: isInView ? 1 : 0,
        transition: 'all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.3s',
      }}
      ref={ref}
    >
      {children}
    </div>
  )
}
