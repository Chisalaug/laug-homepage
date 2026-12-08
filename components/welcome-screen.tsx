"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

import { ArrowUpRightIcon, SparkleIcon } from "@/components/icons";
import { CrackLines } from "@/components/p5/crack-lines";
import { Halftone } from "@/components/p5/halftone";
import { Float } from "@/components/p5/float";
import { LabelPlate } from "@/components/p5/label-plate";
import { Noise } from "@/components/p5/noise";
import { OutlineWord } from "@/components/p5/outline-word";
import { P5Star } from "@/components/p5/p5-star";
import { IMAGES } from "@/lib/site";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function WelcomeScreen({ onEnter }: { onEnter: () => void }) {
  const reduceMotion = Boolean(useReducedMotion());

  const screenVariants: Variants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: { duration: reduceMotion ? 0.15 : 0.5, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      transition: { duration: reduceMotion ? 0.15 : 0.3, ease: "easeIn" },
    },
  };

  const containerVariants: Variants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.13,
        delayChildren: reduceMotion ? 0 : 0.22,
      },
    },
  };

  const itemVariants: Variants = reduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.2 } },
      }
    : {
        initial: { opacity: 0, y: 36, rotate: -1.5 },
        animate: {
          opacity: 1,
          y: 0,
          rotate: 0,
          transition: { duration: 1, ease: EASE },
        },
      };

  const avatarVariants: Variants = reduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.2 } },
      }
    : {
        initial: { opacity: 0, x: 70, rotate: 8, scale: 0.94 },
        animate: {
          opacity: 1,
          x: 0,
          rotate: -2.5,
          scale: 1,
          transition: { duration: 1.2, ease: EASE, delay: 0.12 },
        },
      };

  return (
    <motion.div
      className="fixed inset-0 z-[100] overflow-hidden bg-p5-red"
      variants={screenVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
    >
      {/* 红底材质：网点 + 裂纹 + 颗粒 */}
      <Halftone density={13} dotRatio={0.36} color="rgba(11,11,12,0.34)" />
      <CrackLines variant="white" opacity={0.42} strokeWidth={1.1} />
      <Noise opacity={0.22} blend="multiply" />

      {/* 漂浮物：红色/黑色色条、星星、纸片 */}
      <FloatingProps reduceMotion={reduceMotion} />

      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <OutlineWord
          className="absolute -bottom-8 left-[-2%]"
          size="clamp(8rem, 26vw, 22rem)"
          stroke="rgba(11, 11, 12, 0.42)"
          strokeWidth={2}
        >
          LAUG
        </OutlineWord>
      </div>

      <div className="relative z-10 mx-auto flex h-full w-full max-w-page flex-col px-5 py-6 sm:px-8 sm:py-8">
        <div className="flex items-center justify-between gap-4">
          <LabelPlate variant="black">LAUG.ROOM / ENTRY</LabelPlate>
          <span className="hidden font-mono text-[10px] tracking-[0.24em] text-p5-black/60 sm:block">
            FRAME 001 · 2026
          </span>
        </div>

        <motion.div
          className="grid flex-1 items-center gap-8 py-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12"
          variants={containerVariants}
          initial="initial"
          animate="animate"
        >
          {/* 左侧竖排标语 */}
          <div className="relative flex flex-col gap-6">
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <P5Star size={18} variant="burst" color="#0B0B0C" />
              <span className="font-mono text-[10px] tracking-[0.3em] text-p5-black/70">
                WELCOME TO / 欢迎光临
              </span>
            </motion.div>

            <motion.h1
              id="welcome-title"
              variants={itemVariants}
              className="flex flex-col gap-4 text-p5-black"
            >
              <span className="hidden select-none gap-5 lg:flex">
                <span className="p5-vertical whitespace-nowrap border-l-[6px] border-p5-black py-2 pl-4 text-[clamp(1.9rem,3.2vw,2.8rem)] font-black leading-none">
                  欢迎来到
                </span>
                <span className="p5-vertical whitespace-nowrap pt-1 text-[clamp(1.7rem,3vw,2.5rem)] font-black leading-none">
                  LAUG的小屋
                </span>
              </span>
              <span className="text-[clamp(2.1rem,10vw,3.2rem)] font-black leading-[0.95] tracking-[-0.05em] lg:hidden">
                欢迎来到
                <br />
                <span className="inline-block -skew-x-6 bg-p5-black px-2 py-0.5 text-p5-white">
                  laug 的小屋
                </span>
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="max-w-md border-l-4 border-p5-white bg-p5-black/85 px-4 py-3 text-[13px] leading-7 text-p5-white/90 sm:text-sm"
            >
              动漫、科技数码、旅行摄影，还有一些想认真做好的作品。推门进来，随便逛逛。
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col items-start gap-5">
              <div className="[transform:skewX(-8deg)]">
                <button
                  type="button"
                  onClick={onEnter}
                  className="group relative inline-flex items-center gap-3 bg-p5-black px-9 py-4 text-p5-white shadow-[8px_8px_0_0_rgba(11,11,12,0.6)] transition-[background-color,color,box-shadow] duration-150 hover:bg-p5-white hover:text-p5-black hover:shadow-[8px_8px_0_0_#0B0B0C] focus-visible:outline focus-visible:outline-4 focus-visible:outline-p5-black"
                >
                  <span className="[transform:skewX(8deg)] font-display text-2xl font-black tracking-[0.18em] group-hover:animate-p5-jitter">
                    ENTER
                  </span>
                  <ArrowUpRightIcon className="h-5 w-5 [transform:skewX(8deg)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </div>
              <span className="hidden bg-p5-black px-2.5 py-1 font-mono text-[10px] leading-5 tracking-[0.16em] text-p5-white/75 sm:block">
                PRESS ENTER · 点击进入 LAUG.ROOM
              </span>
            </motion.div>
          </div>

          {/* 右侧头像：灰度高对比 + 红色错位描边 */}
          <motion.div
            variants={avatarVariants}
            className="relative mx-auto w-full max-w-[19rem] sm:max-w-[23rem] lg:max-w-[26rem]"
          >
            <div className="absolute -right-6 -top-6 z-20 hidden sm:block">
              <span className="p5-label-red">LAUG / 千咲酱</span>
            </div>

            <div className="relative">
              <Float amplitude={10} sway={4} rotate={1.1} duration={12}>
              <div className="p5-duotone p5-poster relative overflow-hidden border-[6px] border-p5-white bg-p5-white shadow-[14px_14px_0_0_#0B0B0C]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={IMAGES.avatar}
                    alt="laug（千咲酱）的头像"
                    width={300}
                    height={300}
                    className="p5-kenburns h-full w-full object-cover"
                    draggable={false}
                  />
                </div>
                <span className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-p5-black px-3 py-2">
                  <span className="font-mono text-[9px] tracking-[0.22em] text-p5-white/80">
                    PERSONA / 001
                  </span>
                  <SparkleIcon className="h-3 w-3 text-p5-red" />
                </span>
              </div>

              <div className="pointer-events-none absolute -left-4 -top-5 h-16 w-16">
                <CrackChip />
              </div>
              </Float>
            </div>
          </motion.div>
        </motion.div>

        <div className="flex flex-col gap-2 border-t-2 border-p5-black/25 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] tracking-[0.18em] text-p5-black/55">
            每次打开都会先来到这里
          </p>
          <p className="font-mono text-[10px] tracking-[0.18em] text-p5-black/55">
            ANIME · TECH · PHOTOGRAPHY
          </p>
        </div>
      </div>
    </motion.div>
  );
}

type FloatingBar = {
  left: string;
  top: string;
  width: string;
  height: string;
  color: string;
  rotate: number;
  delay: number;
  duration: number;
  edge?: boolean;
  square?: boolean;
};

function FloatingProps({ reduceMotion }: { reduceMotion: boolean }) {
  const bars: FloatingBar[] = [
    { left: "30%", top: "5%", width: "7rem", height: "0.7rem", color: "#0B0B0C", rotate: -8, delay: 0, duration: 7 },
    { left: "74%", top: "9%", width: "4.5rem", height: "0.5rem", color: "#F3F3F1", rotate: 12, delay: 0.8, duration: 8 },
    { left: "83%", top: "42%", width: "7rem", height: "0.62rem", color: "#A3000F", rotate: 6, delay: 1.4, duration: 9, edge: true },
    { left: "10%", top: "70%", width: "5rem", height: "0.5rem", color: "#F3F3F1", rotate: -14, delay: 0.5, duration: 7.5 },
    { left: "42%", top: "88%", width: "9rem", height: "0.6rem", color: "#0B0B0C", rotate: 3, delay: 1.1, duration: 8.5 },
    { left: "57%", top: "63%", width: "3.4rem", height: "0.5rem", color: "#A3000F", rotate: -22, delay: 0.2, duration: 9.5, edge: true },
    { left: "64%", top: "74%", width: "2.6rem", height: "2.6rem", color: "#F3F3F1", rotate: 18, delay: 0.3, duration: 10, square: true },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      {bars.map((bar, index) => (
        <motion.span
          key={index}
          className="absolute block"
          style={{
            left: bar.left,
            top: bar.top,
            width: bar.width,
            height: bar.height,
            backgroundColor: bar.color,
            opacity: bar.square ? 0.55 : bar.edge ? 1 : 0.75,
            boxShadow: bar.square
              ? "6px 6px 0 0 rgba(11,11,12,0.35)"
              : bar.edge
                ? "4px 4px 0 0 rgba(11,11,12,0.45)"
                : undefined,
            outline: bar.edge ? "2px solid #0B0B0C" : undefined,
            outlineOffset: bar.edge ? "-1px" : undefined,
          }}
          initial={{ rotate: bar.rotate }}
          animate={
            reduceMotion
              ? undefined
              : {
                  y: [0, -16, 0],
                  x: [0, index % 2 === 0 ? 6 : -6, 0],
                  rotate: [bar.rotate, bar.rotate + 4, bar.rotate],
                }
          }
          transition={{
            duration: bar.duration,
            delay: bar.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <motion.span
        className="absolute right-[14%] top-[26%] text-p5-black/70"
        initial={{ rotate: 0, opacity: 0.75 }}
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
      >
        <P5Star size={26} variant="burst" color="#0B0B0C" />
      </motion.span>

      <motion.span
        className="absolute left-[8%] bottom-[22%] text-p5-white/80"
        initial={{ rotate: 0, opacity: 0.6 }}
        animate={reduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
      >
        <P5Star size={20} color="#F3F3F1" />
      </motion.span>
    </div>
  );
}

function CrackChip() {
  return (
    <svg viewBox="0 0 80 80" className="h-full w-full" fill="none" aria-hidden>
      <path d="M6 6 L38 34 L26 46 L58 62 L48 74" stroke="#0B0B0C" strokeWidth="3" />
      <path d="M38 34 L56 22 L66 32" stroke="#0B0B0C" strokeWidth="1.6" />
      <path d="M26 46 L10 40" stroke="#0B0B0C" strokeWidth="1.6" />
    </svg>
  );
}
