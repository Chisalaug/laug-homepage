import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** 黑底白字倾斜标签条，带硬阴影。 */
export function LabelPlate({
  children,
  variant = "black",
  className,
  as: Tag = "span",
}: {
  children: ReactNode;
  variant?: "black" | "white" | "red";
  className?: string;
  as?: "span" | "div" | "p";
}) {
  return (
    <Tag
      className={cn(
        "p5-label w-fit self-start",
        variant === "white" && "p5-label-white",
        variant === "red" && "p5-label-red",
        className,
      )}
    >
      <span className="inline-block [transform:skewX(8deg)]">{children}</span>
    </Tag>
  );
}
