"use client"

import { useState, useEffect } from "react"

/*
  useScrollReveal / useScrollPosition
  ─────────────────────────────────────────────────────────────────────────
  Tracks window scroll position for Navigation background toggle.
  Threshold: 80px — nav background becomes opaque above this.
  
  Performance: passive event listener. No throttle needed for this use case.
  Cleanup: removes listener on unmount.
*/
export function useScrollPosition(threshold = 80) {
  const [isPast, setIsPast] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsPast(window.scrollY > threshold)
    }

    // Check on mount in case page is already scrolled
    handleScroll()

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [threshold])

  return isPast
}

/*
  useScrollReveal
  ─────────────────────────────────────────────────────────────────────────
  Note: For section entrance animations, use Framer Motion's whileInView
  directly in components with viewportOnce config from transitions.ts.
  This hook is reserved for imperative scroll logic only.
*/
export function useScrollReveal() {
  // Placeholder — extend if imperative scroll logic is needed
  return {}
}
