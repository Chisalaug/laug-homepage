"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/** 常驻悬浮的圆形回到顶部按钮（滚过首屏才出现） */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          href="#top"
          aria-label="回到顶部"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.7, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 8 }}
          transition={{ duration: reduceMotion ? 0.15 : 0.4, ease: [0.22, 1, 0.36, 1] }}
          whileHover={reduceMotion ? undefined : { y: -3 }}
          className="fixed bottom-[5.75rem] right-3 z-[75] grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-black/45 text-p5-white shadow-[0_10px_26px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-colors hover:border-p5-red hover:bg-p5-red sm:bottom-[4.75rem] sm:right-3"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
            <path d="M12 19V6M6 12l6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}

