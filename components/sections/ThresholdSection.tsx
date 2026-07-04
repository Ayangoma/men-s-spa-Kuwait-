"use client"

import Image from "next/image"
import { motion } from "framer-motion"

interface ThresholdProps {
  brandName:       string
  declaration:     string
  backgroundImage: string
}

const imageVariant = {
  hidden:  { opacity: 0, scale: 1.08 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 2.2, ease: [0.22, 1, 0.36, 1] },
  },
}

const surfaceUp = {
  hidden:  { opacity: 0, y: 16 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1], delay },
  }),
}

const ruleDraw = {
  hidden:  { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.8 },
  },
}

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
      {/* Background image with scale animation for cinematic feel */}
      <motion.div
        className="absolute inset-0"
        initial="hidden"
        animate="visible"
        variants={imageVariant}
      >
        <Image
          src={backgroundImage}
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          quality={95}
        />

        {/* Layer 1: Base dark */}
        <div className="absolute inset-0" style={{ background: "rgba(8,6,4,0.3)" }} />
        {/* Layer 2: Vignette */}
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 90% 90% at 50% 50%, transparent 20%, rgba(8,6,4,0.75) 100%)" }} />
        {/* Layer 3: Bottom text zone */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,6,4,0.95) 0%, rgba(8,6,4,0.4) 35%, transparent 60%)" }} />
        {/* Layer 4: Top seal */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(8,6,4,0.7) 0%, transparent 20%)" }} />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end" style={{ minHeight: "100dvh" }}>
        <div style={{ padding: "clamp(2rem, 6vw, 5rem)", paddingBottom: "clamp(3.5rem, 8vw, 6rem)", maxWidth: "min(600px, 90vw)" }}>

          {/* Brand name */}
          <motion.h1
            className="font-serif text-parchment"
            style={{ fontSize: "clamp(3.5rem, 14vw, 8rem)", fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 0.9 }}
            initial="hidden"
            animate="visible"
            custom={0.5}
            variants={surfaceUp}
          >
            {brandName}
          </motion.h1>

          {/* Bronze rule */}
          <motion.div
            className="h-px bg-bronze"
            style={{ width: "3rem", margin: "1.5rem 0", opacity: 0.7, transformOrigin: "left center" }}
            initial="hidden"
            animate="visible"
            variants={ruleDraw}
            aria-hidden="true"
          />

          {/* Declaration */}
          <motion.p
            className="font-sans text-parchment-dim"
            style={{ fontSize: "clamp(0.75rem, 3vw, 0.95rem)", letterSpacing: "0.12em", fontWeight: 300, lineHeight: 1.6, textTransform: "uppercase" }}
            initial="hidden"
            animate="visible"
            custom={1.1}
            variants={surfaceUp}
          >
            {declaration}
          </motion.p>

        </div>
      </div>

      {/* Location — bottom right */}
      <motion.div
        className="absolute z-10"
        style={{ bottom: "clamp(2rem, 5vw, 3rem)", right: "clamp(1.5rem, 4vw, 4rem)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.0, delay: 1.8 }}
        aria-hidden="true"
      >
        <span className="font-sans text-parchment-ghost uppercase" style={{ fontSize: "9px", letterSpacing: "0.22em", fontWeight: 300 }}>
          Kuwait City
        </span>
      </motion.div>
    </section>
  )
}
