"use client"

import Link from "next/link"

interface PrimaryButtonProps {
  label:    string
  href:     string
  onClick?: () => void
  type?:    "button" | "submit"
}

/*
  PRIMARY BUTTON
  ─────────────────────────────────────────────────────────────────────────
  No fill. 1px bronze border.
  Hover: bronze-muted background fills (Framer whileHover).
  Text: tracked uppercase grotesque.
  Used in: MembershipSection, ReserveSection, /membership page.
*/
export default function PrimaryButton({
  label,
  href,
  onClick,
  type = "button",
}: PrimaryButtonProps) {
  // TODO: Implement with Framer Motion whileHover for background fill
  if (href) {
    return (
      <Link href={href}>
        {/* TODO: styled bronze-bordered button */}
        {label}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick}>
      {/* TODO: styled bronze-bordered button */}
      {label}
    </button>
  )
}
