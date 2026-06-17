import Link from "next/link"
import SignatureLogo from "@/components/ui/SignatureLogo"

interface FooterLink {
  label: string
  href:  string
}

interface FooterSectionProps {
  brandName:      string
  navLinks:       FooterLink[]
  locationLine:   string
  instagramHref?: string
  legalText:      string
  copyrightYear:  number
}

/*
  FOOTER SECTION — Section 08
  ─────────────────────────────────────────────────────────────────────────
  The brand's final word. As considered as the first.

  Design rules:
  - NO animation — static by design. It is already present
    when the visitor arrives at the bottom of the page.
  - BronzeRule top border — the only separator needed
  - Three columns:
      Left:   Signature logo (sm) + brand tagline
      Centre: Nav links in tracked uppercase grotesque
      Right:  Location, hours, Instagram, phone
  - Legal line pushed to absolute bottom — smallest readable size
  - Arabic nav labels beneath each English link
  - Consistent with the bilingual system used throughout

  Server component — no "use client" needed.
  No interactivity, no hooks, no motion.
*/

// ─── NAV ARABIC LABELS ─────────────────────────────────────────────────────
const arabicNav: Record<string, string> = {
  "Rituals":    "العلاجات",
  "Space":      "المكان",
  "Membership": "العضوية",
  "Reserve":    "احجز",
}

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────
export default function FooterSection({
  brandName,
  navLinks,
  locationLine,
  instagramHref,
  legalText,
  copyrightYear,
}: FooterSectionProps) {
  return (
    <footer
      role="contentinfo"
      className="relative w-full bg-qarar"
    >

      {/* ── TOP BRONZE RULE ── */}
      <div
        className="w-full h-px"
        style={{ background: "rgba(160, 120, 72, 0.25)" }}
        aria-hidden="true"
      />

      {/* ── MAIN FOOTER BODY ── */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8"
        style={{
          padding:    "clamp(3rem, 6vw, 5rem) clamp(1.5rem, 4vw, 4rem)",
          paddingBottom: "clamp(2rem, 4vw, 3rem)",
        }}
      >

        {/* ── COLUMN 1 — Logo + tagline ── */}
        <div className="flex flex-col gap-5">
          <SignatureLogo variant="light" size="sm" />
          <p
            className="font-sans text-parchment-ghost"
            style={{
              fontSize:      "11px",
              letterSpacing: "0.08em",
              fontWeight:    300,
              lineHeight:    1.7,
              maxWidth:      "18rem",
            }}
          >
            A space of luxury, serenity and ultimate relaxation.
            <br />
            AlHamra Shopping Centre, Kuwait City.
          </p>
          {/* Arabic tagline */}
          <p
            className="font-sans text-parchment-ghost"
            style={{
              fontSize:      "10px",
              letterSpacing: "0.06em",
              fontWeight:    300,
              lineHeight:    1.8,
              direction:     "rtl",
            }}
          >
            مساحة من الفخامة والسكينة والاسترخاء الحقيقي
          </p>
        </div>

        {/* ── COLUMN 2 — Navigation ── */}
        <div className="flex flex-col gap-6">
          <span
            className="font-sans uppercase text-parchment-dim"
            style={{ fontSize: "10px", letterSpacing: "0.22em", fontWeight: 300 }}
          >
            Navigate
          </span>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-col gap-4" style={{ listStyle: "none", padding: 0 }}>
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group flex flex-col gap-0.5"
                  >
                    <span
                      className="font-sans uppercase text-parchment-dim group-hover:text-parchment"
                      style={{
                        fontSize:      "11px",
                        letterSpacing: "0.18em",
                        fontWeight:    300,
                        transition:    "color 400ms ease",
                      }}
                    >
                      {link.label}
                    </span>
                    <span
                      className="font-sans text-parchment-ghost"
                      style={{
                        fontSize:      "9px",
                        letterSpacing: "0.1em",
                        fontWeight:    300,
                        direction:     "rtl",
                      }}
                    >
                      {arabicNav[link.label] || ""}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* ── COLUMN 3 — Contact + Hours + Social ── */}
        <div className="flex flex-col gap-6">

          {/* Location */}
          <div className="flex flex-col gap-1">
            <span
              className="font-sans uppercase text-parchment-dim mb-2"
              style={{ fontSize: "10px", letterSpacing: "0.22em", fontWeight: 300 }}
            >
              Location
            </span>
            <a
              href="https://maps.google.com/maps/place//data=!4m2!3m1!1s0x3fcf8596ed7f6e11:0xec3d2d3a9c431b4b"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-parchment-ghost hover:text-parchment-dim"
              style={{
                fontSize:      "11px",
                letterSpacing: "0.06em",
                fontWeight:    300,
                lineHeight:    1.7,
                transition:    "color 400ms ease",
              }}
            >
              {locationLine}
            </a>
          </div>

          {/* Hours */}
          <div className="flex flex-col gap-1">
            <span
              className="font-sans uppercase text-parchment-dim mb-2"
              style={{ fontSize: "10px", letterSpacing: "0.22em", fontWeight: 300 }}
            >
              Hours
            </span>
            <span
              className="font-sans text-parchment-ghost"
              style={{ fontSize: "11px", letterSpacing: "0.06em", fontWeight: 300, lineHeight: 1.8 }}
            >
              Sat – Thu &nbsp;11:00 AM – 12:00 AM
            </span>
            <span
              className="font-sans text-parchment-ghost"
              style={{ fontSize: "11px", letterSpacing: "0.06em", fontWeight: 300 }}
            >
              Friday &nbsp;1:00 PM – 12:00 AM
            </span>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-2">
            <span
              className="font-sans uppercase text-parchment-dim mb-1"
              style={{ fontSize: "10px", letterSpacing: "0.22em", fontWeight: 300 }}
            >
              Contact
            </span>
            <a
              href="tel:+96522270264"
              className="font-sans text-parchment-ghost hover:text-parchment-dim"
              style={{
                fontSize:      "11px",
                letterSpacing: "0.08em",
                fontWeight:    300,
                transition:    "color 400ms ease",
              }}
            >
              +965 2227 0264
            </a>
            <a
              href="https://wa.me/96522270264"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-parchment-ghost hover:text-parchment-dim"
              style={{
                fontSize:      "11px",
                letterSpacing: "0.08em",
                fontWeight:    300,
                transition:    "color 400ms ease",
              }}
            >
              WhatsApp
            </a>
            {instagramHref && (
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-parchment-ghost hover:text-parchment-dim"
                style={{
                  fontSize:      "11px",
                  letterSpacing: "0.08em",
                  fontWeight:    300,
                  transition:    "color 400ms ease",
                }}
              >
                @signaturespakw
              </a>
            )}
          </div>

        </div>

      </div>

      {/* ── BOTTOM RULE ── */}
      <div
        className="mx-auto"
        style={{
          height:     "1px",
          background: "rgba(160, 120, 72, 0.12)",
          margin:     "0 clamp(1.5rem, 4vw, 4rem)",
        }}
        aria-hidden="true"
      />

      {/* ── LEGAL LINE ── */}
      <div
        className="flex flex-col md:flex-row items-center justify-between gap-2"
        style={{
          padding:       "clamp(1rem, 2vw, 1.5rem) clamp(1.5rem, 4vw, 4rem)",
        }}
      >
        <span
          className="font-sans text-parchment-ghost"
          style={{ fontSize: "10px", letterSpacing: "0.12em", fontWeight: 300 }}
        >
          {legalText}
        </span>
        <span
          className="font-sans text-parchment-ghost"
          style={{ fontSize: "10px", letterSpacing: "0.12em", fontWeight: 300 }}
        >
          {copyrightYear} · Signature Men&apos;s Spa · Kuwait City
        </span>
      </div>

    </footer>
  )
}
