import { cn } from "@/lib/utils";

const NOISE_URI =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180">
      <filter id="n">
        <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="4" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <rect width="180" height="180" filter="url(#n)" opacity="0.55"/>
    </svg>`,
  );

/** 纸张 / 水泥颗粒背景，SVG feTurbulence，纯本地资源。 */
export function Noise({
  opacity = 0.16,
  blend = "multiply",
  className,
  scale = 1,
}: {
  opacity?: number;
  blend?: "multiply" | "overlay" | "screen" | "soft-light";
  className?: string;
  scale?: number;
}) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        backgroundImage: `url("${NOISE_URI}")`,
        backgroundSize: `${180 * scale}px ${180 * scale}px`,
        opacity,
        mixBlendMode: blend,
      }}
    />
  );
}
