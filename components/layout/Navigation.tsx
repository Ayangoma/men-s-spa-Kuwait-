"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import SignatureLogo from "@/components/ui/SignatureLogo"
import MobileMenu from "@/components/layout/MobileMenu"
import { useScrollPosition } from "@/hooks/useScrollReveal"

/*
  NAVIGATION — Signature Men's Spa
  ─────────────────────────────────────────────────────────────────────────
  Fixed, full-width, z-index 50.
  Transparent at top → dark background after 80px scroll.

  Desktop:
    Left:  Signature logo (sm)
    Right: العلاجات Rituals · المكان Space · العضوية Membership · احجز Reserve
           Each link shows English on top, Arabic below in smaller text.
           Reserve renders as bronze-bordered button.

  Mobile:
    Left:  Logo
    Right: Minimal menu trigger — two lines, not a hamburger
    Opens: MobileMenu full-screen overlay
*/

interface NavLink {
  en:   string
  ar:   string
  href: string
  cta?: boolean
}

const navLinks: NavLink[] = [
  { en: "Rituals",    ar: "العلاجات", href: "/rituals"    },
  { en: "Space",      ar: "المكان",   href: "/space"      },
  { en: "Membership", ar: "العضوية",  href: "/membership" },
  { en: "Reserve",    ar: "احجز",     href: "/reserve", cta: true },
]

// ─── DESKTOP NAV LINK ──────────────────────────────────────────────────────
function DesktopNavLink({ link }: { link: NavLink }) {
  const [hovered, setHovered] = useState(false)

  if (link.cta) {
    return (
      <Link
        href={link.href}
        className="group relative flex flex-col items-center gap-0.5 px-5 py-2 border border-bronze"
        style={{
          transition: "background 600ms cubic-bezier(0.22, 1, 0.36, 1)",
          background: hovered ? "rgba(160,120,72,0.12)" : "transparent",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <span
          className="font-sans uppercase text-parchment"
          style={{ fontSize: "11px", letterSpacing: "0.18em", fontWeight: 300 }}
        >
          {link.en}
        </span>
        <span
          className="font-sans text-parchment-dim"
          style={{ fontSize: "9px", letterSpacing: "0.08em", fontWeight: 300 }}
          dir="rtl"
        >
          {link.ar}
        </span>
      </Link>
    )
  }

  return (
    <Link
      href={link.href}
      className="group relative flex flex-col items-center gap-0.5"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span
        className="font-sans uppercase text-parchment"
        style={{ fontSize: "11px", letterSpacing: "0.18em", fontWeight: 300 }}
      >
        {link.en}
      </span>
      <span
        className="font-sans text-parchment-dim"
        style={{ fontSize: "9px", letterSpacing: "0.08em", fontWeight: 300 }}
        dir="rtl"
      >
        {link.ar}
      </span>
      {/* Underline draw */}
      <motion.span
        className="absolute -bottom-1 left-0 right-0 h-px bg-bronze"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left center" }}
      />
    </Link>
  )
}

// ─── MOBILE MENU TRIGGER ───────────────────────────────────────────────────
function MenuTrigger({
  isOpen,
  onClick,
}: {
  isOpen: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      className="flex flex-col justify-center gap-1.5 w-8 h-8 relative"
    >
      <motion.span
        className="block w-6 h-px bg-parchment"
        animate={isOpen
          ? { rotate: 45, y: 4, width: "24px" }
          : { rotate: 0,  y: 0, width: "24px" }
        }
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "center" }}
      />
      <motion.span
        className="block h-px bg-parchment"
        animate={isOpen
          ? { rotate: -45, y: -4, width: "24px" }
          : { rotate: 0,   y: 0,  width: "16px" }
        }
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "center" }}
      />
    </button>
  )
}

// ─── MAIN NAVIGATION ───────────────────────────────────────────────────────
export default function Navigation() {
  const isScrolled  = useScrollPosition(80)
  const [menuOpen, setMenuOpen] = useState(false)

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  // Close menu on route change (escape key)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [])

  return (
    <>
      <motion.nav
        role="navigation"
        aria-label="Main navigation"
        className="fixed top-0 left-0 right-0 z-50"
        animate={{
          backgroundColor: isScrolled
            ? "rgba(13, 11, 9, 0.96)"
            : "rgba(13, 11, 9, 0)",
          backdropFilter: isScrolled ? "blur(12px)" : "blur(0px)",
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* ── NAV INNER ── */}
        <div
          className="flex items-center justify-between"
          style={{
            padding: "0 clamp(1.5rem, 4vw, 4rem)",
            height: "72px",
          }}
        >
          {/* ── LOGO — LEFT ── */}
          <Link href="/" aria-label="Signature Men's Spa — Home">
            <SignatureLogo variant="light" size="sm" />
          </Link>

          {/* ── DESKTOP LINKS — RIGHT ── */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <DesktopNavLink key={link.en} link={link} />
            ))}
          </div>

          {/* ── MOBILE TRIGGER — RIGHT ── */}
          <div className="md:hidden">
            <MenuTrigger
              isOpen={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            />
          </div>
        </div>

        {/* ── BOTTOM BORDER — only when scrolled ── */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: "rgba(160, 120, 72, 0.2)" }}
          animate={{ opacity: isScrolled ? 1 : 0 }}
          transition={{ duration: 0.6 }}
        />
      </motion.nav>

      {/* ── MOBILE MENU ── */}
      <AnimatePresence>
        {menuOpen && (
          <MobileMenu
            isOpen={menuOpen}
            onClose={() => setMenuOpen(false)}
            navLinks={navLinks}
          />
        )}
      </AnimatePresence>
    </>
  )
}
