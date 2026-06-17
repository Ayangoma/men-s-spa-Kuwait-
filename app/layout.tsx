import type { Metadata } from "next"
import { Cormorant_Garamond } from "next/font/google"
import "@/styles/globals.css"

/*
  ─── FONT CONFIGURATION ────────────────────────────────────────────────────
  Cormorant Garamond: serif display typeface — headings, brand name
  
  Production note:
  For the sans-serif (Suisse Int'l / Neue Haas Grotesk), a commercial license
  is required. Self-host via @font-face in globals.css once licensed.
  During development, system Helvetica Neue is used as fallback.
*/
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
  preload: true,
})

/* ─── METADATA ──────────────────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: {
    default: "Signature Men's Spa | Kuwait City",
    template: "%s | Signature Men's Spa",
  },
  description: "Signature Men's Spa — a luxury men's spa at AlHamra Shopping Centre, Kuwait City. Massage, facial care, VIP treatments and home service.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_KW",
    siteName: "Signature Men's Spa",
    url: "https://signaturespakw.com",
  },
}

/* ─── ROOT LAYOUT ───────────────────────────────────────────────────────── */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={cormorant.variable}>
      <head />
      <body>
        {/*
          Navigation is rendered inside each page's layout for now.
          Move here once shared across all routes.
        */}

        {/*
          AnimatePresence for page dissolve transitions.
          Requires a client component wrapper — add /components/layout/PageTransition.tsx
          when implementing animations in Phase 2.
        */}

        {children}

        {/*
          CustomCursor rendered at root level — sits above everything.
          Uncomment once CustomCursor component is built.
        */}
        {/* <CustomCursor /> */}
      </body>
    </html>
  )
}
