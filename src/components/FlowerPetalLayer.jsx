import { motion, useReducedMotion } from "framer-motion"
import { floatingConfig } from "../data/themeConfig"
import { useIsMobile } from "../hooks/useIsMobile"

const PETAL_CHARS = ["❀", "✿", "❋"]

function hash(i, salt) {
  const x = Math.sin(i * 19.127 + salt * 54.321) * 99865.234
  return x - Math.floor(x)
}

function Petal({ index, mobile }) {
  const reduced = useReducedMotion()
  const left = `${(hash(index, 11) * 96 + 2).toFixed(1)}%`
  const top = `${-6 + hash(index, 12) * 18}%`
  const char = PETAL_CHARS[index % PETAL_CHARS.length]
  const duration =
    (16 + hash(index, 13) * 12) *
    (mobile ? floatingConfig.speedScale.mobile : floatingConfig.speedScale.desktop)
  const delay = index * 0.35 + hash(index, 14) * 4
  const drift = hash(index, 15) * 50 - 25

  if (reduced) {
    return (
      <span
        className="pointer-events-none absolute text-lg text-wedding-blush/18"
        style={{ left, top }}
        aria-hidden
      >
        {char}
      </span>
    )
  }

  return (
    <motion.span
      className="pointer-events-none absolute select-none text-wedding-rose/28 will-change-transform"
      style={{
        left,
        top,
        fontSize: mobile ? 15 + hash(index, 16) * 6 : 17 + hash(index, 16) * 10,
      }}
      initial={{ y: -20, opacity: 0, rotate: 0 }}
      animate={{
        y: ["0vh", "108vh"],
        opacity: [0, 0.44, 0.36, 0.2, 0],
        rotate: [0, 18, -22, 12, 6],
        x: [0, drift * 0.4, drift, drift * 0.5, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
      aria-hidden
    >
      {char}
    </motion.span>
  )
}

export function FlowerPetalLayer() {
  const mobile = useIsMobile()
  const count = mobile
    ? floatingConfig.petals.mobile
    : floatingConfig.petals.desktop

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Petal key={`petal-${i}`} index={i} mobile={mobile} />
      ))}
    </>
  )
}
