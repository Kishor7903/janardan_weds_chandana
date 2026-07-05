import { motion } from "framer-motion"
import { SectionTitle } from "./SectionTitle"

const fadeUp = (i, reduced) => ({
  initial: reduced ? false : { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: {
    duration: 0.65,
    delay: 0.08 * i,
    ease: [0.22, 1, 0.36, 1],
  },
})

export function CoupleSection({ couple, reducedMotion }) {
  return (
    <section
      id="couple"
      className="relative scroll-mt-8 py-20 sm:py-28"
      aria-labelledby="couple-heading"
    >
      <div className="relative z-[1] mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="Together"
          title="The Couple"
          titleId="couple-heading"
          subtitle="Every love story is beautiful — ours is our favourite chapter."
          reducedMotion={reducedMotion}
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">

          <motion.article
            {...fadeUp(1, reducedMotion)}
            className="group relative overflow-hidden rounded-2xl border border-wedding-champagne/50 bg-white/60 p-2 shadow-[0_24px_60px_-20px_rgba(92,45,58,0.18)] backdrop-blur-sm lg:mt-16"
          >
            <div className="overflow-hidden rounded-xl lg:order-2 shadow-md">
              <img
                src={couple.groom.photo}
                alt={couple.groom.photoAlt}
                className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.03] border border-slate-200 rounded-xl"
                loading="lazy"
              />
            </div>
            <div className="px-4 pb-6 pt-8 text-center lg:text-left">
              <h3 className="font-display text-3xl font-semibold text-wedding-maroon">
                {couple.groom.name}
              </h3>
              <p className="mt-2 font-body text-sm uppercase tracking-[0.2em] text-wedding-rose">
                Groom
              </p>
              <p className="mt-4 font-body text-sm leading-relaxed text-wedding-deep/80">
                {couple.groom.familyLine}
              </p>
              <p className="mt-3 font-body text-base leading-relaxed text-wedding-deep/75">
                {couple.groom.intro}
              </p>
            </div>
            <div
              className="pointer-events-none absolute -left-6 bottom-16 h-28 w-28 rounded-full bg-wedding-peach/40 blur-2xl"
              aria-hidden
            />
          </motion.article>

          <motion.article
            {...fadeUp(0, reducedMotion)}
            className="group relative overflow-hidden rounded-2xl border border-wedding-champagne/50 bg-white/60 p-2 shadow-[0_24px_60px_-20px_rgba(92,45,58,0.18)] backdrop-blur-sm"
          >
            <div className="overflow-hidden rounded-xl lg:order-2 shadow-md">
              <img
                src={couple.bride.photo}
                alt={couple.groom.photoAlt}
                className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.03] border border-slate-200 rounded-xl"
                loading="lazy"
              />
            </div>
            <div className="px-4 pb-6 pt-8 text-center lg:text-left">
              <h3 className="font-display text-3xl font-semibold text-wedding-maroon">
                {couple.bride.name}
              </h3>
              <p className="mt-2 font-body text-sm uppercase tracking-[0.2em] text-wedding-rose">
                Bride
              </p>
              <p className="mt-4 font-body text-sm leading-relaxed text-wedding-deep/80">
                {couple.bride.familyLine}
              </p>
              <p className="mt-3 font-body text-base leading-relaxed text-wedding-deep/75">
                {couple.bride.intro}
              </p>
            </div>
            <div
              className="pointer-events-none absolute -right-6 top-10 h-24 w-24 rounded-full bg-wedding-blush/30 blur-2xl"
              aria-hidden
            />
          </motion.article>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-20 max-w-3xl text-center"
        >
          <div
            className="mx-auto mb-8 flex items-center justify-center gap-4"
            aria-hidden
          >
            <span className="h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-wedding-gold/60" />
            <span className="font-display text-2xl text-wedding-gold">❦</span>
            <span className="h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-wedding-gold/60" />
          </div>
          <p className="font-body text-lg leading-relaxed text-wedding-deep/85 sm:text-xl">
            {couple.announcement}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
