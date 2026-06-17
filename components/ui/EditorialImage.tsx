import Image from "next/image"

type AspectRatio = "wide" | "vertical" | "square" | "fill"

interface EditorialImageProps {
  src:        string
  alt:        string
  priority?:  boolean
  aspect?:    AspectRatio
  overlay?:   boolean     // Injects dark gradient sibling div — never bake into photo
  className?: string
}

/*
  EDITORIAL IMAGE
  ─────────────────────────────────────────────────────────────────────────
  Single image component for the entire site.
  Wraps next/image with consistent object-fit, aspect ratio containers,
  and optional dark gradient overlay (CSS — not Photoshop).
  
  Aspect ratios map:
    wide     → 16/9  — ritual panels, general landscape
    vertical → 2/3   — statement, membership accent
    square   → 1/1   — detail close-ups
    fill     → fills parent container — hero, space full-bleed
*/

const aspectMap: Record<AspectRatio, string> = {
  wide:     "aspect-wide",      // 16/9
  vertical: "aspect-portrait",  // 2/3
  square:   "aspect-square",    // 1/1
  fill:     "absolute inset-0", // fills parent
}

export default function EditorialImage({
  src,
  alt,
  priority  = false,
  aspect    = "wide",
  overlay   = false,
  className = "",
}: EditorialImageProps) {
  const isFill = aspect === "fill"

  return (
    <div className={`relative overflow-hidden ${isFill ? "w-full h-full" : aspectMap[aspect]} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 100vw"
        className="object-cover object-center"
        // TODO: add loading="eager" for above-fold non-priority images (SpaceSection)
      />
      {overlay && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, rgba(8,6,4,0.2) 0%, rgba(8,6,4,0.6) 100%)",
          }}
        />
      )}
    </div>
  )
}
