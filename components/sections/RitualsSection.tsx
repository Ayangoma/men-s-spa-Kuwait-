"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"

export interface Ritual {
  id:         string
  name:       string
  descriptor: string
  slug:       string
  image:      string
  imageAlt:   string
}

interface RitualsSectionProps {
  rituals: Ritual[]
}

/*
  RITUALS SECTION — Section 03
  ─────────────────────────────────────────────────────────────────────────
  Four treatment panels. Editorial, asymmetric, cinematic.

  Desktop behaviour:
  - Each panel is a full-width horizontal strip
  - Image is hidden by default — surfaces on hover (opacity 0→1)
  - Text (number, name, Arabic, descriptor) anchored left
  - Bronze underline draws across the name on hover
  - Arrow surfaces on hover at far right
  - Panels alternate: odd panels text left, even panels text right
    creating an asymmetric rhythm down the page

  Mobile behaviour:
  - Images visible at all times (reduced opacity 0.35)
  - No hover states — touch-friendly tap targets
  - Text always visible over image

  Animation:
  - Section heading: surfaceUp on viewport enter
  - Panels: staggered surfaceUp, 120ms between each
*/

// ─── ARABIC NAMES MAP ──────────────────────────────────────────────────────
const arabicNames: Record<string, string> = {
  "signature-treatments": "العلاجات المميزة",
  "facial-care":          "العناية بالبشرة",
  "self-care":            "العناية الفريدة",
  "vip-room":             "الغرفة الملكية",
}

// ─── ANIMATION VARIANTS ────────────────────────────────────────────────────
const containerVariants = {
  hidden:  {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const panelVariants = {
  hidden:  { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

const headingVariants = {
  hidden:  { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

// ─── RITUAL PANEL ──────────────────────────────────────────────────────────
function RitualPanel({
  ritual,
  index,
}: {
  ritual: Ritual
  index:  number
}) {
  const [hovered, setHovered] = useState(false)
  const isEven = index % 2 === 1

  return (
    <motion.div
      variants={panelVariants}
      className="relative w-full overflow-hidden"
      style={{ minHeight: "clamp(160px, 22vw, 260px)" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── BACKGROUND IMAGE — desktop hover reveal ── */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      >
        <Image
          src={ritual.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
          quality={85}
        />
        {/* Dark overlay — keeps text legible over image */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(8, 6, 4, 0.72)" }}
        />
      </motion.div>

      {/* ── MOBILE IMAGE — always visible at low opacity ── */}
      <div
        className="absolute inset-0 md:hidden"
        aria-hidden="true"
      >
        <Image
          src={ritual.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
          quality={80}
        />
        <div
          className="absolute inset-0"
          style={{ background: "rgba(8, 6, 4, 0.78)" }}
        />
      </div>

      {/* ── TOP BORDER RULE ── */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "rgba(160, 120, 72, 0.15)" }}
        aria-hidden="true"
      />

      {/* ── CONTENT ── */}
      <Link
        href={`/rituals#${ritual.slug}`}
        className="relative z-10 flex items-center w-full h-full"
        style={{
          padding:        "clamp(2rem, 4vw, 3.5rem) clamp(1.5rem, 4vw, 4rem)",
          flexDirection:  isEven ? "row-reverse" : "row",
          justifyContent: "space-between",
          gap:            "2rem",
          minHeight:      "clamp(160px, 22vw, 260px)",
        }}
        aria-label={`${ritual.name} — ${ritual.descriptor}`}
      >

        {/* ── TEXT GROUP ── */}
        <div
          className="flex flex-col gap-3"
          style={{ textAlign: isEven ? "right" : "left" }}
        >

          {/* Index number */}
          <span
            className="font-sans text-bronze-dim"
            style={{
              fontSize:      "11px",
              letterSpacing: "0.2em",
              fontWeight:    300,
              opacity:       0.7,
            }}
          >
            0{index + 1}
          </span>

          {/* Treatment name — with bronze underline draw */}
          <div className="relative inline-block">
            <h3
              className="font-serif text-parchment"
              style={{
                fontSize:      "clamp(1.6rem, 3.5vw, 2.8rem)",
                fontWeight:    300,
                letterSpacing: "-0.01em",
                lineHeight:    1,
              }}
            >
              {ritual.name}
            </h3>
            {/* Bronze underline */}
            <motion.span
              className="absolute left-0 right-0 h-px bg-bronze"
              style={{
                bottom:          "-4px",
                transformOrigin: isEven ? "right center" : "left center",
              }}
              animate={{ scaleX: hovered ? 1 : 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            />
          </div>

          {/* Arabic name */}
          <span
            className="font-sans text-parchment-dim"
            style={{
              fontSize:      "clamp(0.7rem, 1.2vw, 0.85rem)",
              letterSpacing: "0.1em",
              fontWeight:    300,
              direction:     "rtl",
            }}
          >
            {arabicNames[ritual.id] || ""}
          </span>

          {/* Descriptor */}
          <motion.p
            className="font-sans text-parchment-dim"
            style={{
              fontSize:      "clamp(0.75rem, 1.1vw, 0.875rem)",
              letterSpacing: "0.06em",
              fontWeight:    300,
              maxWidth:      "28rem",
            }}
            animate={{ opacity: hovered ? 1 : 0.55 }}
            transition={{ duration: 0.5 }}
          >
            {ritual.descriptor}
          </motion.p>

        </div>

        {/* ── ARROW — surfaces on hover ── */}
        <motion.div
          className="flex-shrink-0 hidden md:flex items-center justify-center"
          animate={{
            opacity: hovered ? 1 : 0,
            x:       hovered ? 0 : -8,
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 16H26M26 16L18 8M26 16L18 24"
              stroke="#A07848"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

      </Link>
    </motion.div>
  )
}

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────
export default function RitualsSection({ rituals }: RitualsSectionProps) {
  return (
    <section
      aria-label="Our rituals"
      className="relative w-full bg-qarar"
      style={{ paddingTop: "clamp(4rem, 8vw, 8rem)" }}
    >

      {/* ── SECTION HEADING ── */}
      <motion.div
        className="flex items-end justify-between"
        style={{
          padding:       "0 clamp(1.5rem, 4vw, 4rem)",
          paddingBottom: "clamp(2.5rem, 5vw, 4rem)",
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={headingVariants}
      >
        <div className="flex flex-col gap-2">
          {/* Label */}
          <span
            className="font-sans uppercase text-parchment-dim"
            style={{ fontSize: "11px", letterSpacing: "0.22em", fontWeight: 300 }}
          >
            The Rituals
          </span>
          {/* Heading */}
          <h2
            className="font-serif text-parchment"
            style={{
              fontSize:      "clamp(2rem, 4vw, 3.5rem)",
              fontWeight:    300,
              letterSpacing: "-0.015em",
              lineHeight:    1,
            }}
          >
            What We Offer
          </h2>
          {/* Arabic */}
          <span
            className="font-sans text-parchment-dim mt-1"
            style={{
              fontSize:      "clamp(0.75rem, 1.2vw, 0.875rem)",
              letterSpacing: "0.1em",
              fontWeight:    300,
              direction:     "rtl",
            }}
          >
            ما نقدمه
          </span>
        </div>

        {/* View all link */}
        <Link
          href="/rituals"
          className="group hidden md:flex items-center gap-3 font-sans text-parchment-dim"
          style={{ fontSize: "11px", letterSpacing: "0.18em" }}
        >
          <span className="uppercase">View All Treatments</span>
          <motion.span
            className="block w-6 h-px bg-bronze"
            whileHover={{ scaleX: 1.5 }}
            style={{ transformOrigin: "left center" }}
          />
        </Link>
      </motion.div>

      {/* ── RITUAL PANELS ── */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
      >
        {rituals.map((ritual, index) => (
          <RitualPanel
            key={ritual.id}
            ritual={ritual}
            index={index}
          />
        ))}
      </motion.div>

      {/* ── BOTTOM RULE ── */}
      <div
        className="h-px"
        style={{ background: "rgba(160, 120, 72, 0.15)" }}
        aria-hidden="true"
      />

    </section>
  )
}
