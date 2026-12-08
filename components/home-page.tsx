"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

import { CollectionBar } from "@/components/collection-bar";
import { CopyButton } from "@/components/copy-button";
import { ExternalLinkCard } from "@/components/external-link-card";
import { HeroMenu } from "@/components/hero-menu";
import {
  ApertureIcon,
  ArrowDownIcon,
  ArrowUpRightIcon,
  BilibiliIcon,
  GithubIcon,
  QqIcon,
  YoutubeIcon,
  MailIcon,
  PlayIcon,
} from "@/components/icons";
import { CrackLines } from "@/components/p5/crack-lines";
import { Halftone } from "@/components/p5/halftone";
import { AmbientDecor } from "@/components/p5/ambient";
import { LabelPlate } from "@/components/p5/label-plate";
import { Noise } from "@/components/p5/noise";
import { OutlineWord } from "@/components/p5/outline-word";
import { P5Star } from "@/components/p5/p5-star";
import { TransitionLink } from "@/components/p5/page-transition";
import { PhotographyGallery } from "@/components/photography-gallery";
import { SectionHeading } from "@/components/section-heading";
import { SectionReveal } from "@/components/section-reveal";
import { SiteHeader } from "@/components/site-header";
import { SiteLegal } from "@/components/ui/site-legal";
import { TornEdge } from "@/components/p5/torn-edge";
import {
  ALBUMS,
  CONTACT,
  FRIENDS,
  GITHUB_PROFILE,
  GITHUB_PROJECT,
  IMAGES,
  INTRO,
  LINKS,
  VIDEOS,
} from "@/lib/site";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HomePage({ entered }: { entered: boolean }) {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <>
      <SiteHeader entered={entered} />
      <main id="top" className="relative">
        <HeroMenu entered={entered} />
        <AboutSection />
        <PhotographySection />
        <WorksSection />
        <GithubSection reduceMotion={reduceMotion} />
        <FriendsSection reduceMotion={reduceMotion} />
        <ContactFooter />
        {/* 给常驻底部胶囊留出的收尾空间 */}
      </main>
    </>
  );
}

/* ============================== A. ABOUT ============================== */

function AboutSection() {
  return (
    <section id="about" className="relative isolate overflow-hidden bg-p5-black py-20 lg:py-32">
      <Noise opacity={0.2} blend="screen" />
      <div className="p5-stripes-soft absolute inset-0 opacity-40" aria-hidden />
      <AmbientDecor tone="dark" seed={2} />
      <OutlineWord
        className="pointer-events-none absolute right-[-4%] top-6 hidden select-none lg:block"
        size="clamp(4rem, 12vw, 9rem)"
        vertical
        stroke="rgba(243, 243, 241, 0.16)"
      >
        ABOUT
      </OutlineWord>

      <div className="relative z-10 mx-auto max-w-page px-5 sm:px-8">
        <SectionReveal>
          <SectionHeading
            index="01"
            eyebrow="SELF / 自我介绍"
            title="关于 laug"
            description="认识一下这间小屋的主人。"
          />

          <div className="mt-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
            {/* 破碎相框墙 */}
            <div className="relative mx-auto h-[22rem] w-full max-w-[26rem] sm:h-[26rem] lg:h-[30rem]">
              <div className="absolute left-2 top-6 w-[58%] rotate-[-7deg]">
                <div className="p5-frame">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={IMAGES.avatar}
                      alt="laug（千咲酱）的头像"
                      width={300}
                      height={300}
                      loading="lazy"
                      decoding="async"
                      className="p5-kenburns h-full w-full object-cover grayscale contrast-150 brightness-95"
                      draggable={false}
                    />
                  </div>
                </div>
              </div>

              <div className="absolute bottom-0 right-0 w-[52%] rotate-[6deg]">
                <div className="p5-frame-dark">
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={IMAGES.avatar}
                      alt=""
                      width={300}
                      height={300}
                      loading="lazy"
                      decoding="async"
                      className="p5-kenburns h-full w-full object-cover object-top grayscale contrast-[1.7]"
                      draggable={false}
                    />
                    <div className="absolute inset-0 bg-p5-red/25 mix-blend-multiply" />
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-mono text-[8px] tracking-[0.2em] text-p5-grey">
                      FRAME / 002
                    </span>
                    <P5Star size={10} color="#E60012" />
                  </div>
                </div>
              </div>

              <div className="absolute left-[30%] top-[46%] z-10 w-[38%] rotate-[2deg]">
                <div className="border border-p5-white/70 bg-p5-black p-1.5 shadow-[8px_8px_0_0_#E60012]">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={IMAGES.avatar}
                      alt=""
                      width={300}
                      height={300}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full scale-150 object-cover object-bottom grayscale contrast-[1.4]"
                      draggable={false}
                    />
                  </div>
                </div>
              </div>

              <CrackLines variant="red" opacity={0.55} className="z-20" />

              <span className="absolute -left-1 top-0 z-20">
                <LabelPlate variant="red">FRAME WALL</LabelPlate>
              </span>
            </div>

            {/* 介绍文字 */}
            <div className="relative">
              <div className="flex items-center gap-3">
                <P5Star size={16} variant="burst" color="#E60012" />
                <span className="font-mono text-[10px] tracking-[0.24em] text-p5-grey">
                  HELLO, I&apos;M LAUG
                </span>
              </div>

              <p className="mt-6 border-l-2 border-p5-red pl-5 text-[14px] leading-8 text-p5-white/85 sm:text-[15px] sm:leading-9">
                {INTRO}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={LINKS.bilibili}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p5-button-red group w-fit text-sm font-extrabold"
                >
                  <span className="[transform:skewX(8deg)] inline-flex items-center gap-2">
                    <BilibiliIcon className="h-5 w-5" />
                    我的B站主页
                    <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
                <a href="#works" className="p5-button-ghost group w-fit text-sm font-extrabold">
                  <span className="[transform:skewX(8deg)] inline-flex items-center gap-2">
                    看看最新作品
                    <ArrowDownIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                  </span>
                </a>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {["动漫", "科技数码", "旅行摄影", "动漫区UP主"].map((tag, index) => (
                  <div
                    key={tag}
                    className="border border-p5-white/20 bg-p5-black/60 px-3 py-3"
                  >
                    <span className="block font-mono text-[8px] tracking-[0.2em] text-p5-red">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-1 block text-[12px] font-semibold text-p5-white/90">
                      {tag}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 h-px w-full p5-hairline-red" />
              <p className="mt-3 font-mono text-[10px] tracking-[0.2em] text-p5-grey">
                LAUG.ROOM / PROFILE
              </p>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

/* ============================== C. WORKS ============================== */

function WorksSection() {
  return (
    <section
      id="works"
      className="relative isolate overflow-hidden bg-p5-grey py-20 text-p5-black lg:py-28"
    >
      <div className="p5-grid-lines absolute inset-0 opacity-45" aria-hidden />
      <TornEdge position="top" color="#0B0B0C" teeth={30} height={26} />
      <Halftone density={16} dotRatio={0.3} color="rgba(11,11,12,0.22)" />
      <AmbientDecor tone="light" seed={1} />
      <OutlineWord
        className="pointer-events-none absolute bottom-2 right-[-2%] hidden lg:block"
        size="clamp(5rem, 14vw, 11rem)"
        stroke="rgba(11, 11, 12, 0.28)"
      >
        WORKS
      </OutlineWord>

      <div className="relative z-10 mx-auto max-w-page px-5 sm:px-8">
        <SectionReveal>
          <SectionHeading
            index="03"
            eyebrow="BILIBILI / 最新作品"
            title="最新作品"
            description="最近的三条投稿。点击卡片，会先展开，再打开 B 站。"
            tone="light"
          />

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="inline-flex w-fit items-center gap-2 self-start border border-p5-black/30 bg-p5-black px-3 py-1.5 font-mono text-[9px] tracking-[0.16em] text-p5-white [transform:skewX(-8deg)]">
              <span className="inline-block [transform:skewX(8deg)]">
                <PlayIcon className="mr-1.5 inline h-3 w-3 text-p5-red" />3 VIDEOS / CLICK TO OPEN
              </span>
            </span>
            <a
              href={LINKS.bilibili}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit items-center gap-1.5 text-xs font-bold text-p5-black"
            >
              前往我的B站主页
              <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {VIDEOS.map((video, index) => (
              <ExternalLinkCard
                key={video.href}
                href={video.href}
                title={video.title}
                imageSrc={video.cover}
                imageAlt={video.coverAlt}
                badge="BILIBILI"
                platform="bilibili"
                meta={`播放量 ${video.views}`}
                metaSecondary={`弹幕 ${video.danmaku}`}
                actionLabel="在 B站打开"
                index={index + 1}
              />
            ))}
          </div>

          <CollectionBar />
        </SectionReveal>
      </div>
    </section>
  );
}

/* ============================== D. GITHUB ============================== */

function GithubSection({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <section
      id="github"
      className="relative isolate overflow-hidden bg-p5-paper py-20 text-p5-black lg:py-28"
    >
      <Noise opacity={0.2} blend="multiply" />
      <AmbientDecor tone="light" seed={2} />
      <OutlineWord
        className="pointer-events-none absolute right-[-3%] top-10 hidden select-none lg:block"
        size="clamp(5rem, 16vw, 13rem)"
        stroke="rgba(11, 11, 12, 0.22)"
      >
        PROJECT
      </OutlineWord>

      <div className="relative z-10 mx-auto max-w-page px-5 sm:px-8">
        <SectionReveal>
          <SectionHeading
            index="04"
            eyebrow="GITHUB / 代码与项目"
            title="GitHub"
            description="代码、项目和一些折腾记录。点击项目卡片，同样会先展开再跳转。"
            tone="light"
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-10">
            {/* 登场人物式立绘 */}
            <motion.a
              href={GITHUB_PROFILE.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative mx-auto block w-full max-w-[21rem]"
              whileHover={reduceMotion ? undefined : { y: -4 }}
              whileTap={reduceMotion ? undefined : { scale: 0.99 }}
              aria-label="访问 Chisalaug 的 GitHub 主页，在新窗口打开"
            >
              <div className="relative border-2 border-p5-black bg-p5-white p-3 shadow-[10px_10px_0_0_#0B0B0C]">
                <div className="relative aspect-[4/5] overflow-hidden bg-p5-black">
                  <div className="absolute inset-0 p5-stripes opacity-60" aria-hidden />
                  <div className="absolute inset-0 flex items-center justify-center p-6">
                    <img
                      src={GITHUB_PROFILE.avatar}
                      alt={GITHUB_PROFILE.avatarAlt}
                      width={1080}
                      height={1080}
                      loading="lazy"
                      decoding="async"
                      className="p5-kenburns h-full w-full object-contain grayscale contrast-[1.35] mix-blend-luminosity"
                      draggable={false}
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-p5-black/85 px-3 py-2">
                    <p className="font-mono text-[9px] tracking-[0.24em] text-p5-grey">
                      CHARACTER / GITHUB
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[9px] tracking-[0.22em] text-p5-black/55">
                      登场人物
                    </p>
                    <p className="mt-1 text-xl font-black leading-none">
                      {GITHUB_PROFILE.name}
                    </p>
                  </div>
                  <GithubIcon className="h-5 w-5 text-p5-black/70" />
                </div>

                <div className="mt-3 flex flex-wrap gap-2 border-t border-p5-black/20 pt-3">
                  {["CODE", "PROJECTS", "NOTES"].map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[8px] tracking-[0.16em] text-p5-black/55"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <span className="absolute -bottom-4 -right-4 bg-p5-red px-3 py-1 font-mono text-[9px] tracking-[0.18em] text-p5-white shadow-[5px_5px_0_0_#0B0B0C]">
                  访问主页 ↗
                </span>
              </div>
            </motion.a>

            {/* 黑底白字项目名牌 */}
            <div className="flex flex-col gap-4">
              <ProjectPlate
                href={GITHUB_PROJECT.href}
                title={`${GITHUB_PROJECT.title} · ${GITHUB_PROJECT.subtitle}`}
                description={GITHUB_PROJECT.description}
                meta={GITHUB_PROJECT.meta}
                reduceMotion={reduceMotion}
              />

              <div className="border-2 border-p5-black bg-p5-white p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[9px] tracking-[0.22em] text-p5-black/55">
                    PROFILE NOTE
                  </span>
                  <P5Star size={14} color="#E60012" />
                </div>
                <p className="mt-3 text-[13px] leading-6 text-p5-black/70">
                  代码、项目和一些折腾记录，都在这里。
                </p>
                <a
                  href={GITHUB_PROFILE.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 border-b-2 border-p5-black pb-1 text-[12px] font-bold text-p5-black transition-colors hover:text-p5-red hover:border-p5-red"
                >
                  访问 GitHub 主页
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

function ProjectPlate({
  href,
  title,
  description,
  meta,
  reduceMotion,
}: {
  href: string;
  title: string;
  description: string;
  meta: string;
  reduceMotion: boolean;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block bg-p5-black p-6 text-p5-white shadow-[10px_10px_0_0_#E60012]"
      whileHover={reduceMotion ? undefined : { y: -4 }}
      whileTap={reduceMotion ? undefined : { scale: 0.99 }}
      aria-label={`${title}，在新窗口打开 GitHub`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="bg-p5-red px-2 py-1 font-mono text-[9px] tracking-[0.2em] text-p5-white [transform:skewX(-8deg)]">
          <span className="inline-block [transform:skewX(8deg)]">PROJECT / 01</span>
        </span>
        <GithubIcon className="h-5 w-5 text-p5-grey" />
      </div>

      <h3 className="mt-5 text-[clamp(1.15rem,2.4vw,1.6rem)] font-black leading-tight tracking-[-0.03em]">
        {title}
      </h3>

      <p className="mt-3 max-w-md text-[12px] leading-6 text-p5-grey">{description}</p>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-p5-white/20 pt-4">
        <span className="font-mono text-[9px] tracking-[0.2em] text-p5-grey">{meta}</span>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-p5-white transition-colors group-hover:text-p5-red">
          打开项目
          <ArrowUpRightIcon className="h-3.5 w-3.5" />
        </span>
      </div>

      <OutlineWord
        className="pointer-events-none absolute -bottom-3 right-1 opacity-60"
        size="3.4rem"
        stroke="rgba(230, 0, 18, 0.45)"
      >
        GH
      </OutlineWord>
    </motion.a>
  );
}

/* ============================== C. PHOTO ALBUM ============================== */

function PhotographySection() {
  return (
    <section
      id="photography"
      className="relative isolate overflow-hidden bg-p5-black pb-20 pt-20 lg:pb-28 lg:pt-28"
    >
      <Halftone density={18} dotRatio={0.28} color="rgba(230, 0, 18, 0.22)" />
      <Noise opacity={0.18} blend="screen" />
      <AmbientDecor tone="dark" seed={3} />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-p5-red" aria-hidden />

      <OutlineWord
        className="pointer-events-none absolute right-[-3%] top-8 hidden select-none lg:block"
        size="clamp(4.5rem, 13vw, 10rem)"
        stroke="rgba(243, 243, 241, 0.14)"
      >
        ALBUM
      </OutlineWord>

      <div className="relative z-10 mx-auto max-w-page px-5 sm:px-8">
        <SectionReveal>
          <SectionHeading
            index="02"
            eyebrow="PHOTO ALBUM / 六个城市"
            title="摄影图集"
            description="北京、广州、西安、深圳、四川、重庆。六本旅行相册横向排开，点封面进入对应相册的介绍页。"
          />
        </SectionReveal>
      </div>

      <div className="relative z-10 mx-auto mt-8 max-w-page px-3 sm:px-6 lg:mt-12">
        <PhotographyGallery />
        <p className="mt-2 px-2 font-mono text-[9px] tracking-[0.2em] text-p5-grey/80 lg:hidden">
          ← 左右滑动查看全部六本相册
        </p>
      </div>

      <div className="relative z-10 mx-auto max-w-page px-5 pt-8 sm:px-8 lg:pt-12">
        <div className="flex flex-col items-center gap-5 text-center">
          <p className="font-serif text-[clamp(1.35rem,2.8vw,1.9rem)] font-bold tracking-[0.12em] text-p5-white">
            六个城市 <span className="text-p5-red">/</span> SIX CITIES
          </p>
          <p className="max-w-md border-l-2 border-p5-red pl-3 text-left text-[12px] leading-6 text-p5-white/65">
            每个城市一本相册，照片都在 QQ 相册里。也可以直接进相册总览，慢慢翻。
          </p>

          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[10px] tracking-[0.2em] text-p5-grey">
            {ALBUMS.map((album) => (
              <TransitionLink
                key={album.id}
                href={`/albums#${album.id}`}
                className="transition-colors hover:text-p5-white"
              >
                {album.city}
              </TransitionLink>
            ))}
          </div>

          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <TransitionLink
              href="/albums"
              className="p5-button-red group text-sm font-extrabold"
            >
              <span className="[transform:skewX(8deg)] inline-flex items-center gap-2">
                <ApertureIcon className="h-4 w-4" />
                查看全部相册
                <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </TransitionLink>
            <a
              href={LINKS.bilibili}
              target="_blank"
              rel="noopener noreferrer"
              className="p5-button-ghost text-sm font-extrabold"
            >
              <span className="[transform:skewX(8deg)] inline-flex items-center gap-2">
                <BilibiliIcon className="h-4 w-4" />
                我的B站主页
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================== F. FRIENDS ============================== */

function FriendsSection({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <section
      id="friends"
      className="relative isolate overflow-hidden bg-p5-red py-20 lg:py-28"
    >
      <div className="p5-stripes absolute inset-0 opacity-25" aria-hidden />
      <Halftone density={14} dotRatio={0.3} color="rgba(11,11,12,0.2)" />
      <Noise opacity={0.18} blend="multiply" />
      <AmbientDecor tone="red" seed={3} />

      <div className="relative z-10 mx-auto max-w-page px-5 sm:px-8">
        <SectionReveal>
          <div className="flex flex-col gap-4 border-b-2 border-p5-black/30 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <LabelPlate variant="black">FRIENDS / 推荐UP主</LabelPlate>
              <h2 className="mt-4 text-[clamp(1.9rem,4.4vw,3rem)] font-black leading-none text-p5-white">
                友链 <span className="text-p5-black">/</span> 推荐UP主
              </h2>
            </div>
            <p className="max-w-sm border-l-2 border-p5-white/60 pl-3 text-[13px] leading-6 text-p5-white/85">
              B站没有传统网站友链功能，这个模块作为「推荐UP主 / 友链」展示。点击标签，在新窗口打开。
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {FRIENDS.map((friend, index) => (
              <motion.a
                key={friend.href}
                href={friend.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-stretch"
                whileHover={reduceMotion ? undefined : { y: -4 }}
                whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                aria-label={`访问${friend.name}的B站主页，在新窗口打开`}
              >
                <span className="flex w-12 flex-none items-center justify-center bg-p5-black">
                  <BilibiliIcon className="h-4 w-4 text-p5-white" />
                </span>
                <span className="relative flex flex-1 items-center justify-between gap-3 bg-p5-black px-4 py-4 transition-colors duration-150 group-hover:bg-p5-white [transform:skewX(-8deg)]">
                  <span className="min-w-0 [transform:skewX(8deg)]">
                    <span className="block font-mono text-[8px] tracking-[0.24em] text-p5-red group-hover:text-p5-black/60">
                      RECOMMEND / {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-1 block truncate text-base font-black text-p5-white group-hover:text-p5-black sm:text-lg">
                      {friend.name}
                    </span>
                  </span>
                  <span className="flex flex-none items-center gap-2 [transform:skewX(8deg)]">
                    <span className="hidden font-mono text-[9px] tracking-[0.16em] text-p5-grey group-hover:text-p5-black/60 sm:block">
                      去B站看看
                    </span>
                    <ArrowUpRightIcon className="h-4 w-4 text-p5-white group-hover:text-p5-black" />
                  </span>
                </span>
              </motion.a>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

/* ============================== G. CONTACT ============================== */

function ContactFooter() {
  return (
    <footer
      id="contact"
      className="relative isolate overflow-hidden bg-p5-red pt-20 lg:pt-28"
    >
      <CrackLines variant="black" opacity={0.28} />
      <Halftone density={15} dotRatio={0.28} color="rgba(11,11,12,0.18)" />
      <Noise opacity={0.2} blend="multiply" />
      <AmbientDecor tone="red" seed={1} />

      <div className="relative z-10 mx-auto max-w-page px-5 sm:px-8">
        <SectionReveal>
          <div className="flex flex-col gap-4 border-b-2 border-p5-black/30 pb-6">
            <LabelPlate variant="black">CONTACT / 联系方式</LabelPlate>
            <h2 className="text-[clamp(2rem,5vw,3.4rem)] font-black leading-[0.95] text-p5-white">
              来打个招呼吧
            </h2>
            <p className="max-w-md border-l-2 border-p5-black/50 pl-3 text-[13px] leading-6 text-p5-black/85">
              QQ、邮箱与 YouTube。网页外链都会在新窗口打开。
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <CopyContactCard
              label="QQ"
              title="QQ"
              value={CONTACT.qq}
              copyLabel="复制QQ号"
              icon={<QqIcon className="h-4 w-4" />}
            />
            <ContactLinkCard
              label="EMAIL"
              title="邮箱"
              value={CONTACT.email}
              href={`mailto:${CONTACT.email}`}
              actionLabel="发送邮件"
              icon={<MailIcon className="h-4 w-4" />}
            />
            <ContactLinkCard
              label="YOUTUBE"
              title="YouTube"
              value={CONTACT.youtube}
              href={CONTACT.youtube}
              actionLabel="打开 YouTube"
              icon={<YoutubeIcon className="h-4 w-4" />}
              external
            />
            <CopyContactCard
              label="QQ GROUP"
              title="QQ群"
              value={CONTACT.qqGroup}
              copyLabel="复制QQ群号"
              icon={<QqIcon className="h-4 w-4" />}
            />
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t-2 border-p5-black/25 py-6 text-[11px] text-p5-black/70 sm:flex-row sm:items-center sm:justify-between sm:pb-28">
            <p className="font-mono text-[10px] tracking-[0.2em] text-p5-white">
              LAUG的小窝 <span className="text-p5-black">/ LAUG.ROOM</span>
            </p>
            <p className="leading-5">动漫 · 科技数码 · 旅行摄影 · 动漫区UP主</p>
            <p className="font-mono text-[9px] tracking-[0.2em]">© 2026 LAUG</p>
          </div>

          <div className="pb-20">
            <div className="mx-auto w-fit max-w-full bg-p5-black/90 px-5 py-3">
              <SiteLegal tone="light" />
            </div>
          </div>
        </SectionReveal>
      </div>
    </footer>
  );
}

function CopyContactCard({
  label,
  title,
  value,
  copyLabel,
  icon,
}: {
  label: string;
  title: string;
  value: string;
  copyLabel: string;
  icon: ReactNode;
}) {
  return (
    <div className="relative flex min-h-[13rem] flex-col border-2 border-p5-black bg-p5-white p-5 text-p5-black shadow-[8px_8px_0_0_#0B0B0C]">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[9px] tracking-[0.24em] text-p5-black/55">
          {label}
        </span>
        <span className="grid h-7 w-7 place-items-center bg-p5-black text-p5-white">
          {icon}
        </span>
      </div>

      <div className="my-auto pt-8">
        <p className="text-[11px] font-semibold text-p5-black/60">{title}</p>
        <p className="mt-2 break-all font-display text-[clamp(1.05rem,2vw,1.35rem)] font-black tracking-[-0.02em]">
          {value}
        </p>
      </div>

      <div className="mt-6 flex justify-end">
        <CopyButton value={value} label={copyLabel} />
      </div>
    </div>
  );
}

function ContactLinkCard({
  label,
  title,
  value,
  href,
  actionLabel,
  icon,
  external = false,
}: {
  label: string;
  title: string;
  value: string;
  href: string;
  actionLabel: string;
  icon: ReactNode;
  external?: boolean;
}) {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <motion.a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group relative flex min-h-[13rem] flex-col border-2 border-p5-black bg-p5-white p-5 text-p5-black shadow-[8px_8px_0_0_#0B0B0C]"
      whileHover={reduceMotion ? undefined : { y: -4 }}
      whileTap={reduceMotion ? undefined : { scale: 0.985 }}
      aria-label={`${actionLabel}${external ? "，在新窗口打开" : ""}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[9px] tracking-[0.24em] text-p5-black/55">
          {label}
        </span>
        <span className="grid h-7 w-7 place-items-center bg-p5-black text-p5-white">
          {icon}
        </span>
      </div>

      <div className="my-auto pt-8">
        <p className="text-[11px] font-semibold text-p5-black/60">{title}</p>
        <p className="mt-2 break-all text-[13px] font-semibold leading-6 text-p5-black">
          {value}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-p5-black/25 pt-3">
        <span className="text-[10px] font-bold text-p5-black/60 transition-colors group-hover:text-p5-red">
          {actionLabel}
        </span>
        <ArrowUpRightIcon className="h-3.5 w-3.5 text-p5-black/50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </motion.a>
  );
}




