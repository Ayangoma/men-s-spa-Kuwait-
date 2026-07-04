"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export interface MethodPillar {
  heading: string
  body:    string
}

interface MethodSectionProps {
  pillars: MethodPillar[]
}

const photos = [
  { src: "/images/extras/massage-hands.jpg",       alt: "Signature massage therapy" },
  { src: "/images/extras/treatment-room.jpg",      alt: "Private treatment room" },
  { src: "/images/extras/reception-entrance.jpg",  alt: "Signature spa entrance" },
]

export default function MethodSection({ pillars }: MethodSectionProps) {
  return (
    <section aria-label="Our method" className="relative w-full bg-qarar">
      <div className="h-px w-full" style={{ background: "rgba(160,120,72,0.2)" }} />

      {/* Section heading */}
      <motion.div
        style={{ padding: "clamp(3rem, 6vw, 6rem) clamp(1.5rem, 4vw, 4rem)", paddingBottom: "clamp(2rem, 4vw, 3rem)" }}
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="font-sans uppercase text-parchment-dim" style={{ fontSize: "10px", letterSpacing: "0.22em", fontWeight: 300 }}>The Experience</span>
        <h2 className="font-serif text-parchment mt-2" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 300, letterSpacing: "-0.015em", lineHeight: 1 }}>
          Inside Signature
        </h2>
      </motion.div>

      {/* Photo grid - 3 images */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-1" style={{ padding: "0 clamp(1.5rem, 4vw, 4rem)" }}>
        {photos.map((photo, i) => (
          <motion.div
            key={photo.src}
            className="relative overflow-hidden"
            style={{ height: "clamp(200px, 30vw, 380px)" }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-center"
              quality={88}
            />
            <div className="absolute inset-0" style={{ background: "rgba(8,6,4,0.2)" }} />
          </motion.div>
        ))}
      </div>

      {/* Three pillars — minimal, text only beneath photos */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
        style={{ padding: "clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 4vw, 4rem)", paddingBottom: "clamp(3rem, 6vw, 6rem)" }}
      >
        {pillars.map((pillar, i) => (
          <motion.div
            key={pillar.heading}
            className="flex flex-col gap-3"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
          >
            <div className="h-px bg-bronze" style={{ width: "2rem", opacity: 0.4 }} />
            <h3 className="font-serif text-parchment" style={{ fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)", fontWeight: 300, letterSpacing: "-0.01em" }}>
              {pillar.heading}
            </h3>
            <p className="font-sans text-parchment-dim" style={{ fontSize: "clamp(0.78rem, 1vw, 0.875rem)", fontWeight: 300, lineHeight: 1.75, letterSpacing: "0.01em" }}>
              {pillar.body}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="h-px w-full" style={{ background: "rgba(160,120,72,0.2)" }} />
    </section>
  )
}
