"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { motion } from "framer-motion"

interface MembershipSectionProps {
  heading:        string
  body:           string
  ctaLabel:       string
  ctaHref:        string
  accentImage:    string
  accentImageAlt: string
}

/*
  MEMBERSHIP SECTION — Section 06
  ─────────────────────────────────────────────────────────────────────────
  The invitation. Not a sales pitch — a door left slightly open.

  Layout mirrors StatementSection:
    Desktop — 60/40 split
      Left  60%: heading, body, primary CTA button
      Right 40%: accent image (locker + branded robe) bleeding to edge

    Mobile — single column, image below text

  The PrimaryButton — bronze border, no fill.
  Hover: background fills with low-opacity bronze smoke.
  This is the only PrimaryButton on the homepage.

  Animation:
  - Text block: staggered surfaceUp on viewport enter
  - Image: fadeIn, 200ms offset after text
  - Button: surfaces with text, no separate timing
*/

// ─── PRIMARY BUTTON ────────────────────────────────────────────────────────
function PrimaryButton({ label, href }: { label: string; href: string }) {
  const [hovered, setHovered] = useState(false)

  return (
    <Link
      href={href}
      className="inline-flex flex-col items-start gap-1"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={label}
    >
      <motion.span
        className="relative inline-flex items-center px-8 py-4 border border-bronze"
        animate={{
          backgroundColor: hovered
            ? "rgba(160, 120, 72, 0.12)"
            : "rgba(160, 120, 72, 0)",
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <span
          className="font-sans uppercase text-parchment"
          style={{ fontSize: "11px", letterSpacing: "0.22em", fontWeight: 300 }}
        >
          {label}
        </span>
      </motion.span>
      {/* Arabic CTA label */}
      <span
        className="font-sans text-parchment-ghost"
        style={{
          fontSize:      "10px",
          letterSpacing: "0.1em",
          fontWeight:    300,
          direction:     "rtl",
          paddingLeft:   "2px",
        }}
      >
        استكشف العضوية
      </span>
    </Link>
  )
}

// ─── ANIMATION VARIANTS ────────────────────────────────────────────────────
const textContainer = {
  hidden:  {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.05 },
  },
}

const textItem = {
  hidden:  { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

const imageVariant = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.2 },
  },
}

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────
export default function MembershipSection({
  heading,
  body,
  ctaLabel,
  ctaHref,
  accentImage,
  accentImageAlt,
}: MembershipSectionProps) {
  return (
    <section
      aria-label="Membership"
      className="relative w-full bg-qarar overflow-hidden"
      style={{
        paddingTop:    "clamp(5rem, 10vw, 10rem)",
        paddingBottom: "clamp(5rem, 10vw, 10rem)",
      }}
    >
      <div
        className="relative flex items-stretch"
        style={{ minHeight: "clamp(420px, 55vw, 700px)" }}
      >

        {/* ── LEFT — TEXT COLUMN ── */}
        <motion.div
          className="relative z-10 flex flex-col justify-center"
          style={{
            width:         "100%",
            padding:       "clamp(2rem, 5vw, 5rem) clamp(1.5rem, 4vw, 4rem)",
            paddingRight:  "clamp(2rem, 10vw, 10rem)",
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={textContainer}
        >

          {/* Section label */}
          <motion.span
            variants={textItem}
            className="font-sans uppercase text-parchment-dim mb-6"
            style={{ fontSize: "11px", letterSpacing: "0.22em", fontWeight: 300 }}
          >
            Membership
          </motion.span>

          {/* Bronze rule */}
          <motion.div
            variants={textItem}
            className="h-px bg-bronze-dim mb-8"
            style={{ width: "3rem", opacity: 0.5 }}
            aria-hidden="true"
          />

          {/* Heading */}
          <motion.h2
            variants={textItem}
            className="font-serif text-parchment mb-2"
            style={{
              fontSize:      "clamp(2rem, 4vw, 3.5rem)",
              fontWeight:    300,
              letterSpacing: "-0.015em",
              lineHeight:    1.05,
            }}
          >
            {heading}
          </motion.h2>

          {/* Arabic heading */}
          <motion.span
            variants={textItem}
            className="font-sans text-parchment-dim mb-8"
            style={{
              fontSize:      "clamp(0.7rem, 1.1vw, 0.8rem)",
              letterSpacing: "0.1em",
              fontWeight:    300,
              direction:     "rtl",
              display:       "block",
            }}
          >
            برنامج الولاء
          </motion.span>

          {/* Body */}
          <motion.p
            variants={textItem}
            className="font-sans text-parchment-dim mb-10"
            style={{
              fontSize:      "clamp(0.85rem, 1.2vw, 1rem)",
              fontWeight:    300,
              lineHeight:    1.8,
              letterSpacing: "0.01em",
              maxWidth:      "30rem",
            }}
          >
            {body}
          </motion.p>

          {/* What's included — three lines */}
          <motion.ul
            variants={textItem}
            className="flex flex-col gap-3 mb-10"
            style={{ listStyle: "none", padding: 0 }}
          >
            {[
              "Priority booking across all treatment rooms",
              "Member rates on all services",
              "Home service priority scheduling",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 font-sans text-parchment-dim"
                style={{
                  fontSize:      "clamp(0.75rem, 1.1vw, 0.875rem)",
                  fontWeight:    300,
                  letterSpacing: "0.01em",
                  lineHeight:    1.6,
                }}
              >
                {/* Bronze dash */}
                <span
                  className="flex-shrink-0 mt-2 block w-3 h-px bg-bronze"
                  style={{ opacity: 0.6 }}
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </motion.ul>

          {/* Primary CTA button */}
          <motion.div variants={textItem}>
            <PrimaryButton label={ctaLabel} href={ctaHref} />
          </motion.div>

        </motion.div>

        {/* ── RIGHT — ACCENT IMAGE (desktop) ── */}
        <motion.div
          className="absolute top-0 bottom-0 right-0 hidden md:block"
          style={{ width: "38%" }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={imageVariant}
        >
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src={accentImage}
              alt={accentImageAlt}
              fill
              sizes="38vw"
              className="object-cover object-center"
              quality={90}
            />
            {/* Left fade — dissolves into page background */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to right, #0D0B09 0%, rgba(13,11,9,0.3) 35%, transparent 65%)",
              }}
            />
            {/* Top and bottom fades */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, #0D0B09 0%, transparent 12%, transparent 88%, #0D0B09 100%)",
              }}
            />
          </div>
        </motion.div>

        {/* ── MOBILE IMAGE — below text ── */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 md:hidden"
          style={{ height: "220px" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        >
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src={accentImage}
              alt={accentImageAlt}
              fill
              sizes="100vw"
              className="object-cover object-center"
              quality={80}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, #0D0B09 0%, rgba(13,11,9,0.5) 40%, transparent 100%)",
              }}
            />
          </div>
        </motion.div>

      </div>
    </section>
  )
}
