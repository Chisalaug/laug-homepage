"use client";

import { useEffect, useState } from "react";

type Phase = "typing" | "holding" | "deleting" | "waiting";

/**
 * 逐字打字 → 停留 → 逐字退格 → 下一句，每句约 3 秒。
 * 句子长度不同时按长度反推每字速度，保证整体节奏一致。
 */
export function Typewriter({
  lines,
  className = "",
  reduceMotion = false,
}: {
  lines: string[];
  className?: string;
  reduceMotion?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const [caretOn, setCaretOn] = useState(true);

  const line = lines[index % lines.length] ?? "";

  useEffect(() => {
    const timer = window.setInterval(() => setCaretOn((v) => !v), 560);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      const timer = window.setInterval(() => {
        setIndex((prev) => (prev + 1) % lines.length);
      }, 3000);
      return () => window.clearInterval(timer);
    }

    const typeMs = Math.max(18, Math.min(52, 1300 / Math.max(line.length, 1)));
    const deleteMs = Math.max(14, Math.min(40, 650 / Math.max(line.length, 1)));
    let timer = 0;

    if (phase === "typing") {
      if (count < line.length) {
        timer = window.setTimeout(() => setCount((c) => c + 1), typeMs);
      } else {
        timer = window.setTimeout(() => setPhase("holding"), 40);
      }
    } else if (phase === "holding") {
      timer = window.setTimeout(() => setPhase("deleting"), 820);
    } else if (phase === "deleting") {
      if (count > 0) {
        timer = window.setTimeout(() => setCount((c) => c - 1), deleteMs);
      } else {
        timer = window.setTimeout(() => setPhase("waiting"), 40);
      }
    } else {
      timer = window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % lines.length);
        setPhase("typing");
      }, 380);
    }

    return () => window.clearTimeout(timer);
  }, [phase, count, index, line, lines, reduceMotion]);

  useEffect(() => {
    setCaretOn(true);
  }, [index]);

  const text = reduceMotion ? line : line.slice(0, count);

  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <span className="whitespace-pre-wrap">{text}</span>
      <span
        aria-hidden
        className="ml-[3px] inline-block h-[0.95em] w-[0.45em] translate-y-[0.1em] bg-p5-red"
        style={{ opacity: caretOn ? 1 : 0.12 }}
      />
    </span>
  );
}
