import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

const FLAP_DURATION = 0.9
const LETTER_DURATION = 0.85
const EXIT_AFTER_MS = (FLAP_DURATION + LETTER_DURATION) * 1500 + 600

const PETALS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  size: 6 + Math.random() * 6,
  dur: 4 + Math.random() * 5,
  delay: Math.random() * 6,
  color: ["#e87090", "#f090b0", "#d860a0", "#f4aac8", "#e060b0", "#ff9abb"][i % 6],
  rotate: Math.random() * 60 - 30,
}))

export function EnvelopeIntro({
  groomName = "Janardan",
  brideName = "Chandana",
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
              fontFamily: "sans-serif", fontWeight: 400,
              fontSize: 11, letterSpacing: "0.42em",
              textTransform: "uppercase",
              color: "rgba(255,250,230,0.89)",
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
              width: "min(80vw, 320px)",
              display: "flex", flexDirection: "column", alignItems: "center",
              perspective: reduced ? "none" : "900px",
            }}
          >
            <div style={{ position: "relative", width: "100%", overflow: "hidden", aspectRatio: "1.45" }}>

              {/* Envelope body */}
              <div style={{
                position: "absolute", inset: "26% 0 0 0",
                background: "linear-gradient(145deg,#FFBDA3 0%,#FFBDA3 40%,#FFBDA3 100%)",
                borderRadius: "4px 4px 8px 8px",
                boxShadow: "0 24px 45px rgba(0,0,0,.18), inset 0 1px 0 rgba(255,255,255,.85)",
              }} />

              {/* Left fold */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, width: "52%", height: "65%",
                background: "linear-gradient(135deg,#f1e9dc,#e6d9ca)",
                clipPath: "polygon(0 0, 0 100%, 100% 100%)",
                opacity: 0.82, borderRadius: "0 0 0 8px",
              }} />

              {/* Right fold */}
              <div style={{
                position: "absolute", bottom: 0, right: 0, width: "52%", height: "65%",
                background: "linear-gradient(225deg,#f1e9dc,#e4d7c8)",
                clipPath: "polygon(100% 0, 0 100%, 100% 100%)",
                opacity: 0.82, borderRadius: "0 0 8px 0",
              }} />

              {/* Letter card */}
              <motion.div
                style={{
                  position: "absolute",
                  left: "8%", right: "8%", bottom: "0%", height: "57.2%",
                  background: "linear-gradient(180deg,#ffffff,#faf7f2)",
                  borderRadius: 3,
                  border: "0.5px solid rgba(220,140,170,0.4)",
                  display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                  padding: "0.9rem 0.7rem", textAlign: "center",
                  transformOrigin: "center bottom",
                  overflow: "hidden", zIndex: phase === "opening" ? 12 : 5,
                }}
                animate={
                  reduced ? {} :
                    phase === "opening"
                      ? { y: "-75%", rotateX: [6, 0], scale: [1, 1.02, 1], z: 50 }
                      : { y: "10%", rotateX: 4, z: 0 }
                }
                transition={{
                  duration: LETTER_DURATION,
                  delay: reduced ? 0 : FLAP_DURATION,
                  ease: [0.22, 1, 0.36, 1]
                }}
              >
                <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", width: 44, height: 1, background: "linear-gradient(to right, transparent, rgba(190,80,120,0.4), transparent)" }} />
                <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", width: 44, height: 1, background: "linear-gradient(to right, transparent, rgba(190,80,120,0.4), transparent)" }} />

                <div style={{ fontFamily: "sans-serif", fontSize: 8, color: "rgba(175,60,100,0.3)", letterSpacing: 5, marginBottom: 2 }}>✦ ✦ ✦</div>

                <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(14px,5vw,18px)", fontWeight: 700, color: "#721535", lineHeight: 0.7, marginTop: 1 }}>
                  {groomName}
                </span>
                <span style={{ fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: "clamp(18px,6vw,20px)", color: "#a84060", display: "block" }}>
                  &amp;
                </span>
                <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(14px,5vw,18px)", fontWeight: 700, color: "#721535", lineHeight: 0.7 }}>
                  {brideName}
                </span>

                <div style={{ width: 30, height: 1, margin: "6px auto 5px", background: "linear-gradient(to right, transparent, #d090b0, transparent)" }} />
                <span style={{ fontFamily: "sans-serif", fontWeight: 400, fontSize: 8, letterSpacing: "0.34em", textTransform: "uppercase", color: "#b06080" }}>
                  {invitationTitle}
                </span>
              </motion.div>

              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: "65%",
                  background: "linear-gradient(180deg,rgb(250, 255, 196) 0%,rgb(255, 255, 187) 100%)",
                  clipPath: "polygon(0 100%, 0 0, 50% 50%, 100% 0%, 100% 100% )",
                  borderRadius: "0 0 8px 8px",
                  zIndex: phase === "opening" ? 12 : 5,
                  boxShadow: "inset 0 3px 10px rgba(255,255,255,.35)",
                }}
              />

              {/* Animated flap */}
              <motion.div
                style={{
                  position: "absolute", top: 52, left: 0, right: 0, height: "88%",
                  background: "linear-gradient(160deg,rgb(255, 215, 187),#FFE1BB,rgb(255, 255, 167))",
                  clipPath: "polygon(0 0, 0 10%, 50% 50%, 100% 10%, 100% 0%)",
                  transformOrigin: "top center",
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                  borderRadius: "4px 4px 0 0",
                  zIndex: 20,
                  boxShadow: "inset 0 3px 10px rgba(255,255,255,.35)"
                }}
                animate={reduced ? {} : phase === "opening" ? {
                  rotateX: -180,
                  y: -3,
                }
                  : {
                    rotateX: 0,
                    y: 0
                  }}
                transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
              />
            </div>

            {/* Wax seal */}
            <div
              onClick={phase === "idle" ? handleOpen : undefined}
              style={{
                position: "absolute",
                left: "50%",
                top: "72%",
                transform: "translate(-50%,-50%)",
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "linear-gradient(145deg,#7c1129,#520a1c)",
                zIndex: 30,
                cursor: "pointer",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "#fff",
                fontWeight: "bold",
                boxShadow: "0 6px 15px rgba(0,0,0,.25),inset 0 2px 3px rgba(255,255,255,.2)"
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