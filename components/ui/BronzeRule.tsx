interface BronzeRuleProps {
  opacity?:   number   // Default: 0.3
  className?: string
}

/*
  BRONZE RULE
  ─────────────────────────────────────────────────────────────────────────
  1px horizontal line in bronze-dim.
  Used as section divider in MethodSection and FooterSection top border.
  The only decorative line element on the site.
*/
export function BronzeRule({ opacity = 0.3, className = "" }: BronzeRuleProps) {
  return (
    <div
      role="separator"
      aria-hidden="true"
      className={`w-full h-px bg-bronze-dim ${className}`}
      style={{ opacity }}
    />
  )
}

/*
  SECTION LABEL
  ─────────────────────────────────────────────────────────────────────────
  Uppercase grotesque label — used for navigation items, category tags,
  metadata, and section identifiers.
  Tracked at 0.18–0.2em. Size: label-sm or label-lg.
*/
interface SectionLabelProps {
  children:   React.ReactNode
  size?:      "sm" | "lg"
  className?: string
}

export function SectionLabel({
  children,
  size      = "sm",
  className = "",
}: SectionLabelProps) {
  return (
    <span
      className={`
        font-sans uppercase
        ${size === "sm" ? "text-label-sm" : "text-label-lg"}
        text-parchment-dim tracking-[0.18em]
        ${className}
      `}
    >
      {children}
    </span>
  )
}
