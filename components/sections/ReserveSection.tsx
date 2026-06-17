"use client"

import Link from "next/link"
import { useState } from "react"
import { motion } from "framer-motion"

interface ReserveSectionProps {
  brandName:   string
  closingLine: string
  ctaLabel:    string
  ctaHref:     string
}

/*
  RESERVE SECTION — Section 07
  ─────────────────────────────────────────────────────────────────────────
  The decision. The brand does not push. It waits.

  Design rules:
  - The ONLY centred layout section on the entire homepage
  - Background: qarar-mid — one shade lighter than the page
    This single tonal shift signals the visitor has arrived somewhere
  - Three elements only: brand name, closing line, button
  - NO photography — enforced by component design
  - All three elements surface as ONE unit — no stagger
    The visitor arrives and everything is simply already there

  The contact options beneath the button:
  - WhatsApp — for Kuwait clients who prefer it
  - Phone number
  Both surface after the main unit, quietly

  Animation:
  - Entire content block: fadeIn as one unit, 900ms
  - Contact details: fadeIn, 300ms delay after main block
*/

// ─── PRIMARY BUTTON — centred variant ─────────────────────────────────────
function ReserveButton({ label, href }: { label: string; href: string }) {
  const [hovered, setHovered] = useState(false)

  return (
    <Link
      href={href}
      className="inline-flex flex-col items-center gap-2"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={label}
    >
      <motion.span
        className="inline-flex items-center px-10 py-4 border border-bronze"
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
      {/* Arabic */}
      <span
        className="font-sans text-parchment-ghost"
        style={{
          fontSize:      "10px",
          letterSpacing: "0.12em",
          fontWeight:    300,
          direction:     "rtl",
        }}
      >
        احجز وقتك
      </span>
    </Link>
  )
}

// ─── ANIMATION VARIANTS ────────────────────────────────────────────────────
// All three main elements surface as ONE unit
const mainUnit = {
  hidden:  { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

const contactUnit = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 },
  },
}

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────
export default function ReserveSection({
  brandName,
  closingLine,
  ctaLabel,
  ctaHref,
}: ReserveSectionProps) {
  return (
    <section
      aria-label="Reserve your time"
      className="relative w-full flex flex-col items-center justify-center text-center"
      style={{
        backgroundColor: "#131009",  // qarar-mid — one shade lighter
        padding:         "clamp(6rem, 12vw, 11rem) clamp(1.5rem, 4vw, 4rem)",
        minHeight:       "clamp(480px, 55vw, 640px)",
      }}
    >

      {/* ── TOP BRONZE RULE ── */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "rgba(160, 120, 72, 0.2)" }}
        aria-hidden="true"
      />

      {/* ── MAIN UNIT — brand name + line + button ── */}
      <motion.div
        className="flex flex-col items-center gap-8"
        style={{ maxWidth: "40rem" }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={mainUnit}
      >

        {/* Brand name — small serif, restrained */}
        <div className="flex flex-col items-center gap-1">
          <span
            className="font-serif text-parchment"
            style={{
              fontSize:      "clamp(0.9rem, 1.5vw, 1.1rem)",
              fontWeight:    300,
              letterSpacing: "0.15em",
            }}
          >
            {brandName}
          </span>
          <span
            className="font-sans text-parchment-ghost"
            style={{
              fontSize:      "9px",
              letterSpacing: "0.2em",
              fontWeight:    300,
              textTransform: "uppercase",
            }}
          >
            Men&apos;s Spa · Kuwait
          </span>
        </div>

        {/* Bronze rule — centred */}
        <div
          className="h-px bg-bronze"
          style={{ width: "2.5rem", opacity: 0.4 }}
          aria-hidden="true"
        />

        {/* Closing line — the brand's final word before the CTA */}
        <div className="flex flex-col items-center gap-2">
          <p
            className="font-serif text-parchment"
            style={{
              fontSize:      "clamp(1.6rem, 3.5vw, 2.8rem)",
              fontWeight:    300,
              letterSpacing: "-0.01em",
              lineHeight:    1.15,
            }}
          >
            {closingLine}
          </p>
          {/* Arabic */}
          <span
            className="font-sans text-parchment-dim"
            style={{
              fontSize:      "clamp(0.7rem, 1.1vw, 0.8rem)",
              letterSpacing: "0.1em",
              fontWeight:    300,
              direction:     "rtl",
            }}
          >
            سنكون بانتظارك
          </span>
        </div>

        {/* Reserve button */}
        <ReserveButton label={ctaLabel} href={ctaHref} />

      </motion.div>

      {/* ── CONTACT OPTIONS — quiet, beneath the button ── */}
      <motion.div
        className="flex flex-col items-center gap-4 mt-14"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={contactUnit}
      >

        {/* Divider */}
        <div
          className="h-px w-8 bg-bronze-dim"
          style={{ opacity: 0.3 }}
          aria-hidden="true"
        />

        <span
          className="font-sans uppercase text-parchment-ghost"
          style={{ fontSize: "10px", letterSpacing: "0.2em", fontWeight: 300 }}
        >
          Or reach us directly
        </span>

        <div className="flex items-center gap-8">
          {/* WhatsApp */}
          <a
            href="https://wa.me/96522270264"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 group"
            aria-label="WhatsApp Signature Men's Spa"
          >
            <span
              className="font-sans uppercase text-parchment-dim group-hover:text-parchment"
              style={{
                fontSize:      "10px",
                letterSpacing: "0.18em",
                fontWeight:    300,
                transition:    "color 400ms ease",
              }}
            >
              WhatsApp
            </span>
            <span
              className="font-sans text-parchment-ghost"
              style={{ fontSize: "10px", letterSpacing: "0.1em" }}
            >
              +965 2227 0264
            </span>
          </a>

          {/* Dot separator */}
          <span
            className="text-bronze-dim"
            style={{ fontSize: "6px", opacity: 0.5 }}
            aria-hidden="true"
          >
            ◆
          </span>

          {/* Phone */}
          <a
            href="tel:+96522270264"
            className="flex flex-col items-center gap-1 group"
            aria-label="Call Signature Men's Spa"
          >
            <span
              className="font-sans uppercase text-parchment-dim group-hover:text-parchment"
              style={{
                fontSize:      "10px",
                letterSpacing: "0.18em",
                fontWeight:    300,
                transition:    "color 400ms ease",
              }}
            >
              Telephone
            </span>
            <span
              className="font-sans text-parchment-ghost"
              style={{ fontSize: "10px", letterSpacing: "0.1em" }}
            >
              +965 2227 0264
            </span>
          </a>
        </div>

        {/* Hours */}
        <div className="flex flex-col items-center gap-1 mt-2">
          <span
            className="font-sans text-parchment-ghost"
            style={{ fontSize: "10px", letterSpacing: "0.14em", fontWeight: 300 }}
          >
            Sat – Thu &nbsp;11:00 AM – 12:00 AM
          </span>
          <span
            className="font-sans text-parchment-ghost"
            style={{ fontSize: "10px", letterSpacing: "0.14em", fontWeight: 300 }}
          >
            Friday &nbsp;1:00 PM – 12:00 AM
          </span>
        </div>

      </motion.div>

      {/* ── BOTTOM BRONZE RULE ── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "rgba(160, 120, 72, 0.2)" }}
        aria-hidden="true"
      />

    </section>
  )
}
