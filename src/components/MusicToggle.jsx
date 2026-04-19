import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { Music, Volume2 } from "lucide-react"

export function MusicToggle({ src, enabled }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const el = audioRef.current
    if (!el || !src) return
    el.volume = 0.35
    el.loop = true
  }, [src])

  if (!enabled || !src) return null

  const toggle = async () => {
    const el = audioRef.current
    if (!el) return
    try {
      if (playing) {
        el.pause()
        setPlaying(false)
      } else {
        await el.play()
        setPlaying(true)
      }
    } catch {
      setPlaying(false)
    }
  }

  return (
    <>
      <audio ref={audioRef} src={src} preload="none" />
      <motion.button
        type="button"
        onClick={toggle}
        className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-wedding-rose-gold/45 bg-white/90 text-wedding-maroon shadow-[0_12px_40px_rgba(107,61,74,0.18)] backdrop-blur-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wedding-rose-gold"
        aria-label={playing ? "Pause background music" : "Play background music"}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
      >
        {playing ? (
          <Volume2 className="h-5 w-5" aria-hidden />
        ) : (
          <Music className="h-5 w-5" aria-hidden />
        )}
      </motion.button>
    </>
  )
}
