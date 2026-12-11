import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const STUDIO_EASE = [0.22, 1, 0.36, 1] as const

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

/**
 * 滚动渐显容器：轻微上浮与清晰度聚焦，尊重 prefers-reduced-motion
 */
export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  y = 22,
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.62, delay, ease: STUDIO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface MaskRevealImageProps {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  delay?: number
  priority?: boolean
  direction?: 'up' | 'center'
}

/**
 * 遮罩展开图像容器：clip-path 快门式展开配合镜头微距回落缩放
 */
export function MaskRevealImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0,
  priority = false,
  direction = 'up',
}: MaskRevealImageProps) {
  const prefersReducedMotion = useReducedMotion()

  const initialClip =
    direction === 'center'
      ? 'inset(14% 8% 14% 8% round 16px)'
      : 'inset(100% 0% 0% 0% round 14px)'
  const finalClip = 'inset(0% 0% 0% 0% round 14px)'

  if (prefersReducedMotion) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
    )
  }

  return (
    <motion.div
      initial={{ clipPath: initialClip, opacity: 0.85 }}
      whileInView={{ clipPath: finalClip, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay, ease: STUDIO_EASE }}
      className={`overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.05, delay, ease: STUDIO_EASE }}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </motion.div>
  )
}
