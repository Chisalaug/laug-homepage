"use client";

import { motion, useReducedMotion } from "framer-motion";

import { P5Star } from "@/components/p5/p5-star";
import { cn } from "@/lib/utils";

type Tone = "dark" | "light" | "red";

const TONES: Record<Tone, { line: string; accent: string; star: string }> = {
  dark: { line: "rgba(243,243,241,0.18)", accent: "#E60012", star: "rgba(243,243,241,0.55)" },
  light: { line: "rgba(11,11,12,0.16)", accent: "#E60012", star: "rgba(11,11,12,0.45)" },
  red: { line: "rgba(11,11,12,0.26)", accent: "#F3F3F1", star: "rgba(11,11,12,0.55)" },
};

/**
 * 板块背景的动态装饰：缓慢漂移的斜条、自转虚线圆、浮动星芒与小方块。
 * 纯装饰层，pointer-events-none，不参与交互；reduceMotion 时静止。
 */
export function AmbientDecor({
  tone = "dark",
  seed = 0,
  className,
}: {
  tone?: Tone;
  seed?: number;
  className?: string;
}) {
  const reduceMotion = Boolean(useReducedMotion());
  const palette = TONES[tone];

  type Bar = {
    top: string;
    left?: string;
    right?: string;
    width: string;
    height: string;
    rotate: number;
    drift: number;
    dur: number;
  };

  const bars: Bar[] = [
    { top: `${12 + seed * 4}%`, left: "-8%", width: "16rem", height: "3px", rotate: -12, drift: 60, dur: 26 },
    { top: `${58 + seed * 3}%`, right: "-6%", width: "22rem", height: "2px", rotate: 9, drift: -70, dur: 32 },
    { top: `${80 - seed * 2}%`, left: "18%", width: "9rem", height: "6px", rotate: -4, drift: 44, dur: 22 },
  ];

  return (
    <div className={cn("pointer-events-none absolute inset-0 z-0 overflow-hidden", className)} aria-hidden>
      {/* 斜条 */}
      {bars.map((bar, index) => (
        <motion.span
          key={index}
          className="absolute block"
          style={{
            top: bar.top,
            left: bar.left,
            right: "right" in bar ? bar.right : undefined,
            width: bar.width,
            height: bar.height,
            backgroundColor: index === 1 ? palette.accent : palette.line,
            transform: `rotate(${bar.rotate}deg)`,
            opacity: index === 1 ? 0.22 : 0.6,
          }}
          animate={reduceMotion ? undefined : { x: [0, bar.drift, 0], opacity: index === 1 ? [0.16, 0.28, 0.16] : [0.5, 0.75, 0.5] }}
          transition={{ duration: bar.dur, repeat: Infinity, ease: "easeInOut", delay: seed + index * 1.2 }}
        />
      ))}

      {/* 自转虚线圆 */}
      <motion.span
        className="absolute -right-24 top-[16%] hidden h-[26rem] w-[26rem] rounded-full border-2 border-dashed sm:block"
        style={{ borderColor: palette.line, opacity: 0.5 }}
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
      />

      {/* 星芒 */}
      <motion.span
        className="absolute left-[6%] top-[30%]"
        style={{ opacity: 0.7 }}
        animate={reduceMotion ? undefined : { rotate: 360, y: [0, -14, 0] }}
        transition={{
          rotate: { duration: 34, repeat: Infinity, ease: "linear" },
          y: { duration: 9, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <P5Star size={22} variant="burst" color={palette.star} />
      </motion.span>

      {/* 浮动小方块 */}
      <motion.span
        className="absolute bottom-[18%] right-[14%] hidden h-10 w-10 border sm:block"
        style={{ borderColor: palette.line, backgroundColor: "transparent" }}
        animate={reduceMotion ? undefined : { y: [0, -18, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: seed * 0.5 }}
      />

      {/* 半调点带 */}
      <motion.span
        className="absolute bottom-[8%] left-[38%] h-24 w-40 opacity-40"
        style={{
          backgroundImage: `radial-gradient(circle, ${palette.line} 1.6px, transparent 2px)`,
          backgroundSize: "12px 12px",
        }}
        animate={reduceMotion ? undefined : { x: [0, 26, 0], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
