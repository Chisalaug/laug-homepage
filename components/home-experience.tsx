"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { HomePage } from "@/components/home-page";
import { SweepOverlay, type TransitionPhase } from "@/components/p5/page-transition";
import { WelcomeScreen } from "@/components/welcome-screen";

export function HomeExperience() {
  const [entered, setEntered] = useState(false);
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const homeRef = useRef<HTMLDivElement>(null);
  const reduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    document.body.style.overflow = entered ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [entered]);

  useEffect(() => {
    const node = homeRef.current;
    if (!node) return;

    if (entered) {
      node.removeAttribute("inert");
    } else {
      node.setAttribute("inert", "");
    }
  }, [entered]);

  function handleEnter() {
    if (entered || phase !== "idle") return;

    if (reduceMotion) {
      setEntered(true);
      return;
    }

    setPhase("cover");
    window.setTimeout(() => setEntered(true), 820);
    window.setTimeout(() => setPhase("reveal"), 940);
    window.setTimeout(() => setPhase("idle"), 1800);
  }

  return (
    <div className="relative">
      {!entered ? <WelcomeScreen onEnter={handleEnter} /> : null}

      <div
        ref={homeRef}
        aria-hidden={!entered}
        className={
          entered
            ? "relative opacity-100"
            : "pointer-events-none relative min-h-[100svh] select-none opacity-0"
        }
      >
        <HomePage entered={entered} />
      </div>

      {/* 欢迎页 → 主页，与站内路由转场共用同一套横扫动画 */}
      <SweepOverlay phase={phase} reduceMotion={reduceMotion} />
    </div>
  );
}
