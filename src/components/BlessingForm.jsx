import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, Send, CheckCircle2 } from "lucide-react"
import { SectionTitle } from "./SectionTitle"

function buildWhatsAppUrl(phoneDigits, text) {
  const encoded = encodeURIComponent(text)
  return `https://wa.me/${phoneDigits}?text=${encoded}`
}

export function BlessingForm({
  blessingSuggestions,
  whatsappPhoneDigits,
  coupleNames,
  reducedMotion,
}) {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  const handlePhoneChange = (e) => {
    const value = e.target.value;
  
    // Allow only digits
    if (!/^\d*$/.test(value)) {
      setErrors("Invalid Phone Number.");
      return;
    }
  
    // Restrict to 10 digits
    if (value.length > 10) {
      setErrors("Number cannot exceed 10 digits.");
      return;
    }
  
    setPhone(value);
  
    // Validation
    if (value.length === 0) {
      setErrors("");
    } else if (value.length < 10) {
      setErrors("Phone number must be 10 digits.");
    } else {
      setErrors("");
    }
  };

  const validate = () => {
    const next = {}
    if (!name.trim()) next.name = "Please enter your name"
    if (!phone.trim()) next.phone = "Please enter your phone number"
    else if (!/^[\d\s+()-]{7,}$/.test(phone.trim()))
      next.phone = "Enter a valid phone number"
    if (!message.trim()) next.message = "Please share a blessing or message"
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setSuccess(true)
    const body = [
      `${message.trim()}`,
      "",
      `Blessings for ${coupleNames}`,
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
    ].join("\n")
    const url = buildWhatsAppUrl(whatsappPhoneDigits, body)
    window.setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer")
    }, 900)
  }

  return (
    <section
      id="rsvp"
      className="relative scroll-mt-8 pb-28 pt-20 sm:pb-36 sm:pt-28"
      aria-labelledby="blessing-heading"
    >
      <div className="relative z-[1] mx-auto max-w-2xl px-4">
        <SectionTitle
          eyebrow="With love"
          title="Send Your Blessings"
          subtitle="Your words mean the world to us. A short note is a gift we will cherish forever."
          reducedMotion={reducedMotion}
        />

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 rounded-3xl border border-wedding-champagne/55 bg-gradient-to-br from-white/90 to-wedding-cream/50 p-6 shadow-[0_24px_60px_-28px_rgba(45,26,31,0.2)] backdrop-blur-md sm:p-10"
        >
          <h2 id="blessing-heading" className="sr-only">
            RSVP and blessings form
          </h2>

          <form onSubmit={handleSubmit} className="space-y-8" noValidate>
            <div>
              <label
                htmlFor="guest-name"
                className="block font-body text-sm font-medium text-wedding-maroon"
              >
                Your name
              </label>
              <input
                id="guest-name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 w-full rounded-xl border border-wedding-champagne/70 bg-white/90 px-4 py-3 font-body text-wedding-deep shadow-inner outline-none ring-wedding-gold/0 transition focus:border-wedding-gold/60 focus:ring-2 focus:ring-wedding-gold/35"
                placeholder="e.g. Priya Kapoor"
              />
              {errors.name ? (
                <p className="mt-1.5 text-sm text-red-700/90" role="alert">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="guest-phone"
                className="block font-body text-sm font-medium text-wedding-maroon"
              >
                Phone number
              </label>
              <input
                id="guest-phone"
                name="phone"
                type="number"
                autoComplete="tel"
                inputMode="tel"
                value={phone}
                onChange={handlePhoneChange}
                className="mt-2 w-full rounded-xl border border-wedding-champagne/70 bg-white/90 px-4 py-3 font-body text-wedding-deep shadow-inner outline-none transition focus:border-wedding-gold/60 focus:ring-2 focus:ring-wedding-gold/35"
                placeholder="+91 …"
              />
              {errors.phone ? (
                <p className="mt-1.5 text-sm text-red-700/90" role="alert">
                  {errors.phone}
                </p>
              ) : null}
            </div>

            <div>
              <span
                id="blessing-chips-label"
                className="block font-body text-sm font-medium text-wedding-maroon"
              >
                Blessing ideas
              </span>
              <div
                className="mt-3 flex flex-wrap gap-2"
                role="group"
                aria-labelledby="blessing-chips-label"
              >
                {blessingSuggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setMessage(s)}
                    className="rounded-full border border-wedding-rose/35 bg-wedding-blush/25 px-3 py-2 text-left font-body text-xs text-wedding-deep/90 transition hover:border-wedding-gold/50 hover:bg-wedding-champagne/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wedding-gold sm:text-sm"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="guest-message"
                className="block font-body text-sm font-medium text-wedding-maroon"
              >
                Your message
              </label>
              <textarea
                id="guest-message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-2 w-full resize-y rounded-xl border border-wedding-champagne/70 bg-white/90 px-4 py-3 font-body text-wedding-deep shadow-inner outline-none transition focus:border-wedding-gold/60 focus:ring-2 focus:ring-wedding-gold/35"
                placeholder="Write a few heartfelt lines…"
              />
              {errors.message ? (
                <p className="mt-1.5 text-sm text-red-700/90" role="alert">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <div className="relative">
              <button
                type="submit"
                disabled={success}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-wedding-maroon to-[#4a2430] py-4 font-body text-sm font-semibold uppercase tracking-[0.15em] text-wedding-ivory shadow-lg transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wedding-gold disabled:opacity-70"
              >
                {success ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" aria-hidden />
                    Opening WhatsApp…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden />
                    Send via WhatsApp
                  </>
                )}
              </button>

              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute -top-2 left-1/2 flex -translate-x-1/2 -translate-y-full items-center gap-2 rounded-full bg-wedding-ivory/95 px-4 py-2 text-sm text-wedding-maroon shadow-md ring-1 ring-wedding-gold/40"
                  >
                    <Heart className="h-4 w-4 text-wedding-rose" aria-hidden />
                    Thank you — redirecting…
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
