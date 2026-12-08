"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/** 首屏底部的「往下滑」指引，滚动后自动淡出 */
export function ScrollHint({ label = "SCROLL" }: { label?: string }) {
  const [visible, setVisible] = useState(true);
  const reduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY < 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-hidden
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: reduceMotion ? 0.15 : 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="pointer-events-none fixed inset-x-0 bottom-[5.9rem] z-[65] flex justify-center sm:bottom-[5.2rem]"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 font-mono text-[9px] tracking-[0.24em] text-white/70 backdrop-blur-md">
            {label}
            <motion.span
              animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block"
            >
              ↓
            </motion.span>
          </span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
