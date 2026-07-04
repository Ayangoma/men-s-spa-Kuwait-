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

const arabicNav: Record<string, string> = {
  "Rituals":    "العلاجات",
  "Space":      "المكان",
  "Membership": "العضوية",
  "Reserve":    "احجز",
}

export default function FooterSection({ brandName, navLinks, instagramHref, legalText, copyrightYear }: FooterSectionProps) {
  return (
    <footer role="contentinfo" className="relative w-full bg-qarar">
      <div className="w-full h-px" style={{ background: "rgba(160,120,72,0.25)" }} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8" style={{ padding: "clamp(3rem,6vw,5rem) clamp(1.5rem,4vw,4rem)", paddingBottom: "clamp(2rem,4vw,3rem)" }}>

        {/* Col 1 — Logo + tagline */}
        <div className="flex flex-col gap-5">
          <SignatureLogo variant="light" size="sm" />
          <p className="font-sans text-parchment-ghost" style={{ fontSize: "11px", letterSpacing: "0.06em", fontWeight: 300, lineHeight: 1.8, maxWidth: "18rem" }}>
            A space of luxury, serenity and ultimate relaxation.
          </p>
          <p className="font-sans text-parchment-ghost" style={{ fontSize: "10px", letterSpacing: "0.06em", fontWeight: 300, lineHeight: 1.8, direction: "rtl" }}>
            مساحة من الفخامة والسكينة والاسترخاء الحقيقي
          </p>
        </div>

        {/* Col 2 — Navigation */}
        <div className="flex flex-col gap-5">
          <span className="font-sans uppercase text-parchment-dim" style={{ fontSize: "10px", letterSpacing: "0.22em", fontWeight: 300 }}>Navigate</span>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-col gap-4" style={{ listStyle: "none", padding: 0 }}>
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="group flex flex-col gap-0.5">
                    <span className="font-sans uppercase text-parchment-dim group-hover:text-parchment" style={{ fontSize: "11px", letterSpacing: "0.18em", fontWeight: 300, transition: "color 400ms ease" }}>
                      {link.label}
                    </span>
                    <span className="font-sans text-parchment-ghost" style={{ fontSize: "9px", letterSpacing: "0.1em", fontWeight: 300, direction: "rtl" }}>
                      {arabicNav[link.label] || ""}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Col 3 — Two locations + contact */}
        <div className="flex flex-col gap-6">

          {/* AlHamra */}
          <div className="flex flex-col gap-1">
            <span className="font-sans uppercase text-parchment-dim mb-1" style={{ fontSize: "10px", letterSpacing: "0.22em", fontWeight: 300 }}>AlHamra</span>
            <span className="font-sans text-parchment-ghost" style={{ fontSize: "11px", letterSpacing: "0.06em", fontWeight: 300, lineHeight: 1.7 }}>AlHamra Shopping Centre, First Floor</span>
            <a href="tel:+96522270264" className="font-sans text-parchment-ghost hover:text-parchment-dim" style={{ fontSize: "11px", letterSpacing: "0.06em", fontWeight: 300, transition: "color 400ms ease" }}>
              +965 2227 0264
            </a>
          </div>

          {/* AlKhiran */}
          <div className="flex flex-col gap-1">
            <span className="font-sans uppercase text-parchment-dim mb-1" style={{ fontSize: "10px", letterSpacing: "0.22em", fontWeight: 300 }}>AlKhiran</span>
            <span className="font-sans text-parchment-ghost" style={{ fontSize: "11px", letterSpacing: "0.06em", fontWeight: 300, lineHeight: 1.7 }}>AlKhiran Mall, First Floor</span>
            <a href="tel:+96522208623" className="font-sans text-parchment-ghost hover:text-parchment-dim" style={{ fontSize: "11px", letterSpacing: "0.06em", fontWeight: 300, transition: "color 400ms ease" }}>
              +965 2220 8623
            </a>
          </div>

          {/* Hours */}
          <div className="flex flex-col gap-1">
            <span className="font-sans uppercase text-parchment-dim mb-1" style={{ fontSize: "10px", letterSpacing: "0.22em", fontWeight: 300 }}>Hours</span>
            <span className="font-sans text-parchment-ghost" style={{ fontSize: "11px", letterSpacing: "0.06em", fontWeight: 300, lineHeight: 1.8 }}>Sat – Thu &nbsp;11:00 AM – 12:00 AM</span>
            <span className="font-sans text-parchment-ghost" style={{ fontSize: "11px", letterSpacing: "0.06em", fontWeight: 300 }}>Friday &nbsp;1:00 PM – 12:00 AM</span>
          </div>

          {/* Social */}
          {instagramHref && (
            <a href={instagramHref} target="_blank" rel="noopener noreferrer" className="font-sans text-parchment-ghost hover:text-parchment-dim" style={{ fontSize: "11px", letterSpacing: "0.08em", fontWeight: 300, transition: "color 400ms ease" }}>
              @signaturespakw
            </a>
          )}
        </div>

      </div>

      <div className="h-px" style={{ background: "rgba(160,120,72,0.12)", margin: "0 clamp(1.5rem,4vw,4rem)" }} />

      <div className="flex flex-col md:flex-row items-center justify-between gap-2" style={{ padding: "clamp(1rem,2vw,1.5rem) clamp(1.5rem,4vw,4rem)" }}>
        <span className="font-sans text-parchment-ghost" style={{ fontSize: "10px", letterSpacing: "0.12em", fontWeight: 300 }}>{legalText}</span>
        <span className="font-sans text-parchment-ghost" style={{ fontSize: "10px", letterSpacing: "0.12em", fontWeight: 300 }}>{copyrightYear} · Signature Men&apos;s Spa · Kuwait</span>
      </div>
    </footer>
  )
}
