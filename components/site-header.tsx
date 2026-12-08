"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

import { IMAGES, NAV_ITEMS } from "@/lib/site";

const SECTION_IDS = ["top", ...NAV_ITEMS.map((item) => item.id)];

export function SiteHeader({ entered }: { entered: boolean }) {
  const reduceMotion = Boolean(useReducedMotion());
  const [active, setActive] = useState<string>("top");
  const [menuOpen, setMenuOpen] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!entered) {
      setShown(false);
      return;
    }

    let frame = 0;
    const read = () => {
      const anchor = document.getElementById("photography");
      if (!anchor) {
        setShown(false);
        return;
      }
      const rect = anchor.getBoundingClientRect();
      // 图集板块（02）基本滚入视野后才放出顶栏
      setShown(rect.top <= window.innerHeight * 0.14);
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        read();
      });
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [entered]);

  useEffect(() => {
    if (!entered) return;

    const nodes = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (node): node is HTMLElement => Boolean(node),
    );
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-15% 0px -55% 0px", threshold: [0.05, 0.25, 0.5, 0.75] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [entered]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  function handleNavigate() {
    setMenuOpen(false);
  }

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4"
        initial={false}
        animate={
          entered && shown
            ? { y: 0, opacity: 1, pointerEvents: "auto" }
            : { y: reduceMotion ? 0 : -22, opacity: 0, pointerEvents: "none" }
        }
        transition={{ duration: reduceMotion ? 0.15 : 0.5, ease: "easeOut" }}
        aria-hidden={!shown}
      >
        <div className="mx-auto flex max-w-page items-center justify-between gap-3">
          <a
            href="#top"
            className="group flex flex-none items-center gap-2"
            aria-label="回到页面顶部"
          >
            <span className="flex flex-col leading-none">
              <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-p5-white">
                LAUG<span className="text-p5-red">.ROOM</span>
              </span>
              <span className="mt-1 hidden font-mono text-[9px] tracking-[0.2em] text-p5-grey sm:block">
                LAUG的小屋
              </span>
            </span>
          </a>

          <nav
            className="hidden items-center gap-1.5 md:flex lg:gap-2"
            aria-label="页面导航"
          >
            {NAV_ITEMS.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-active={active === item.id}
                className="p5-nav-link group"
                aria-current={active === item.id ? "true" : undefined}
              >
                <span className="[transform:skewX(10deg)]">{item.label}</span>
                <span
                  className="ml-1.5 [transform:skewX(10deg)] font-mono text-[8px] text-p5-grey group-hover:text-p5-black"
                  aria-hidden
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex flex-none items-center gap-2">
            <a
              href="#about"
              className="hidden h-9 w-9 overflow-hidden border-2 border-p5-white bg-p5-black shadow-[4px_4px_0_0_#E60012] sm:block"
              aria-label="查看关于"
            >
              <img
                src={IMAGES.avatar}
                alt=""
                width={96}
                height={96}
                className="h-full w-full object-cover grayscale contrast-150"
                draggable={false}
              />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-11 w-11 flex-col items-center justify-center gap-[3px] border border-p5-white/30 bg-p5-black md:hidden"
              aria-label="打开导航菜单"
              aria-expanded={menuOpen}
            >
              <span className="block h-[2px] w-5 bg-p5-white" />
              <span className="block h-[2px] w-5 bg-p5-white" />
              <span className="block h-[2px] w-5 bg-p5-red" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            key="p5-menu"
            className="fixed inset-0 z-[160] flex flex-col bg-p5-red md:hidden"
            initial={reduceMotion ? { opacity: 0 } : { x: "100%" }}
            animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: reduceMotion ? 0.15 : 0.42, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="页面导航菜单"
          >
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div
                className="absolute -right-16 top-10 h-[26rem] w-[26rem] rounded-full border-[3px] border-p5-black/25"
                aria-hidden
              />
              <div className="absolute inset-0 p5-grid-lines opacity-30" aria-hidden />
            </div>

            <div className="relative z-10 flex items-center justify-between px-5 pt-5">
              <span className="font-mono text-[11px] tracking-[0.24em] text-p5-black">
                LAUG.ROOM / MENU
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="grid h-11 w-11 place-items-center border-2 border-p5-black bg-p5-black text-p5-white"
                aria-label="关闭导航菜单"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
                  <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
            </div>

            <nav className="relative z-10 mt-6 flex flex-1 flex-col justify-center gap-3 px-5 pb-10">
              {NAV_ITEMS.map((item, index) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavigate}
                  className="group flex items-center justify-between border-b border-p5-black/25 pb-3 pt-1"
                >
                  <span className="font-display text-[clamp(1.9rem,9vw,2.8rem)] font-black leading-none text-p5-black transition-transform duration-200 group-hover:translate-x-2">
                    {item.label}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-p5-black/55">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </a>
              ))}
              <a
                href="#top"
                onClick={() => setMenuOpen(false)}
                className="mt-6 inline-flex w-fit items-center gap-2 bg-p5-black px-5 py-3 text-p5-white shadow-[6px_6px_0_0_rgba(11,11,12,0.35)]"
              >
                <span className="font-mono text-[11px] tracking-[0.2em]">BACK TO TOP</span>
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
