"use client";

import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent } from "react";

import {
  BilibiliIcon,
  GithubIcon,
  PlayIcon,
  ArrowUpRightIcon,
} from "@/components/icons";

type ExternalLinkCardProps = {
  href: string;
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt: string;
  mediaVariant?: "cover" | "avatar";
  badge: string;
  platform: "bilibili" | "github";
  meta: string;
  metaSecondary?: string;
  actionLabel: string;
  index: number;
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ExternalLinkCard({
  href,
  title,
  description,
  imageSrc,
  imageAlt,
  mediaVariant = "cover",
  badge,
  platform,
  meta,
  metaSecondary,
  actionLabel,
  index,
}: ExternalLinkCardProps) {
  const reduceMotion = Boolean(useReducedMotion());
  const controls = useAnimationControls();
  const [opening, setOpening] = useState(false);
  const resetTimer = useRef<number | null>(null);

  const PlatformIcon = platform === "bilibili" ? BilibiliIcon : GithubIcon;
  const platformLabel = platform === "bilibili" ? "BILIBILI" : "GITHUB";

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
      }
    };
  }, []);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      opening
    ) {
      if (opening) event.preventDefault();
      return;
    }

    event.preventDefault();
    setOpening(true);

    // 在原点击手势内先开窗口，避免被浏览器拦截，再在动画后写入目标地址
    const nextWindow = window.open("about:blank", "_blank");
    if (nextWindow) {
      try {
        nextWindow.opener = null;
      } catch {
        // 跨窗口 opener 访问可能被拒绝；不影响后面的跳转
      }
    }

    void (async () => {
      if (!reduceMotion) {
        await controls.start({
          scale: 0.96,
          rotate: -1.6,
          transition: { duration: 0.16, ease: "easeOut" },
        });
        await new Promise<void>((resolve) => {
          window.setTimeout(resolve, 170);
        });
      }

      if (nextWindow && !nextWindow.closed) {
        nextWindow.location.href = href;
      } else {
        window.location.href = href;
      }

      resetTimer.current = window.setTimeout(
        () => {
          setOpening(false);
          void controls.start({
            scale: 1,
            rotate: 0,
            transition: { duration: reduceMotion ? 0 : 0.3, ease: EASE },
          });
        },
        reduceMotion ? 260 : 540,
      );
    })();
  }

  return (
    <div className="[transform:skewX(-1.5deg)]">
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className="group relative flex h-full flex-col bg-p5-white p-2.5 text-p5-black shadow-[10px_10px_0_0_#0B0B0C] outline-none transition-shadow duration-200 hover:shadow-[14px_14px_0_0_#E60012] focus-visible:outline focus-visible:outline-4 focus-visible:outline-p5-red"
        aria-label={`${title}，在新窗口打开${platform === "bilibili" ? "B站" : "GitHub"}`}
        aria-busy={opening}
        animate={controls}
        whileHover={reduceMotion ? undefined : { y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
      >
        <div className="relative aspect-video overflow-hidden border border-p5-black/80 bg-p5-black">
          {mediaVariant === "cover" ? (
            <img
              src={imageSrc}
              alt={imageAlt}
              width={1920}
              height={1080}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover grayscale transition-[filter,transform] duration-500 group-hover:scale-[1.04] group-hover:grayscale-0"
              draggable={false}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-p5-black">
              <img
                src={imageSrc}
                alt={imageAlt}
                width={1080}
                height={1080}
                loading="lazy"
                decoding="async"
                className="h-24 w-24 object-cover grayscale contrast-150"
                draggable={false}
              />
            </div>
          )}

          <span className="absolute left-0 top-0 inline-flex items-center gap-1.5 bg-p5-black px-2 py-1 font-mono text-[8px] tracking-[0.18em] text-p5-white">
            <PlatformIcon className="h-2.5 w-2.5" />
            {badge}
          </span>

          {platform === "bilibili" ? (
            <span className="absolute -right-1 top-1 bg-p5-red px-2 py-1 font-mono text-[8px] tracking-[0.2em] text-p5-white shadow-[3px_3px_0_0_#0B0B0C] [transform:skewX(-8deg)]">
              <span className="inline-block [transform:skewX(8deg)]">NEW</span>
            </span>
          ) : (
            <span className="absolute right-2 top-2 font-mono text-[10px] tracking-[0.18em] text-p5-white/80">
              {String(index).padStart(2, "0")}
            </span>
          )}
        </div>

        {/* 标题名牌 */}
        <div className="relative mt-2.5">
          <h3 className="bg-p5-black px-3 py-2 font-display text-[15px] font-black leading-5 tracking-[-0.02em] text-p5-white [transform:skewX(-3deg)]">
            <span className="inline-block [transform:skewX(3deg)]">{title}</span>
          </h3>

          {description ? (
            <p className="mt-2 px-1 text-[11px] leading-5 text-p5-black/65">
              {description}
            </p>
          ) : null}
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-p5-black/25 px-1 pb-1 pt-3">
          <span className="flex flex-col gap-0.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.14em] text-p5-black/65">
              {platform === "bilibili" ? (
                <PlayIcon className="h-3 w-3 text-p5-red" />
              ) : (
                <GithubIcon className="h-3 w-3 text-p5-black" />
              )}
              {meta}
            </span>
            {metaSecondary ? (
              <span className="inline-flex items-center gap-1.5 pl-[18px] font-mono text-[9px] tracking-[0.14em] text-p5-black/45">
                {metaSecondary}
              </span>
            ) : null}
          </span>
          <span className="inline-flex flex-none items-center gap-1 text-[10px] font-bold text-p5-black/70 transition-colors group-hover:text-p5-red">
            {actionLabel}
            <ArrowUpRightIcon className="h-3 w-3" />
          </span>
        </div>

        <AnimatePresence>
          {opening ? (
            <motion.div
              className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 overflow-hidden bg-p5-black text-center"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: "100%" }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: "100%" }}
              transition={{
                duration: reduceMotion ? 0.15 : 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              aria-hidden
            >
              <span
                className="pointer-events-none absolute inset-0 opacity-30 p5-stripes"
                aria-hidden
              />
              <span className="relative grid h-11 w-11 place-items-center bg-p5-red text-p5-white">
                <PlatformIcon className="h-4 w-4" />
              </span>
              <span className="relative font-mono text-[9px] tracking-[0.26em] text-p5-grey">
                OPENING / {platformLabel}
              </span>
              <span className="relative text-[13px] font-black text-p5-white">
                正在打开{platform === "bilibili" ? " B站" : " GitHub"}…
              </span>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.a>
    </div>
  );
}
