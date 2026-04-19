import { motionConfig } from "../data/themeConfig"

const { ease, duration, stagger } = motionConfig

export function sectionReveal(reduced, importance = "base") {
  const d =
    importance === "hero"
      ? duration.hero
      : importance === "emphasis"
        ? duration.emphasis
        : duration.base

  return {
    hidden: reduced
      ? { opacity: 1, y: 0, scale: 1 }
      : { opacity: 0, y: 40, scale: 0.985 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: d, ease },
    },
  }
}

export const staggerContainer = (reduced) => ({
  hidden: {},
  visible: {
    transition: reduced
      ? {}
      : {
          staggerChildren: stagger,
          delayChildren: 0.06,
        },
  },
})

export const staggerItem = (reduced) => ({
  hidden: reduced
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease },
  },
})

export const fadeUpItem = (reduced, delay = 0) => ({
  initial: reduced ? false : { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: {
    once: true,
    margin: motionConfig.viewMargin,
    amount: motionConfig.viewAmount,
  },
  transition: { duration: duration.base, delay, ease },
})

export const imageReveal = (reduced) => ({
  initial: reduced ? false : { opacity: 0, scale: 0.97, y: 20 },
  whileInView: { opacity: 1, scale: 1, y: 0 },
  viewport: {
    once: true,
    margin: motionConfig.viewMargin,
    amount: 0.2,
  },
  transition: { duration: duration.emphasis, ease },
})
