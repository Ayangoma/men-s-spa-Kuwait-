import Image from "next/image"
import Navigation from "@/components/layout/Navigation"
import FooterSection from "@/components/sections/FooterSection"

export const metadata = {
  title: "Reserve",
  description: "Reserve your time at Signature Men's Spa — AlHamra and AlKhiran, Kuwait.",
}

const treatments = [
  "Sport Recovery Massage",
  "Swedish Massage",
  "Deep Tissue Massage",
  "Hot Stone Treatment",
  "Cupping Treatment",
  "Deep Cleansing Facial",
  "Signature Facial",
  "Infrared Sauna",
  "Jacuzzi",
  "Signature Body Scrub",
  "Head Water Therapy",
  "Manicure",
  "Pedicure",
  "Mani & Pedi",
  "VIP Room Experience",
  "Signature Package",
]

export default function ReservePage() {
  return (
    <main className="bg-qarar min-h-screen">
      <Navigation />

      {/* ── HERO ── */}
      <section className="relative w-full overflow-hidden" style={{ height: "65vh", minHeight: "440px" }}>
        <Image src="/images/extras/home-service.jpg" alt="Signature home service" fill className="object-cover object-center" priority quality={93} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(8,6,4,0.5) 0%, rgba(8,6,4,0.2) 40%, rgba(8,6,4,0.92) 100%)" }} />
        <div className="absolute inset-0 flex flex-col justify-end" style={{ padding: "clamp(2rem,5vw,5rem)" }}>
          <span className="font-sans uppercase text-parchment-dim mb-3" style={{ fontSize: "10px", letterSpacing: "0.22em" }}>Reserve</span>
          <h1 className="font-serif text-parchment" style={{ fontSize: "clamp(2.5rem,7vw,5rem)", fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1 }}>
            We will be<br />expecting you.
          </h1>
          <span className="font-sans text-parchment-dim mt-3" style={{ fontSize: "9px", letterSpacing: "0.12em", direction: "rtl" }}>سنكون بانتظارك</span>
        </div>
      </section>

      {/* ── CONTACT OPTIONS ── */}
      <section style={{ padding: "clamp(4rem,8vw,8rem) clamp(1.5rem,4vw,4rem)" }}>
        <div className="h-px mb-8" style={{ width: "3rem", background: "rgba(160,120,72,0.6)" }} />
        <p className="font-sans text-parchment-dim mb-10" style={{ fontSize: "clamp(0.8rem,1.2vw,0.95rem)", fontWeight: 300, lineHeight: 1.8, maxWidth: "32rem" }}>
          To reserve your time, contact us directly by phone or WhatsApp. Our team is available during opening hours to confirm your booking and answer any questions.
        </p>

        {/* Two locations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {[
            { name: "AlHamra", address: "AlHamra Shopping Centre, First Floor", tel: "+965 2227 0264", whatsapp: "96522270264" },
            { name: "AlKhiran", address: "AlKhiran Mall, First Floor", tel: "+965 2220 8623", whatsapp: "96522208623" },
          ].map((loc) => (
            <div key={loc.name} className="flex flex-col gap-4 p-6" style={{ border: "1px solid rgba(160,120,72,0.18)" }}>
              <h3 className="font-serif text-parchment" style={{ fontSize: "clamp(1.3rem,2.5vw,1.8rem)", fontWeight: 300 }}>{loc.name}</h3>
              <div className="h-px" style={{ width: "2rem", background: "rgba(160,120,72,0.4)" }} />
              <p className="font-sans text-parchment-dim" style={{ fontSize: "clamp(0.78rem,1.1vw,0.875rem)", fontWeight: 300, lineHeight: 1.7 }}>{loc.address}</p>

              <div className="flex flex-col gap-3 mt-2">
                <a href={`tel:${loc.tel}`} className="inline-flex items-center gap-3 font-sans text-parchment-dim hover:text-parchment" style={{ fontSize: "11px", letterSpacing: "0.14em", fontWeight: 300, transition: "color 400ms ease" }}>
                  <span className="uppercase" style={{ letterSpacing: "0.18em", fontSize: "9px" }}>Call</span>
                  {loc.tel}
                </a>
                <a href={`https://wa.me/${loc.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 font-sans text-parchment-dim hover:text-parchment" style={{ fontSize: "11px", letterSpacing: "0.14em", fontWeight: 300, transition: "color 400ms ease" }}>
                  <span className="uppercase" style={{ letterSpacing: "0.18em", fontSize: "9px" }}>WhatsApp</span>
                  {loc.tel}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Hours */}
        <div className="flex flex-col gap-2">
          <span className="font-sans uppercase text-parchment-dim mb-2" style={{ fontSize: "10px", letterSpacing: "0.22em" }}>Opening Hours</span>
          <span className="font-sans text-parchment-dim" style={{ fontSize: "clamp(0.78rem,1.1vw,0.9rem)", fontWeight: 300, letterSpacing: "0.06em" }}>Saturday – Thursday &nbsp; 11:00 AM – 12:00 AM</span>
          <span className="font-sans text-parchment-dim" style={{ fontSize: "clamp(0.78rem,1.1vw,0.9rem)", fontWeight: 300, letterSpacing: "0.06em" }}>Friday &nbsp; 1:00 PM – 12:00 AM</span>
        </div>
      </section>

      {/* ── TREATMENT REFERENCE ── */}
      <section style={{ padding: "0 clamp(1.5rem,4vw,4rem) clamp(4rem,8vw,8rem)" }}>
        <div className="h-px mb-8" style={{ background: "rgba(160,120,72,0.15)" }} />
        <span className="font-sans uppercase text-parchment-dim mb-6 block" style={{ fontSize: "10px", letterSpacing: "0.22em" }}>Available Treatments</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
          {treatments.map((t) => (
            <div key={t} className="flex items-center gap-3 py-3" style={{ borderBottom: "1px solid rgba(160,120,72,0.08)" }}>
              <span className="h-px flex-shrink-0" style={{ width: "1.5rem", background: "rgba(160,120,72,0.4)" }} />
              <span className="font-sans text-parchment-dim" style={{ fontSize: "clamp(0.78rem,1.1vw,0.875rem)", fontWeight: 300, letterSpacing: "0.02em" }}>{t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOME SERVICE SECTION ── */}
      <section className="relative w-full overflow-hidden" style={{ minHeight: "clamp(320px,45vw,520px)" }}>
        <Image src="/images/extras/service-tray.jpg" alt="Signature home service" fill className="object-cover object-center" quality={90} sizes="100vw" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(8,6,4,0.92) 0%, rgba(8,6,4,0.5) 60%, rgba(8,6,4,0.2) 100%)" }} />
        <div className="relative z-10 flex flex-col justify-center" style={{ minHeight: "clamp(320px,45vw,520px)", padding: "clamp(2rem,5vw,5rem)" }}>
          <span className="font-sans uppercase text-parchment-dim mb-4" style={{ fontSize: "10px", letterSpacing: "0.22em" }}>Home Service</span>
          <h2 className="font-serif text-parchment mb-4" style={{ fontSize: "clamp(1.8rem,3.5vw,3rem)", fontWeight: 300, letterSpacing: "-0.015em", lineHeight: 1.1, maxWidth: "22rem" }}>
            Signature comes to you.
          </h2>
          <p className="font-sans text-parchment-dim mb-6" style={{ fontSize: "clamp(0.78rem,1.1vw,0.9rem)", fontWeight: 300, lineHeight: 1.8, maxWidth: "24rem" }}>
            The same standard. Your space. Available on request — speak to the team at either location to arrange.
          </p>
          <span className="font-sans text-parchment-dim" style={{ fontSize: "9px", letterSpacing: "0.12em", direction: "rtl" }}>الخدمة المنزلية متاحة عند الطلب</span>
        </div>
      </section>

      {/* ── CONFIRMATION NOTE ── */}
      <section className="flex flex-col items-center text-center" style={{ padding: "clamp(4rem,8vw,7rem) clamp(1.5rem,4vw,4rem)", background: "#0D0B09", borderTop: "1px solid rgba(160,120,72,0.2)" }}>
        <div className="h-px mb-6" style={{ width: "2.5rem", background: "rgba(160,120,72,0.4)" }} />
        <p className="font-serif text-parchment mb-3" style={{ fontSize: "clamp(1.5rem,3.5vw,2.5rem)", fontWeight: 300, letterSpacing: "-0.01em" }}>
          We will be expecting you.
        </p>
        <span className="font-sans text-parchment-dim" style={{ fontSize: "9px", letterSpacing: "0.12em", direction: "rtl" }}>سنكون بانتظارك</span>
      </section>

      <FooterSection
        brandName="Signature Men's Spa"
        navLinks={[
          { label: "Rituals", href: "/rituals" },
          { label: "Space", href: "/space" },
          { label: "Membership", href: "/membership" },
          { label: "Reserve", href: "/reserve" },
        ]}
        locationLine="AlHamra Shopping Centre · AlKhiran Mall"
        instagramHref="https://www.instagram.com/signaturespakw"
        legalText="© Signature Men's Spa. All rights reserved."
        copyrightYear={2026}
      />
    </main>
  )
}
