/*
  BRAND DETAILS — SIGNATURE MEN'S SPA
  ─────────────────────────────────────────────────────────────────────────
  Single source of truth for all brand information.
  Import from here into any component that needs contact,
  location, or brand copy. Never hardcode these values inline.
*/

export const brand = {
  // ─── Identity ────────────────────────────────────────────────────────
  name:          "Signature",
  fullName:      "Signature Men's Spa",
  declaration:   "A space defined by precision and presence",
  tagline:       "A space of luxury, serenity and ultimate relaxation.",

  // ─── Location ────────────────────────────────────────────────────────
  address: {
    line1:   "AlHamra Shopping Centre",
    line2:   "First Floor",
    city:    "Kuwait City",
    country: "Kuwait",
    full:    "AlHamra Shopping Centre, First Floor, Kuwait City, Kuwait",
    mapsUrl: "https://maps.google.com/maps/place//data=!4m2!3m1!1s0x3fcf8596ed7f6e11:0xec3d2d3a9c431b4b",
  },

  // ─── Contact ─────────────────────────────────────────────────────────
  contact: {
    telephone: "+965 2227 0264",
    whatsapp:  "+965 2227 0264",
    instagram: "@signaturespakw",
    instagramUrl: "https://www.instagram.com/signaturespakw",
    reachLink: "https://reach.link/signaturespakw",
  },

  // ─── Hours ───────────────────────────────────────────────────────────
  hours: [
    { days: "Saturday – Thursday", time: "11:00 AM – 12:00 AM" },
    { days: "Friday",              time: "1:00 PM – 12:00 AM"  },
  ],

  // ─── Services highlight (used in homepage hero area) ─────────────────
  services: [
    "Massage Therapy",
    "Facial Care",
    "Infrared Sauna",
    "VIP Room",
    "Home Service",
    "Nail Care",
  ],

  // ─── Home service ────────────────────────────────────────────────────
  homeService: {
    available: true,
    description: "Signature brings its standard of care directly to your home. The same precision. Your space.",
  },
}
