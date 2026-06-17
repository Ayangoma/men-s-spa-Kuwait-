import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // ─── COLOUR TOKENS ────────────────────────────────────────────────────
      colors: {
        // Backgrounds
        qarar: {
          DEFAULT: "#0D0B09",   // Near-black with warm umber undertone
          deep:    "#080604",   // Deepest background — hero, overlays
          mid:     "#131009",   // Section variation (Reserve section)
          subtle:  "#1A1610",   // Card / panel surface
        },
        // Accent — burnished bronze
        bronze: {
          DEFAULT: "#A07848",   // Primary bronze
          light:   "#C49A62",   // Hover states, highlights
          dim:     "#7A5A34",   // Muted bronze — rules, borders at opacity
          muted:   "rgba(160, 120, 72, 0.15)", // Low-opacity bronze fill
        },
        // Text
        parchment: {
          DEFAULT: "#E8E0D0",   // Primary text — off-white, cream undertone
          dim:     "#A89880",   // Secondary text, labels
          ghost:   "#60503C",   // Placeholder, disabled states
        },
        // Neutrals
        slate: {
          taupe:   "#2A2420",   // Dividers, secondary panels
          mid:     "#3A3028",   // Input borders, subtle separators
        },
      },

      // ─── TYPOGRAPHY ───────────────────────────────────────────────────────
      fontFamily: {
        serif:  ["var(--font-cormorant)", "Georgia", "serif"],
        sans:   ["var(--font-suisse)", "Helvetica Neue", "sans-serif"],
      },
      fontSize: {
        // Display — Threshold section, major headings
        "display-xl": ["clamp(3.5rem, 8vw, 9rem)",   { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.5rem, 5vw, 6rem)",   { lineHeight: "1.0",  letterSpacing: "-0.015em" }],
        "display-md": ["clamp(2rem, 3.5vw, 4rem)",   { lineHeight: "1.05", letterSpacing: "-0.01em" }],
        // Body
        "body-lg":    ["1.125rem",                   { lineHeight: "1.7",  letterSpacing: "0.005em" }],
        "body-md":    ["1rem",                        { lineHeight: "1.7",  letterSpacing: "0.005em" }],
        "body-sm":    ["0.875rem",                   { lineHeight: "1.6",  letterSpacing: "0.01em" }],
        // Labels — navigation, tags, metadata
        "label-lg":   ["0.8125rem",                  { lineHeight: "1",    letterSpacing: "0.18em" }],
        "label-sm":   ["0.6875rem",                  { lineHeight: "1",    letterSpacing: "0.2em" }],
        // Legal
        "legal":      ["0.625rem",                   { lineHeight: "1.5",  letterSpacing: "0.12em" }],
      },

      // ─── SPACING ──────────────────────────────────────────────────────────
      spacing: {
        // Generous section padding tokens
        "section-y":  "10rem",   // Default vertical section padding
        "section-sm": "6rem",    // Compact sections
        "section-lg": "14rem",   // Breathing sections
        // Gutter
        "gutter":     "clamp(1.5rem, 4vw, 4rem)",
      },

      // ─── LAYOUT ───────────────────────────────────────────────────────────
      maxWidth: {
        "content":   "1440px",
        "text-col":  "38rem",    // Max width for body text columns (60ch ~)
        "narrow":    "28rem",
      },

      // ─── ANIMATION ────────────────────────────────────────────────────────
      transitionTimingFunction: {
        // Custom cubic-bezier — hard deceleration (Framer Motion equivalent)
        "luxury":   "cubic-bezier(0.22, 1, 0.36, 1)",
        "dissolve": "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      transitionDuration: {
        "900":  "900ms",
        "1000": "1000ms",
        "1200": "1200ms",
      },
      keyframes: {
        "surface-up": {
          "0%":   { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "rule-draw": {
          "0%":   { transform: "scaleX(0)", transformOrigin: "left" },
          "100%": { transform: "scaleX(1)", transformOrigin: "left" },
        },
      },
      animation: {
        "surface-up": "surface-up 900ms cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in":    "fade-in 900ms cubic-bezier(0.22, 1, 0.36, 1) both",
        "rule-draw":  "rule-draw 600ms cubic-bezier(0.22, 1, 0.36, 1) both",
      },

      // ─── BORDERS ──────────────────────────────────────────────────────────
      borderWidth: {
        "px": "1px",
      },
      borderColor: {
        bronze:       "#A07848",
        "bronze-dim": "rgba(160, 120, 72, 0.3)",
        "bronze-ghost":"rgba(160, 120, 72, 0.12)",
      },

      // ─── Z-INDEX SCALE ────────────────────────────────────────────────────
      zIndex: {
        "navigation": "50",
        "mobile-menu": "100",
        "cursor": "9999",
      },

      // ─── ASPECT RATIOS ────────────────────────────────────────────────────
      aspectRatio: {
        "cinematic":  "21 / 9",
        "wide":       "16 / 9",
        "editorial":  "3 / 4",
        "portrait":   "2 / 3",
      },
    },
  },
  plugins: [],
}

export default config
