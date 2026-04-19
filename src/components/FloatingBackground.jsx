import { motion, useReducedMotion } from "framer-motion"
import { floatingConfig } from "../data/themeConfig"
import { useIsMobile } from "../hooks/useIsMobile"
import { ButterflyLayer } from "./ButterflyLayer"
import { FlowerPetalLayer } from "./FlowerPetalLayer"

function SparkleField() {
  const mobile = useIsMobile()
  const reduced = useReducedMotion()
  const n = mobile
    ? floatingConfig.sparkles.mobile
    : floatingConfig.sparkles.desktop

  if (reduced) {
    return (
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {Array.from({ length: n }).map((_, i) => (
          <span
            key={`sp-${i}`}
            className="absolute h-1 w-1 rounded-full bg-wedding-rose-gold/25"
            style={{
              left: `${12 + (i * 11) % 76}%`,
              top: `${18 + (i * 17) % 64}%`,
            }}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {Array.from({ length: n }).map((_, i) => (
        <motion.span
          key={`sp-${i}`}
          className="absolute text-wedding-rose-gold/30"
          style={{
            left: `${10 + (i * 13) % 80}%`,
            top: `${14 + (i * 19) % 70}%`,
            fontSize: mobile ? 9 : 11,
          }}
          animate={{
            opacity: [0.15, 0.55, 0.2],
            scale: [0.92, 1.05, 0.94],
          }}
          transition={{
            duration: 4 + (i % 3),
            delay: i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ✦
        </motion.span>
      ))}
    </div>
  )
}

/**
 * Site-wide dreamy layer: butterflies + petals + soft sparkles.
 * Fixed behind content (z-0); main content should stay above (e.g. z-10).
 */
export function FloatingBackground({ className = "" }) {
  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,rgba(232,160,179,0.08),transparent_55%),radial-gradient(ellipse_at_80%_40%,rgba(245,208,216,0.07),transparent_50%)]" />
      <SparkleField />
      <ButterflyLayer />
      <FlowerPetalLayer />
    </div>
  )
}
