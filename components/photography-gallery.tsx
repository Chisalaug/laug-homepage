"use client";

import { motion, useReducedMotion } from "framer-motion";

import { ArrowUpRightIcon } from "@/components/icons";
import { TransitionLink } from "@/components/p5/page-transition";
import { ALBUMS } from "@/lib/site";

const CENTER = (ALBUMS.length - 1) / 2;

/**
 * 相册封面横向排成「手里的一把牌」：左右叠压、微角度倾斜，右侧压在上层。
 * 点击任意一张 → /albums#<id>，进入该相册的介绍页。
 */
export function PhotographyGallery() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <div
      className="p5-hand-scroll"
      role="group"
      aria-label="六个城市的相册封面横向叠放，点击任意一张进入对应相册介绍页"
    >
      <div className="p5-hand">
        {ALBUMS.map((album, index) => {
          const offset = index - CENTER;

          return (
            <motion.div
              key={album.id}
              className="p5-hand-card group"
              style={{
                ["--tx" as string]: `calc(var(--hand-step) * ${offset})`,
                ["--rot" as string]: `calc(3deg * ${offset})`,
                ["--ty" as string]: `${-Math.abs(offset) * 4}px`,
                zIndex: 10 + index,
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: reduceMotion ? 0.2 : 0.5,
                delay: reduceMotion ? 0 : Math.abs(offset) * 0.08,
                ease: "easeOut",
              }}
            >
              <TransitionLink
                href={`/albums#${album.id}`}
                className="block outline-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-p5-red"
                aria-label={`进入${album.city}相册介绍页`}
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-p5-black">
                  <img
                    src={album.cover}
                    alt={`${album.title}·${album.subtitle}的相册封面`}
                    width={1344}
                    height={1792}
                    loading="lazy"
                    decoding="async"
                    className="p5-kenburns h-full w-full object-cover"
                    draggable={false}
                  />

                  <span
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0c]/80 via-transparent to-transparent"
                    aria-hidden
                  />

                  <span className="absolute left-0 top-0 bg-p5-black px-1.5 py-0.5 font-mono text-[8px] tracking-[0.2em] text-p5-white">
                    NO.{album.index}
                  </span>

                  <span className="absolute inset-x-2 bottom-2 flex items-end justify-between gap-2">
                    <span className="min-w-0">
                      <span className="block font-mono text-[8px] tracking-[0.18em] text-p5-red">
                        {album.date}
                      </span>
                      <span className="mt-0.5 block truncate text-[13px] font-black leading-none text-p5-white">
                        {album.city}
                      </span>
                    </span>
                    <span className="grid h-6 w-6 flex-none place-items-center bg-p5-red text-p5-white">
                      <ArrowUpRightIcon className="h-3 w-3" />
                    </span>
                  </span>
                </div>

                <div className="mt-1.5 min-w-0">
                  <span className="block truncate text-[11px] font-black leading-tight text-p5-black">
                    {album.title}
                  </span>
                  <span className="mt-1 flex items-center gap-1 font-mono text-[9px] tracking-[0.12em] text-p5-black/55">
                    <span className="h-[2px] w-2 flex-none bg-p5-red" aria-hidden />
                    <span className="truncate">{album.subtitle}</span>
                  </span>
                </div>
              </TransitionLink>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
