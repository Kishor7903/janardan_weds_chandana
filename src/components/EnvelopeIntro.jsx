import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

const FLAP_DURATION = 0.9
const LETTER_DURATION = 0.85
const EXIT_AFTER_MS = (FLAP_DURATION + LETTER_DURATION) * 1000 + 600

const PETALS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  size: 6 + Math.random() * 6,
  dur: 4 + Math.random() * 5,
  delay: Math.random() * 6,
  color: ["#e87090","#f090b0","#d860a0","#f4aac8","#e060b0","#ff9abb"][i % 6],
  rotate: Math.random() * 60 - 30,
}))

export function EnvelopeIntro({
  groomName = "Rahul",
  brideName = "Priya",
  invitationTitle = "Wedding Invitation",
  onOpened,
}) {
  const [phase, setPhase] = useState("idle")
  const reduced = usePrefersReducedMotion()
  const timerRef = useRef(null)

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current) }, [])

  const handleOpen = () => {
    if (phase !== "idle") return
    if (reduced) { setPhase("done"); onOpened?.(); return }
    setPhase("opening")
    timerRef.current = setTimeout(() => { setPhase("done"); onOpened?.() }, EXIT_AFTER_MS)
  }

  return (
    <AnimatePresence mode="wait">
      {phase !== "done" && (
        <motion.section
          key="envelope"
          role="dialog"
          aria-label="Wedding invitation envelope"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "fixed", inset: 0, zIndex: 100,
            minHeight: "100dvh",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            overflow: "hidden",
            background: "linear-gradient(160deg, #2d0a1a 0%, #4a1228 45%, #1e0812 100%)",
            padding: "2rem 1rem",
          }}
        >
          {/* Falling petals */}
          {!reduced && PETALS.map((p) => (
            <motion.div
              key={p.id}
              style={{
                position: "absolute", left: p.left, top: -14,
                width: p.size, height: p.size * 1.4,
                borderRadius: "50% 50% 50% 0",
                background: p.color,
                rotate: p.rotate,
                pointerEvents: "none",
              }}
              animate={{ y: ["0vh", "110vh"], opacity: [0, 0.55, 0.3, 0] }}
              transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "linear" }}
            />
          ))}

          {/* Ambient glows */}
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <div style={{
              position: "absolute", top: "-10%", left: "-20%", width: "65%", height: "55%",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(220,80,120,0.22) 0%, transparent 70%)",
              filter: "blur(48px)",
            }} />
            <div style={{
              position: "absolute", bottom: "-10%", right: "-20%", width: "60%", height: "50%",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,182,193,0.16) 0%, transparent 70%)",
              filter: "blur(48px)",
            }} />
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            style={{
              position: "relative", zIndex: 2,
              marginBottom: "2rem",
              fontFamily: "sans-serif", fontWeight: 300,
              fontSize: 11, letterSpacing: "0.42em",
              textTransform: "uppercase",
              color: "rgba(255,200,220,0.78)",
            }}
          >
            You are cordially invited
          </motion.p>

          {/* Envelope stage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "relative", zIndex: 2,
              width: "min(88vw, 320px)",
              display: "flex", flexDirection: "column", alignItems: "center",
              perspective: reduced ? "none" : "900px",
            }}
          >
            <div style={{ position: "relative", width: "100%", paddingTop: "72%" }}>

              {/* Envelope body */}
              <div style={{
                position: "absolute", inset: "26% 0 0 0",
                background: "linear-gradient(145deg, #f2d2de, #e4b8cc, #d09ab8)",
                borderRadius: "4px 4px 8px 8px",
                boxShadow: "0 22px 55px rgba(0,0,0,0.5), 0 4px 12px rgba(0,0,0,0.28)",
              }} />

              {/* Left fold */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, width: "52%", height: "58%",
                background: "linear-gradient(135deg, #ddb0c6, #c898b0)",
                clipPath: "polygon(0 0, 0 100%, 100% 100%)",
                opacity: 0.82, borderRadius: "0 0 0 8px",
              }} />

              {/* Right fold */}
              <div style={{
                position: "absolute", bottom: 0, right: 0, width: "52%", height: "58%",
                background: "linear-gradient(225deg, #ddb0c6, #c898b0)",
                clipPath: "polygon(100% 0, 0 100%, 100% 100%)",
                opacity: 0.82, borderRadius: "0 0 8px 0",
              }} />

              {/* Bottom V fold */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: "42%",
                background: "linear-gradient(to top, #bf88a0, #d8a8bc)",
                clipPath: "polygon(0 100%, 50% 2%, 100% 100%)",
                borderRadius: "0 0 8px 8px",
              }} />

              {/* Letter card */}
              <motion.div
                style={{
                  position: "absolute",
                  left: "10%", right: "10%", bottom: "6%", height: "60%",
                  background: "linear-gradient(160deg, #fffafb, #fdeef5)",
                  borderRadius: 3,
                  border: "0.5px solid rgba(220,140,170,0.4)",
                  display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                  padding: "0.9rem 0.7rem", textAlign: "center",
                  transformOrigin: "center bottom",
                  overflow: "hidden", zIndex: 3,
                }}
                animate={
                  reduced ? {} :
                  phase === "opening"
                    ? { y: "-52%", rotateX: [5, 1, 0], scale: [1, 1.05, 1.03], z: 50 }
                    : { y: "0%", rotateX: 4, z: 0 }
                }
                transition={{ duration: LETTER_DURATION, delay: reduced ? 0 : FLAP_DURATION * 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", width: 44, height: 1, background: "linear-gradient(to right, transparent, rgba(190,80,120,0.4), transparent)" }} />
                <div style={{ position: "absolute", bottom: 10, left: "50%", transform: "translateX(-50%)", width: 44, height: 1, background: "linear-gradient(to right, transparent, rgba(190,80,120,0.4), transparent)" }} />

                <div style={{ fontFamily: "sans-serif", fontSize: 12, color: "rgba(175,60,100,0.3)", letterSpacing: 5, marginBottom: 4 }}>✦ ✦ ✦</div>

                <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(14px,5vw,18px)", fontWeight: 700, color: "#721535", lineHeight: 1.25 }}>
                  {groomName}
                </span>
                <span style={{ fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: "clamp(18px,6vw,24px)", color: "#a84060", display: "block", margin: "1px 0" }}>
                  &amp;
                </span>
                <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(14px,5vw,18px)", fontWeight: 700, color: "#721535", lineHeight: 1.25 }}>
                  {brideName}
                </span>

                <div style={{ width: 30, height: 1, margin: "6px auto 5px", background: "linear-gradient(to right, transparent, #d090b0, transparent)" }} />
                <span style={{ fontFamily: "sans-serif", fontWeight: 300, fontSize: 8, letterSpacing: "0.34em", textTransform: "uppercase", color: "#b06080" }}>
                  {invitationTitle}
                </span>
              </motion.div>

              {/* Animated flap */}
              <motion.div
                style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: "52%",
                  background: "linear-gradient(160deg, #f0ccda, #e0b0c4, #cc96b0)",
                  clipPath: "polygon(0 0, 50% 90%, 100% 0)",
                  transformOrigin: "top center",
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                  borderRadius: "4px 4px 0 0",
                  zIndex: 4,
                }}
                animate={reduced ? {} : phase === "opening" ? { rotateX: -176 } : { rotateX: 0 }}
                transition={{ duration: FLAP_DURATION, ease: [0.33, 1, 0.68, 1] }}
              />
            </div>

            {/* Wax seal */}
            <div
              onClick={phase === "idle" ? handleOpen : undefined}
              style={{
                position: "relative", zIndex: 8,
                width: 50, height: 50, marginTop: -25,
                borderRadius: "50%",
                background: "linear-gradient(145deg, #991838, #5c1028)",
                boxShadow: "0 6px 20px rgba(0,0,0,0.45)",
                border: "1.5px solid rgba(240,150,180,0.28)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "Georgia, serif", fontSize: 16,
                color: "rgba(255,215,230,0.92)",
                cursor: phase === "idle" ? "pointer" : "default",
              }}
            >
              {groomName.charAt(0).toUpperCase()}
            </div>
          </motion.div>

          {/* Open button */}
          <motion.button
            type="button"
            onClick={handleOpen}
            disabled={phase === "opening"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            whileHover={reduced ? {} : { scale: 1.04 }}
            whileTap={reduced ? {} : { scale: 0.97 }}
            style={{
              position: "relative", zIndex: 2,
              marginTop: "3rem",
              padding: "13px 38px",
              borderRadius: 50,
              border: "1px solid rgba(230,130,165,0.5)",
              background: "rgba(120,20,55,0.22)",
              color: "rgba(255,215,230,0.92)",
              fontFamily: "sans-serif", fontWeight: 300,
              fontSize: 11.5, letterSpacing: "0.28em",
              textTransform: "uppercase",
              cursor: phase === "opening" ? "default" : "pointer",
              backdropFilter: "blur(6px)",
              opacity: phase === "opening" ? 0.55 : 1,
            }}
          >
            {phase === "opening" ? "Opening…" : "Open Invitation"}
          </motion.button>

          {/* Exit overlay */}
          {phase === "opening" && !reduced && (
            <motion.div
              style={{ position: "absolute", inset: 0, zIndex: 5, background: "#1a0810", pointerEvents: "none" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              transition={{ delay: FLAP_DURATION + LETTER_DURATION - 0.3, duration: 0.55 }}
            />
          )}
        </motion.section>
      )}
    </AnimatePresence>
  )
}