import { cn } from "@/lib/utils";

const POLYLINES: Array<{ d: string; width: number }> = [
  {
    // 主裂纹：一条贯穿画面的折线
    d: "M -20 12 L 96 118 L 62 168 L 188 246 L 148 322 L 292 404 L 258 470 L 372 556 L 330 640 L 470 726",
    width: 2.2,
  },
  { d: "M 96 118 L 158 92 L 232 128 L 300 96", width: 1.2 },
  { d: "M 188 246 L 268 214 L 342 236 L 404 200", width: 1.1 },
  { d: "M 292 404 L 386 372 L 452 398 L 528 350", width: 1.1 },
  { d: "M 372 556 L 268 588 L 210 640 L 152 700", width: 1 },
  {
    // 右上角独立裂片
    d: "M 1000 76 L 892 148 L 928 214 L 816 268 L 860 330",
    width: 1.8,
  },
  { d: "M 892 148 L 812 112 L 742 148 L 680 118", width: 1 },
  { d: "M 816 268 L 738 306 L 676 284 L 604 320", width: 1 },
];

/**
 * 裂纹 / 碎玻璃线条，红、白两版。
 * 默认绝对定位铺满父容器，画面会随容器拉伸。
 */
export function CrackLines({
  variant = "white",
  opacity = 0.75,
  className,
  strokeWidth = 1,
}: {
  variant?: "red" | "white" | "grey" | "black";
  opacity?: number;
  className?: string;
  strokeWidth?: number;
}) {
  const stroke =
    variant === "red"
      ? "#E60012"
      : variant === "grey"
        ? "#8F979C"
        : variant === "black"
          ? "#0B0B0C"
          : "#F3F3F1";

  return (
    <svg
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full",
        className,
      )}
      viewBox="0 0 1000 720"
      preserveAspectRatio="none"
      fill="none"
      style={{ opacity }}
    >
      {POLYLINES.map((line, index) => (
        <path
          key={index}
          d={line.d}
          stroke={stroke}
          strokeWidth={line.width * strokeWidth}
          strokeLinecap="square"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

/** 单条斜向裂纹，用于小范围装饰（如头像角落）。 */
export function CrackMark({
  className,
  color = "#E60012",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      aria-hidden
      className={cn("pointer-events-none", className)}
      viewBox="0 0 120 120"
      fill="none"
    >
      <path d="M4 8 L44 46 L32 62 L74 84 L62 104 L102 116" stroke={color} strokeWidth="3" />
      <path d="M44 46 L66 30 L84 42" stroke={color} strokeWidth="1.6" />
      <path d="M32 62 L14 52" stroke={color} strokeWidth="1.6" />
    </svg>
  );
}
