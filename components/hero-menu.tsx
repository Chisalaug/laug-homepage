"use client";

import { motion, useReducedMotion } from "framer-motion";

import { Halftone } from "@/components/p5/halftone";
import { Noise } from "@/components/p5/noise";
import { P5Calendar } from "@/components/p5/p5-calendar";
import { Typewriter } from "@/components/typewriter";

const MENU = [
  { id: "about", cn: "关于", en: "STATUS" },
  { id: "photography", cn: "图集", en: "GALLERY" },
  { id: "works", cn: "作品", en: "WORKS" },
  { id: "github", cn: "GitHub", en: "PROJECTS" },
  { id: "friends", cn: "友链", en: "LINKS" },
  { id: "contact", cn: "联系", en: "CONTACT" },
] as const;

const TYPING_LINES = [
  "这里是LAUG的秘密基地",
  "少なくとも一人きりで未来を見つめることはなくなります",
  "仲間ですからね",
  "あなたのことをもっと知りたいです",
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** P5 撕纸状四边形：两种缺口，交替使用 */
const RIBBON_CLIP = [
  "polygon(0 7%, 97% 0, 100% 46%, 95% 100%, 3% 93%, 0 41%)",
  "polygon(0 0, 99% 9%, 94% 100%, 2% 91%)",
  "polygon(0 10%, 96% 1%, 100% 52%, 98% 97%, 5% 100%, 0 46%)",
  "polygon(0 3%, 98% 12%, 100% 100%, 4% 88%)",
];

const MOBILE_CLIP = [
  "polygon(0 0, 100% 7%, 95% 100%, 0 93%)",
  "polygon(0 6%, 100% 0, 97% 94%, 0 100%)",
  "polygon(0 0, 100% 10%, 93% 100%, 0 90%)",
  "polygon(0 8%, 100% 2%, 99% 100%, 0 94%)",
] as const;

export function HeroMenu({ entered }: { entered: boolean }) {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-[#0b0b0c]">
      {/* 左少：暗红 P5 底，向右下扩成楔形 */}
      <div
        className="absolute inset-0 bg-[#120305]"
        style={{ clipPath: "polygon(0 0, 36% 0, 50% 100%, 0 100%)" }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 22% 42%, rgba(230,0,18,0.32) 0%, rgba(120,0,10,0.16) 40%, rgba(11,11,12,0) 72%)",
          }}
          aria-hidden
        />
        <Halftone density={14} dotRatio={0.3} color="rgba(243,243,241,0.07)" />
        <div className="p5-stripes-soft absolute inset-0 opacity-25" aria-hidden />
        <Noise opacity={0.26} blend="screen" />
        <div className="p5-grid-lines absolute inset-0 opacity-20" aria-hidden />
      </div>

      {/* 右多：主视觉，桌面斜切边是 "\"（左上 → 右下） */}
      <div
        className="absolute inset-0 hidden overflow-hidden lg:block"
        style={{ clipPath: "polygon(36% 0, 100% 0, 100% 100%, 50% 100%)" }}
      >
        <img
          src="/images/hero/menu-right.jpg"
          alt="LAUG的小窝主视觉"
          className="p5-hero-zoom h-full w-full object-cover"
          draggable={false}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,11,12,0.6)_0%,rgba(11,11,12,0.12)_38%,rgba(11,11,12,0.5)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,12,0.35)_0%,transparent_35%,transparent_62%,rgba(11,11,12,0.72)_100%)]" />
      </div>

      {/* 手机：右上主视觉 / 左下暗红，同一根 "\" 分界 */}
      <div
        className="absolute inset-0 overflow-hidden lg:hidden"
        style={{ clipPath: "polygon(0 30%, 100% 0, 100% 100%, 66% 100%)" }}
      >
        <img
          src="/images/hero/menu-right-mobile.jpg"
          alt="LAUG的小窝主视觉"
          className="p5-hero-zoom h-full w-full object-cover object-[center_16%]"
          draggable={false}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,12,0.5)_0%,rgba(11,11,12,0.15)_32%,rgba(11,11,12,0.55)_78%,rgba(11,11,12,0.8)_100%)]" />
      </div>

      {/* 切割线：红 + 白细线，桌面沿着 "\"，手机换一根更陡的 */}
      <svg
        className="pointer-events-none absolute inset-0 z-[2] hidden h-full w-full lg:block"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        <line x1="36" y1="0" x2="50" y2="100" stroke="#E60012" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        <line x1="37.8" y1="0" x2="51.8" y2="100" stroke="rgba(243,243,241,0.4)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg
        className="pointer-events-none absolute inset-0 z-[2] h-full w-full lg:hidden"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        <line x1="0" y1="30" x2="66" y2="100" stroke="#E60012" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        <line x1="1.8" y1="30" x2="67.8" y2="100" stroke="rgba(243,243,241,0.45)" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* 大星：压在左楔形与切割线上 */}
      <svg
        className="pointer-events-none absolute hidden lg:left-[-3%] lg:top-[26%] lg:h-[26rem] lg:w-[26rem] lg:opacity-100 xl:h-[30rem] xl:w-[30rem] lg:block"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden
      >
        <path
          d="M50 4 L61 36 L96 34 L68 56 L79 92 L50 70 L21 92 L32 56 L4 34 L39 36 Z"
          stroke="rgba(243,243,241,0.92)"
          strokeWidth="3.2"
          strokeLinejoin="miter"
        />
        <path
          d="M50 20 L57 41 L80 40 L62 54 L69 76 L50 62 L31 76 L38 54 L20 40 L43 41 Z"
          stroke="rgba(243,243,241,0.5)"
          strokeWidth="1.6"
          strokeLinejoin="miter"
        />
      </svg>

      {/* ===================== 桌面 ===================== */}
      <div className="relative z-10 hidden min-h-[100svh] lg:block">
        <div className="absolute left-5 top-5 xl:left-8 xl:top-7">
          <P5Calendar />
        </div>

        {/* 菜单：切割线右侧，逐条右移成阶梯 */}
        <motion.nav
          aria-label="页面目录"
          className="absolute left-[43.5%] top-[47%] w-[17%] min-w-[14rem] max-w-[16rem] space-y-2.5"
          initial="hidden"
          animate={entered ? "show" : "hidden"}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: reduceMotion ? 0 : 0.08, delayChildren: 0.2 } },
          }}
        >
          <motion.span
            variants={{
              hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, x: -30 },
              show: { opacity: 1, x: 0, transition: { duration: reduceMotion ? 0.2 : 0.8, ease: EASE } },
            }}
            className="mb-1 inline-flex items-center gap-2 bg-p5-red px-3 py-1 font-mono text-[9px] tracking-[0.28em] text-p5-white [transform:skewX(-10deg)]"
          >
            <span className="[transform:skewX(10deg)]">TAKE YOUR TIME</span>
          </motion.span>

          {MENU.map((item, index) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              variants={{
                hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, x: -46 },
                show: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: reduceMotion ? 0.2 : 0.85, ease: EASE },
                },
              }}
              style={{ marginLeft: index * 12.6 }}
              className="group relative block"
            >
              <span
                className="p5-menu-ribbon relative flex items-center gap-3 bg-p5-black px-4 py-2.5 transition-colors duration-200 group-hover:bg-p5-red"
                style={{
                  clipPath: RIBBON_CLIP[index % RIBBON_CLIP.length],
                  transform: `rotate(${index % 2 === 0 ? "-3.2deg" : "-1.4deg"})`,
                }}
              >
                <span className="font-mono text-[9px] tracking-[0.2em] text-p5-red transition-colors group-hover:text-p5-black/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex min-w-0 flex-1 items-baseline gap-3">
                  <span className="p5-menu-word font-display text-[clamp(1.05rem,2.1vw,1.35rem)] font-black leading-none tracking-[-0.02em] text-p5-white group-hover:text-p5-black">
                    {item.cn}
                  </span>
                  <span className="truncate font-mono text-[8px] tracking-[0.24em] text-p5-white/40 group-hover:text-p5-black/55">
                    {item.en}
                  </span>
                </span>
              </span>
            </motion.a>
          ))}
        </motion.nav>

        {/* 标题 + 独白：右侧偏上 */}
        <TitleBlock
          entered={entered}
          reduceMotion={reduceMotion}
          className="absolute right-[4%] top-[13%] w-[27%] max-w-[24rem] text-center"
        />
      </div>

      {/* ===================== 手机：右上 / 左下 两块背景 ===================== */}
      <div className="absolute inset-0 z-[1] lg:hidden" aria-hidden>
        <div
          className="absolute inset-0 bg-[#120305]"
          style={{ clipPath: "polygon(0 30%, 66% 100%, 0 100%)" }}
        >
          <Halftone density={12} dotRatio={0.3} color="rgba(243,243,241,0.06)" />
          <div className="p5-stripes-soft absolute inset-0 opacity-20" />
        </div>
      </div>

      <div className="absolute inset-0 z-10 lg:hidden">
        <div className="absolute left-4 top-4">
          <P5Calendar />
        </div>

        <div className="absolute right-2 top-[2%] w-[52%]">
          <TitleBlock entered={entered} reduceMotion={reduceMotion} className="text-center" compact />
        </div>

        <motion.nav
          aria-label="页面目录"
          className="absolute left-[3.8rem] top-[45%] w-[51%] space-y-2.5"
          initial="hidden"
          animate={entered ? "show" : "hidden"}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: reduceMotion ? 0 : 0.07, delayChildren: 0.2 } },
          }}
        >
          {MENU.map((item, index) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              variants={{
                hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, x: -30 },
                show: { opacity: 1, x: 0, transition: { duration: reduceMotion ? 0.2 : 0.7, ease: EASE } },
              }}
              style={{ marginLeft: index * 18 }}
              className="block"
            >
              <span
                className="p5-menu-ribbon flex items-center gap-2 bg-p5-black px-3 py-2"
                style={{
                  clipPath: MOBILE_CLIP[index % MOBILE_CLIP.length],
                }}
              >
                <span className="font-mono text-[8px] tracking-[0.16em] text-p5-red">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="p5-menu-word font-display text-[15px] font-black leading-none tracking-[-0.01em] text-p5-white">
                  {item.cn}
                </span>
              </span>
            </motion.a>
          ))}
        </motion.nav>
      </div>
    </section>
  );
}

function TitleBlock({
  entered,
  reduceMotion,
  className = "",
  compact = false,
}: {
  entered: boolean;
  reduceMotion: boolean;
  className?: string;
  compact?: boolean;
}) {
  return (
    <motion.div
      className={`flex flex-col items-center ${className}`}
      initial={{ opacity: 0, y: 26 }}
      animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
      transition={{ duration: reduceMotion ? 0.2 : 1.1, ease: EASE, delay: reduceMotion ? 0 : 0.35 }}
    >
      <span className="inline-flex items-center gap-2 border border-p5-white/25 bg-p5-black/80 px-3 py-1 font-mono text-[9px] tracking-[0.3em] text-p5-white/80 [transform:skewX(-8deg)]">
        <span className="[transform:skewX(8deg)]">WELCOME TO</span>
      </span>

      <p className="mt-3 text-[clamp(0.85rem,2vw,1.05rem)] font-bold tracking-[0.34em] text-p5-white/85 [text-shadow:2px_2px_0_#0B0B0C]">
        欢迎来到
      </p>

      <h1
        className={`p5-hero-title relative mt-2 inline-block font-display font-black leading-[0.92] tracking-[-0.045em] text-p5-white [-webkit-text-stroke:2.5px_#0B0B0C] [text-shadow:5px_5px_0_#E60012,8px_8px_0_rgba(11,11,12,0.6)] [transform:skewX(-7deg)] ${
          compact ? "text-[clamp(1.4rem,6.2vw,1.85rem)]" : "text-[clamp(2rem,3.2vw,3rem)]"
        }`}
      >
        LAUG 的小窝
      </h1>

      <div
        className={`mt-5 w-full border-l-[3px] border-p5-red bg-p5-black/75 px-3 py-2.5 text-left backdrop-blur-sm ${
          compact ? "max-w-[19rem]" : "max-w-[18rem]"
        }`}
      >
        <p className="font-mono text-[8px] tracking-[0.26em] text-p5-white/40">SECRET BASE / 独白</p>
        <p className="mt-1.5 min-h-[3.5rem] break-words text-[11px] leading-5 text-p5-white/90 sm:text-[12px] sm:leading-6">
          <Typewriter lines={TYPING_LINES} reduceMotion={reduceMotion} />
        </p>
      </div>
    </motion.div>
  );
}

















