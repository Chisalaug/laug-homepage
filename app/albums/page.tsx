import type { Metadata } from "next";

import { AlbumShowcase } from "@/components/album-showcase";
import { AmbientDecor } from "@/components/p5/ambient";
import { CrackLines } from "@/components/p5/crack-lines";
import { Halftone } from "@/components/p5/halftone";
import { LabelPlate } from "@/components/p5/label-plate";
import { Noise } from "@/components/p5/noise";
import { OutlineWord } from "@/components/p5/outline-word";
import { TransitionLink } from "@/components/p5/page-transition";
import { P5Star } from "@/components/p5/p5-star";
import { SiteLegal } from "@/components/ui/site-legal";
import { ALBUMS } from "@/lib/site";

export const metadata: Metadata = {
  title: "摄影图集",
  description:
    "LAUG 的六个城市旅行相册：北京、广州、西安、深圳、四川、重庆。点封面看城市介绍，再进 QQ 相册。",
};

export default function AlbumsPage() {
  return (
    <main id="top" className="relative min-h-[100svh] overflow-hidden bg-p5-black pb-32">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <Halftone density={14} color="rgba(230, 0, 18, 0.2)" />
        <CrackLines variant="red" opacity={0.4} />
        <Noise opacity={0.18} blend="screen" />
      </div>

      <AmbientDecor tone="dark" seed={2} />

      {/* 常驻悬浮的返回入口 */}
      <TransitionLink
        href="/"
        className="group fixed left-3 top-[max(0.75rem,env(safe-area-inset-top))] z-[80] inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 bg-black/45 px-4 py-2.5 font-mono text-[10px] tracking-[0.18em] text-p5-white shadow-[0_10px_26px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-colors hover:border-p5-red hover:bg-p5-red sm:left-6 sm:top-6"
      >
        <span aria-hidden>←</span>
        返回主页
      </TransitionLink>

      <OutlineWord
        className="pointer-events-none absolute -bottom-10 left-[-2%] hidden select-none lg:block"
        size="clamp(6rem, 22vw, 16rem)"
        stroke="rgba(243, 243, 241, 0.14)"
      >
        ALBUMS
      </OutlineWord>

      <div className="relative z-10 mx-auto max-w-page px-5 pt-20 sm:px-8 sm:pt-24">
        <div className="flex items-center justify-end gap-3">
          <span className="hidden items-center gap-2 sm:inline-flex">
            <P5Star size={12} variant="burst" color="#E60012" />
            <span className="font-mono text-[10px] tracking-[0.24em] text-p5-grey">
              LAUG.ROOM / PHOTO ALBUM
            </span>
          </span>
        </div>
      </div>

      <section className="relative z-10 mx-auto max-w-page px-5 pt-12 sm:px-8 lg:pt-16">
        <div className="relative">
          <LabelPlate variant="red">PHOTO ALBUM / 相册展示</LabelPlate>

          <h1 className="mt-5 flex flex-col leading-[0.9] text-p5-white">
            <span className="inline-block w-fit bg-p5-red px-4 pb-1 font-display text-[clamp(2.6rem,9vw,5.4rem)] font-black tracking-[-0.06em] shadow-[10px_10px_0_0_#0B0B0C]">
              摄影图集
            </span>
            <span className="mt-3 font-display text-[clamp(1.3rem,3.4vw,2.2rem)] font-black tracking-[-0.04em]">
              TRAVEL ALBUM ARCHIVE
            </span>
          </h1>

          <p className="mt-5 max-w-lg border-l-2 border-p5-red pl-4 text-[13px] leading-7 text-p5-white/70">
            六个城市、六本旅行相册，封面都在这儿。点封面会放大封面，右边是那座城市的介绍，底下是相册入口。
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-p5-white/20 pt-4">
            <span className="font-mono text-[10px] tracking-[0.2em] text-p5-grey">
              {String(ALBUMS.length).padStart(2, "0")} ALBUMS
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-p5-red">
              CLICK COVER TO OPEN
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-p5-grey/70">
              北京 · 广州 · 西安 · 深圳 · 四川 · 重庆
            </span>
          </div>
        </div>

        <AlbumShowcase />

        <div className="mt-16 flex flex-col items-start gap-2 border-t border-p5-white/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] tracking-[0.2em] text-p5-grey">
            LAUG.ROOM / PHOTO ARCHIVE
          </p>
          <p className="text-[11px] leading-5 text-p5-grey/70">
            相册照片保存在 QQ 相册，封面由 laug 自己设计。
          </p>
        </div>

        <div className="mt-10">
          <SiteLegal />
        </div>
      </section>
    </main>
  );
}

