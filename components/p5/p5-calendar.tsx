"use client";

import { useEffect, useState } from "react";

const WEEKDAYS = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];

function greeting(hour: number) {
  if (hour < 5) return "Midnight";
  if (hour < 11) return "Morning";
  if (hour < 14) return "Noon";
  if (hour < 18) return "Afternoon";
  return "Evening";
}

/** P5 风格日历牌：日期 / 星期 / 时段，全部取自本地时间 */
export function P5Calendar({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const date = now ?? new Date(2000, 0, 1);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const year = date.getFullYear();
  const weekday = WEEKDAYS[date.getDay()];
  const period = greeting(date.getHours());

  return (
    <div className={`relative -rotate-[4deg] ${className}`}>
      <div className="relative border-2 border-p5-black bg-p5-white text-p5-black shadow-[0.45rem_0.45rem_0_0_#0B0B0C]">
        <div className="flex items-baseline justify-between gap-3 px-3 pt-2">
          <span className="font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-black leading-none tracking-[-0.06em]">
            {month}
            <span className="text-p5-red">/</span>
            {day}
          </span>
          <span className="font-mono text-[9px] tracking-[0.22em] text-p5-black/55">{year}</span>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2 bg-p5-black px-3 py-[3px]">
          <span className="font-mono text-[9px] tracking-[0.24em] text-p5-white">{weekday}</span>
          <span className="h-[2px] w-4 bg-p5-red" aria-hidden />
        </div>

        <div className="px-3 py-1">
          <span className="font-display text-[11px] italic tracking-[0.06em] text-p5-black/80">
            {period}
          </span>
        </div>
      </div>

      <span className="absolute -right-2 -top-2 h-3 w-3 border border-p5-white/70 bg-p5-red shadow-[2px_2px_0_0_#0B0B0C]" aria-hidden />
    </div>
  );
}
