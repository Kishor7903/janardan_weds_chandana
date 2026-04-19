import { motion } from "framer-motion"
import { Heart, Music, Sparkles, Sun, Flower2, Gem } from "lucide-react"
import { SectionTitle } from "./SectionTitle"

const iconMap = {
  ring: Gem,
  flower: Flower2,
  sun: Sun,
  music: Music,
  heart: Heart,
  sparkles: Sparkles,
}

export function EventsSection({ events, reducedMotion }) {
  return (
    <section
      id="events"
      className="relative scroll-mt-8 py-20 sm:py-28"
      aria-labelledby="events-heading"
    >
      <div className="relative z-[1] mx-auto max-w-3xl px-4 lg:max-w-5xl">
        <SectionTitle
          eyebrow="Celebrations"
          title="Wedding Festivities"
          subtitle="Each moment woven with tradition, music, and joy — we hope you can join us."
          reducedMotion={reducedMotion}
        />

        <h2 id="events-heading" className="sr-only">
          Event schedule
        </h2>

        <div className="relative mt-16 pl-0 md:pl-14">
          <div
            className="absolute left-[1.35rem] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-wedding-gold/60 via-wedding-rose/35 to-transparent md:block"
            aria-hidden
          />

          <ul className="space-y-8 md:space-y-10">
            {events.map((ev, index) => {
              const Icon = iconMap[ev.icon] || Heart
              return (
                <motion.li
                  key={ev.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-45px" }}
                  transition={{
                    duration: 0.65,
                    delay: 0.05 * index,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative"
                >
                  <div className="absolute left-0 top-7 hidden h-3 w-3 -translate-x-[calc(0.875rem-6px)] rounded-full border-2 border-wedding-gold bg-wedding-ivory shadow-[0_0_18px_rgba(201,169,98,0.55)] md:block" />

                  <article className="group rounded-2xl border border-wedding-champagne/60 bg-white/70 p-6 shadow-[0_20px_50px_-24px_rgba(45,26,31,0.2)] backdrop-blur-sm transition hover:border-wedding-gold/45 hover:shadow-[0_24px_60px_-20px_rgba(92,45,58,0.22)] sm:p-8 md:ml-2">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
                      <span className="mx-auto flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-wedding-maroon to-[#4a2430] text-wedding-champagne shadow-lg ring-2 ring-wedding-gold/35 sm:mx-0">
                        <Icon className="h-6 w-6" aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1 text-center sm:text-left">
                        <h3 className="font-display text-2xl font-semibold text-wedding-maroon sm:text-3xl">
                          {ev.name}
                        </h3>
                        <dl className="mt-5 space-y-2.5 font-body text-sm leading-relaxed text-wedding-deep/88 sm:text-base">
                          <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                            <dt className="shrink-0 font-medium text-wedding-rose">
                              Date
                            </dt>
                            <dd>{ev.date}</dd>
                          </div>
                          <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                            <dt className="shrink-0 font-medium text-wedding-rose">
                              Time
                            </dt>
                            <dd>{ev.time}</dd>
                          </div>
                          <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                            <dt className="shrink-0 font-medium text-wedding-rose">
                              Venue
                            </dt>
                            <dd>{ev.venue}</dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </article>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
