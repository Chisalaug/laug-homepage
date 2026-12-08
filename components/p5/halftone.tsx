import { cn } from "@/lib/utils";

/**
 * 半调网点：纯 CSS radial-gradient，密度和颜色可调。
 * 默认铺满父容器并且绝对定位，父元素需 position: relative。
 */
export function Halftone({
  density = 14,
  dotRatio = 0.34,
  color = "rgba(11, 11, 12, 0.55)",
  fade = true,
  className,
  style,
}: {
  density?: number;
  dotRatio?: number;
  color?: string;
  fade?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const radius = Math.max(0.6, density * dotRatio);
  const mask = fade
    ? {
        maskImage:
          "radial-gradient(ellipse 78% 78% at 50% 48%, black 18%, transparent 82%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 78% 78% at 50% 48%, black 18%, transparent 82%)",
      }
    : undefined;

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        backgroundImage: `radial-gradient(circle at center, ${color} ${radius}px, transparent ${radius + 0.9}px)`,
        backgroundSize: `${density}px ${density}px`,
        ...mask,
        ...style,
      }}
    />
  );
}
