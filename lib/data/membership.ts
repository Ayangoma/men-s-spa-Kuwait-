/*
  MEMBERSHIP DATA — SIGNATURE MEN'S SPA
  ─────────────────────────────────────────────────────────────────────────
  Signature runs a Loyalty Program — ask at front desk.
  Homepage MembershipSection uses simpler props from app/page.tsx.
  This file is used on the /membership page.
*/

export interface MembershipTier {
  id:        string
  name:      string
  tagline:   string
  includes:  string[]
  ctaLabel:  string
  ctaHref:   string
  note?:     string
}

export const membership: MembershipTier[] = [
  {
    id:      "loyalty",
    name:    "Loyalty Program",
    tagline: "For the man who returns",
    includes: [
      "Priority booking across all treatment rooms",
      "Access to member rates on all services",
      "Complimentary session milestones",
      "Home service priority scheduling",
    ],
    ctaLabel: "Enquire at Reception",
    ctaHref:  "/reserve",
    note:     "Full details available at the Signature front desk. AlHamra Shopping Centre, First Floor.",
  },
]

/*
  CONTACT & LOCATION
  ─────────────────────────────────────────────────────────────────────────
  Used across Footer, Reserve page, and Contact details.
*/
export const spaDetails = {
  name:      "Signature Men's Spa",
  address:   "AlHamra Shopping Centre, First Floor, Kuwait City",
  telephone: "+965 2227 0264",
  whatsapp:  "+965 2227 0264",
  instagram: "https://www.instagram.com/signaturespakw",
  mapsUrl:   "https://maps.google.com/maps/place//data=!4m2!3m1!1s0x3fcf8596ed7f6e11:0xec3d2d3a9c431b4b",
  hours: {
    satThurs: "11:00 AM – 12:00 AM",
    friday:   "1:00 PM – 12:00 AM",
  },
}
