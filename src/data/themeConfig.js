/**
 * Theme & motion tuning — adjust counts, speeds, and scratch behavior here.
 */

export const EASE_LUXURY = [0.22, 1, 0.36, 1]

export const motionConfig = {
  ease: EASE_LUXURY,
  /** Section entrance durations (seconds) */
  duration: {
    fast: 0.5,
    base: 0.68,
    emphasis: 0.82,
    hero: 0.95,
  },
  /** Stagger between list items / cards */
  stagger: 0.07,
  /** Framer whileInView: how much of element must be visible */
  viewAmount: 0.18,
  /** Viewport margin for earlier / later triggers (tweak scroll feel) */
  viewMargin: "-8% 0px -12% 0px",
}

/** Floating butterflies & petals — lower on mobile inside components */
export const floatingConfig = {
  butterflies: { desktop: 11, mobile: 5 },
  petals: { desktop: 16, mobile: 7 },
  sparkles: { desktop: 7, mobile: 3 },
  /** Multipliers for animation duration (seconds scale) */
  speedScale: { desktop: 1, mobile: 1.15 },
}

export const scratchConfig = {
  brushRadius: 30,
  revealThreshold: 0.36,
  /** How often to sample canvas for % cleared (ms) */
  checkIntervalMs: 140,
  /** Resize debounce to avoid resetting layer during layout shifts (ms) */
  resizeDebounceMs: 220,
}
