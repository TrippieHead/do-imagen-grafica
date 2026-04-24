import { Variants } from 'framer-motion'

const easeOutExpo = [0.19, 1, 0.22, 1] as const

export const viewportOnce = {
  once: true,
  amount: 0.2,
}

export const staggerContainer = (staggerChildren = 0.14, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
})

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: easeOutExpo,
    },
  },
}

export const fadeDown: Variants = {
  hidden: {
    opacity: 0,
    y: -28,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: easeOutExpo,
    },
  },
}

export const fadeLeft: Variants = {
  hidden: {
    opacity: 0,
    x: 34,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: easeOutExpo,
    },
  },
}

export const fadeRight: Variants = {
  hidden: {
    opacity: 0,
    x: -34,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: easeOutExpo,
    },
  },
}

export const softScale: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.94,
  },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.72,
      ease: easeOutExpo,
    },
  },
}
