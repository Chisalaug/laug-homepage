import { cn } from "@/lib/utils";

/**
 * 撕纸边：贴在板块顶/底部的锯齿条。
 * position="top" 时锯齿朝下，position="bottom" 时锯齿朝上。
 */
export function TornEdge({
  position = "top",
  color = "#0B0B0C",
  teeth = 28,
  height = 24,
  className,
}: {
  position?: "top" | "bottom";
  color?: string;
  teeth?: number;
  height?: number;
  className?: string;
}) {
  const width = 1000;
  const step = width / teeth;
  const points = Array.from({ length: teeth + 1 }).map((_, index) => {
    const x = Math.round(index * step);
    const deep = index % 2 === 0 ? height * 0.92 : height * 0.18;
    return { x, y: deep };
  });

  const d =
    position === "top"
      ? `M 0 0 L ${width} 0 L ${width} ${points[points.length - 1].y} ` +
        points
          .slice(0, -1)
          .reverse()
          .map((point) => `L ${point.x} ${point.y}`)
          .join(" ") +
        " Z"
      : `M 0 ${height} L ${width} ${height} L ${width} ${points[points.length - 1].y} ` +
        points
          .slice(0, -1)
          .reverse()
          .map((point) => `L ${point.x} ${point.y}`)
          .join(" ") +
        " Z";

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 z-10",
        position === "top" ? "top-0" : "bottom-0",
        className,
      )}
      style={{ height }}
    >
      <svg
        className="h-full w-full"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        fill="none"
      >
        <path d={d} fill={color} />
      </svg>
    </div>
  );
}
