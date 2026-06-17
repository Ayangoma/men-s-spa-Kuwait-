import type { Variants } from "framer-motion"

/*
  ANIMATION VARIANTS
  ─────────────────────────────────────────────────────────────────────────
  All Framer Motion variants for the site.
  Import from here — never define inline.
  
  Usage:
    import { surfaceUp, staggerContainer } from "@/lib/animations/variants"
    <motion.div variants={staggerContainer} initial="hidden" whileInView="visible">
      <motion.h1 variants={surfaceUp}>Heading</motion.h1>
    </motion.div>
*/

// ─── SURFACE UP ────────────────────────────────────────────────────────────
// Primary entrance animation. Used on nearly every text element.
// Opacity 0→1, Y 8px→0. Hard deceleration cubic-bezier.
export const surfaceUp: Variants = {
  hidden:  { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

// ─── FADE IN ───────────────────────────────────────────────────────────────
// Opacity only. Used on: ReserveSection (full unit), full-bleed images.
export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

// ─── STAGGER CONTAINER ─────────────────────────────────────────────────────
// Parent wrapper for staggered children. 150ms stagger default.
export const staggerContainer: Variants = {
  hidden:  {},
  visible: {
    transition: {
      staggerChildren:  0.15,
      delayChildren:    0,
    },
  },
}

// ─── STAGGER CONTAINER — SLOW ──────────────────────────────────────────────
// 200ms stagger. Used for ritual panels.
export const staggerContainerSlow: Variants = {
  hidden:  {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren:   0,
    },
  },
}

// ─── IMAGE REVEAL ──────────────────────────────────────────────────────────
// Used on ritual panel hover image cross-fade.
export const imageReveal: Variants = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

// ─── UNDERLINE DRAW ────────────────────────────────────────────────────────
// Bronze underline scaleX 0→1, transformOrigin left.
// Used on: ritual panel names, GhostButton hover.
export const underlineDraw: Variants = {
  hidden:  { scaleX: 0, originX: 0 },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

// ─── PAGE DISSOLVE ─────────────────────────────────────────────────────────
// Route transition. Page dims to near-black, next page surfaces.
export const pageDim: Variants = {
  initial: { opacity: 1 },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.4,
      ease: "easeInOut",
    },
  },
}

export const pageSurface: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: "easeInOut",
    },
  },
}
