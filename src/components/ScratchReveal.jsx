import { useCallback, useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles } from "lucide-react"
import { motionConfig, scratchConfig } from "../data/themeConfig"
import { SectionTitle } from "./SectionTitle"

const { brushRadius, revealThreshold, checkIntervalMs, resizeDebounceMs } =
  scratchConfig

function sampleClearedRatio(canvas) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true })
  if (!ctx) return 0
  const { width, height } = canvas
  if (width < 8 || height < 8) return 0
  const step = Math.max(5, Math.floor(Math.min(width, height) / 45))
  let cleared = 0
  let total = 0
  try {
    const data = ctx.getImageData(0, 0, width, height).data
    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const i = (y * width + x) * 4 + 3
        total += 1
        if (data[i] < 90) cleared += 1
      }
    }
  } catch {
    return 0
  }
  return total ? cleared / total : 0
}

export function ScratchReveal({ config, reducedMotion }) {
  const canvasRef = useRef(null)
  const wrapRef = useRef(null)
  const lastRef = useRef(null)
  const drawingRef = useRef(false)
  const sizeRef = useRef({ cssW: 0, cssH: 0 })
  const checkTimerRef = useRef(null)
  const resizeTimerRef = useRef(null)
  const dprRef = useRef(1)

  const [revealed, setRevealed] = useState(false)
  const [hint, setHint] = useState(true)

  const scheduleRatioCheck = useCallback(() => {
    if (checkTimerRef.current) {
      window.clearTimeout(checkTimerRef.current)
      checkTimerRef.current = null
    }
    checkTimerRef.current = window.setTimeout(() => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ratio = sampleClearedRatio(canvas)
      if (ratio >= revealThreshold) {
        setRevealed(true)
      }
    }, checkIntervalMs)
  }, [])

  const drawScratchLayer = useCallback(
    (cssW, cssH) => {
      const canvas = canvasRef.current
      if (!canvas || cssW < 2 || cssH < 2) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
      dprRef.current = dpr
      canvas.width = Math.floor(cssW * dpr)
      canvas.height = Math.floor(cssH * dpr)
      canvas.style.width = `${cssW}px`
      canvas.style.height = `${cssH}px`

      const ctx = canvas.getContext("2d", { willReadFrequently: true })
      if (!ctx) return
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.scale(dpr, dpr)

      const g = ctx.createLinearGradient(0, 0, cssW, cssH)
      g.addColorStop(0, "#f0b8c8")
      g.addColorStop(0.35, "#e8a0b3")
      g.addColorStop(0.65, "#d889a2")
      g.addColorStop(1, "#c76b85")
      ctx.globalCompositeOperation = "source-over"
      ctx.fillStyle = g
      ctx.fillRect(0, 0, cssW, cssH)

      ctx.fillStyle = "rgba(255,255,255,0.14)"
      for (let i = 0; i < 48; i++) {
        const x = Math.random() * cssW
        const y = Math.random() * cssH
        const r = 0.8 + Math.random() * 2.2
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.font = "600 13px DM Sans, system-ui, sans-serif"
      ctx.fillStyle = "rgba(107, 56, 72, 0.38)"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText("Scratch gently", cssW / 2, cssH * 0.12)
    },
    [],
  )

  const applyResize = useCallback(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const rect = wrap.getBoundingClientRect()
    const cssW = Math.max(1, Math.round(rect.width))
    const cssH = Math.max(1, Math.round(rect.height))
    const prev = sizeRef.current
    if (
      Math.abs(prev.cssW - cssW) < 2 &&
      Math.abs(prev.cssH - cssH) < 2 &&
      prev.cssW > 0
    ) {
      return
    }
    sizeRef.current = { cssW, cssH }
    lastRef.current = null
    if (!revealed) {
      drawScratchLayer(cssW, cssH)
    }
  }, [drawScratchLayer, revealed])

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return

    applyResize()

    const ro = new ResizeObserver(() => {
      if (resizeTimerRef.current) window.clearTimeout(resizeTimerRef.current)
      resizeTimerRef.current = window.setTimeout(() => {
        applyResize()
      }, resizeDebounceMs)
    })
    ro.observe(wrap)

    const onWin = () => {
      if (resizeTimerRef.current) window.clearTimeout(resizeTimerRef.current)
      resizeTimerRef.current = window.setTimeout(applyResize, resizeDebounceMs)
    }
    window.addEventListener("orientationchange", onWin)

    return () => {
      ro.disconnect()
      window.removeEventListener("orientationchange", onWin)
      if (resizeTimerRef.current) window.clearTimeout(resizeTimerRef.current)
      if (checkTimerRef.current) window.clearTimeout(checkTimerRef.current)
    }
  }, [applyResize])

  const getCoords = (clientX, clientY) => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return null
    const rect = wrap.getBoundingClientRect()
    const x = clientX - rect.left
    const y = clientY - rect.top
    return {
      x: Math.max(0, Math.min(rect.width, x)),
      y: Math.max(0, Math.min(rect.height, y)),
    }
  }

  const paintStroke = (x1, y1, x2, y2) => {
    const canvas = canvasRef.current
    if (!canvas || revealed) return
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) return
    const dpr = dprRef.current
    ctx.save()
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.globalCompositeOperation = "destination-out"
    ctx.lineWidth = brushRadius * 2
    ctx.lineCap = "round"
    ctx.lineJoin = "round"
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(x2, y2, brushRadius, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  const handlePointerDown = (e) => {
    if (revealed) return
    drawingRef.current = true
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      /* noop */
    }
    const p = getCoords(e.clientX, e.clientY)
    if (!p) return
    lastRef.current = p
    paintStroke(p.x, p.y, p.x, p.y)
    if (hint) setHint(false)
    scheduleRatioCheck()
  }

  const handlePointerMove = (e) => {
    if (!drawingRef.current || revealed) return
    const p = getCoords(e.clientX, e.clientY)
    if (!p || !lastRef.current) return
    paintStroke(lastRef.current.x, lastRef.current.y, p.x, p.y)
    lastRef.current = p
    scheduleRatioCheck()
  }

  const handlePointerUp = (e) => {
    drawingRef.current = false
    lastRef.current = null
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      /* noop */
    }
    scheduleRatioCheck()
  }

  return (
    <section
      className="relative py-20 sm:py-28"
      aria-labelledby="scratch-section-title"
    >
      <div className="relative z-[1] mx-auto max-w-4xl px-4">
        <SectionTitle
          eyebrow="Mark your calendar"
          title="Our Wedding Date"
          titleId="scratch-section-title"
          subtitle={config.sectionSubtitle}
          reducedMotion={reducedMotion}
          importance="emphasis"
        />

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: true,
            margin: motionConfig.viewMargin,
            amount: motionConfig.viewAmount,
          }}
          transition={{
            duration: motionConfig.duration.emphasis,
            ease: motionConfig.ease,
          }}
          className="relative mx-auto mt-14"
        >
          <div
            ref={wrapRef}
            className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-wedding-rose-gold/35 bg-gradient-to-br from-wedding-cream via-wedding-ivory to-wedding-blush/40 shadow-[0_28px_70px_-24px_rgba(107,56,72,0.28)]"
          >
            <div className="absolute inset-0 z-0 flex flex-col items-center justify-center px-6 text-center">
              <p className="font-body text-xs uppercase tracking-[0.35em] text-wedding-rose">
                {config.dayLine}
              </p>
              <h3 className="mt-4 font-display text-3xl font-semibold text-wedding-maroon sm:text-4xl">
                {config.dateLine}
              </h3>
              <p className="mt-5 max-w-md font-body text-base leading-relaxed text-wedding-deep/82">
                {config.message}
              </p>
            </div>

            <canvas
              ref={canvasRef}
              style={{
                touchAction: "none",
                opacity: revealed ? 0 : 1,
              }}
              className={`absolute inset-0 z-[1] cursor-crosshair select-none transition-opacity duration-500 ease-out ${
                revealed ? "pointer-events-none" : ""
              }`}
              aria-label="Scratch to reveal the wedding date"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            />

            <AnimatePresence>
              {hint && !revealed && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute bottom-4 left-0 right-0 z-[2] text-center font-body text-xs text-wedding-maroon/75"
                >
                  {config.hint || "Scratch to reveal the date"}
                </motion.p>
              )}
            </AnimatePresence>

            {/* <AnimatePresence>
              {revealed && (
                <motion.div
                  className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <motion.div
                    initial={{ scale: 0.65, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 240,
                      damping: 20,
                    }}
                    className="rounded-full bg-wedding-blush/50 p-6 text-wedding-maroon shadow-lg ring-1 ring-wedding-rose-gold/35 backdrop-blur-sm"
                  >
                    <Sparkles className="h-12 w-12" strokeWidth={1.25} aria-hidden />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence> */}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
