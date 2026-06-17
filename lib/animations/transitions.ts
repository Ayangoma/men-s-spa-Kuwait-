import type { Transition } from "framer-motion"

/*
  TRANSITION CONFIGS
  ─────────────────────────────────────────────────────────────────────────
  Shared Framer Motion transition objects.
  Import and spread into motion component `transition` prop.
  
  Usage:
    import { luxuryTransition } from "@/lib/animations/transitions"
    <motion.div transition={luxuryTransition}>...</motion.div>
*/

// ─── DEFAULT — SLOW, HARD DECELERATION ─────────────────────────────────────
// Applied to entrances, reveals, surfaceUp animations.
export const luxuryTransition: Transition = {
  duration: 0.9,
  ease: [0.22, 1, 0.36, 1],
}

// ─── HOVER — SLIGHTLY FASTER ───────────────────────────────────────────────
// Applied to hover state changes (button fill, image scale, underline).
export const hoverTransition: Transition = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1],
}

// ─── DISSOLVE — PAGE TRANSITIONS ───────────────────────────────────────────
export const dissolveTransition: Transition = {
  duration: 0.4,
  ease: "easeInOut",
}

// ─── SPRING — CURSOR ───────────────────────────────────────────────────────
// Smooth cursor lag. Applied to CustomCursor position animation.
export const cursorSpring: Transition = {
  type:      "spring",
  stiffness: 200,
  damping:   28,
  mass:      0.5,
}

// ─── VIEWPORT CONFIG ───────────────────────────────────────────────────────
// Standard whileInView viewport settings.
// Fires once, at 20% visibility.
export const viewportOnce = {
  once:   true,
  amount: 0.2,
} as const
