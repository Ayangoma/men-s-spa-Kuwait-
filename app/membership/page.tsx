import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/layout/Navigation"
import FooterSection from "@/components/sections/FooterSection"

export const metadata = {
  title: "Membership",
  description: "The Signature Loyalty Program — exclusive access for the man who returns.",
}

export default function MembershipPage() {
  return (
    <main className="bg-qarar min-h-screen">
      <Navigation />

      {/* ── HERO ── */}
      <section className="relative w-full overflow-hidden" style={{ height: "80vh", minHeight: "520px" }}>
        <Image src="/images/extras/locker-card.jpg" alt="Signature membership" fill className="object-cover object-center" priority quality={93} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(8,6,4,0.4) 0%, rgba(8,6,4,0.2) 40%, rgba(8,6,4,0.92) 100%)" }} />
        <div className="absolute inset-0 flex flex-col justify-end" style={{ padding: "clamp(2rem,5vw,5rem)" }}>
          <span className="font-sans uppercase text-parchment-dim mb-3" style={{ fontSize: "10px", letterSpacing: "0.22em" }}>Membership</span>
          <h1 className="font-serif text-parchment" style={{ fontSize: "clamp(2.5rem,7vw,5rem)", fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1 }}>
            The Loyalty<br />Program
          </h1>
          <span className="font-sans text-parchment-dim mt-3" style={{ fontSize: "9px", letterSpacing: "0.12em", direction: "rtl" }}>برنامج الولاء</span>
        </div>
      </section>

      {/* ── STATEMENT ── */}
      <section style={{ padding: "clamp(4rem,8vw,8rem) clamp(1.5rem,4vw,4rem)" }}>
        <div className="h-px mb-8" style={{ width: "3rem", background: "rgba(160,120,72,0.6)" }} />
        <p className="font-serif text-parchment" style={{ fontSize: "clamp(1.1rem,2.2vw,1.7rem)", fontWeight: 300, lineHeight: 1.6, maxWidth: "38rem", letterSpacing: "-0.005em" }}>
          Designed for the man who understands the value of consistency. The Loyalty Program is not a reward system — it is recognition.
        </p>
        <p className="font-sans text-parchment-ghost mt-5" style={{ fontSize: "clamp(0.7rem,1vw,0.8rem)", fontWeight: 300, lineHeight: 1.8, direction: "rtl", maxWidth: "34rem" }}>
          مصمَّم للرجل الذي يُدرك قيمة الاستمرارية. برنامج الولاء ليس نظام مكافآت — بل هو اعتراف.
        </p>
      </section>

      {/* ── TWO IMAGES SIDE BY SIDE ── */}
      <section className="grid grid-cols-2 gap-1" style={{ padding: "0 clamp(1.5rem,4vw,4rem)" }}>
        <div className="relative overflow-hidden" style={{ height: "clamp(200px,30vw,400px)" }}>
          <Image src="/images/extras/locker-room.jpg" alt="Signature locker room" fill className="object-cover object-center" quality={88} sizes="50vw" />
          <div className="absolute inset-0" style={{ background: "rgba(8,6,4,0.15)" }} />
        </div>
        <div className="relative overflow-hidden" style={{ height: "clamp(200px,30vw,400px)" }}>
          <Image src="/images/membership/accent-detail.jpg" alt="Signature membership detail" fill className="object-cover object-center" quality={88} sizes="50vw" />
          <div className="absolute inset-0" style={{ background: "rgba(8,6,4,0.15)" }} />
        </div>
      </section>

      {/* ── WHAT'S INCLUDED ── */}
      <section style={{ padding: "clamp(4rem,8vw,7rem) clamp(1.5rem,4vw,4rem)" }}>
        <span className="font-sans uppercase text-parchment-dim mb-8 block" style={{ fontSize: "10px", letterSpacing: "0.22em" }}>What It Includes</span>
        <div className="flex flex-col">
          {[
            { en: "Priority booking across all treatment rooms", ar: "حجز أولوي في جميع غرف العلاج" },
            { en: "Member rates on all services", ar: "أسعار خاصة بالأعضاء على جميع الخدمات" },
            { en: "Home service priority scheduling", ar: "أولوية في جدولة الخدمة المنزلية" },
            { en: "Complimentary session milestones", ar: "جلسات مجانية عند بلوغ مراحل معينة" },
            { en: "Exclusive access to member-only offers", ar: "وصول حصري لعروض الأعضاء فقط" },
          ].map((item, i) => (
            <div key={item.en} className="flex items-start gap-4 py-5" style={{ borderBottom: "1px solid rgba(160,120,72,0.12)" }}>
              <span className="font-sans text-bronze-dim flex-shrink-0" style={{ fontSize: "10px", letterSpacing: "0.15em", marginTop: "3px" }}>0{i + 1}</span>
              <div className="flex flex-col gap-1">
                <span className="font-serif text-parchment" style={{ fontSize: "clamp(0.95rem,1.5vw,1.15rem)", fontWeight: 300 }}>{item.en}</span>
                <span className="font-sans text-parchment-ghost" style={{ fontSize: "9px", letterSpacing: "0.08em", direction: "rtl" }}>{item.ar}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FULL BLEED IMAGE ── */}
      <section className="relative w-full overflow-hidden" style={{ height: "clamp(280px,40vw,500px)" }}>
        <Image src="/images/extras/service-tray.jpg" alt="Signature service" fill className="object-cover object-center" quality={90} sizes="100vw" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(8,6,4,0.1) 0%, rgba(8,6,4,0.6) 100%)" }} />
        <div className="absolute inset-0 flex flex-col justify-end" style={{ padding: "clamp(1.5rem,4vw,4rem)" }}>
          <p className="font-serif text-parchment" style={{ fontSize: "clamp(1rem,2vw,1.5rem)", fontWeight: 300, fontStyle: "italic", maxWidth: "28rem" }}>
            "Every visit, you are already expected."
          </p>
        </div>
      </section>

      {/* ── HOW TO JOIN ── */}
      <section style={{ padding: "clamp(4rem,8vw,7rem) clamp(1.5rem,4vw,4rem)" }}>
        <span className="font-sans uppercase text-parchment-dim mb-6 block" style={{ fontSize: "10px", letterSpacing: "0.22em" }}>How to Join</span>
        <p className="font-sans text-parchment-dim mb-8" style={{ fontSize: "clamp(0.8rem,1.2vw,0.95rem)", fontWeight: 300, lineHeight: 1.8, maxWidth: "32rem" }}>
          The Loyalty Program is available to all Signature clients. Speak to the front desk at either location to enrol. Full program details and tier information are available in person.
        </p>
        <div className="flex flex-col gap-4">
          {[
            { loc: "AlHamra Shopping Centre", tel: "+965 2227 0264" },
            { loc: "AlKhiran Mall", tel: "+965 2220 8623" },
          ].map((l) => (
            <div key={l.loc} className="flex flex-col gap-1">
              <span className="font-serif text-parchment" style={{ fontSize: "clamp(0.9rem,1.5vw,1.1rem)", fontWeight: 300 }}>{l.loc}</span>
              <a href={`tel:${l.tel}`} className="font-sans text-parchment-dim hover:text-parchment" style={{ fontSize: "11px", letterSpacing: "0.08em", fontWeight: 300, transition: "color 400ms ease" }}>{l.tel}</a>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="flex flex-col items-center text-center" style={{ padding: "clamp(4rem,8vw,7rem) clamp(1.5rem,4vw,4rem)", background: "#0D0B09", borderTop: "1px solid rgba(160,120,72,0.2)" }}>
        <h2 className="font-serif text-parchment mb-6" style={{ fontSize: "clamp(1.8rem,4vw,3rem)", fontWeight: 300, letterSpacing: "-0.015em" }}>
          Begin Your First Visit
        </h2>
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
