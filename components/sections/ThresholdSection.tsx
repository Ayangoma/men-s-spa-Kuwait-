"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { staggerContainer, surfaceUp, fadeIn } from "@/lib/animations/variants"

interface ThresholdProps {
  brandName:       string
  declaration:     string  // Single line, max 8 words
  backgroundImage: string  // Path from /public/images/threshold/
}

/*
  THRESHOLD SECTION — Section 01
  ─────────────────────────────────────────────────────────────────────────
  The door. Full-viewport. Near-total darkness.
  The brand name surfaces first. The declaration follows.
  Nothing else. No scroll cues. The visitor discovers downward motion himself.

  Animation sequence:
    0.0s  — image fades in (slow, 1.4s)
    0.3s  — overlays settle
    0.6s  — brand name surfaces (surfaceUp, 900ms)
    1.05s — bronze rule draws left → right (600ms)
    1.2s  — declaration surfaces (surfaceUp, 900ms)

  Image handling:
    - Next.js <Image> with fill + priority (critical path asset)
    - object-position: center — adjust per final photograph
    - Three overlay layers for tonal control without touching source files:
        1. Radial vignette — darkens corners, focuses centre
        2. Bottom-up gradient — ensures text legibility at lower-left
        3. Top-down gradient — seals the top edge to qarar-deep
*/

// ─── ANIMATION VARIANTS (section-specific) ─────────────────────────────────

// Image surfaces slower than text — sets the atmosphere before the brand speaks
const imageVariant = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

// Bronze rule draws left → right after brand name
const ruleDraw = {
  hidden:  { scaleX: 0, originX: "0%" },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.1,
    },
  },
}

// Stagger: image first, then text elements
const thresholdContainer = {
  hidden:  {},
  visible: {
    transition: {
      // image (0s) → brand name (0.6s) → rule+declaration (staggered from name)
      staggerChildren: 0,
      delayChildren:   0,
    },
  },
}

// ─── SUB-COMPONENTS ────────────────────────────────────────────────────────

function BrandName({ name }: { name: string }) {
  return (
    <motion.div
      variants={surfaceUp}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
    >
      <h1
        className="font-serif text-display-xl text-parchment"
        style={{
          fontWeight: 300,
          letterSpacing: "-0.02em",
          lineHeight: 0.95,
        }}
      >
        {name}
      </h1>
    </motion.div>
  )
}

function BronzeRule() {
  return (
    <motion.div
      variants={ruleDraw}
      style={{ transformOrigin: "left center" }}
      className="block h-px bg-bronze-dim"
      aria-hidden="true"
    />
  )
}

function Declaration({ text }: { text: string }) {
  return (
    <motion.div
      variants={surfaceUp}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 1.2 }}
    >
      <p
        className="font-sans text-label-lg text-parchment-dim uppercase"
        style={{
          letterSpacing: "0.22em",
          fontWeight: 300,
        }}
      >
        {text}
      </p>
    </motion.div>
  )
}

// ─── OVERLAY LAYERS ────────────────────────────────────────────────────────
// Three distinct layers — never touch the source image
function OverlayLayers() {
  return (
    <>
      {/* Layer 1: Base darkening — the image breathes through this */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: "rgba(8, 6, 4, 0.38)" }}
      />

      {/* Layer 2: Radial vignette — corners collapse to black, centre holds light */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, rgba(8,6,4,0.72) 100%)",
        }}
      />

      {/* Layer 3: Bottom gradient — text zone legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(8,6,4,0.85) 0%, rgba(8,6,4,0.3) 35%, transparent 60%)",
        }}
      />

      {/* Layer 4: Top seal — joins nav bar to image seamlessly */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(8,6,4,0.6) 0%, transparent 20%)",
        }}
      />
    </>
  )
}

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────

export default function ThresholdSection({
  brandName,
  declaration,
  backgroundImage,
}: ThresholdProps) {
  return (
    <section
      aria-label="Hero"
      className="relative w-full overflow-hidden bg-qarar-deep"
      style={{ minHeight: "100dvh" }}
    >

      {/* ── BACKGROUND IMAGE ── */}
      <motion.div
        className="absolute inset-0"
        initial="hidden"
        animate="visible"
        variants={imageVariant}
      >
        <Image
          src={backgroundImage}
          alt=""               // Decorative — content conveyed by text
          aria-hidden="true"
          fill
          priority             // Critical path — above the fold
          sizes="100vw"
          className="object-cover object-center"
          quality={90}
        />
        <OverlayLayers />
      </motion.div>

      {/* ── CONTENT ZONE ── */}
      {/*
        Anchored to bottom-left — the only compositional anchor on the page.
        Padding: generous, asymmetric. Left more than bottom — the text
        needs room to breathe against the left viewport edge.
        max-width on the text block prevents it from running too wide
        on ultra-wide screens.
      */}
      <div
        className="relative z-10 flex flex-col justify-end h-full"
        style={{ minHeight: "100dvh" }}
      >
        <div
          className="px-gutter pb-16 md:pb-24"
          style={{ maxWidth: "min(680px, 52vw)" }}
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={thresholdContainer}
            className="flex flex-col gap-6"
          >

            {/* Brand name — the first thing that surfaces */}
            <BrandName name={brandName} />

            {/* Bronze rule — draws between name and declaration */}
            <div className="w-16 md:w-24">
              <BronzeRule />
            </div>

            {/* Declaration — the last thing, the statement */}
            <Declaration text={declaration} />

          </motion.div>
        </div>
      </div>

      {/* ── LOCATION MARKER — bottom right ── */}
      {/*
        A single coordinate line — micro typography, anchored bottom-right.
        Surfaces last, after the declaration has settled.
        Communicates place without competing with the brand statement.
      */}
      <motion.div
        className="absolute bottom-8 right-gutter z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 1.6 }}
        aria-hidden="true"
      >
        <span
          className="font-sans text-label-sm text-parchment-ghost uppercase"
          style={{ letterSpacing: "0.2em", fontWeight: 300 }}
        >
          Kuwait City
        </span>
      </motion.div>

    </section>
  )
}
