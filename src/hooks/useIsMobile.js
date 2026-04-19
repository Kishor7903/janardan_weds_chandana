import { useEffect, useState } from "react"

const MOBILE_MAX = 768

export function useIsMobile() {
  const [mobile, setMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < MOBILE_MAX : false,
  )

  useEffect(() => {
    const onResize = () => setMobile(window.innerWidth < MOBILE_MAX)
    onResize()
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  return mobile
}
