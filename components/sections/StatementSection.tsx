"use client"

import Image from "next/image"
import { motion } from "framer-motion"

interface StatementProps {
  paragraphText: string
  verticalImage: string
  imageAlt:      string
}

/*
  STATEMENT SECTION — Section 02
  ─────────────────────────────────────────────────────────────────────────
  The handshake. The brand speaks once — directly, without persuasion.

  Layout:
    Desktop — two columns:
      Left  60%: Large serif paragraph, left-anchored
      Right 40%: Vertical image bleeding to right viewport edge

    Mobile — single column:
      Full-width text only. Image suppressed.
      The text alone carries the weight.

  Animation sequence:
    0.0s — section enters viewport
    0.0s — section label surfaces (fadeIn, 600ms)
    0.2s — paragraph surfaces as one block (surfaceUp, 900ms)
    0.4s — bronze rule draws left→right (600ms)
    0.4s — image surfaces (fadeIn, 900ms, offset 200ms from text)

  Typography:
    - Section label: sans, uppercase, tracked, parchment-dim
    - Paragraph: serif display size — large, commanding, weight 300
    - No bold. No subheadings. The paragraph stands alone.
*/

// ─── ANIMATION VARIANTS ────────────────────────────────────────────────────
const sectionLabel = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

const textBlock = {
  hidden:  { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 },
  },
}

const bronzeRule = {
  hidden:  { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.35 },
  },
}

const imageBlock = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.4 },
  },
}

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────
export default function StatementSection({
  paragraphText,
  verticalImage,
  imageAlt,
}: StatementProps) {
  return (
    <section
      aria-label="Brand statement"
      className="relative w-full bg-qarar overflow-hidden"
      style={{ paddingTop: "clamp(5rem, 10vw, 10rem)" }}
    >
      <div
        className="relative flex items-stretch"
        style={{ minHeight: "clamp(480px, 60vw, 780px)" }}
      >

        {/* ── LEFT — TEXT COLUMN ── */}
        <motion.div
          className="relative z-10 flex flex-col justify-center"
          style={{
            width:      "100%",
            maxWidth:   "100%",
            padding:    "clamp(3rem, 6vw, 6rem) clamp(1.5rem, 4vw, 4rem)",
            paddingRight: "clamp(2rem, 8vw, 8rem)",
          }}
          // On desktop, constrain to 60% — handled via the image column taking 40%
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >

          {/* Section label */}
          <motion.span
            variants={sectionLabel}
            className="block font-sans uppercase text-parchment-dim mb-8"
            style={{
              fontSize:      "11px",
              letterSpacing: "0.22em",
              fontWeight:    300,
            }}
          >
            The Standard
          </motion.span>

          {/* Bronze rule — above paragraph */}
          <motion.div
            variants={bronzeRule}
            className="mb-8 h-px bg-bronze-dim"
            style={{
              width:           "3rem",
              transformOrigin: "left center",
              opacity:         0.5,
            }}
            aria-hidden="true"
          />

          {/* Main paragraph — large serif */}
          <motion.p
            variants={textBlock}
            className="font-serif text-parchment"
            style={{
              fontSize:      "clamp(1.35rem, 2.4vw, 2rem)",
              fontWeight:    300,
              lineHeight:    1.55,
              letterSpacing: "-0.005em",
              maxWidth:      "32rem",
            }}
          >
            {paragraphText}
          </motion.p>

          {/* Arabic translation — subtle, beneath */}
          <motion.p
            variants={textBlock}
            className="font-sans text-parchment-ghost mt-6"
            style={{
              fontSize:      "clamp(0.75rem, 1.1vw, 0.875rem)",
              fontWeight:    300,
              lineHeight:    1.8,
              letterSpacing: "0.04em",
              maxWidth:      "28rem",
              direction:     "rtl",
            }}
          >
            بُني سيغنتشر سبا على قناعة واحدة: أن مستوى العناية التي يتلقاها الرجل يجب أن يرقى إلى المستوى الذي يضعه لنفسه.
          </motion.p>

        </motion.div>

        {/* ── RIGHT — IMAGE COLUMN (desktop only) ── */}
        <motion.div
          className="absolute top-0 bottom-0 right-0 hidden md:block"
          style={{ width: "40%" }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={imageBlock}
        >
          {/* Image bleeds to right viewport edge */}
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src={verticalImage}
              alt={imageAlt}
              fill
              sizes="40vw"
              className="object-cover object-center"
              quality={90}
            />
            {/* Left-side fade — blends image into page background */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to right, #0D0B09 0%, rgba(13,11,9,0.4) 30%, transparent 60%)",
              }}
            />
            {/* Top and bottom fades */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, #0D0B09 0%, transparent 15%, transparent 85%, #0D0B09 100%)",
              }}
            />
          </div>
        </motion.div>

      </div>

      {/* ── BOTTOM BRONZE RULE ── */}
      <div
        className="mx-auto h-px"
        style={{
          background: "rgba(160, 120, 72, 0.15)",
          margin:     "0 clamp(1.5rem, 4vw, 4rem)",
        }}
        aria-hidden="true"
      />

    </section>
  )
}
