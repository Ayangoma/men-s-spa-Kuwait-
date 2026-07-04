"use client"

import Image from "next/image"
import { motion } from "framer-motion"

interface StatementProps {
  paragraphText: string
  verticalImage: string
  imageAlt:      string
}

const fadeUp = {
  hidden:  { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
}

const fadeIn = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.3 } },
}

export default function StatementSection({ paragraphText, verticalImage, imageAlt }: StatementProps) {
  return (
    <section aria-label="Brand statement" className="relative w-full bg-qarar overflow-hidden" style={{ paddingTop: "clamp(4rem, 8vw, 8rem)", paddingBottom: "clamp(4rem, 8vw, 8rem)" }}>
      <div className="relative flex items-center" style={{ minHeight: "clamp(400px, 55vw, 700px)" }}>

        {/* Text column */}
        <motion.div
          className="relative z-10 flex flex-col justify-center"
          style={{ width: "100%", padding: "0 clamp(1.5rem, 4vw, 4rem)", paddingRight: "clamp(2rem, 8vw, 8rem)" }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeUp}
        >
          <span className="font-sans uppercase text-parchment-dim mb-6" style={{ fontSize: "10px", letterSpacing: "0.22em", fontWeight: 300 }}>
            The Standard
          </span>
          <div className="h-px bg-bronze-dim mb-8" style={{ width: "3rem", opacity: 0.5 }} />
          <p className="font-serif text-parchment" style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)", fontWeight: 300, lineHeight: 1.6, letterSpacing: "-0.005em", maxWidth: "32rem" }}>
            {paragraphText}
          </p>
          <p className="font-sans text-parchment-ghost mt-5" style={{ fontSize: "clamp(0.7rem, 1vw, 0.8rem)", fontWeight: 300, lineHeight: 1.8, direction: "rtl", maxWidth: "28rem" }}>
            بُني سيغنتشر سبا على قناعة واحدة: أن مستوى العناية التي يتلقاها الرجل يجب أن يرقى إلى المستوى الذي يضعه لنفسه.
          </p>
        </motion.div>

        {/* Image column — desktop only */}
        <motion.div
          className="absolute top-0 bottom-0 right-0 hidden md:block"
          style={{ width: "38%" }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeIn}
        >
          <div className="relative w-full h-full overflow-hidden">
            <Image src={verticalImage} alt={imageAlt} fill sizes="38vw" className="object-cover object-center" quality={90} />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to right, #0D0B09 0%, rgba(13,11,9,0.2) 40%, transparent 70%)" }} />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, #0D0B09 0%, transparent 15%, transparent 85%, #0D0B09 100%)" }} />
          </div>
        </motion.div>

      </div>
      <div className="h-px mx-auto" style={{ background: "rgba(160,120,72,0.15)", margin: "0 clamp(1.5rem,4vw,4rem)" }} />
    </section>
  )
}
