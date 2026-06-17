import type { Ritual } from "@/components/sections/RitualsSection"

/*
  RITUALS DATA — SIGNATURE MEN'S SPA
  ─────────────────────────────────────────────────────────────────────────
  Four hero rituals selected from the full menu to represent
  the breadth of the Signature experience on the homepage.
  Full menu lives on /rituals page.
*/
export const rituals: Ritual[] = [
  {
    id:         "signature-treatments",
    name:       "The Signature Treatments",
    descriptor: "Precision bodywork for the man who demands more",
    slug:       "signature-treatments",
    image:      "/images/rituals/ritual-01.jpg",
    imageAlt:   "Signature massage treatment at Signature Men's Spa Kuwait",
  },
  {
    id:         "facial-care",
    name:       "The Facial Care",
    descriptor: "Skin refined. Presence elevated.",
    slug:       "facial-care",
    image:      "/images/rituals/ritual-02.jpg",
    imageAlt:   "Facial care treatment at Signature Men's Spa Kuwait",
  },
  {
    id:         "self-care",
    name:       "The Self Care",
    descriptor: "Infrared sauna, Jacuzzi, body scrub — restored from within",
    slug:       "self-care",
    image:      "/images/rituals/ritual-03.jpg",
    imageAlt:   "Infrared sauna and self care at Signature Men's Spa Kuwait",
  },
  {
    id:         "vip-room",
    name:       "The VIP Room",
    descriptor: "A private world. Complete in every detail.",
    slug:       "vip-room",
    image:      "/images/rituals/ritual-04.jpg",
    imageAlt:   "VIP room treatment at Signature Men's Spa Kuwait",
  },
]

/*
  FULL SERVICES MENU
  ─────────────────────────────────────────────────────────────────────────
  Used on /rituals page. All treatments with pricing in KWD.
*/

export const signatureTreatments = [
  { name: "Sport Recovery Massage", min60: 27, min90: 37, min120: 47 },
  { name: "Swedish Massage",         min60: 27, min90: 37, min120: 47 },
  { name: "Deep Tissue Massage",     min60: 27, min90: 37, min120: 47 },
  { name: "Hot Stone Treatment",     min60: 29, min90: 39, min120: 49 },
  { name: "Cupping Treatment",       min60: 32, min90: 42, min120: 52 },
]

export const signatureBooster = [
  { name: "Back, Neck & Shoulder Massage", min30: 17 },
  { name: "Head & Neck Massage",           min30: 17 },
  { name: "Foot Reflexology",              min30: 17 },
]

export const facialCare = [
  { name: "Deep Cleansing", min30: 20, min60: 33 },
  { name: "Signature Facial", min90: 40 },
]

export const nailCare = [
  { name: "Manicure",      min30: 10 },
  { name: "Pedicure",      min30: 10 },
  { name: "Mani & Pedi",   min60: 17 },
  { name: "Pedicure Spa",  min60: 17 },
]

export const selfCare = [
  { name: "Infrared Sauna",      min20: 10 },
  { name: "Jacuzzi",             price: 7 },
  { name: "Signature Body Scrub", min30: 17 },
  { name: "Head Water Therapy",  min60: 27 },
]

export const signaturePackages = [
  {
    name:        "Hand & Foot Care",
    description: "Manicure & Pedicure Spa",
    price:       25,
  },
  {
    name:        "Revive Harmony",
    description: '60 Min Massage + Signature Body Scrub',
    price:       40,
  },
  {
    name:        "Gentlemen Essential",
    description: '60 Min Massage + Mani & Pedi',
    price:       42,
  },
  {
    name:        "The Imperial Signature",
    description: '60 Min Massage + Signature Body Scrub + Manicure & Pedicure Spa + Signature Facial',
    price:       100,
  },
  {
    name:        "The Imperial Signature Plus",
    description: '60 Min Massage + Signature Body Scrub + Manicure & Pedicure Spa + Signature Facial + Infrared Sauna + Jacuzzi',
    price:       115,
  },
]

export const vipRoom = [
  {
    description: '60 Min Massage + Infrared Sauna + Jacuzzi + Manicure & Pedicure',
    min150:      65,
  },
  {
    description: '60 Min Massage + Infrared Sauna + Jacuzzi + Manicure & Pedicure Spa',
    min180:      75,
  },
]
