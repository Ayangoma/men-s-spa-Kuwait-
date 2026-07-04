import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/layout/Navigation"
import FooterSection from "@/components/sections/FooterSection"

export const metadata = {
  title: "The Space",
  description: "Inside Signature Men's Spa — AlHamra Shopping Centre and AlKhiran Mall, Kuwait City.",
}

const spaces = [
  {
    image: "/images/extras/reception-entrance.jpg",
    title: "The Entrance",
    titleAr: "المدخل",
    description: "The moment you step in, the standard is set. A space that commands quiet before a word is spoken.",
  },
  {
    image: "/images/space/interior-main.jpg",
    title: "The Lounge",
    titleAr: "صالة الاستقبال",
    description: "Amber light, a living flame, and absolute stillness. Where the visit begins before the treatment does.",
  },
  {
    image: "/images/extras/treatment-room.jpg",
    title: "The Treatment Room",
    titleAr: "غرفة العلاج",
    description: "Private. Considered in every detail. Your own space from the moment the door closes.",
  },
  {
    image: "/images/rituals/ritual-03.jpg",
    title: "The Nail Suite",
    titleAr: "جناح العناية بالأظافر",
    description: "Warm light, deep chairs, and the quiet precision that defines Signature.",
  },
  {
    image: "/images/extras/locker-room.jpg",
    title: "The Locker Room",
    titleAr: "غرفة الخزائن",
    description: "Your branded robe. Your private key card. Everything prepared before you arrive.",
  },
  {
    image: "/images/extras/locker-card.jpg",
    title: "Your Key",
    titleAr: "مفتاحك الخاص",
    description: "Access is personal. Your numbered key card is the only thing between you and complete privacy.",
  },
]

export default function SpacePage() {
  return (
    <main className="bg-qarar min-h-screen">
      <Navigation />

      {/* ── HERO ── */}
      <section className="relative w-full overflow-hidden" style={{ height: "85vh", minHeight: "560px" }}>
        <Image src="/images/threshold/hero.jpg" alt="Signature Men's Spa corridor" fill className="object-cover object-center" priority quality={95} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(8,6,4,0.5) 0%, rgba(8,6,4,0.2) 40%, rgba(8,6,4,0.9) 100%)" }} />
        <div className="absolute inset-0 flex flex-col justify-end" style={{ padding: "clamp(2rem,5vw,5rem)" }}>
          <span className="font-sans uppercase text-parchment-dim mb-3" style={{ fontSize: "10px", letterSpacing: "0.22em" }}>The Space</span>
          <h1 className="font-serif text-parchment" style={{ fontSize: "clamp(2.5rem,7vw,5.5rem)", fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1 }}>
            Every room.<br />Every detail.
          </h1>
          <p className="font-sans text-parchment-dim mt-4" style={{ fontSize: "clamp(0.75rem,1.2vw,0.9rem)", letterSpacing: "0.06em", fontWeight: 300, maxWidth: "26rem" }}>
            Designed for the man who notices everything.
          </p>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section style={{ padding: "clamp(4rem,8vw,8rem) clamp(1.5rem,4vw,4rem)" }}>
        <div className="h-px mb-8" style={{ width: "3rem", background: "rgba(160,120,72,0.6)" }} />
        <p className="font-serif text-parchment" style={{ fontSize: "clamp(1.1rem,2.2vw,1.7rem)", fontWeight: 300, lineHeight: 1.6, maxWidth: "38rem", letterSpacing: "-0.005em" }}>
          Signature was built on the understanding that environment is treatment. Before a hand is laid, the space has already begun its work.
        </p>
        <p className="font-sans text-parchment-ghost mt-5" style={{ fontSize: "clamp(0.7rem,1vw,0.8rem)", fontWeight: 300, lineHeight: 1.8, direction: "rtl", maxWidth: "34rem" }}>
          بُني سيغنتشر على فهم راسخ: أن البيئة هي نفسها علاج. قبل أي لمسة، يكون المكان قد بدأ عمله.
        </p>
      </section>

      {/* ── SPACE WALKTHROUGH ── */}
      {spaces.map((space, i) => (
        <section key={space.title}>
          {/* Alternating layout */}
          <div className={`relative flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`} style={{ minHeight: "clamp(320px,45vw,580px)" }}>

            {/* Image - 60% */}
            <div className="relative overflow-hidden" style={{ flex: "0 0 60%", minHeight: "clamp(260px,35vw,480px)" }}>
              <Image src={space.image} alt={space.title} fill className="object-cover object-center" quality={90} sizes="60vw" />
              <div className="absolute inset-0" style={{ background: "rgba(8,6,4,0.1)" }} />
            </div>

            {/* Text - 40% */}
            <div
              className="flex flex-col justify-center"
              style={{
                flex: "0 0 40%",
                padding: "clamp(2.5rem,5vw,5rem) clamp(1.5rem,4vw,4rem)",
                background: "#0D0B09",
              }}
            >
              <span className="font-sans text-bronze-dim mb-3" style={{ fontSize: "10px", letterSpacing: "0.2em" }}>0{i + 1}</span>
              <h2 className="font-serif text-parchment mb-2" style={{ fontSize: "clamp(1.5rem,2.5vw,2.2rem)", fontWeight: 300, letterSpacing: "-0.01em", lineHeight: 1.1 }}>
                {space.title}
              </h2>
              <span className="font-sans text-parchment-dim mb-5" style={{ fontSize: "9px", letterSpacing: "0.1em", direction: "rtl" }}>{space.titleAr}</span>
              <div className="h-px mb-5" style={{ width: "2rem", background: "rgba(160,120,72,0.5)" }} />
              <p className="font-sans text-parchment-dim" style={{ fontSize: "clamp(0.78rem,1.1vw,0.9rem)", fontWeight: 300, lineHeight: 1.8, letterSpacing: "0.02em" }}>
                {space.description}
              </p>
            </div>
          </div>
          <div className="h-px" style={{ background: "rgba(160,120,72,0.1)" }} />
        </section>
      ))}

      {/* ── TWO LOCATIONS ── */}
      <section style={{ padding: "clamp(4rem,8vw,8rem) clamp(1.5rem,4vw,4rem)" }}>
        <span className="font-sans uppercase text-parchment-dim mb-6 block" style={{ fontSize: "10px", letterSpacing: "0.22em" }}>Find Us</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { name: "AlHamra", address: "AlHamra Shopping Centre, First Floor, Kuwait City", tel: "+965 2227 0264" },
            { name: "AlKhiran", address: "AlKhiran Mall, First Floor", tel: "+965 2220 8623" },
          ].map((loc) => (
            <div key={loc.name} className="flex flex-col gap-3 p-6" style={{ border: "1px solid rgba(160,120,72,0.15)" }}>
              <h3 className="font-serif text-parchment" style={{ fontSize: "clamp(1.3rem,2.5vw,1.8rem)", fontWeight: 300 }}>{loc.name}</h3>
              <div className="h-px" style={{ width: "2rem", background: "rgba(160,120,72,0.4)" }} />
              <p className="font-sans text-parchment-dim" style={{ fontSize: "clamp(0.78rem,1.1vw,0.875rem)", fontWeight: 300, lineHeight: 1.7 }}>{loc.address}</p>
              <a href={`tel:${loc.tel}`} className="font-sans text-parchment-dim hover:text-parchment" style={{ fontSize: "clamp(0.78rem,1.1vw,0.875rem)", fontWeight: 300, transition: "color 400ms ease" }}>{loc.tel}</a>
            </div>
          ))}
        </div>
      </section>

      {/* ── RESERVE CTA ── */}
      <section className="flex flex-col items-center text-center" style={{ padding: "clamp(4rem,8vw,7rem) clamp(1.5rem,4vw,4rem)", background: "#0D0B09", borderTop: "1px solid rgba(160,120,72,0.2)" }}>
        <h2 className="font-serif text-parchment mb-6" style={{ fontSize: "clamp(1.8rem,4vw,3rem)", fontWeight: 300, letterSpacing: "-0.015em" }}>
          Reserve Your Time
        </h2>
        <Link href="/reserve" className="inline-flex items-center px-10 py-4 border border-bronze font-sans uppercase text-parchment" style={{ fontSize: "11px", letterSpacing: "0.22em", fontWeight: 300 }}>
          Book Now
        </Link>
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
