import { motion } from "framer-motion"
import { motionConfig } from "../data/themeConfig"
import { sectionReveal } from "../motion/variants"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

/**
 * Scroll-reveal wrapper for blocks inside sections.
 * importance: "base" | "emphasis" | "hero"
 */
export function AnimatedSection({
  children,
  className = "",
  importance = "base",
  ...rest
}) {
  const reduced = usePrefersReducedMotion()
  const variants = sectionReveal(
    reduced,
    importance === "hero" || importance === "emphasis" ? importance : "base",
  )

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        margin: motionConfig.viewMargin,
        amount: motionConfig.viewAmount,
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
