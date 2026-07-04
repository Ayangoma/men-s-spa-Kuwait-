import Navigation        from "@/components/layout/Navigation"
import ThresholdSection  from "@/components/sections/ThresholdSection"
import StatementSection  from "@/components/sections/StatementSection"
import RitualsSection    from "@/components/sections/RitualsSection"
import SpaceSection      from "@/components/sections/SpaceSection"
import MethodSection     from "@/components/sections/MethodSection"
import MembershipSection from "@/components/sections/MembershipSection"
import ReserveSection    from "@/components/sections/ReserveSection"
import FooterSection     from "@/components/sections/FooterSection"

import { rituals }    from "@/lib/data/rituals"
import { methods }    from "@/lib/data/methods"

export default function HomePage() {
  return (
    <main>
      <Navigation />

      <ThresholdSection
        brandName="Signature"
        declaration="A space of luxury, serenity and ultimate relaxation"
        backgroundImage="/images/threshold/hero.jpg"
      />

      <StatementSection
        paragraphText="Signature Men's Spa was built on a single conviction: that the standard of care a man receives should match the standard he holds himself to. At AlHamra, Kuwait City, we have created a space where every treatment, every room, and every detail has been considered before you arrive."
        verticalImage="/images/statement/texture-detail.jpg"
        imageAlt="Signature Men's Spa interior detail"
      />

      <RitualsSection rituals={rituals} />

      <SpaceSection
        image="/images/space/interior-main.jpg"
        imageAlt="Signature Men's Spa treatment room, AlHamra Kuwait"
        locationLine="AlHamra Shopping Centre, Kuwait City"
        linkLabel="Enter the Space"
        linkHref="/space"
      />

      <MethodSection pillars={methods} />

      <MembershipSection
        heading="The Loyalty Program"
        body="Designed for the man who understands the value of consistency. Ask at the Signature front desk for full details."
        ctaLabel="Explore Membership"
        ctaHref="/membership"
        accentImage="/images/membership/accent-detail.jpg"
        accentImageAlt="Signature Men's Spa locker room"
      />

      <ReserveSection
        brandName="Signature"
        closingLine="We will be expecting you."
        ctaLabel="Reserve Your Time"
        ctaHref="/reserve"
      />

      <FooterSection
        brandName="Signature Men's Spa"
        navLinks={[
          { label: "Rituals",    href: "/rituals" },
          { label: "Space",      href: "/space" },
          { label: "Membership", href: "/membership" },
          { label: "Reserve",    href: "/reserve" },
        ]}
        locationLine="AlHamra Shopping Centre, First Floor · AlKhiran Mall, First Floor"
        instagramHref="https://www.instagram.com/signaturespakw"
        legalText="© Signature Men's Spa. All rights reserved."
        copyrightYear={new Date().getFullYear()}
      />
    </main>
  )
}
