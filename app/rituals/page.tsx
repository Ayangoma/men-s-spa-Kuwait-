import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/layout/Navigation"
import FooterSection from "@/components/sections/FooterSection"

export const metadata = {
  title: "Rituals",
  description: "Signature Men's Spa treatments — massage, facial care, nail care, VIP room and more. AlHamra and AlKhiran, Kuwait.",
}

// ─── TREATMENT CATEGORIES ──────────────────────────────────────────────────
const categories = [
  {
    id: "signature-treatments",
    name: "The Signature Treatments",
    nameAr: "العلاجات المميزة",
    description: "Precision bodywork performed by specialists trained in a single discipline. Each session is calibrated to the man — not the hour.",
    image: "/images/extras/massage-hands.jpg",
    imageSecondary: "/images/rituals/ritual-01.jpg",
    treatments: [
      { name: "Sport Recovery Massage", nameAr: "المساج الرياضي", min60: 27, min90: 37, min120: 47 },
      { name: "Swedish Massage",         nameAr: "المساج السويدي", min60: 27, min90: 37, min120: 47 },
      { name: "Deep Tissue Massage",     nameAr: "مساج الأنسجة العميقة", min60: 27, min90: 37, min120: 47 },
      { name: "Hot Stone Treatment",     nameAr: "علاج الأحجار الساخنة", min60: 29, min90: 39, min120: 49 },
      { name: "Cupping Treatment",       nameAr: "علاج كاسات الهواء المميز", min60: 32, min90: 42, min120: 52 },
    ],
    durations: ["60 Min", "90 Min", "120 Min"],
  },
  {
    id: "facial-care",
    name: "The Facial Care",
    nameAr: "العناية بالبشرة",
    description: "Clinical precision meets ritual attention. Skin that reflects the standard you hold yourself to.",
    image: "/images/extras/facial-steam.jpg",
    imageSecondary: "/images/rituals/ritual-02.jpg",
    treatments: [
      { name: "Deep Cleansing", nameAr: "التنظيف العميق للبشرة", min30: 20, min60: 33 },
      { name: "Signature Facial", nameAr: "علاج البشرة المميز", min90: 40 },
    ],
    durations: ["30 Min", "60 Min", "90 Min"],
  },
  {
    id: "self-care",
    name: "The Self Care",
    nameAr: "العناية الفريدة",
    description: "Infrared sauna, Jacuzzi, body scrub, head water therapy. Each element designed to follow naturally from the last.",
    image: "/images/rituals/ritual-03.jpg",
    imageSecondary: "/images/extras/massage-oils.jpg",
    treatments: [
      { name: "Infrared Sauna",       nameAr: "ساونا بالأشعة تحت الحمراء", min20: 10 },
      { name: "Jacuzzi",              nameAr: "جاكوزي", price: 7 },
      { name: "Signature Body Scrub", nameAr: "تقشير الجسم المميز", min30: 17 },
      { name: "Head Water Therapy",   nameAr: "العلاج بالماء للرأس والشعر", min60: 27 },
    ],
    durations: ["20 Min", "30 Min", "60 Min"],
  },
  {
    id: "nail-care",
    name: "The Nail Care",
    nameAr: "العناية بالأظافر",
    description: "The details that complete the man. Handled with the same precision as every other ritual at Signature.",
    image: "/images/rituals/ritual-03.jpg",
    imageSecondary: "/images/extras/service-tray.jpg",
    treatments: [
      { name: "Manicure",     nameAr: "مانيكير اليدين", min30: 10 },
      { name: "Pedicure",     nameAr: "باديكير القدمين", min30: 10 },
      { name: "Mani & Pedi",  nameAr: "مانيكير وباديكير", min60: 17 },
      { name: "Pedicure Spa", nameAr: "سبا باديكير القدمين", min60: 17 },
    ],
    durations: ["30 Min", "60 Min"],
  },
  {
    id: "vip-room",
    name: "The VIP Room",
    nameAr: "الغرفة الملكية",
    description: "A private world. Complete in every detail. The full Signature experience in a single session.",
    image: "/images/rituals/ritual-04.jpg",
    imageSecondary: "/images/extras/treatment-room.jpg",
    treatments: [
      { name: "60 Min Massage + Infrared Sauna + Jacuzzi + Manicure & Pedicure", nameAr: "جلسة مساج + ساونا + جاكوزي + مانيكير وباديكير", min150: 65 },
      { name: "60 Min Massage + Infrared Sauna + Jacuzzi + Manicure & Pedicure Spa", nameAr: "جلسة مساج + ساونا + جاكوزي + سبا باديكير القدمين", min180: 75 },
    ],
    durations: ["150 Min", "180 Min"],
  },
]

const packages = [
  { name: "Hand & Foot Care", nameAr: "العناية باليدين والقدمين", desc: "Manicure & Pedicure Spa", price: 25 },
  { name: "Revive Harmony", nameAr: "الانسجام المنعش", desc: "60 Min Massage + Signature Body Scrub", price: 40 },
  { name: "Gentlemen Essential", nameAr: "الأساسي للرجل", desc: "60 Min Massage + Mani & Pedi", price: 42 },
  { name: "The Imperial Signature", nameAr: "التجربة الإمبراطورية", desc: "60 Min Massage + Body Scrub + Mani & Pedi Spa + Signature Facial", price: 100 },
  { name: "The Imperial Signature Plus", nameAr: "التجربة الإمبراطورية المميزة", desc: "60 Min Massage + Body Scrub + Mani & Pedi Spa + Signature Facial + Infrared Sauna + Jacuzzi", price: 115 },
]

const booster = [
  { name: "Back, Neck & Shoulder Massage", nameAr: "مساج الظهر والعنق والكتف", min30: 17 },
  { name: "Head & Neck Massage", nameAr: "مساج الرأس والرقبة", min30: 17 },
  { name: "Foot Reflexology", nameAr: "مساج القدمين المميز", min30: 17 },
]

export default function RitualsPage() {
  return (
    <main className="bg-qarar min-h-screen">
      <Navigation />

      {/* ── HERO ── */}
      <section className="relative w-full overflow-hidden" style={{ height: "70vh", minHeight: "480px" }}>
        <Image src="/images/extras/massage-hands.jpg" alt="Signature massage therapy" fill className="object-cover object-center" priority quality={92} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(8,6,4,0.5) 0%, rgba(8,6,4,0.3) 40%, rgba(8,6,4,0.85) 100%)" }} />
        <div className="absolute inset-0 flex flex-col justify-end" style={{ padding: "clamp(2rem,5vw,5rem)" }}>
          <span className="font-sans uppercase text-parchment-dim mb-3" style={{ fontSize: "10px", letterSpacing: "0.22em" }}>The Rituals</span>
          <h1 className="font-serif text-parchment" style={{ fontSize: "clamp(2.5rem,7vw,5rem)", fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1 }}>
            Every treatment.<br />Every detail.
          </h1>
          <p className="font-sans text-parchment-dim mt-4" style={{ fontSize: "clamp(0.75rem,1.2vw,0.9rem)", letterSpacing: "0.06em", fontWeight: 300, maxWidth: "28rem" }}>
            Performed by specialists. Designed around you.
          </p>
        </div>
      </section>

      {/* ── TREATMENT CATEGORIES ── */}
      {categories.map((cat, catIndex) => (
        <section key={cat.id} id={cat.id} className="relative w-full" style={{ padding: "clamp(4rem,8vw,8rem) 0" }}>

          {/* Full bleed image behind each category */}
          <div className="relative w-full mb-0 overflow-hidden" style={{ height: "clamp(280px,40vw,520px)" }}>
            <Image src={cat.image} alt={cat.name} fill className="object-cover object-center" quality={90} sizes="100vw" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(8,6,4,0.2) 0%, rgba(8,6,4,0.75) 100%)" }} />
            {/* Category name over image */}
            <div className="absolute inset-0 flex flex-col justify-end" style={{ padding: "clamp(1.5rem,4vw,4rem)" }}>
              <span className="font-sans text-bronze-dim mb-2" style={{ fontSize: "10px", letterSpacing: "0.2em" }}>0{catIndex + 1}</span>
              <h2 className="font-serif text-parchment" style={{ fontSize: "clamp(1.8rem,4vw,3.2rem)", fontWeight: 300, letterSpacing: "-0.015em", lineHeight: 1 }}>
                {cat.name}
              </h2>
              <span className="font-sans text-parchment-dim mt-1" style={{ fontSize: "9px", letterSpacing: "0.1em", direction: "rtl" }}>{cat.nameAr}</span>
            </div>
          </div>

          {/* Treatment details */}
          <div style={{ padding: "clamp(2rem,4vw,4rem) clamp(1.5rem,4vw,4rem)" }}>
            <p className="font-sans text-parchment-dim mb-8" style={{ fontSize: "clamp(0.8rem,1.2vw,0.95rem)", fontWeight: 300, lineHeight: 1.8, maxWidth: "36rem", letterSpacing: "0.02em" }}>
              {cat.description}
            </p>

            {/* Treatment list */}
            <div className="flex flex-col" style={{ gap: "0" }}>
              {/* Header */}
              <div className="flex justify-between items-center pb-3 mb-2" style={{ borderBottom: "1px solid rgba(160,120,72,0.2)" }}>
                <span className="font-sans uppercase text-parchment-dim" style={{ fontSize: "9px", letterSpacing: "0.2em" }}>Treatment</span>
                <div className="flex gap-6">
                  {cat.durations.map(d => (
                    <span key={d} className="font-sans uppercase text-parchment-dim" style={{ fontSize: "9px", letterSpacing: "0.15em" }}>{d}</span>
                  ))}
                </div>
              </div>

              {cat.treatments.map((t, i) => (
                <div key={t.name} className="flex justify-between items-center py-4" style={{ borderBottom: "1px solid rgba(160,120,72,0.1)" }}>
                  <div className="flex flex-col gap-1">
                    <span className="font-serif text-parchment" style={{ fontSize: "clamp(0.95rem,1.5vw,1.15rem)", fontWeight: 300 }}>{t.name}</span>
                    <span className="font-sans text-parchment-ghost" style={{ fontSize: "9px", letterSpacing: "0.08em", direction: "rtl" }}>{t.nameAr}</span>
                  </div>
                  <div className="flex gap-6 flex-shrink-0 ml-4">
                    {(t as any).min20 && <span className="font-sans text-parchment-dim" style={{ fontSize: "clamp(0.8rem,1.2vw,0.9rem)", letterSpacing: "0.05em" }}>{(t as any).min20} KD</span>}
                    {(t as any).min30 && <span className="font-sans text-parchment-dim" style={{ fontSize: "clamp(0.8rem,1.2vw,0.9rem)", letterSpacing: "0.05em" }}>{(t as any).min30} KD</span>}
                    {(t as any).price && <span className="font-sans text-parchment-dim" style={{ fontSize: "clamp(0.8rem,1.2vw,0.9rem)", letterSpacing: "0.05em" }}>{(t as any).price} KD</span>}
                    {(t as any).min60 && <span className="font-sans text-parchment-dim" style={{ fontSize: "clamp(0.8rem,1.2vw,0.9rem)", letterSpacing: "0.05em" }}>{(t as any).min60} KD</span>}
                    {(t as any).min90 && <span className="font-sans text-parchment-dim" style={{ fontSize: "clamp(0.8rem,1.2vw,0.9rem)", letterSpacing: "0.05em" }}>{(t as any).min90} KD</span>}
                    {(t as any).min120 && <span className="font-sans text-parchment-dim" style={{ fontSize: "clamp(0.8rem,1.2vw,0.9rem)", letterSpacing: "0.05em" }}>{(t as any).min120} KD</span>}
                    {(t as any).min150 && <span className="font-sans text-parchment-dim" style={{ fontSize: "clamp(0.8rem,1.2vw,0.9rem)", letterSpacing: "0.05em" }}>{(t as any).min150} KD</span>}
                    {(t as any).min180 && <span className="font-sans text-parchment-dim" style={{ fontSize: "clamp(0.8rem,1.2vw,0.9rem)", letterSpacing: "0.05em" }}>{(t as any).min180} KD</span>}
                  </div>
                </div>
              ))}
            </div>

            {/* Secondary image */}
            <div className="relative w-full mt-8 overflow-hidden" style={{ height: "clamp(180px,25vw,320px)" }}>
              <Image src={cat.imageSecondary} alt={cat.name} fill className="object-cover object-center" quality={85} sizes="100vw" />
              <div className="absolute inset-0" style={{ background: "rgba(8,6,4,0.15)" }} />
            </div>
          </div>

          <div className="h-px w-full" style={{ background: "rgba(160,120,72,0.15)" }} />
        </section>
      ))}

      {/* ── SIGNATURE BOOSTER ── */}
      <section style={{ padding: "clamp(3rem,6vw,6rem) clamp(1.5rem,4vw,4rem)" }}>
        <div className="relative w-full overflow-hidden mb-8" style={{ height: "clamp(200px,28vw,360px)" }}>
          <Image src="/images/extras/products-dark.jpg" alt="Signature products" fill className="object-cover object-center" quality={88} sizes="100vw" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(8,6,4,0.1) 0%, rgba(8,6,4,0.7) 100%)" }} />
          <div className="absolute inset-0 flex flex-col justify-end" style={{ padding: "clamp(1.5rem,4vw,4rem)" }}>
            <h2 className="font-serif text-parchment" style={{ fontSize: "clamp(1.6rem,3.5vw,2.8rem)", fontWeight: 300, letterSpacing: "-0.015em" }}>The Booster Sessions</h2>
            <span className="font-sans text-parchment-dim mt-1" style={{ fontSize: "9px", letterSpacing: "0.1em", direction: "rtl" }}>جلسات المساج التنشيطية</span>
          </div>
        </div>
        {booster.map((t) => (
          <div key={t.name} className="flex justify-between items-center py-4" style={{ borderBottom: "1px solid rgba(160,120,72,0.1)" }}>
            <div className="flex flex-col gap-1">
              <span className="font-serif text-parchment" style={{ fontSize: "clamp(0.95rem,1.5vw,1.1rem)", fontWeight: 300 }}>{t.name}</span>
              <span className="font-sans text-parchment-ghost" style={{ fontSize: "9px", letterSpacing: "0.08em", direction: "rtl" }}>{t.nameAr}</span>
            </div>
            <span className="font-sans text-parchment-dim flex-shrink-0 ml-4" style={{ fontSize: "clamp(0.8rem,1.2vw,0.9rem)" }}>{t.min30} KD</span>
          </div>
        ))}
      </section>

      {/* ── PACKAGES ── */}
      <section style={{ padding: "0 0 clamp(4rem,8vw,8rem) 0" }}>
        <div className="relative w-full overflow-hidden mb-8" style={{ height: "clamp(200px,28vw,360px)" }}>
          <Image src="/images/extras/shopping-bag.jpg" alt="Signature packages" fill className="object-cover object-center" quality={88} sizes="100vw" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(8,6,4,0.1) 0%, rgba(8,6,4,0.8) 100%)" }} />
          <div className="absolute inset-0 flex flex-col justify-end" style={{ padding: "clamp(1.5rem,4vw,4rem)" }}>
            <h2 className="font-serif text-parchment" style={{ fontSize: "clamp(1.6rem,3.5vw,2.8rem)", fontWeight: 300, letterSpacing: "-0.015em" }}>The Signature Packages</h2>
            <span className="font-sans text-parchment-dim mt-1" style={{ fontSize: "9px", letterSpacing: "0.1em", direction: "rtl" }}>باقات سيغنتشر سبا</span>
          </div>
        </div>
        <div style={{ padding: "0 clamp(1.5rem,4vw,4rem)" }}>
          {packages.map((pkg) => (
            <div key={pkg.name} className="flex justify-between items-start py-5" style={{ borderBottom: "1px solid rgba(160,120,72,0.1)" }}>
              <div className="flex flex-col gap-1" style={{ maxWidth: "75%" }}>
                <span className="font-serif text-parchment" style={{ fontSize: "clamp(1rem,1.8vw,1.2rem)", fontWeight: 300 }}>{pkg.name}</span>
                <span className="font-sans text-parchment-ghost" style={{ fontSize: "9px", letterSpacing: "0.08em", direction: "rtl" }}>{pkg.nameAr}</span>
                <span className="font-sans text-parchment-dim mt-1" style={{ fontSize: "clamp(0.72rem,1vw,0.8rem)", letterSpacing: "0.04em", fontWeight: 300, lineHeight: 1.6 }}>{pkg.desc}</span>
              </div>
              <span className="font-serif text-parchment flex-shrink-0 ml-4" style={{ fontSize: "clamp(1rem,1.8vw,1.3rem)", fontWeight: 300 }}>{pkg.price} KD</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── RESERVE CTA ── */}
      <section className="flex flex-col items-center text-center" style={{ padding: "clamp(4rem,8vw,7rem) clamp(1.5rem,4vw,4rem)", background: "#0D0B09", borderTop: "1px solid rgba(160,120,72,0.2)" }}>
        <span className="font-sans uppercase text-parchment-dim mb-4" style={{ fontSize: "10px", letterSpacing: "0.22em" }}>Ready?</span>
        <h2 className="font-serif text-parchment mb-6" style={{ fontSize: "clamp(1.8rem,4vw,3rem)", fontWeight: 300, letterSpacing: "-0.015em" }}>Reserve Your Ritual</h2>
        <Link href="/reserve" className="inline-flex items-center px-10 py-4 border border-bronze font-sans uppercase text-parchment" style={{ fontSize: "11px", letterSpacing: "0.22em", fontWeight: 300 }}>
          Reserve Now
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
