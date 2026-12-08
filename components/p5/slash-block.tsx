import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

type Shape = "sweep" | "band" | "wedge" | "edge";

const CLIP: Record<Shape, string> = {
  sweep: "polygon(0 0, 100% 0, 93% 100%, 0 100%)",
  band: "polygon(2.5% 0, 100% 0, 97.5% 100%, 0 100%)",
  wedge: "polygon(0 0, 100% 0, 100% 100%)",
  edge: "polygon(0 0, 100% 0, 100% 82%, 0 100%)",
};

/** 斜切色块，clip-path 多边形，从页面边缘切出去的那种。 */
export function SlashBlock({
  shape = "band",
  color = "var(--p5-red)",
  className,
  style,
  children,
}: {
  shape?: Shape;
  color?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div
      aria-hidden={children ? undefined : true}
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        background: color,
        clipPath: CLIP[shape],
        ...style,
      }}
    >
      {children}
    </div>
  );
}
