import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { weddingConfig } from "./data/weddingData"
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion"
import { FloatingBackground } from "./components/FloatingBackground"
import { EnvelopeIntro } from "./components/EnvelopeIntro"
import { HeroVideo } from "./components/HeroVideo"
import { CoupleSection } from "./components/CoupleSection"
import { ScratchReveal } from "./components/ScratchReveal"
import { EventsSection } from "./components/EventsSection"
import { VenueSection } from "./components/VenueSection"
import { BlessingForm } from "./components/BlessingForm"
import { MusicToggle } from "./components/MusicToggle"

const coupleNames = `${weddingConfig.couple.groom.name.split(" ")[0]} & ${weddingConfig.couple.bride.name.split(" ")[0]} `

function App() {
  const [invitationOpen, setInvitationOpen] = useState(false)
  const reducedMotion = usePrefersReducedMotion()

  return (
    <>
      <AnimatePresence>
        {!invitationOpen && (
          <EnvelopeIntro
            key="env"
            coupleNames={coupleNames}
            onOpened={() => setInvitationOpen(true)}
          />
        )}
      </AnimatePresence>

      {invitationOpen && (
        <motion.div
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[100dvh] overflow-x-hidden bg-gradient-to-b from-wedding-ivory via-wedding-cream/80 to-wedding-blush/25"
        >
          <FloatingBackground />

          <main className="relative z-10">
            <HeroVideo
              video={weddingConfig.heroVideo}
              names={`${weddingConfig.couple.groom.name}\n &${weddingConfig.couple.bride.name}`}
              tagline={weddingConfig.couple.tagline}
              reducedMotion={reducedMotion}
            />

            <CoupleSection
              couple={weddingConfig.couple}
              reducedMotion={reducedMotion}
            />

            <ScratchReveal
              config={weddingConfig.scratchReveal}
              reducedMotion={reducedMotion}
            />

            <EventsSection
              events={weddingConfig.events}
              reducedMotion={reducedMotion}
            />

            <VenueSection
              venue={weddingConfig.venue}
              reducedMotion={reducedMotion}
            />

            <BlessingForm
              blessingSuggestions={weddingConfig.blessingSuggestions}
              whatsappPhoneDigits={weddingConfig.whatsappPhoneDigits}
              coupleNames={`${weddingConfig.couple.groom.name} & ${weddingConfig.couple.bride.name}`}
              reducedMotion={reducedMotion}
            />
          </main>

          <footer className="relative z-10 border-t border-wedding-champagne/60 bg-gradient-to-r from-wedding-maroon via-[#5c3340] to-wedding-maroon py-10 text-center shadow-inner">
            <p className="font-display text-lg text-wedding-champagne">
              {weddingConfig.couple.groom.name} &{" "}
              {weddingConfig.couple.bride.name}
            </p>
            <p className="mt-2 font-body text-xs uppercase tracking-[0.35em] text-wedding-champagne/75">
              With love · 2026
            </p>
          </footer>

          <MusicToggle
            src={weddingConfig.backgroundMusicUrl}
            enabled={Boolean(weddingConfig.backgroundMusicUrl)}
          />
        </motion.div>
      )}
    </>
  )
}

export default App
