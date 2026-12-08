"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * 板块进入：先斜线擦除展开一块红色斜切底色，内容再整体上浮。
 * 只在视口内触发一次。
 */
export function SectionReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <div className={cn("relative", className)}>
      {!reduceMotion ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-full"
          style={{
            background:
              "linear-gradient(90deg, rgba(230, 0, 18, 0.85), rgba(230, 0, 18, 0.15) 72%, transparent)",
            clipPath: "polygon(0 0, 100% 0, 92% 100%, 0 100%)",
          }}
          initial={{
            clipPath: "polygon(0 0, 0% 0, 0% 100%, 0 100%)",
            opacity: 1,
          }}
          whileInView={{
            clipPath: [
              "polygon(0 0, 0% 0, 0% 100%, 0 100%)",
              "polygon(0 0, 100% 0, 92% 100%, 0 100%)",
              "polygon(0 0, 100% 0, 92% 100%, 0 100%)",
            ],
            opacity: [1, 1, 0],
          }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{
            duration: 1.25,
            times: [0, 0.55, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      ) : null}

      <motion.div
        className="relative z-10"
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 44 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1, margin: "0px 0px -6% 0px" }}
        transition={{
          duration: reduceMotion ? 0.22 : 1.05,
          delay: reduceMotion ? 0 : delay + 0.3,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
