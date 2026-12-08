"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

import { P5Star } from "@/components/p5/p5-star";
import { cn } from "@/lib/utils";

export type TransitionPhase = "idle" | "cover" | "reveal";

const EASE_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];

/** 五层错向斜切色带：红 → 黑 → 白 → 黑 → 红，左右交错扫入；红带压白色斜纹 */
const BANDS = [
  { color: "#E60012", delay: 0, from: -1, stripe: true },
  { color: "#0B0B0C", delay: 0.07, from: 1, stripe: false },
  { color: "#F3F3F1", delay: 0.14, from: -1, stripe: false },
  { color: "#0B0B0C", delay: 0.21, from: 1, stripe: false },
  { color: "#E60012", delay: 0.28, from: -1, stripe: true },
];

const BAND_STRIPE =
  "repeating-linear-gradient(-45deg, rgba(255,255,255,0.14) 0 3px, transparent 3px 12px)";

/**
 * 转场：五层错向斜切色带横扫 + 中心星芒爆闪 + 网点扩散。
 * cover：扫入并完全覆盖；reveal：从反方向抽走。
 */
export function SweepOverlay({
  phase,
  reduceMotion,
}: {
  phase: TransitionPhase;
  reduceMotion?: boolean;
}) {
  const active = phase !== "idle";

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none fixed inset-0 z-[900] overflow-hidden",
        active && !reduceMotion && "pointer-events-auto",
      )}
      style={{ visibility: active ? "visible" : "hidden" }}
    >
      {reduceMotion ? (
        <motion.div
          className="absolute inset-0 bg-p5-red"
          animate={{ opacity: phase === "cover" ? 1 : 0 }}
          transition={{ duration: 0.18 }}
        />
      ) : (
        <>
          {/* 斜切色带 */}
          {BANDS.map((band) => (
            <motion.div
              key={band.color + band.delay}
              className="absolute inset-0"
              initial={{ x: band.from < 0 ? "-135%" : "135%" }}
              animate={{
                x:
                  phase === "cover"
                    ? "0%"
                    : phase === "reveal"
                      ? band.from < 0
                        ? "135%"
                        : "-135%"
                      : band.from < 0
                        ? "-135%"
                        : "135%",
              }}
              transition={{
                duration: phase === "idle" ? 0 : 0.55,
                ease: EASE_OUT,
                delay: phase === "idle" ? 0 : band.delay,
              }}
            >
              <div
                className="absolute -left-[12%] -top-[14%] h-[128%] w-[124%]"
                style={{
                  backgroundColor: band.color,
                  backgroundImage: band.stripe ? BAND_STRIPE : undefined,
                  transform: "skewX(-13deg)",
                }}
              />
            </motion.div>
          ))}

          {/* 网点扩散 */}
          <motion.div
            className="absolute left-1/2 top-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              backgroundImage:
                "radial-gradient(circle at center, rgba(243,243,241,0.85) 2px, transparent 2.8px)",
              backgroundSize: "14px 14px",
            }}
            animate={
              phase === "cover"
                ? { scale: 1.9, opacity: 0.32 }
                : phase === "reveal"
                  ? { scale: 2.4, opacity: 0 }
                  : { scale: 0.6, opacity: 0 }
            }
            transition={{ duration: 0.5, ease: EASE_OUT }}
          />

          {/* 中心星芒 */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            animate={
              phase === "cover"
                ? { opacity: 1, scale: 1, rotate: 150 }
                : phase === "reveal"
                  ? { opacity: 0, scale: 1.7, rotate: 320 }
                  : { opacity: 0, scale: 0.5, rotate: 0 }
            }
            transition={{ duration: 0.75, ease: EASE_OUT }}
          >
            <P5Star size={260} variant="burst" color="#0B0B0C" />
          </motion.div>

          {/* 中央斜切线 */}
          <motion.div
            className="absolute left-1/2 top-1/2 h-[3px] w-[90vmax] -translate-x-1/2 -translate-y-1/2 bg-p5-paper"
            style={{ transformOrigin: "center" }}
            animate={
              phase === "cover"
                ? { rotate: -24, scaleX: 1, opacity: 0.95 }
                : phase === "reveal"
                  ? { rotate: -24, scaleX: 0.2, opacity: 0 }
                  : { rotate: -24, scaleX: 0, opacity: 0 }
            }
            transition={{ duration: 0.66, ease: EASE_OUT }}
          />

          {/* 巨型描边字样：横扫时掠过 */}
          <motion.div
            className="p5-outline absolute bottom-[12%] left-0 select-none whitespace-nowrap font-black uppercase tracking-[-0.02em] text-[13vw] leading-none"
            animate={
              phase === "cover"
                ? { x: "-3%", opacity: 0.5 }
                : phase === "reveal"
                  ? { x: "-45%", opacity: 0 }
                  : { x: "12%", opacity: 0 }
            }
            transition={{ duration: 0.72, ease: EASE_OUT }}
          >
            LAUG ROOM
          </motion.div>
        </>
      )}
    </div>
  );
}

type TransitionApi = {
  play: (href: string) => void;
  phase: TransitionPhase;
};

const TransitionContext = createContext<TransitionApi | null>(null);

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const reduceMotion = Boolean(useReducedMotion());
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const play = useCallback(
    (href: string) => {
      if (phase !== "idle") return;

      if (reduceMotion) {
        router.push(href);
        return;
      }

      setPhase("cover");
      timers.current.push(
        window.setTimeout(() => router.push(href), 820),
        window.setTimeout(() => setPhase("reveal"), 940),
        window.setTimeout(() => setPhase("idle"), 1800),
      );
    },
    [phase, reduceMotion, router],
  );

  const api = useMemo<TransitionApi>(() => ({ play, phase }), [play, phase]);

  return (
    <TransitionContext.Provider value={api}>
      {children}
      <SweepOverlay phase={phase} reduceMotion={reduceMotion} />
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  return useContext(TransitionContext);
}

type TransitionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

/**
 * 站内跳转链接：先播放横扫转场，覆盖满屏时才 router.push。
 * 站外链接、带修饰键的点击、hash 锚点都走浏览器默认行为。
 */
export function TransitionLink({
  href,
  children,
  className,
  onClick,
  ...rest
}: TransitionLinkProps) {
  const context = useContext(TransitionContext);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (!context) return;
    if (!href.startsWith("/") || href.startsWith("//")) return;
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    context.play(href);
  }

  return (
    <a href={href} onClick={handleClick} className={className} {...rest}>
      {children}
    </a>
  );
}
