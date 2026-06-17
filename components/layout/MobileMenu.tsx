"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import SignatureLogo from "@/components/ui/SignatureLogo"

/*
  MOBILE MENU — Signature Men's Spa
  ─────────────────────────────────────────────────────────────────────────
  Full-screen overlay. position: fixed, inset: 0, z-index: 100.
  Background: qarar-deep.

  Animation:
  - Whole overlay: fadeIn (opacity 0→1, 400ms)
  - Links: staggered surfaceUp, 120ms between each
  - Contact details: surface last

  Behaviour:
  - Closes on link tap, backdrop tap, Escape key (handled in Navigation)
*/

interface NavLink {
  en:   string
  ar:   string
  href: string
  cta?: boolean
}

interface MobileMenuProps {
  isOpen:   boolean
  onClose:  () => void
  navLinks: NavLink[]
}

// ─── ANIMATION VARIANTS ────────────────────────────────────────────────────
const overlayVariant = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
}

const linkContainerVariant = {
  hidden:  {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren:   0.15,
    },
  },
}

const linkVariant = {
  hidden:  { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

const detailVariant = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.55 },
  },
}

// ─── MOBILE MENU LINK ──────────────────────────────────────────────────────
function MobileNavLink({
  link,
  onClose,
}: {
  link: NavLink
  onClose: () => void
}) {
  return (
    <motion.div variants={linkVariant}>
      <Link
        href={link.href}
        onClick={onClose}
        className="group flex flex-col items-center gap-1 py-4"
      >
        {/* English */}
        <span
          className="font-serif text-parchment"
          style={{
            fontSize:      "clamp(2rem, 6vw, 3rem)",
            fontWeight:    300,
            letterSpacing: "-0.01em",
            lineHeight:    1,
          }}
        >
          {link.en}
        </span>
        {/* Arabic */}
        <span
          className="font-sans text-parchment-dim"
          style={{
            fontSize:      "clamp(0.75rem, 2vw, 0.9rem)",
            fontWeight:    300,
            letterSpacing: "0.12em",
          }}
          dir="rtl"
        >
          {link.ar}
        </span>
        {/* Bronze underline — always visible on mobile (no hover) */}
        {link.cta && (
          <span
            className="mt-2 block w-8 h-px bg-bronze"
            aria-hidden="true"
          />
        )}
      </Link>
    </motion.div>
  )
}

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────
export default function MobileMenu({
  isOpen,
  onClose,
  navLinks,
}: MobileMenuProps) {
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      className="fixed inset-0 flex flex-col"
      style={{
        zIndex:          100,
        backgroundColor: "#080604",  // qarar-deep
      }}
      variants={overlayVariant}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* ── TOP BAR — logo + close trigger space ── */}
      <div
        className="flex items-center justify-between flex-shrink-0"
        style={{ padding: "0 clamp(1.5rem, 6vw, 2.5rem)", height: "72px" }}
      >
        <Link href="/" onClick={onClose} aria-label="Home">
          <SignatureLogo variant="light" size="sm" />
        </Link>
        {/* Close button — X — rendered by Navigation's MenuTrigger above this overlay */}
      </div>

      {/* ── BRONZE RULE ── */}
      <div
        className="flex-shrink-0 mx-8 h-px"
        style={{ background: "rgba(160, 120, 72, 0.2)" }}
        aria-hidden="true"
      />

      {/* ── NAV LINKS — centred vertically ── */}
      <motion.div
        className="flex-1 flex flex-col items-center justify-center gap-2"
        variants={linkContainerVariant}
        initial="hidden"
        animate="visible"
      >
        {navLinks.map((link) => (
          <MobileNavLink
            key={link.en}
            link={link}
            onClose={onClose}
          />
        ))}
      </motion.div>

      {/* ── CONTACT DETAILS — bottom ── */}
      <motion.div
        className="flex-shrink-0 flex flex-col items-center gap-2 pb-12"
        variants={detailVariant}
        initial="hidden"
        animate="visible"
      >
        {/* Bronze rule */}
        <div
          className="w-8 h-px mb-4"
          style={{ background: "rgba(160, 120, 72, 0.4)" }}
          aria-hidden="true"
        />

        <a
          href="tel:+96522270264"
          className="font-sans text-parchment-dim"
          style={{ fontSize: "11px", letterSpacing: "0.18em" }}
        >
          +965 2227 0264
        </a>

        <a
          href="https://www.instagram.com/signaturespakw"
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans text-parchment-ghost uppercase"
          style={{ fontSize: "10px", letterSpacing: "0.2em" }}
        >
          @signaturespakw
        </a>

        <span
          className="font-sans text-parchment-ghost uppercase mt-1"
          style={{ fontSize: "10px", letterSpacing: "0.16em" }}
        >
          AlHamra · Kuwait City
        </span>
      </motion.div>
    </motion.div>
  )
}
