"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";

import { ApertureIcon, ArrowUpRightIcon } from "@/components/icons";
import { LabelPlate } from "@/components/p5/label-plate";
import { P5Star } from "@/components/p5/p5-star";
import { ALBUMS, getAlbum } from "@/lib/site";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * 相册展示：先把六个封面按 P5 风格列出来；
 * 点封面 → 页面内展开该相册介绍（左大图 + 右城市介绍 + 「查看相册」外链）。
 * 支持 /albums#beijing 这样的锚点直达。
 */
export function AlbumShowcase() {
  const reduceMotion = Boolean(useReducedMotion());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = selectedId ? getAlbum(selectedId) : undefined;
  const selectedIndex = selected ? ALBUMS.findIndex((a) => a.id === selected.id) : -1;

  const scrollToDetail = useCallback(() => {
    const node = document.getElementById("album-detail");
    if (!node) return;
    node.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }, [reduceMotion]);

  // 进页面时读取 hash：/albums#beijing 直接展开并滚到介绍区
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && getAlbum(hash)) {
      setSelectedId(hash);
      window.setTimeout(scrollToDetail, reduceMotion ? 0 : 260);
    }
  }, [reduceMotion, scrollToDetail]);

  const select = useCallback(
    (id: string) => {
      setSelectedId(id);
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `#${id}`);
      }
      window.setTimeout(scrollToDetail, reduceMotion ? 0 : 80);
    },
    [reduceMotion, scrollToDetail],
  );

  const step = useCallback(
    (direction: -1 | 1) => {
      if (selectedIndex < 0) return;
      const next = (selectedIndex + direction + ALBUMS.length) % ALBUMS.length;
      select(ALBUMS[next].id);
    },
    [selectedIndex, select],
  );

  return (
    <>
      {/* 封面列表 */}
      <div className="mt-10 grid gap-y-9 gap-x-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12 lg:gap-x-7">
        {ALBUMS.map((album, index) => {
          const active = album.id === selectedId;

          return (
            <button
              key={album.id}
              type="button"
              onClick={() => select(album.id)}
              aria-pressed={active}
              aria-label={`查看${album.city}相册介绍`}
              className={
                "group relative block w-full bg-p5-white p-2.5 text-left text-p5-black outline-none transition-[box-shadow,transform] duration-200 " +
                (index % 2 === 1 ? " rotate-[0.9deg]" : " rotate-[-0.9deg]") +
                (active
                  ? " shadow-[12px_12px_0_0_#E60012]"
                  : " shadow-[9px_9px_0_0_#0B0B0C] hover:shadow-[12px_12px_0_0_#E60012]")
              }
            >
              <span className="relative block aspect-[3/4] overflow-hidden bg-p5-black">
                <img
                  src={album.cover}
                  alt={`${album.title}·${album.subtitle}的相册封面`}
                  width={1344}
                  height={1792}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover grayscale-[0.15] transition-[filter,transform] duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
                  draggable={false}
                />

                <span className="absolute left-0 top-0 bg-p5-black px-2 py-1 font-mono text-[8px] tracking-[0.2em] text-p5-white">
                  ALBUM / {album.index}
                </span>

                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b0b0c] via-[#0b0b0c]/70 to-transparent px-3 pb-2.5 pt-8">
                  <span className="block font-mono text-[9px] tracking-[0.2em] text-p5-red">
                    {album.date}
                  </span>
                  <span className="mt-1 block text-[15px] font-black leading-none text-p5-white">
                    {album.city}
                  </span>
                </span>

                {active ? (
                  <span className="absolute right-1.5 top-1.5 bg-p5-red px-2 py-1 font-mono text-[8px] tracking-[0.16em] text-p5-white [transform:skewX(-8deg)]">
                    <span className="inline-block [transform:skewX(8deg)]">OPEN</span>
                  </span>
                ) : null}
              </span>

              <span className="mt-2 flex items-end justify-between gap-2">
                <span className="min-w-0">
                  <span className="block truncate text-[13px] font-black leading-tight">
                    {album.title}
                  </span>
                  <span className="mt-1 block truncate font-mono text-[9px] tracking-[0.14em] text-p5-black/50">
                    {album.subtitle}
                  </span>
                </span>
                <span className="flex-none font-mono text-[8px] tracking-[0.16em] text-p5-black/40">
                  QQ ALBUM
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* 介绍区 */}
      <div id="album-detail" className="mt-16 scroll-mt-10 lg:mt-24">
        <AnimatePresence mode="wait" initial={false}>
          {selected ? (
            <motion.article
              key={selected.id}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -18 }}
              transition={{ duration: reduceMotion ? 0.15 : 0.42, ease: EASE }}
              className="relative border-2 border-p5-white/25 bg-p5-black/70 p-4 sm:p-6 lg:p-8"
              aria-label={`${selected.city}相册介绍`}
            >
              <div className="pointer-events-none absolute inset-0 opacity-[0.08] p5-stripes" aria-hidden />

              <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-p5-white/20 pb-3">
                <LabelPlate variant="red">{`ALBUM / ${selected.index}`}</LabelPlate>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-[9px] tracking-[0.2em] text-p5-grey">
                    {String(selectedIndex + 1).padStart(2, "0")} / {String(ALBUMS.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="grid h-11 w-11 place-items-center border border-p5-white/30 text-p5-white transition-colors hover:border-p5-red hover:text-p5-red"
                    aria-label="上一个相册"
                  >
                    <span aria-hidden>←</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="grid h-11 w-11 place-items-center border border-p5-white/30 text-p5-white transition-colors hover:border-p5-red hover:text-p5-red"
                    aria-label="下一个相册"
                  >
                    <span aria-hidden>→</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(null);
                      window.history.replaceState(null, "", window.location.pathname);
                    }}
                    className="grid h-11 w-11 place-items-center border border-p5-white/30 text-p5-white transition-colors hover:border-p5-red hover:text-p5-red"
                    aria-label="收起相册介绍"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
                      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="relative mt-6 grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-start lg:gap-12">
                {/* 放大封面 */}
                <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
                  <div className="relative bg-p5-white p-2.5 shadow-[14px_14px_0_0_#E60012]">
                    <div className="relative aspect-[3/4] overflow-hidden bg-p5-black">
                      <img
                        src={selected.cover}
                        alt={`${selected.title}·${selected.subtitle}的相册封面大图`}
                        width={1344}
                        height={1792}
                        loading="lazy"
                        decoding="async"
                        className="p5-kenburns h-full w-full object-cover"
                        draggable={false}
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-[9px] tracking-[0.16em] text-p5-black/55">
                        {selected.date}
                      </span>
                      <P5Star size={12} color="#E60012" />
                    </div>
                  </div>

                  <span className="absolute -left-2 -top-2 bg-p5-red px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] text-p5-white shadow-[4px_4px_0_0_#0B0B0C]">
                    COVER
                  </span>
                </div>

                {/* 城市介绍 */}
                <div className="min-w-0">
                  <span className="font-mono text-[10px] tracking-[0.24em] text-p5-red">
                    {selected.city} / TRAVEL ALBUM
                  </span>

                  <h2 className="mt-3 text-[clamp(1.6rem,4vw,2.6rem)] font-black leading-[1.05] tracking-[-0.03em] text-p5-white">
                    {selected.title}
                  </h2>
                  <p className="mt-2 font-display text-[clamp(0.95rem,2vw,1.2rem)] font-bold tracking-[0.04em] text-p5-grey">
                    {selected.subtitle}
                  </p>

                  <p className="mt-5 border-l-4 border-p5-red pl-4 text-[14px] leading-8 text-p5-white/85 sm:text-[15px]">
                    {selected.intro}
                  </p>

                  <p className="mt-5 font-serif text-[13px] italic leading-6 text-p5-grey">
                    “{selected.blurb}”
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={selected.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p5-button-red group text-sm font-extrabold"
                      aria-label={`在新窗口打开${selected.title}相册`}
                    >
                      <span className="[transform:skewX(8deg)] inline-flex items-center gap-2">
                        <ApertureIcon className="h-4 w-4" />
                        查看相册
                        <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </a>

                    <span className="font-mono text-[9px] tracking-[0.16em] text-p5-grey">
                      QQ 相册 · 新窗口打开
                    </span>
                  </div>

                  <p className="mt-4 text-[11px] leading-5 text-p5-grey/70">
                    手机端打开 QQ 相册可能需要先在浏览器里登录 QQ 账号。
                  </p>

                  <div className="mt-8 grid grid-cols-3 gap-2 border-t border-p5-white/20 pt-4">
                    {[
                      { label: "DATE / 拍摄", value: selected.date },
                      { label: "CITY / 城市", value: selected.city },
                      { label: "ALBUM / 编号", value: `NO.${selected.index}` },
                    ].map((meta) => (
                      <div key={meta.label} className="border border-p5-white/15 px-2.5 py-2">
                        <span className="block font-mono text-[8px] tracking-[0.16em] text-p5-red">
                          {meta.label}
                        </span>
                        <span className="mt-1 block truncate text-[12px] font-bold text-p5-white/90">
                          {meta.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ) : (
            <motion.div
              key="album-stack"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="border border-p5-white/20 bg-p5-black/60 px-5 py-10 text-center"
            >
              <span className="mx-auto grid h-12 w-12 place-items-center bg-p5-red text-p5-white">
                <ApertureIcon className="h-5 w-5" />
              </span>
              <p className="mt-4 font-serif text-[clamp(1.1rem,2.4vw,1.4rem)] font-bold tracking-[0.1em] text-p5-white">
                选一本相册翻开
              </p>
              <p className="mx-auto mt-2 max-w-sm text-[12px] leading-6 text-p5-grey">
                点上面的任意一张封面，这里会放大封面，并展开那座城市的介绍和相册入口。
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
