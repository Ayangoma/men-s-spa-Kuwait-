"use client"

import { useCursorTracking } from "@/hooks/useCursorTracking"

/*
  CUSTOM CURSOR
  ─────────────────────────────────────────────────────────────────────────
  Desktop only — hidden on touch devices.
  Small circle that follows mouse via translate3d.
  Scale expands on hover of [data-cursor="hover"] elements.
  Rendered at root level in app/layout.tsx.
  
  Implementation approach:
  - position: fixed, z-index: 9999, pointer-events: none
  - useCursorTracking hook drives x/y position
  - Framer Motion animate for smooth lag (spring config)
  - Global event delegation: document.querySelectorAll('[data-cursor="hover"]')
*/
export default function CustomCursor() {
  const { x, y, isHovering } = useCursorTracking()

  // TODO: Implement Framer Motion animated cursor circle
  // IMPORTANT: Render null on touch/mobile devices
  // if (isTouchDevice) return null

  return null  // Placeholder — renders nothing until implemented
}
