"use client";

import { motion, useReducedMotion } from "framer-motion";

import { ArrowUpRightIcon, PlayIcon } from "@/components/icons";
import { P5Star } from "@/components/p5/p5-star";
import { COLLECTION } from "@/lib/site";

/**
 * 最新作品下面的长条形合集入口：左侧红色编号块 + 中间合集名 + 右侧「进入合集」。
 * 打开方式与作品卡一致：新窗口 + noopener。
 */
export function CollectionBar() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <motion.a
      href={COLLECTION.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`合集${COLLECTION.title}，共${COLLECTION.episodes}集，在新窗口打开 B 站`}
      className="group relative mt-5 flex w-full items-stretch overflow-hidden border-2 border-p5-black bg-p5-white text-p5-black shadow-[10px_10px_0_0_#0B0B0C] transition-shadow duration-200 hover:shadow-[14px_14px_0_0_#E60012]"
      whileHover={reduceMotion ? undefined : { y: -3 }}
      whileTap={reduceMotion ? undefined : { scale: 0.995 }}
    >
      <span className="p5-stripes-soft pointer-events-none absolute inset-0 opacity-30" aria-hidden />

      {/* 红色合集块 */}
      <span className="relative z-10 flex w-[4.5rem] flex-none flex-col items-center justify-center gap-1 bg-p5-red px-2 py-4 text-p5-white sm:w-20">
        <span className="p5-vertical-mixed font-mono text-[10px] tracking-[0.28em] text-p5-white/90">
          合集
        </span>
        <P5Star size={12} color="#F3F3F1" />
      </span>

      <span className="relative z-10 flex min-w-0 flex-1 flex-col justify-center gap-1 px-4 py-4 sm:flex-row sm:items-center sm:gap-5 sm:px-6">
        <span className="flex min-w-0 items-baseline gap-3">
          <span className="whitespace-nowrap font-display text-[clamp(1.05rem,2.6vw,1.6rem)] font-black leading-none tracking-[-0.03em]">
            {COLLECTION.title}
          </span>
          <span className="hidden flex-none font-mono text-[9px] tracking-[0.16em] text-p5-black/45 sm:block">
            COLLECTION
          </span>
        </span>

        <span className="flex min-w-0 items-center gap-2 font-mono text-[9px] tracking-[0.12em] text-p5-black/60 sm:ml-auto sm:gap-3 sm:text-[10px] sm:tracking-[0.14em]">
          <span className="inline-flex items-center gap-1 border border-p5-black/20 px-2 py-1">
            <span className="text-[13px] font-black leading-none text-p5-black">
              {COLLECTION.episodes}
            </span>
            集
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <PlayIcon className="h-3 w-3 text-p5-red" />
            <span className="hidden sm:inline">播放 </span>
            {COLLECTION.views}
          </span>
        </span>
      </span>

      <span className="relative z-10 flex flex-none items-center gap-2 border-l border-p5-black/15 px-2.5 sm:px-5">
        <span className="hidden font-mono text-[9px] tracking-[0.18em] text-p5-black/50 sm:block">
          {COLLECTION.note}
        </span>
        <span className="inline-flex items-center gap-1 bg-p5-black px-3 py-2 text-[10px] font-bold text-p5-white transition-colors duration-200 group-hover:bg-p5-red">
          进入合集
          <ArrowUpRightIcon className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </span>
    </motion.a>
  );
}
