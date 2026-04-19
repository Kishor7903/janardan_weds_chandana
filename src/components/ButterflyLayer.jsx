import { motion, useReducedMotion } from "framer-motion"
import { floatingConfig } from "../data/themeConfig"
import { useIsMobile } from "../hooks/useIsMobile"

function hash(i, salt) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
  return x - Math.floor(x)
}

function Butterfly({ index, mobile }) {
  const reduced = useReducedMotion()
  const left = `${(hash(index, 1) * 92 + 4).toFixed(1)}%`
  const top = `${(hash(index, 2) * 78 + 6).toFixed(1)}%`
  const size = 16 + hash(index, 3) * (mobile ? 12 : 20)
  const duration =
    (22 + hash(index, 4) * 16) *
    (mobile ? floatingConfig.speedScale.mobile : floatingConfig.speedScale.desktop)
  const delay = hash(index, 5) * 6
  const rot = hash(index, 6) * 40 - 20

  if (reduced) {
    return (
      <span
        className="pointer-events-none absolute text-wedding-rose/22"
        style={{ left, top, fontSize: size * 0.75 }}
        aria-hidden
      >
        ✧
      </span>
    )
  }

  return (
    <motion.span
      className="pointer-events-none absolute text-wedding-rose/35 will-change-transform"
      style={{ left, top, fontSize: size }}
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0.14, 0.36, 0.26, 0.18],
        y: [0, 18, -8, 12, 0],
        x: [0, hash(index, 7) * 40 - 20, hash(index, 8) * 30 - 15, 0],
        rotate: [rot, rot + 8, rot - 6, rot],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      aria-hidden
    >
      <svg
        viewBox="0 0 64 64"
        className="h-[1em] w-[1em] drop-shadow-[0_2px_8px_rgba(183,110,132,0.22)]"
        aria-hidden
      >
        <defs>
          <linearGradient id={`bf-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e8a0b3" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#c76b85" stopOpacity="0.62" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#bf-${index})`}
          d="M32 36c-2-8-10-14-18-12-6 1-10 7-8 12 2 6 10 8 16 5 2-1 3-3 4-5 1 2 2 4 4 5 6 3 14 1 16-5 2-5-2-11-8-12-8-2-16 4-18 12z"
        />
        <path
          fill="#b76e84"
          opacity="0.42"
          d="M30 34c-4-6-12-8-16-4-3 3-2 8 2 9 8 4 14-1 14-5zM34 34c4-6 12-8 16-4 3 3 2 8-2 9-8 4-14-1-14-5z"
        />
      </svg>
    </motion.span>
  )
}

export function ButterflyLayer() {
  const mobile = useIsMobile()
  const count = mobile
    ? floatingConfig.butterflies.mobile
    : floatingConfig.butterflies.desktop

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Butterfly key={`bf-${i}`} index={i} mobile={mobile} />
      ))}
    </>
  )
}
