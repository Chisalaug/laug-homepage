import { cn } from "@/lib/utils";

/** 五角星 / 星芒，P5 版面上的尖角符号。 */
export function P5Star({
  className,
  variant = "solid",
  color = "#E60012",
  size = 24,
}: {
  className?: string;
  variant?: "solid" | "burst" | "outline";
  color?: string;
  size?: number;
}) {
  if (variant === "burst") {
    return (
      <svg
        aria-hidden
        className={cn("pointer-events-none", className)}
        viewBox="0 0 100 100"
        width={size}
        height={size}
        fill="none"
      >
        {Array.from({ length: 12 }).map((_, index) => {
          const angle = (index * 360) / 12;
          return (
            <line
              key={index}
              x1="50"
              y1="50"
              x2={50 + 48 * Math.cos((angle * Math.PI) / 180)}
              y2={50 + 48 * Math.sin((angle * Math.PI) / 180)}
              stroke={color}
              strokeWidth={index % 3 === 0 ? 3 : 1.2}
            />
          );
        })}
      </svg>
    );
  }

  const fill = variant === "outline" ? "none" : color;
  const stroke = variant === "outline" ? color : "none";

  return (
    <svg
      aria-hidden
      className={cn("pointer-events-none", className)}
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill={fill}
      stroke={stroke}
      strokeWidth={variant === "outline" ? 3 : 0}
    >
      <path d="M50 6 L62 38 L96 38 L68 58 L78 92 L50 72 L22 92 L32 58 L4 38 L38 38 Z" />
    </svg>
  );
}
