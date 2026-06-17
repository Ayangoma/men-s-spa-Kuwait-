import Image from "next/image"

interface SignatureLogoProps {
  variant?:   "light" | "dark"
  size?:      "sm" | "md" | "lg"
  className?: string
}

/*
  SIGNATURE LOGO COMPONENT
  ─────────────────────────────────────────────────────────────────────────
  Uses the real extracted logo PNG files — exact 1:1 replication.
  light → parchment logo on transparent (for dark backgrounds)
  dark  → near-black logo on transparent (for light backgrounds)

  Sizes:
    sm  — navigation bar
    md  — footer, general use
    lg  — hero / large display
*/

const sizeMap = {
  sm:  { width: 120, height: 95  },
  md:  { width: 180, height: 142 },
  lg:  { width: 260, height: 206 },
}

export default function SignatureLogo({
  variant   = "light",
  size      = "md",
  className = "",
}: SignatureLogoProps) {
  const { width, height } = sizeMap[size]
  const src = variant === "light"
    ? "/images/logo/signature-logo-light.png"
    : "/images/logo/signature-logo-dark.png"

  return (
    <Image
      src={src}
      alt="Signature Men's Spa"
      width={width}
      height={height}
      className={className}
      priority
    />
  )
}
