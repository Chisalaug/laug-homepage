"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

import { ArrowUpRightIcon } from "@/components/icons";
import { KekeOrb } from "@/components/keke/keke-orb";
import { COLLECTION, CONTACT, GITHUB_PROJECT, VIDEOS } from "@/lib/site";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** 预设没命中时的兜底话术（用户原话，保持逐字） */
const FALLBACK = "这不是可可范围内能做到事情哦，换个说法试试呢";

type QA = { q: string; keywords: string[]; a: string };

const QA_LIST: QA[] = [
  {
    q: "这是什么网站？",
    keywords: ["这是什么网站", "这网站", "网站是什么", "什么地方", "介绍", "主页", "这是哪", "干嘛的"],
    a: "这里是 laug（千咲酱）的个人主页「LAUG的小屋」：B站最新作品、六个城市的旅行相册、GitHub 项目、友链和联系方式都在这儿。整站是 P5（女神异闻录5）风格的红黑排版。",
  },
  {
    q: "你是谁？",
    keywords: ["你是谁", "谁啊", "可可", "你的名字", "你叫", "身份", "助手"],
    a: "我是可可，laug 小站的智能助手，这间小屋里的问题都可以问我。",
  },
  {
    q: "laug 是谁？",
    keywords: ["laug", "千咲", "千咲酱", "站主", "作者", "up主", "主人"],
    a: "laug，也叫千咲酱，B站动漫区 UP 主。平时喜欢动漫、科技数码，也会带着相机出门拍城市，这一站就是他的小屋。",
  },
  {
    q: "有什么作品？",
    keywords: ["作品", "视频", "投稿", "最新", "b站", "bilibili", "看什么", "推荐视频"],
    a:
      "最新三条：" +
      VIDEOS[0].title +
      "（" +
      VIDEOS[0].views +
      "播放）、" +
      VIDEOS[1].title +
      "、" +
      VIDEOS[2].title +
      "。下面还有合集「" +
      COLLECTION.title +
      "」共 " +
      COLLECTION.episodes +
      " 集，点卡片会先展开再打开 B 站。",
  },
  {
    q: "相册在哪？",
    keywords: ["相册", "照片", "旅拍", "摄影", "旅行", "图集", "旅游", "城市"],
    a: "「摄影图集」里有六本相册：北京、广州、西安、深圳、四川、重庆。点封面会放大，右边是那座城市的介绍，再点「查看相册」进 QQ 相册。",
  },
  {
    q: "项目是什么？",
    keywords: ["github", "项目", "代码", "开源", "pixelbus", "仓库", "写了什么"],
    a:
      GITHUB_PROJECT.title +
      "（" +
      GITHUB_PROJECT.subtitle +
      "）：" +
      GITHUB_PROJECT.description +
      " 仓库地址在 GitHub 的 Chisalaug/pixelbus。",
  },
  {
    q: "怎么联系？",
    keywords: ["联系", "qq", "邮箱", "邮件", "群", "加群", "微信", "找到你", "合作"],
    a: "QQ：" + CONTACT.qq + "；邮箱：" + CONTACT.email + "。QQ 群号 " + CONTACT.qqGroup + "，页脚的号码可以一键复制。",
  },
  {
    q: "友链是谁？",
    keywords: ["友链", "推荐", "朋友", "up", "关注谁"],
    a: "友链是四位推荐 UP 主：玖宇yu、薛定谔の哆啦酱、晨叶梦春、学姐圆。点名字会在新窗口打开 B 站。",
  },
  {
    q: "网站怎么做的？",
    keywords: ["怎么做的", "技术栈", "框架", "next", "代码怎么写", "p5", "风格", "设计"],
    a: "Next.js 14 + React 18 + Tailwind + Framer Motion，整站静态导出。P5 的红黑白、斜切、硬阴影、描边字、半调网点都是手写的 CSS 和 SVG。",
  },
  {
    q: "手机能看吗？",
    keywords: ["手机", "移动", "适配", "平板", "触屏"],
    a: "能。手机上所有板块单列堆叠、字号自适应，首页那把「相册牌」可以左右滑动，点按区域都不小于 44px，页面本身不会横向滚动。",
  },
  {
    q: "能教我剪辑吗？",
    keywords: ["剪辑", "ae", "pr", "教程", "教我", "学剪辑", "插件"],
    a: "这个超出可可的范围了——本站只放作品不放教程。想学可以去 B 站看 laug 的主页，或者直接私信问本人。",
  },
  {
    q: "可以转载吗？",
    keywords: ["转载", "商用", "授权", "版权", "盗图", "引用"],
    a: "图片和视频都是 laug 自己拍、自己剪的，转载或商用请先联系本人（QQ " + CONTACT.qq + "）拿到授权，别直接抱走～",
  },
  {
    q: "为什么叫小屋？",
    keywords: ["小屋", "为什么叫", "名字由来", "room"],
    a: "「小屋」是想做成一个可以随便推门进来坐坐的地方，不像作品集那么正式——所以欢迎页才写「推门进来，随便逛逛」。",
  },
  {
    q: "相册打不开？",
    keywords: ["打不开", "进不去", "登录", "qq相册", "看不到"],
    a: "QQ 相册在手机浏览器里一般要先登录 QQ 账号才能看，登录后再点「查看相册」就行。",
  },
  {
    q: "你好",
    keywords: ["你好", "在吗", "嗨", "hello", "hi", "哈喽"],
    a: "在的。想问网站、作品、相册还是联系方式？直接说就行。",
  },
  {
    q: "谢谢",
    keywords: ["谢谢", "感谢", "多谢", "thx", "thanks"],
    a: "不客气～ 逛完了记得去看看那几个相册，封面都是 laug 自己排的。",
  },
  {
    q: "你能做什么？",
    keywords: ["能做什么", "会什么", "帮助", "功能", "怎么用", "问什么"],
    a: "站里的事我基本都能答：这站是什么、laug 是谁、最新作品和合集、六个城市相册、GitHub 项目、友链、联系方式。站外的问题，我会去必应翻第一条结果给你。",
  },
];

const SUGGESTIONS = [
  { label: "这是什么网站？", hint: "整站简介" },
  { label: "你是谁？", hint: "关于可可" },
  { label: "相册在哪？", hint: "六个城市" },
  { label: "怎么联系？", hint: "QQ / 邮箱" },
];

function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/[\s，。！？、,.!?;:：；""''「」『』（）()\[\]【】<>《》·~…—－-]/g, "");
}

function bigrams(text: string) {
  const out: string[] = [];
  for (let i = 0; i < text.length - 1; i += 1) out.push(text.slice(i, i + 2));
  return out;
}

/** 关键词 + 二元组重叠的模糊匹配，命中分数不够就交给必应 */
function matchPreset(raw: string): string | null {
  const query = normalize(raw);
  if (!query) return null;

  let best = { score: 0, answer: "" };

  for (const item of QA_LIST) {
    let score = 0;

    for (const keyword of item.keywords) {
      const key = normalize(keyword);
      if (!key) continue;
      if (query === key) score += key.length * 2;
      else if (query.includes(key)) score += Math.min(key.length, 6);
      else if (key.includes(query) && query.length >= 2) score += Math.min(query.length, 5);
    }

    const queryPairs = bigrams(query);
    const targetPairs = bigrams(normalize(item.q + item.keywords.join("")));
    const overlap = queryPairs.filter((pair) => targetPairs.includes(pair)).length;
    score += overlap * 1.1;

    if (score > best.score) best = { score, answer: item.a };
  }

  return best.score >= 3 ? best.answer : null;
}

/* ----------------------------- 必应检索 ----------------------------- */

const BING_URL = (q: string) =>
  `https://www.bing.com/search?q=${encodeURIComponent(q)}&format=rss&mkt=zh-CN&count=5`;

const PROXIES = [
  (url: string) => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
  (url: string) => `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`,
];

function stripHtml(input: string) {
  return input
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

type BingHit = { title: string; url: string; snippet: string };

function firstItem(payload: string): BingHit | null {
  try {
    let xml = payload;
    if (payload.trim().startsWith("{")) {
      const parsed = JSON.parse(payload) as { contents?: string };
      xml = parsed.contents ?? "";
    }
    if (!xml) return null;
    const doc = new DOMParser().parseFromString(xml, "text/xml");
    const item = doc.querySelector("item");
    if (!item) return null;
    const title = stripHtml(item.querySelector("title")?.textContent ?? "");
    const url = stripHtml(item.querySelector("link")?.textContent ?? "");
    const snippet = stripHtml(item.querySelector("description")?.textContent ?? "").slice(0, 160);
    return title && url ? { title, url, snippet } : null;
  } catch {
    return null;
  }
}

async function searchBing(query: string): Promise<BingHit | null> {
  if (typeof window === "undefined") return null;

  const attempts = PROXIES.map(async (proxy) => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6500);
    try {
      const res = await fetch(proxy(BING_URL(query)), {
        headers: { Accept: "application/rss+xml, application/xml, text/xml, */*" },
        signal: controller.signal,
      });
      if (!res.ok) return null;
      return firstItem(await res.text());
    } catch {
      return null;
    } finally {
      window.clearTimeout(timer);
    }
  });

  const results = await Promise.all(attempts);
  return results.find((hit): hit is BingHit => Boolean(hit)) ?? null;
}

/* ------------------------------- 组件 ------------------------------- */

type Message = {
  id: number;
  role: "user" | "keke";
  text: string;
  source?: { title: string; url: string };
};

const GREETING: Message = {
  id: 0,
  role: "keke",
  text: "我是可可，laug 小站的智能助手。想先知道点什么？",
};

export function KekeDock() {
  const reduceMotion = Boolean(useReducedMotion());
  const [open, setOpen] = useState(false);
  const [dockDraft, setDockDraft] = useState("");
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [thinking, setThinking] = useState(false);

  const listRef = useRef<HTMLDivElement | null>(null);
  const panelInputRef = useRef<HTMLInputElement | null>(null);
  const requestId = useRef(0);

  const canSend = useMemo(() => draft.trim().length > 0 && !thinking, [draft, thinking]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => panelInputRef.current?.focus(), 260);
    return () => {
      document.body.style.overflow = previous;
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, thinking, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function ask(raw: string) {
    const text = raw.trim();
    if (!text || thinking) return;

    setMessages((prev) => [...prev, { id: Date.now(), role: "user", text }]);
    setDraft("");
    setThinking(true);

    const ticket = requestId.current + 1;
    requestId.current = ticket;

    const preset = matchPreset(text);
    if (preset) {
      window.setTimeout(
        () => {
          if (requestId.current !== ticket) return;
          setMessages((prev) => [...prev, { id: Date.now() + 1, role: "keke", text: preset }]);
          setThinking(false);
        },
        reduceMotion ? 120 : 420,
      );
      return;
    }

    const hit = await searchBing(text);
    if (requestId.current !== ticket) return;

    if (hit) {
      const body = hit.snippet
        ? `${hit.title}\n${hit.snippet}`
        : `${hit.title}`;
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: "keke", text: body, source: { title: hit.title, url: hit.url } },
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "keke",
          text: FALLBACK,
          source: {
            title: `去必应搜「${text}」`,
            url: `https://www.bing.com/search?q=${encodeURIComponent(text)}`,
          },
        },
      ]);
    }
    setThinking(false);
  }

  function openPanel(initial?: string) {
    setOpen(true);
    if (initial && initial.trim()) {
      void ask(initial.trim());
    } else {
      window.setTimeout(() => panelInputRef.current?.focus(), 260);
    }
  }

  return (
    <>
      {/* 常驻底部胶囊：高斯模糊透明，直接可打字 */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[70] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:pr-3">
        <form
          className="pointer-events-auto mr-auto flex w-[calc(100%-8.75rem)] max-w-[34rem] items-center sm:w-[26rem] gap-2 rounded-full border border-white/25 bg-white/10 py-2 pl-3 pr-2 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:max-w-[26rem]"
          onSubmit={(event) => {
            event.preventDefault();
            const text = dockDraft.trim();
            setDockDraft("");
            openPanel(text);
          }}
          role="search"
          aria-label="向可可提问"
        >
          <button
            type="button"
            onClick={() => openPanel()}
            aria-label="打开可可对话"
            className="flex-none rounded-full transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-p5-red"
          >
            <KekeOrb size={34} />
          </button>

          <input
            value={dockDraft}
            onChange={(event) => setDockDraft(event.target.value)}
            onFocus={() => {
              if (!open && dockDraft.trim().length === 0) {
                /* 专注输入时先不弹面板，保持“像搜索框一样能用” */
              }
            }}
            placeholder="不懂的可以问问可可…"
            aria-label="输入内容以检索"
            className="min-w-0 flex-1 bg-transparent py-2.5 text-[13px] text-p5-white placeholder:text-p5-white/45 focus:outline-none sm:text-sm"
          />

          <button
            type="submit"
            aria-label="发送问题"
            className="grid h-10 w-10 flex-none place-items-center rounded-full bg-p5-red text-p5-white transition-colors hover:bg-p5-white hover:text-p5-black"
          >
            <ArrowUpRightIcon className="h-4 w-4" />
          </button>
        </form>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="keke-panel"
            className="fixed inset-0 z-[160] flex items-end justify-center bg-black/60 backdrop-blur-md sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.15 : 0.4, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="可可对话"
            onClick={(event) => {
              if (event.target === event.currentTarget) setOpen(false);
            }}
          >
            <motion.div
              className="relative flex h-[86svh] w-full flex-col overflow-hidden rounded-t-[2rem] border-t border-white/15 bg-[#0c0c0f]/95 text-p5-white shadow-[0_-20px_60px_rgba(0,0,0,0.6)] backdrop-blur-2xl sm:h-[min(86svh,44rem)] sm:max-w-[32rem] sm:rounded-[2rem] sm:border"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: reduceMotion ? 0.18 : 0.5, ease: EASE }}
            >
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(120%_100%_at_50%_0%,rgba(255,59,48,0.16),transparent_70%)]"
                aria-hidden
              />

              {/* 头部 */}
              <div className="relative px-5 pb-3 pt-3 sm:pt-5">
                <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/25 sm:hidden" aria-hidden />
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <KekeOrb size={40} awake={thinking} />
                    <div>
                      <p className="text-[16px] font-black leading-none">可可</p>
                      <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-p5-white/45">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
                        {thinking ? "正在检索…" : "在线，随时问"}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="grid h-10 w-10 flex-none place-items-center rounded-full bg-white/8 text-p5-white/75 transition-colors hover:bg-white/15 hover:text-p5-white"
                    aria-label="关闭可可对话"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
                      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* 对话区 */}
              <div ref={listRef} className="relative flex-1 overflow-y-auto px-4 pb-4 sm:px-5" aria-live="polite">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={
                      message.role === "user" ? "mt-3 flex justify-end" : "mt-3 flex items-start gap-2.5"
                    }
                  >
                    {message.role === "keke" ? <KekeOrb size={28} className="mt-1" /> : null}

                    <div className="max-w-[86%]">
                      <p
                        className={
                          "whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-6 " +
                          (message.role === "user"
                            ? "rounded-br-md bg-p5-red text-p5-white"
                            : "rounded-bl-md border border-white/10 bg-white/[0.06] text-p5-white/90")
                        }
                      >
                        {message.text}
                      </p>

                      {message.source ? (
                        <a
                          href={message.source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group mt-2 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] text-p5-white/60 transition-colors hover:border-p5-red/60 hover:text-p5-white"
                        >
                          <span className="min-w-0 flex-1 truncate">{message.source.title}</span>
                          <ArrowUpRightIcon className="h-3 w-3 flex-none transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                ))}

                {thinking ? (
                  <div className="mt-3 flex items-start gap-2.5">
                    <KekeOrb size={28} className="mt-1" awake />
                    <span className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.06] px-4 py-3">
                      {[0, 1, 2].map((dot) => (
                        <motion.span
                          key={dot}
                          className="block h-1.5 w-1.5 rounded-full bg-p5-white/70"
                          animate={reduceMotion ? undefined : { opacity: [0.25, 1, 0.25] }}
                          transition={{ duration: 1.1, repeat: Infinity, delay: dot * 0.16 }}
                        />
                      ))}
                    </span>
                  </div>
                ) : null}

                {messages.length === 1 ? (
                  <div className="mt-6">
                    <p className="mb-3 text-[12px] text-p5-white/45">试试这样问</p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {SUGGESTIONS.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => ask(item.label)}
                          className="group flex flex-col items-start gap-1 rounded-2xl border border-white/12 bg-white/[0.05] px-3.5 py-3 text-left transition-colors hover:border-p5-red/70 hover:bg-white/[0.09]"
                        >
                          <span className="text-[12.5px] font-bold leading-tight text-p5-white/90">
                            {item.label}
                          </span>
                          <span className="text-[10px] text-p5-white/40">{item.hint}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* 输入 */}
              <form
                className="relative px-3 pb-3 pt-2 sm:px-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  void ask(draft);
                }}
              >
                <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] py-1.5 pl-2 pr-1.5">
                  <KekeOrb size={26} className="ml-1.5" />
                  <input
                    ref={panelInputRef}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder="输入内容以检索…"
                    aria-label="输入问题"
                    className="min-w-0 flex-1 bg-transparent py-2 text-[13px] text-p5-white placeholder:text-p5-white/35 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!canSend}
                    className={
                      "grid h-9 w-9 flex-none place-items-center rounded-full transition-colors " +
                      (canSend
                        ? "bg-p5-red text-p5-white hover:bg-p5-white hover:text-p5-black"
                        : "bg-white/10 text-p5-white/30")
                    }
                    aria-label="发送问题"
                  >
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p className="mt-2 text-center text-[10px] tracking-[0.06em] text-p5-white/35">
                  内容由 AI 生成，可能有误
                </p>
              </form>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

