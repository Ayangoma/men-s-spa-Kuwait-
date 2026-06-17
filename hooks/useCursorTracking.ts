"use client"

import { useState, useEffect } from "react"

interface CursorState {
  x:          number
  y:          number
  isHovering: boolean
}

/*
  useCursorTracking
  ─────────────────────────────────────────────────────────────────────────
  Tracks mouse position and hover state for CustomCursor component.
  
  Hover detection strategy:
  - Global event delegation via [data-cursor="hover"] attribute
  - Elements that expand the cursor receive data-cursor="hover"
  - Avoids per-component event listeners
  
  Touch detection:
  - Returns isTouch: true on touch devices
  - CustomCursor renders null when isTouch is true
*/
export function useCursorTracking(): CursorState & { isTouch: boolean } {
  const [position,   setPosition]   = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isTouch,    setIsTouch]    = useState(false)

  useEffect(() => {
    // Detect touch device on mount
    const touchDevice =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0

    setIsTouch(touchDevice)
    if (touchDevice) return  // No cursor tracking on touch devices

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      setIsHovering(!!target.closest("[data-cursor='hover']"))
    }

    document.addEventListener("mousemove",  handleMouseMove, { passive: true })
    document.addEventListener("mouseover",  handleMouseOver, { passive: true })

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseover", handleMouseOver)
    }
  }, [])

  return {
    x:          position.x,
    y:          position.y,
    isHovering,
    isTouch,
  }
}
