"use client";

import { motion, useReducedMotion } from "framer-motion";

import { LabelPlate } from "@/components/p5/label-plate";
import { cn } from "@/lib/utils";

/**
 * 板块标题：编号描边大字 + 倾斜标签条 + 逐字错位弹入标题。
 * tone="light" 用于浅色底板块。
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  tone = "dark",
}: {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  tone?: "dark" | "light";
}) {
  const reduceMotion = Boolean(useReducedMotion());
  const isLight = tone === "light";
  const chars = Array.from(title);

  return (
    <div
      className={cn(
        "relative flex flex-col gap-4 border-b-2 pb-6",
        isLight ? "border-p5-black/25" : "border-p5-white/20",
      )}
    >
      <div className="flex items-start gap-4 sm:gap-6">
        <span
          aria-hidden
          className="flex-none select-none font-display font-black leading-none"
          style={{
            fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
            color: "transparent",
            WebkitTextStroke: isLight
              ? "2px rgba(11, 11, 12, 0.42)"
              : "2px rgba(243, 243, 241, 0.42)",
          }}
        >
          {index}
        </span>

        <div className="min-w-0 flex-1">
          <LabelPlate variant={isLight ? "black" : "red"}>{eyebrow}</LabelPlate>

          <h2
            className={cn(
              "mt-4 flex flex-wrap items-baseline text-[clamp(1.9rem,4.2vw,3.1rem)] font-black leading-[1.05] tracking-[-0.04em]",
              isLight ? "text-p5-black" : "text-p5-white",
            )}
          >
            {chars.map((char, charIndex) => (
              <motion.span
                key={`${char}-${charIndex}`}
                className="inline-block [transform-style:preserve-3d]"
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 34, rotate: -5 }
                }
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: reduceMotion ? 0.2 : 0.5,
                  delay: reduceMotion ? 0 : charIndex * 0.03,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </h2>
        </div>
      </div>

      <p
        className={cn(
          "max-w-xl text-[13px] leading-6 sm:text-sm",
          isLight ? "text-p5-black/75" : "text-p5-grey",
        )}
      >
        {description}
      </p>
    </div>
  );
}
