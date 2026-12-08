"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * 缓慢漂浮容器：给照片、相框、封面这类静止物件加一点呼吸感。
 * 幅度小、周期长，不抢内容注意力；reduceMotion 时完全静止。
 */
export function Float({
  children,
  className,
  amplitude = 10,
  sway = 4,
  rotate = 0.8,
  duration = 9,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  amplitude?: number;
  sway?: number;
  rotate?: number;
  duration?: number;
  delay?: number;
}) {
  const reduceMotion = Boolean(useReducedMotion());

  if (reduceMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={cn(className)}
      animate={{
        y: [0, -amplitude, 0],
        x: [0, sway, 0],
        rotate: [0, rotate, 0],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}
