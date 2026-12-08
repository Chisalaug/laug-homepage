import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

/** 超大描边英文单词，用作板块背景字。 */
export function OutlineWord({
  children,
  className,
  strokeWidth = 2,
  stroke = "rgba(243, 243, 241, 0.28)",
  size = "clamp(3.5rem, 11vw, 9rem)",
  vertical = false,
  style,
}: {
  children: ReactNode;
  className?: string;
  strokeWidth?: number;
  stroke?: string;
  size?: string;
  vertical?: boolean;
  style?: CSSProperties;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none select-none font-display font-black uppercase leading-none",
        vertical && "p5-vertical",
        className,
      )}
      style={{
        fontSize: size,
        color: "transparent",
        WebkitTextStroke: `${strokeWidth}px ${stroke}`,
        letterSpacing: "-0.02em",
        ...style,
      }}
    >
      {children}
    </span>
  );
}
