"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { motion } from "framer-motion"

interface SpaceSectionProps {
  image:        string
  imageAlt:     string
  locationLine: string
  linkLabel:    string
  linkHref:     string
}

/*
  SPACE SECTION — Section 04
  ─────────────────────────────────────────────────────────────────────────
  The scroll-stopper. Full viewport. The room speaks for itself.

  Design rules:
  - Full viewport height — image fills everything
  - NO entrance animation on the image itself — it is already present
    when the visitor arrives at this section. The stillness is intentional.
  - Text anchored bottom-left — location line + ghost link
  - Four overlay layers for tonal depth (same system as ThresholdSection)
  - On mobile: text stack repositions, remains fully legible

  The only motion on this section:
  - Text elements surface slowly as section enters viewport (once)
  - Ghost button underline draws on hover
  - That is all. The image does not move.
*/

// ─── GHOST LINK with underline draw ───────────────────────────────────────
function GhostLink({ label, href }: { label: string; href: string }) {
  const [hovered, setHovered] = useState(false)

  return (
    <Link
      href={href}
      className="group relative inline-flex flex-col gap-1"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={label}
    >
      <span
        className="font-sans uppercase text-parchment"
        style={{
          fontSize:      "11px",
          letterSpacing: "0.22em",
          fontWeight:    300,
        }}
      >
        {label}
        {/* Arrow */}
        <span
          className="inline-block ml-3"
          style={{ transition: "transform 500ms cubic-bezier(0.22,1,0.36,1)" }}
          aria-hidden="true"
        >
          →
        </span>
      </span>

      {/* Underline draw */}
      <motion.span
        className="block h-px bg-bronze"
        style={{ transformOrigin: "left center" }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      />

      {/* Arabic label */}
      <span
        className="font-sans text-parchment-ghost"
        style={{
          fontSize:      "10px",
          letterSpacing: "0.1em",
          fontWeight:    300,
          direction:     "rtl",
          marginTop:     "2px",
        }}
      >
        استكشف المكان
      </span>
    </Link>
  )
}

// ─── TEXT CONTENT variants ─────────────────────────────────────────────────
const textContainer = {
  hidden:  {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
}

const textItem = {
  hidden:  { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────
export default function SpaceSection({
  image,
  imageAlt,
  locationLine,
  linkLabel,
  linkHref,
}: SpaceSectionProps) {
  return (
    <section
      aria-label="The space"
      className="relative w-full overflow-hidden bg-qarar-deep"
      style={{ minHeight: "100dvh" }}
    >

      {/* ── BACKGROUND IMAGE — static, no animation ── */}
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-center"
          quality={90}
          // loading="eager" — not priority (below fold) but loads eagerly
          // so it's ready when the visitor scrolls to it
        />

        {/* Overlay layer 1 — base darkening */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ background: "rgba(8, 6, 4, 0.35)" }}
        />

        {/* Overlay layer 2 — radial vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 90% 90% at 50% 50%, transparent 25%, rgba(8,6,4,0.65) 100%)",
          }}
        />

        {/* Overlay layer 3 — bottom-up gradient for text zone */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(8,6,4,0.92) 0%, rgba(8,6,4,0.4) 30%, transparent 55%)",
          }}
        />

        {/* Overlay layer 4 — top seal */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, rgba(8,6,4,0.5) 0%, transparent 18%)",
          }}
        />
      </div>

      {/* ── CONTENT — bottom left anchor ── */}
      <div
        className="relative z-10 flex flex-col justify-end"
        style={{ minHeight: "100dvh" }}
      >
        <motion.div
          className="flex flex-col"
          style={{
            padding:       "clamp(1.5rem, 4vw, 4rem)",
            paddingBottom: "clamp(3rem, 6vw, 5rem)",
            maxWidth:      "clamp(280px, 50vw, 560px)",
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={textContainer}
        >

          {/* Section label */}
          <motion.span
            variants={textItem}
            className="font-sans uppercase text-parchment-dim mb-4"
            style={{ fontSize: "11px", letterSpacing: "0.22em", fontWeight: 300 }}
          >
            The Space
          </motion.span>

          {/* Bronze rule */}
          <motion.div
            variants={textItem}
            className="h-px bg-bronze mb-6"
            style={{ width: "2.5rem", opacity: 0.5 }}
            aria-hidden="true"
          />

          {/* Headline */}
          <motion.h2
            variants={textItem}
            className="font-serif text-parchment mb-3"
            style={{
              fontSize:      "clamp(2rem, 4.5vw, 3.8rem)",
              fontWeight:    300,
              letterSpacing: "-0.015em",
              lineHeight:    1.0,
            }}
          >
            Designed for<br />the man within.
          </motion.h2>

          {/* Arabic headline */}
          <motion.span
            variants={textItem}
            className="font-sans text-parchment-dim mb-6"
            style={{
              fontSize:      "clamp(0.7rem, 1.1vw, 0.8rem)",
              letterSpacing: "0.1em",
              fontWeight:    300,
              direction:     "rtl",
              display:       "block",
            }}
          >
            مصمَّم للرجل من الداخل
          </motion.span>

          {/* Location line */}
          <motion.span
            variants={textItem}
            className="font-sans text-parchment-ghost mb-8"
            style={{ fontSize: "11px", letterSpacing: "0.16em", fontWeight: 300 }}
          >
            {locationLine}
          </motion.span>

          {/* Ghost link */}
          <motion.div variants={textItem}>
            <GhostLink label={linkLabel} href={linkHref} />
          </motion.div>

        </motion.div>
      </div>

      {/* ── RIGHT SIDE — atmospheric text (desktop only) ── */}
      <motion.div
        className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-end gap-2 z-10"
        style={{ padding: "0 clamp(1.5rem, 4vw, 4rem)" }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
      >
        {/* Vertical label */}
        <span
          className="font-sans uppercase text-parchment-ghost"
          style={{
            fontSize:        "9px",
            letterSpacing:   "0.25em",
            fontWeight:      300,
            writingMode:     "vertical-rl",
            textOrientation: "mixed",
            transform:       "rotate(180deg)",
            opacity:         0.5,
          }}
        >
          AlHamra · First Floor · Kuwait City
        </span>
      </motion.div>

    </section>
  )
}
