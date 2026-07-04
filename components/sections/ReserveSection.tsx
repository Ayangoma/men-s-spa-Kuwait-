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

function ReserveButton({ label, href }: { label: string; href: string }) {
  const [hovered, setHovered] = useState(false)
  return (
    <Link href={href} className="inline-flex flex-col items-center gap-2" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <motion.span
        className="inline-flex items-center px-10 py-4 border border-bronze"
        animate={{ backgroundColor: hovered ? "rgba(160,120,72,0.1)" : "rgba(0,0,0,0)" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="font-sans uppercase text-parchment" style={{ fontSize: "11px", letterSpacing: "0.22em", fontWeight: 300 }}>
          {label}
        </span>
      </motion.span>
      <span className="font-sans text-parchment-ghost" style={{ fontSize: "10px", letterSpacing: "0.12em", fontWeight: 300, direction: "rtl" }}>
        احجز وقتك
      </span>
    </Link>
  )
}

export default function ReserveSection({ brandName, closingLine, ctaLabel, ctaHref }: ReserveSectionProps) {
  return (
    <section
      aria-label="Reserve your time"
      className="relative w-full flex flex-col items-center justify-center text-center"
      style={{
        backgroundColor: "#0D0B09",
        padding: "clamp(5rem, 10vw, 9rem) clamp(1.5rem, 4vw, 4rem)",
        minHeight: "clamp(440px, 50vw, 580px)",
      }}
    >
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "rgba(160,120,72,0.2)" }} />

      <motion.div
        className="flex flex-col items-center gap-7"
        style={{ maxWidth: "38rem" }}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex flex-col items-center gap-1">
          <span className="font-serif text-parchment" style={{ fontSize: "clamp(0.85rem, 1.5vw, 1rem)", fontWeight: 300, letterSpacing: "0.15em" }}>
            {brandName}
          </span>
          <span className="font-sans text-parchment-ghost uppercase" style={{ fontSize: "9px", letterSpacing: "0.2em", fontWeight: 300 }}>
            Men&apos;s Spa · Kuwait
          </span>
        </div>

        <div className="h-px bg-bronze" style={{ width: "2.5rem", opacity: 0.4 }} />

        <div className="flex flex-col items-center gap-2">
          <p className="font-serif text-parchment" style={{ fontSize: "clamp(1.5rem, 4vw, 2.6rem)", fontWeight: 300, letterSpacing: "-0.01em", lineHeight: 1.15 }}>
            {closingLine}
          </p>
          <span className="font-sans text-parchment-dim" style={{ fontSize: "clamp(0.7rem, 1.1vw, 0.8rem)", letterSpacing: "0.1em", fontWeight: 300, direction: "rtl" }}>
            سنكون بانتظارك
          </span>
        </div>

        <ReserveButton label={ctaLabel} href={ctaHref} />
      </motion.div>

      <motion.div
        className="flex flex-col items-center gap-4 mt-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      >
        <div className="h-px w-8" style={{ background: "rgba(160,120,72,0.3)" }} />
        <span className="font-sans uppercase text-parchment-ghost" style={{ fontSize: "10px", letterSpacing: "0.2em", fontWeight: 300 }}>
          Or reach us directly
        </span>
        <div className="flex items-center gap-8">
          <a href="https://wa.me/96522270264" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1">
            <span className="font-sans uppercase text-parchment-dim" style={{ fontSize: "10px", letterSpacing: "0.18em", fontWeight: 300 }}>WhatsApp</span>
            <span className="font-sans text-parchment-ghost" style={{ fontSize: "10px", letterSpacing: "0.08em" }}>+965 2227 0264</span>
          </a>
          <span className="text-bronze-dim" style={{ fontSize: "5px", opacity: 0.5 }}>◆</span>
          <a href="tel:+96522270264" className="flex flex-col items-center gap-1">
            <span className="font-sans uppercase text-parchment-dim" style={{ fontSize: "10px", letterSpacing: "0.18em", fontWeight: 300 }}>Telephone</span>
            <span className="font-sans text-parchment-ghost" style={{ fontSize: "10px", letterSpacing: "0.08em" }}>+965 2227 0264</span>
          </a>
        </div>
        <div className="flex flex-col items-center gap-1 mt-1">
          <span className="font-sans text-parchment-ghost" style={{ fontSize: "10px", letterSpacing: "0.12em", fontWeight: 300 }}>Sat – Thu &nbsp;11:00 AM – 12:00 AM</span>
          <span className="font-sans text-parchment-ghost" style={{ fontSize: "10px", letterSpacing: "0.12em", fontWeight: 300 }}>Friday &nbsp;1:00 PM – 12:00 AM</span>
        </div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "rgba(160,120,72,0.2)" }} />
    </section>
  )
}
