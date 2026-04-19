import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

const FLAP_DURATION = 1.1
const LETTER_DURATION = 0.85
const EXIT_AFTER_MS = (FLAP_DURATION + LETTER_DURATION) * 1000 + 450

export function EnvelopeIntro({
  groomName = "Rahul",
  brideName = "Priya",
  invitationTitle = "Wedding Invitation",
  sealInitial = "R",
  onOpened,
}) {
  const [phase, setPhase] = useState("idle")
  const reduced = usePrefersReducedMotion()
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleOpen = () => {
    if (phase !== "idle") return
    if (reduced) {
      setPhase("done")
      onOpened?.()
      return
    }
    setPhase("opening")
    timerRef.current = setTimeout(() => {
      setPhase("done")
      onOpened?.()
    }, EXIT_AFTER_MS)
  }

  return (
    <AnimatePresence mode="wait">
      {phase !== "done" && (
        <motion.section
          key="envelope"
          role="dialog"
          aria-label="Wedding invitation envelope"
          className="fixed inset-0 z-[100] flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-4"
          style={{
            background:
              "linear-gradient(160deg, #2d0a1a 0%, #4a1228 45%, #1e0812 100%)",
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Ambient glow blobs */}
          <div className="pointer-events-none absolute inset-0">
            <div
              className="absolute rounded-full"
              style={{
                top: "-10%",
                left: "-20%",
                width: "65%",
                height: "55%",
                background:
                  "radial-gradient(circle, rgba(220,80,120,0.20) 0%, transparent 70%)",
                filter: "blur(48px)",
              }}
            />
            <div
              className="absolute rounded-full"
              style={{
                bottom: "-10%",
                right: "-20%",
                width: "60%",
                height: "50%",
                background:
                  "radial-gradient(circle, rgba(255,182,193,0.16) 0%, transparent 70%)",
                filter: "blur(48px)",
              }}
            />
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="relative z-10 mb-10 text-xs font-light uppercase tracking-[0.42em]"
            style={{ color: "rgba(255,210,225,0.82)", fontFamily: "serif" }}
          >
            You are cordially invited
          </motion.p>

          {/* Envelope scene */}
          <div
            className="relative z-10 flex flex-col items-center"
            style={{ perspective: reduced ? "none" : "1200px" }}
          >
            <div
              className="relative w-[min(92vw,380px)]"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Outer glow ring */}
              <div
                className="absolute rounded-3xl"
                style={{
                  inset: "-24px",
                  background:
                    "linear-gradient(135deg, rgba(232,54,93,0.14), transparent, rgba(255,182,193,0.10))",
                  filter: "blur(20px)",
                }}
              />

              {/* Envelope proportions */}
              <div className="relative mx-auto w-full" style={{ paddingTop: "75%" }}>

                {/* Envelope back body */}
                <div
                  className="absolute rounded-lg"
                  style={{
                    inset: "0 6% 8% 6%",
                    top: "26%",
                    background: "linear-gradient(145deg, #f0d0dc, #e2b0c4, #d098b0)",
                    boxShadow: "0 28px 60px -10px rgba(0,0,0,0.55)",
                  }}
                />

                {/* Left fold */}
                <div
                  className="absolute"
                  style={{
                    bottom: "8%", left: "6%",
                    width: "47%", height: "55%",
                    background: "linear-gradient(135deg, #dda8bc, #cc90a8)",
                    clipPath: "polygon(0 0, 0 100%, 100% 100%)",
                    opacity: 0.72,
                  }}
                />
                {/* Right fold */}
                <div
                  className="absolute"
                  style={{
                    bottom: "8%", right: "6%",
                    width: "47%", height: "55%",
                    background: "linear-gradient(225deg, #dda8bc, #cc90a8)",
                    clipPath: "polygon(100% 0, 0 100%, 100% 100%)",
                    opacity: 0.72,
                  }}
                />

                {/* Bottom triangle fold */}
                <div
                  className="absolute"
                  style={{
                    bottom: "8%", left: "6%", right: "6%",
                    height: "38%",
                    background: "linear-gradient(to top, #bf88a2, #d4a0b5)",
                    clipPath: "polygon(0 100%, 50% 0, 100% 100%)",
                    borderRadius: "0 0 6px 6px",
                  }}
                />

                {/* Letter card */}
                <motion.div
                  className="absolute flex flex-col items-center justify-center rounded-md text-center overflow-hidden"
                  style={{
                    left: "14%", right: "14%",
                    bottom: "12%", top: "auto",
                    height: "56%",
                    background: "linear-gradient(160deg, #fffaf8, #fdeef4)",
                    border: "0.5px solid rgba(220,140,170,0.45)",
                    boxShadow: "0 12px 32px rgba(0,0,0,0.18)",
                    transformOrigin: "50% 100%",
                    transformStyle: "preserve-3d",
                    padding: "1rem 0.75rem",
                  }}
                  initial={false}
                  animate={
                    reduced
                      ? {}
                      : phase === "opening"
                      ? {
                          y: "-46%",
                          rotateX: [6, 2, 0],
                          scale: [1, 1.04, 1.02],
                          z: 50,
                        }
                      : { y: "0%", rotateX: 5, z: 0 }
                  }
                  transition={{
                    duration: LETTER_DURATION,
                    delay: reduced ? 0 : FLAP_DURATION * 0.38,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {/* Top decorative line */}
                  <div
                    style={{
                      position: "absolute", top: 10, left: "50%",
                      transform: "translateX(-50%)",
                      width: 44, height: 1,
                      background:
                        "linear-gradient(to right, transparent, rgba(200,80,120,0.45), transparent)",
                    }}
                  />

                  <span
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: "clamp(15px, 4vw, 19px)",
                      fontWeight: 600,
                      color: "#7a1838",
                      lineHeight: 1.3,
                    }}
                  >
                    {groomName}
                  </span>

                  <span
                    style={{
                      fontFamily: "Georgia, serif",
                      fontStyle: "italic",
                      fontSize: "clamp(18px, 5vw, 22px)",
                      color: "#b04868",
                      display: "block",
                      margin: "2px 0",
                    }}
                  >
                    &amp;
                  </span>

                  <span
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: "clamp(15px, 4vw, 19px)",
                      fontWeight: 600,
                      color: "#7a1838",
                      lineHeight: 1.3,
                    }}
                  >
                    {brideName}
                  </span>

                  <div
                    style={{
                      width: 36, height: 1, margin: "8px auto 6px",
                      background:
                        "linear-gradient(to right, transparent, rgba(200,80,120,0.55), transparent)",
                    }}
                  />

                  <span
                    style={{
                      fontFamily: "sans-serif",
                      fontSize: 9,
                      fontWeight: 400,
                      letterSpacing: "0.32em",
                      textTransform: "uppercase",
                      color: "#b06080",
                    }}
                  >
                    {invitationTitle}
                  </span>

                  {/* Bottom decorative line */}
                  <div
                    style={{
                      position: "absolute", bottom: 10, left: "50%",
                      transform: "translateX(-50%)",
                      width: 44, height: 1,
                      background:
                        "linear-gradient(to right, transparent, rgba(200,80,120,0.45), transparent)",
                    }}
                  />
                </motion.div>

                {/* Flap */}
                <motion.div
                  className="absolute rounded-t-lg"
                  style={{
                    left: "6%", right: "6%",
                    top: "8%",
                    height: "46%",
                    background:
                      "linear-gradient(160deg, #efcad8, #ddb0c4, #c998b0)",
                    clipPath: "polygon(0 0, 50% 88%, 100% 0)",
                    transformOrigin: "top center",
                    transformStyle: "preserve-3d",
                    backfaceVisibility: "hidden",
                    boxShadow: "0 -6px 20px rgba(0,0,0,0.12)",
                  }}
                  initial={{ rotateX: 0 }}
                  animate={
                    reduced
                      ? {}
                      : phase === "opening"
                      ? { rotateX: -178 }
                      : { rotateX: 0 }
                  }
                  transition={{
                    duration: FLAP_DURATION,
                    ease: [0.33, 1, 0.68, 1],
                  }}
                />
              </div>

              {/* Wax seal */}
              <div
                className="relative z-20 mx-auto flex items-center justify-center rounded-full"
                style={{
                  width: 56, height: 56,
                  marginTop: -28,
                  background: "linear-gradient(145deg, #9b2545, #6b1530)",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
                  border: "1.5px solid rgba(240,160,185,0.30)",
                  fontFamily: "Georgia, serif",
                  fontSize: 18,
                  color: "rgba(255,220,235,0.92)",
                }}
              >
                {sealInitial}
              </div>
            </div>

            {/* Open button */}
            <motion.button
              type="button"
              onClick={handleOpen}
              disabled={phase === "opening"}
              className="relative z-20 mt-12 rounded-full text-sm font-medium uppercase tracking-[0.22em] disabled:opacity-60"
              style={{
                padding: "14px 40px",
                border: "1px solid rgba(230,140,170,0.50)",
                background: "rgba(155,37,69,0.20)",
                color: "rgba(255,220,235,0.92)",
                backdropFilter: "blur(6px)",
                fontFamily: "sans-serif",
                cursor: phase === "opening" ? "default" : "pointer",
                transition: "border-color 0.2s, background 0.2s",
              }}
              whileHover={reduced ? {} : { scale: 1.03 }}
              whileTap={reduced ? {} : { scale: 0.97 }}
            >
              {phase === "opening" ? "Opening…" : "Open Invitation"}
            </motion.button>
          </div>

          {/* Dark overlay on exit */}
          {phase === "opening" && !reduced && (
            <motion.div
              className="pointer-events-none absolute inset-0 z-[5]"
              style={{ background: "#1a0810" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.28 }}
              transition={{
                delay: FLAP_DURATION + LETTER_DURATION - 0.35,
                duration: 0.5,
              }}
            />
          )}
        </motion.section>
      )}
    </AnimatePresence>
  )
}