"use client"

import { motion } from "framer-motion"

export interface MethodPillar {
  heading: string
  body:    string
}

interface MethodSectionProps {
  pillars: MethodPillar[]  // Exactly 3
}

/*
  METHOD SECTION — Section 05
  ─────────────────────────────────────────────────────────────────────────
  The craft. Three pillars. No images. Words carry everything.

  Design rules:
  - BronzeRule above AND below the section — the only section bounded by rules
  - Three equal columns on desktop, single column stacked on mobile
  - Each pillar: serif heading large, sans body small, restrained
  - A thin bronze number above each heading (01, 02, 03)
  - NO images — enforced by component design (no image prop exists)
  - Generous vertical padding — this section breathes

  Animation:
  - Section label: surfaceUp on viewport enter
  - Three pillars: staggered left→right, 150ms between each
  - On mobile: staggered top→bottom
*/

// ─── ARABIC HEADINGS ──────────────────────────────────────────────────────
const arabicHeadings: Record<string, string> = {
  "Craft":       "الحرفة",
  "Privacy":     "الخصوصية",
  "Continuity":  "الاستمرارية",
}

// ─── ANIMATION VARIANTS ────────────────────────────────────────────────────
const sectionHeadVariants = {
  hidden:  { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

const containerVariants = {
  hidden:  {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren:   0.1,
    },
  },
}

const pillarVariants = {
  hidden:  { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

// ─── BRONZE RULE ──────────────────────────────────────────────────────────
function BronzeRule({ opacity = 0.2 }: { opacity?: number }) {
  return (
    <div
      className="w-full h-px"
      style={{ background: `rgba(160, 120, 72, ${opacity})` }}
      aria-hidden="true"
    />
  )
}

// ─── SINGLE PILLAR ────────────────────────────────────────────────────────
function Pillar({
  pillar,
  index,
}: {
  pillar: MethodPillar
  index:  number
}) {
  return (
    <motion.div
      variants={pillarVariants}
      className="flex flex-col gap-5"
      style={{ paddingTop: "clamp(2.5rem, 4vw, 3.5rem)" }}
    >
      {/* Index number */}
      <span
        className="font-sans text-bronze-dim"
        style={{
          fontSize:      "11px",
          letterSpacing: "0.2em",
          fontWeight:    300,
          opacity:       0.6,
        }}
      >
        0{index + 1}
      </span>

      {/* Heading — serif, large */}
      <div className="flex flex-col gap-1">
        <h3
          className="font-serif text-parchment"
          style={{
            fontSize:      "clamp(1.8rem, 3vw, 2.5rem)",
            fontWeight:    300,
            letterSpacing: "-0.01em",
            lineHeight:    1,
          }}
        >
          {pillar.heading}
        </h3>
        {/* Arabic heading */}
        <span
          className="font-sans text-parchment-ghost"
          style={{
            fontSize:      "clamp(0.7rem, 1vw, 0.8rem)",
            letterSpacing: "0.1em",
            fontWeight:    300,
            direction:     "rtl",
          }}
        >
          {arabicHeadings[pillar.heading] || ""}
        </span>
      </div>

      {/* Bronze rule — under heading, above body */}
      <div
        className="h-px bg-bronze-dim"
        style={{ width: "2rem", opacity: 0.4 }}
        aria-hidden="true"
      />

      {/* Body copy — sans, restrained */}
      <p
        className="font-sans text-parchment-dim"
        style={{
          fontSize:      "clamp(0.8rem, 1.1vw, 0.9375rem)",
          fontWeight:    300,
          lineHeight:    1.75,
          letterSpacing: "0.01em",
          maxWidth:      "26rem",
        }}
      >
        {pillar.body}
      </p>

    </motion.div>
  )
}

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────
export default function MethodSection({ pillars }: MethodSectionProps) {
  return (
    <section
      aria-label="Our method"
      className="relative w-full bg-qarar"
    >

      {/* ── TOP RULE ── */}
      <BronzeRule />

      <div style={{ padding: "0 clamp(1.5rem, 4vw, 4rem)" }}>

        {/* ── SECTION HEADING ── */}
        <motion.div
          className="flex flex-col gap-2 pt-16 pb-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionHeadVariants}
        >
          <span
            className="font-sans uppercase text-parchment-dim"
            style={{ fontSize: "11px", letterSpacing: "0.22em", fontWeight: 300 }}
          >
            The Method
          </span>
          <h2
            className="font-serif text-parchment"
            style={{
              fontSize:      "clamp(2rem, 4vw, 3.5rem)",
              fontWeight:    300,
              letterSpacing: "-0.015em",
              lineHeight:    1,
            }}
          >
            Why Signature
          </h2>
          <span
            className="font-sans text-parchment-dim mt-1"
            style={{
              fontSize:      "clamp(0.7rem, 1.1vw, 0.8rem)",
              letterSpacing: "0.1em",
              fontWeight:    300,
              direction:     "rtl",
            }}
          >
            لماذا سيغنتشر
          </span>
        </motion.div>

        {/* ── THREE PILLARS GRID ── */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-16"
          style={{ paddingBottom: "clamp(4rem, 8vw, 7rem)" }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={containerVariants}
        >
          {pillars.map((pillar, index) => (
            <div key={pillar.heading}>
              <Pillar pillar={pillar} index={index} />

              {/* Mobile divider between pillars */}
              {index < pillars.length - 1 && (
                <div
                  className="md:hidden mt-8 h-px"
                  style={{ background: "rgba(160, 120, 72, 0.12)" }}
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </motion.div>

      </div>

      {/* ── BOTTOM RULE ── */}
      <BronzeRule />

    </section>
  )
}
