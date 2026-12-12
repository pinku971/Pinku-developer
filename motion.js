/**
 * Shared Framer Motion presets and viewport config.
 * Snappy durations (0.18s - 0.45s) with smooth cubic-bezier easing.
 */

export const EASE_OUT = [0.22, 1, 0.36, 1]
export const EASE_IN_OUT = [0.4, 0, 0.2, 1]

export const VIEWPORT_ONCE = { once: true, amount: 'some' }

export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      delay: typeof delay === 'number' ? delay : 0,
      ease: EASE_OUT,
    },
  }),
}

export const fadeLeft = {
  hidden: { opacity: 0, x: -16 },
  show: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      delay: typeof delay === 'number' ? delay : 0,
      ease: EASE_OUT,
    },
  }),
}

export const fadeRight = {
  hidden: { opacity: 0, x: 16 },
  show: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      delay: typeof delay === 'number' ? delay : 0,
      ease: EASE_OUT,
    },
  }),
}

export const scaleFadeVariant = {
  hidden: { opacity: 0, scale: 0.96, y: 12 },
  show: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.4,
      delay: typeof delay === 'number' ? delay : 0,
      ease: EASE_OUT,
    },
  }),
}

export const staggerContainer = (staggerChildren = 0.06, delayChildren = 0.04) => ({
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
})

export const hoverLift = {
  y: -4,
  transition: { duration: 0.2, ease: EASE_OUT },
}

export const hoverLiftLg = {
  y: -6,
  transition: { duration: 0.24, ease: EASE_OUT },
}

export const buttonHover = {
  scale: 1.025,
  y: -1.5,
  transition: { duration: 0.18, ease: EASE_OUT },
}

export const buttonTap = {
  scale: 0.96,
  transition: { duration: 0.1 },
}

export const chipHover = {
  scale: 1.05,
  y: -1,
  transition: { duration: 0.16, ease: EASE_OUT },
}

export const iconHover = {
  scale: 1.12,
  rotate: 8,
  transition: { duration: 0.2, ease: EASE_OUT },
}

