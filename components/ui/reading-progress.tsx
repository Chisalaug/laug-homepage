"use client";

import { useEffect, useState } from "react";

const LETTERS = ["L", "A", "U", "G"];

/** 图三版 P5 怪盗进度条：X 圆标 + LAUG 字母块 + 百分比 + 红条 + 底部小字 */
export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const read = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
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
  }, []);

  const percent = Math.round(progress * 100);
  const shown = Math.max(2, progress * 100);

  return (
    <div
      className="pointer-events-none fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-1 z-[72] w-[8.2rem] select-none [transform:skewX(-11deg)] sm:w-[15rem]"
      aria-hidden
    >
      <div className="relative overflow-hidden border-2 border-p5-white bg-p5-black/90 shadow-[5px_5px_0_rgba(11,11,12,0.55)] backdrop-blur-sm">
        {/* 黑白四边形交替底 */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: "repeating-linear-gradient(112deg,#F3F3F1 0 7px,#0B0B0C 7px 18px)",
          }}
        />
        <div className="absolute inset-0 bg-p5-black/45" />

        <div className="relative px-1.5 pb-2 pt-1.5">
          <div className="flex items-center gap-1">
            <span className="grid h-5 w-5 flex-none place-items-center rounded-full border-2 border-p5-black bg-p5-white font-display text-[10px] font-black text-p5-black">
              X
            </span>

            <span className="flex flex-none gap-[2px]">
              {LETTERS.map((letter, index) => (
                <span
                  key={letter}
                  className={`grid h-4 w-[0.82rem] place-items-center font-display text-[9px] font-black leading-none sm:h-[1.15rem] sm:w-4 sm:text-[10px] ${
                    index % 2 === 0
                      ? "bg-p5-white text-p5-black"
                      : "bg-p5-black text-p5-white ring-1 ring-p5-white/50"
                  }`}
                >
                  {letter}
                </span>
              ))}
            </span>

            <span className="ml-auto font-display text-[10px] font-black tabular-nums text-p5-red sm:text-[13px]">
              {percent}
              <span className="text-[7px] sm:text-[8px]">%</span>
            </span>
          </div>

          <div className="relative mt-1 h-[7px] border border-p5-white/60 bg-p5-black">
            <div
              className="h-full bg-p5-red transition-[width] duration-150 ease-out"
              style={{ width: `${shown}%` }}
            />
            <span className="absolute -top-[3px] h-[12px] w-[2px] bg-p5-white" style={{ left: `${shown}%` }} />
          </div>

          <p className="mt-1 font-mono text-[8px] tracking-[0.08em] text-p5-white/85">
            了解laug的进度
          </p>
        </div>
      </div>
    </div>
  );
}





