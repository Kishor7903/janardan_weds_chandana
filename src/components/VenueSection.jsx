import { motion } from "framer-motion"
import { MapPin, Navigation } from "lucide-react"
import { SectionTitle } from "./SectionTitle"

export function VenueSection({ venue, reducedMotion }) {
  return (
    <section
      id="venue"
      className="relative scroll-mt-8 py-20 sm:py-28"
      aria-labelledby="venue-heading"
    >
      <div className="relative z-[1] mx-auto max-w-5xl px-4">
        <SectionTitle
          eyebrow="Where love gathers"
          title="Venue"
          subtitle="Join us at a space chosen for warmth, grandeur, and unforgettable memories."
          reducedMotion={reducedMotion}
        />

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 overflow-hidden rounded-3xl border border-wedding-champagne/50 bg-white/60 shadow-[0_28px_70px_-28px_rgba(45,26,31,0.28)] backdrop-blur-sm"
        >
          <div className="aspect-[16/10] w-full min-h-[240px] sm:min-h-[320px]">
            <iframe
              title="Wedding venue map"
              src={venue.mapEmbedUrl}
              className="h-full w-full border-0 grayscale-[20%] contrast-[1.02]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="border-t border-wedding-champagne/40 px-6 py-8 sm:px-10">
            <h2
              id="venue-heading"
              className="flex items-center justify-center gap-2 text-center font-display text-2xl font-semibold text-wedding-maroon sm:justify-start sm:text-left sm:text-3xl"
            >
              <MapPin className="h-7 w-7 shrink-0 text-wedding-gold" aria-hidden />
              {venue.name}
            </h2>
            <p className="mt-4 text-center font-body text-base leading-relaxed text-wedding-deep/85 sm:text-left">
              {venue.address}
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
              <a
                href={venue.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-wedding-maroon/25 bg-wedding-maroon px-8 py-3.5 font-body text-sm font-medium text-wedding-ivory shadow-md transition hover:bg-wedding-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wedding-gold"
              >
                <Navigation className="h-4 w-4" aria-hidden />
                Get directions
              </a>
              {venue.guestNote ? (
                <p className="max-w-md text-center font-body text-sm text-wedding-deep/70 sm:text-right">
                  {venue.guestNote}
                </p>
              ) : null}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
