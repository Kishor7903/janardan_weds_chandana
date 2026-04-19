import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ChevronDown } from "lucide-react"

export function HeroVideo({ video, names, tagline, reducedMotion }) {
  const ref = useRef(null)
  const reduced = reducedMotion
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 80])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.85])

  return (
    <header
      ref={ref}
      className="relative flex min-h-[100dvh] w-full overflow-hidden"
    >
      <motion.div style={{ y, opacity }} className="absolute inset-0">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={video.poster}
        >
          <source src="/src/videos/pre-wedding.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-wedding-maroon/55 via-wedding-deep/25 to-wedding-ivory/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(45,26,31,0.5)_100%)]" />
      </motion.div>

      <div className="relative z-10 flex w-full flex-col items-center justify-center px-6 pb-28 pt-24 text-center">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 font-body text-xs uppercase tracking-[0.45em] text-wedding-champagne/95"
        >
          Save the date
        </motion.p>
        <motion.h1
          initial={reduced ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl font-display text-5xl font-semibold leading-tight text-wedding-ivory drop-shadow-md sm:text-6xl md:text-7xl"
        >
          {names}
        </motion.h1>
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl font-body text-lg text-wedding-cream/95 sm:text-xl"
        >
          {tagline}
        </motion.p>
      </div>

      <motion.a
        href="#couple"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-wedding-ivory/90"
        aria-label="Scroll to invitation details"
      >
        <span className="font-body text-[10px] uppercase tracking-[0.35em]">
          Scroll
        </span>
        <motion.span
          animate={reduced ? {} : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        >
          <ChevronDown className="h-7 w-7" strokeWidth={1.25} />
        </motion.span>
      </motion.a>
    </header>
  )
}
