"use client"

import Link from "next/link"

interface GhostButtonProps {
  label: string
  href:  string
}

/*
  GHOST BUTTON
  ─────────────────────────────────────────────────────────────────────────
  Text only. No border. No background.
  Hover: underline draws left-to-right via scaleX on motion.span.
  Used in: SpaceSection, navigation secondary links.
*/
export default function GhostButton({ label, href }: GhostButtonProps) {
  // TODO: Implement underline draw animation with Framer Motion
  return (
    <Link href={href}>
      {/* TODO: relative span + motion underline scaleX 0→1 on hover */}
      {label}
    </Link>
  )
}
