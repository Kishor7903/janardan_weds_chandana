import { motion } from "framer-motion"
import { motionConfig } from "../data/themeConfig"

const titleDuration = {
  base: motionConfig.duration.base,
  emphasis: motionConfig.duration.emphasis,
  hero: motionConfig.duration.hero,
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  className = "",
  reducedMotion = false,
  titleId,
  importance = "base",
}) {
  const d = titleDuration[importance] ?? titleDuration.base
  const viewport = {
    once: true,
    margin: motionConfig.viewMargin,
    amount: motionConfig.viewAmount,
  }

  return (
    <div className={`mx-auto max-w-3xl px-4 text-center ${className}`}>
      {eyebrow ? (
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{
            duration: motionConfig.duration.fast,
            ease: motionConfig.ease,
          }}
          className="mb-3 font-body text-xs uppercase tracking-[0.35em] text-wedding-rose"
        >
          {eyebrow}
        </motion.p>
      ) : null}
      <motion.h2
        id={titleId}
        initial={reducedMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{
          duration: d,
          delay: 0.04,
          ease: motionConfig.ease,
        }}
        className="font-display text-4xl font-semibold text-wedding-maroon sm:text-5xl"
      >
        {title}
      </motion.h2>
      {subtitle ? (
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{
            duration: motionConfig.duration.base,
            delay: 0.1,
            ease: motionConfig.ease,
          }}
          className="mt-4 font-body text-base leading-relaxed text-wedding-deep/78"
        >
          {subtitle}
        </motion.p>
      ) : null}
      <div
        className="mx-auto mt-8 h-px w-24 bg-gradient-to-r from-transparent via-wedding-rose-gold/75 to-transparent"
        aria-hidden
      />
    </div>
  )
}
