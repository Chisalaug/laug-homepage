"use client";

import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

/**
 * 类 Siri 的彩色光球：一圈锥形渐变被高斯模糊后缓慢自转，
 * 外层再压一层内阴影与高光，做成“液态光团”而不是扁平圆点。
 * 纯 CSS + framer，不依赖任何外部素材。
 */
export function KekeOrb({
  size = 36,
  className,
  awake = false,
}: {
  size?: number;
  className?: string;
  awake?: boolean;
}) {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <span
      aria-hidden
      className={cn(
        "relative inline-grid flex-none place-items-center overflow-hidden rounded-full",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <motion.span
        className="absolute inset-[-38%] rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, #ff3b30, #ff9500, #ffd60a, #34c759, #32ade6, #5e5ce6, #af52de, #ff2d55, #ff3b30)",
          filter: "blur(7px)",
        }}
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: awake ? 4 : 7, repeat: Infinity, ease: "linear" }}
      />

      <motion.span
        className="absolute inset-[12%] rounded-full bg-white/20"
        style={{ filter: "blur(4px)" }}
        animate={reduceMotion ? undefined : { scale: [1, 1.08, 0.96, 1], opacity: [0.55, 0.85, 0.6, 0.55] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      />

      <span
        className="absolute inset-0 rounded-full"
        style={{
          boxShadow:
            "inset 0 0 10px rgba(0,0,0,0.38), inset 0 1px 2px rgba(255,255,255,0.7), 0 0 12px rgba(255,120,160,0.35)",
        }}
      />
      <span className="absolute left-[16%] top-[12%] h-[24%] w-[26%] rounded-full bg-white/45 blur-[2px]" />
    </span>
  );
}
