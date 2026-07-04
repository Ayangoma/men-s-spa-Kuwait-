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

const arabicNames: Record<string, string> = {
  "signature-treatments": "العلاجات المميزة",
  "facial-care":          "العناية بالبشرة",
  "self-care":            "العناية الفريدة",
  "vip-room":             "الغرفة الملكية",
}

function RitualPanel({ ritual, index }: { ritual: Ritual; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      className="relative w-full overflow-hidden"
      style={{ height: "clamp(220px, 35vw, 420px)" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
    >
      {/* Full bleed image - always visible */}
      <Image
        src={ritual.image}
        alt={ritual.imageAlt}
        fill
        sizes="100vw"
        className="object-cover object-center"
        style={{
          transition: "transform 1.2s cubic-bezier(0.22,1,0.36,1)",
          transform: hovered ? "scale(1.04)" : "scale(1)",
        }}
        quality={90}
      />

      {/* Gradient overlay - stronger at bottom for text */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,6,4,0.88) 0%, rgba(8,6,4,0.3) 50%, rgba(8,6,4,0.1) 100%)" }} />

      {/* Top rule */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "rgba(160,120,72,0.2)" }} />

      {/* Content - bottom anchored */}
      <Link
        href={`/rituals#${ritual.slug}`}
        className="absolute inset-0 flex flex-col justify-end"
        style={{ padding: "clamp(1.2rem, 3vw, 2.5rem)" }}
      >
        <span className="font-sans text-bronze-dim mb-2" style={{ fontSize: "10px", letterSpacing: "0.2em", fontWeight: 300 }}>
          0{index + 1}
        </span>
        <div className="relative inline-block mb-1">
          <h3 className="font-serif text-parchment" style={{ fontSize: "clamp(1.4rem, 4vw, 2.4rem)", fontWeight: 300, letterSpacing: "-0.01em", lineHeight: 1 }}>
            {ritual.name}
          </h3>
          <motion.span
            className="absolute left-0 right-0 h-px bg-bronze"
            style={{ bottom: "-3px", transformOrigin: "left center" }}
            animate={{ scaleX: hovered ? 1 : 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <span className="font-sans text-parchment-dim" style={{ fontSize: "9px", letterSpacing: "0.1em", fontWeight: 300, direction: "rtl" }}>
          {arabicNames[ritual.id] || ""}
        </span>
      </Link>
    </motion.div>
  )
}

export default function RitualsSection({ rituals }: RitualsSectionProps) {
  return (
    <section aria-label="Our rituals" className="relative w-full bg-qarar" style={{ paddingTop: "clamp(3rem, 6vw, 6rem)" }}>
      <motion.div
        className="flex flex-col gap-2"
        style={{ padding: "0 clamp(1.5rem, 4vw, 4rem)", paddingBottom: "clamp(2rem, 4vw, 3rem)" }}
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="font-sans uppercase text-parchment-dim" style={{ fontSize: "10px", letterSpacing: "0.22em", fontWeight: 300 }}>The Rituals</span>
        <h2 className="font-serif text-parchment" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 300, letterSpacing: "-0.015em", lineHeight: 1 }}>
          What We Offer
        </h2>
      </motion.div>

      <div className="flex flex-col gap-1">
        {rituals.map((ritual, index) => (
          <RitualPanel key={ritual.id} ritual={ritual} index={index} />
        ))}
      </div>
    </section>
  )
}
