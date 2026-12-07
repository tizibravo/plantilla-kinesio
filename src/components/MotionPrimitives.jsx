import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import { clientConfig } from '../data/clientConfig'

// Constantes de física calibradas (emil-design-eng / animate)
export const EASE_OUT = [0.23, 1, 0.32, 1]
export const EASE_IN_OUT = [0.77, 0, 0.175, 1]
export const TACTILE_SPRING = { type: 'spring', duration: 0.4, bounce: 0.15 }

/**
 * IntroLoader técnico (0.6s): trazado de pulso biomecánico que se estabiliza
 * y abre el telón sin bloquear el scroll ni retrasar el LCP.
 */
export function IntroLoader() {
  const shouldReduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(() => !shouldReduceMotion)

  useEffect(() => {
    if (shouldReduceMotion) return
    const timer = window.setTimeout(() => {
      setVisible(false)
    }, 620)
    return () => window.clearTimeout(timer)
  }, [shouldReduceMotion])

  if (shouldReduceMotion) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.28, ease: EASE_OUT }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg-dark text-white pointer-events-none"
        >
          <div className="w-full max-w-xs px-6">
            <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-slate-400">
              <span>{clientConfig.brand.shortName}</span>
              <span>SYS // 60HZ</span>
            </div>

            <svg
              viewBox="0 0 260 44"
              className="h-11 w-full overflow-visible"
              fill="none"
            >
              <line
                x1="0"
                y1="22"
                x2="260"
                y2="22"
                stroke="rgba(148,163,184,0.2)"
                strokeWidth="1"
              />
              <motion.path
                d="M 0 22 L 72 22 L 86 22 L 96 8 L 108 38 L 120 4 L 132 32 L 142 22 L 260 22"
                stroke="var(--theme-accent)"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.38, ease: EASE_OUT }}
              />
            </svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/**
 * Revelado tipográfico por máscara vertical (solo transform + opacity).
 */
export function MaskedHeading({
  children,
  as: Component = 'h2',
  className = '',
  delay = 0,
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <Component className={`overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={shouldReduceMotion ? { opacity: 1, y: '0%' } : { opacity: 0, y: '100%' }}
        whileInView={{ opacity: 1, y: '0%' }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{
          duration: 0.52,
          delay,
          ease: EASE_OUT,
        }}
      >
        {children}
      </motion.span>
    </Component>
  )
}

/**
 * Contenedor de imagen con parallax suave ligado al scroll (useScroll + useTransform)
 * y aspect-ratio explícito para garantizar CLS = 0.
 */
export function ParallaxFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
  offset = 18,
}) {
  const containerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-offset, offset]
  )

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-slate-200/70 ${aspectClass} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className="h-[112%] w-full -mt-[6%] object-cover will-change-transform select-none"
      />
    </div>
  )
}
