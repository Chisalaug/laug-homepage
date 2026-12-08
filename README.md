# LAUG的小屋

## 项目简介

LAUG的小屋是 laug（千咲酱）的个人主页，使用 Next.js 14 构建，包含 B站最新作品、GitHub 项目、旅行摄影、自我介绍、推荐UP主、联系方式，以及独立的相册页。整站采用 P5（女神异闻录5）风格的红 / 黑 / 白 / 冷灰长海报排版，静态生成，带欢迎页与斜切转场动效。

- SEO 标题：`LAUG的小屋`
- 全静态导出：`output: "export"`
- 不使用服务端 API、Route Handler 或 Server Action
- 不配置远程图片域名，所有内容图片位于 `public/images`
- 所有网页外链在新窗口打开，并带有 `rel="noopener noreferrer"`

## 技术栈

- Next.js 14（App Router）
- React 18
- Tailwind CSS 3
- Framer Motion 11
- TypeScript

> `next-themes` 仍保留在 `package.json` 中，但改版后已不再引用（双主题体系已移除）。

## 本地运行

```bash
npm install
npm run dev
```

打开 <http://localhost:3000>。

## 本地构建

```bash
npm run build
```

静态产物会生成到 `out/`。项目没有服务端接口，`out/` 可以直接部署到任意静态托管。

可选地本地预览静态产物：

```bash
python -m http.server 4173 --directory out
```

然后访问 <http://127.0.0.1:4173>。

## Vercel 部署步骤

1. 将项目推送到 GitHub。确保仓库根目录能看到 `package.json`，且 `public/images` 完整。
2. 登录 [Vercel](https://vercel.com)，选择 **Add New → Project**，导入对应 GitHub 仓库。
3. 使用默认的 **Next.js** Framework Preset：
   - Root Directory：`.`（仓库根目录）
   - Install Command：`npm install`
   - Build Command：`npm run build`
   - Output Directory：留空，Vercel 会自动识别静态导出结果；若界面要求填写，填 `out`
   - Environment Variables：不需要
4. 点击 **Deploy**，等待构建完成。
5. 打开 Vercel 域名，检查首页、`/images` 图片、B站外链和移动端展示。

> 本项目使用 `output: "export"`，不需要 Vercel Serverless Functions。

## 手机 GitHub 上传注意事项

> 一句话：不要上传 `node_modules` 和 `.next`；必须保留 `package-lock.json`、`public/images`、所有源码和配置文件。

- **不要上传 `node_modules` 和 `.next`**：它们是依赖与构建缓存，体积大且可在 Vercel 重新生成。
- **必须保留 `package-lock.json`**，确保 Vercel 使用的依赖版本一致。
- **必须保留完整的 `public/images`**，不能漏掉 `photography/photo-1.jpg` 到 `photo-6.jpg`、视频封面、头像和 `icon.svg`。
- **必须上传所有源码**：`app/`、`components/`、`lib/`。
- **必须上传所有配置文件**：`package.json`、`next.config.mjs`、`tailwind.config.ts`、`postcss.config.mjs`、`tsconfig.json`、`.gitignore`。
- `out/`、`.next/` 和 `node_modules/` 都是生成物，可以不传；但源码、配置与图片必须完整。
- 使用 GitHub 网页或手机客户端上传后，先检查仓库根目录是否有 `package.json`，再导入 Vercel。

## 素材映射表

| 源文件 | 项目路径 | 用途 |
| --- | --- | --- |
| `图片素材/touxiang.jpg` | `public/images/touxiang.jpg` | 欢迎页背景与头像、自我介绍 |
| `图片素材/封面1.jpg` | `public/images/cover1.jpg` | 旧视频封面（首页已不再使用，文件保留） |
| `图片素材/封面2.jpg` | `public/images/cover2.jpg` | 旧视频封面（首页已不再使用，文件保留） |
| `图片素材/封面3.jpg` | `public/images/cover3.jpg` | 旧视频封面（首页已不再使用，文件保留） |
| 对话上传的作品封面 1 | `public/images/works/cover-1.jpg` | 《动漫可能没看过，但是梗一个不落p2》封面 |
| 对话上传的作品封面 2 | `public/images/works/cover-2.jpg` | 《⚡“2027年的你，还会静下心去看一部动漫吗”⚡️》封面 |
| 对话上传的作品封面 3 | `public/images/works/cover-3.jpg` | 《“有些动漫，这一生看一次就够了...”》封面 |
| `图片素材/GitHub头像.png` | `public/images/github-avatar.png` | GitHub 主页与项目卡片 |
| `图片素材/摄影模块/Camera_XHS_1792985570976notes_pre_post_1040g3k831uqagmj52ab05p653qr2p3la6egmai0.jpg` | `public/images/photography/photo-1.jpg` | 旅拍作品 1 |
| `图片素材/摄影模块/Camera_XHS_1792985576414notes_pre_post_1040g3k831uqagmj52a9g5p653qr2p3labj6plrg.jpg` | `public/images/photography/photo-2.jpg` | 旅拍作品 2 |
| `图片素材/摄影模块/Camera_XHS_1792985578668notes_pre_post_1040g3k831uqagmj52a905p653qr2p3lanvqvor8.jpg` | `public/images/photography/photo-3.jpg` | 旅拍作品 3 |
| `图片素材/摄影模块/Image_1792985336030_102.jpg` | `public/images/photography/photo-4.jpg` | 旅拍作品 4 |
| `图片素材/摄影模块/Image_1792985384073_53.jpg` | `public/images/photography/photo-5.jpg` | 旅拍作品 5 |
| `图片素材/摄影模块/IMG_20261026_113208.jpg` | `public/images/photography/photo-6.jpg` | 旅拍作品 6（当前首页不再展示，文件保留） |
| 对话上传的北京相册封面 | `public/images/albums/beijing.jpg` | 地道味 · 北京之旅 相册封面 |
| 对话上传的广州相册封面 | `public/images/albums/guangzhou.jpg` | 广“味”人知 · 广州之旅 相册封面 |
| 对话上传的西安相册封面 | `public/images/albums/xian.jpg` | 长安未终之曲 · 西安之旅 相册封面 |
| 对话上传的深圳相册封面 | `public/images/albums/shenzhen.jpg` | “深”为人知 · 深圳之旅 相册封面 |
| 对话上传的四川相册封面 | `public/images/albums/sichuan.jpg` | “川”之热度 · 四川之旅 相册封面 |
| 对话上传的重庆相册封面 | `public/images/albums/chongqing.jpg` | “渝”味无穷 · 重庆之旅 相册封面 |
| 项目图标 | `public/images/icon.svg` | 浏览器图标 |

所有素材只做了复制与重命名，未修改原始图片。`github-avatar.png` 的实际编码为 JPEG，但浏览器可正常显示；按“不修改素材”的要求保留原文件。

## 项目结构

```text
app/
  globals.css              P5 设计系统：色板变量、硬阴影、斜切、横排叠卡与 reduced-motion
  layout.tsx               根布局、全局转场 Provider、SEO 元数据
  page.tsx                 静态首页入口
  albums/page.tsx          相册展示页 /albums（摄影图集：封面 + 介绍）
components/
  home-experience.tsx      欢迎页 → 主页流程（ENTER 横扫转场）
  welcome-screen.tsx       全屏红底欢迎页与单一 ENTER 入口
  hero-menu.tsx            P5 游戏菜单首屏：暗红左半 + 白色大星 + 六条斜切菜单 + 斜切星空右半 + 双行标题
  typewriter.tsx           打字 / 退格 / 换句循环（约 3 秒一句）
  home-page.tsx            主页长海报：关于 / 摄影图集 / 作品 / GitHub / 友链 / 联系
  external-link-card.tsx   视频 / 项目卡片：斜切海报样式 + 先展开再打开外链（播放量与弹幕两行元信息）
  collection-bar.tsx       最新作品下方的长条形合集入口（从心开始）
  keke-chat.tsx            常驻底部的高斯模糊透明胶囊「不懂的可以问问可可…」+ 手机 AI 式面板（推荐问题 / 预设问答 / 必应检索）
  keke/keke-orb.tsx        Siri 风彩色光球（锥形渐变 + 模糊 + 自转 + 呼吸内核）
  ui/back-to-top.tsx       常驻悬浮圆形「回到顶部」
  ui/scroll-hint.tsx       常驻底部「SCROLL ↓」下滑指引
  ui/reading-progress.tsx  右下角「了解LAUG的进度」条（0% → 100%）
  ui/site-legal.tsx        备案 / 版权两行小字
  album-showcase.tsx       相册展示：封面列表 + 点封面展开城市介绍与「查看相册」
  copy-button.tsx          QQ / QQ群复制按钮，复制成功弹出 COPIED!
  photography-gallery.tsx  六张相册封面横向叠成一把牌，点击进对应相册介绍页
  lightbox.tsx             旧摄影灯箱（当前未被引用，保留备用）
  site-header.tsx          P5 标签条导航 + 手机全屏汉堡菜单
  section-reveal.tsx       板块斜线擦除 + 上浮进入动画
  section-heading.tsx      板块标题：编号描边字 + 逐字错位弹入
  icons.tsx                内联 SVG 图标
  p5/                      P5 视觉素材组件
    halftone.tsx           半调网点
    crack-lines.tsx        裂纹 / 碎玻璃线条（红、白、灰、黑）
    slash-block.tsx        斜切色块
    outline-word.tsx       超大描边英文
    label-plate.tsx        黑底白字倾斜标签条
    p5-star.tsx            五角星 / 星芒
    torn-edge.tsx          撕纸边
    noise.tsx              纸张 / 水泥颗粒
    page-transition.tsx    五层错向斜切色带横扫 + 网点扩散 + 星芒 + 描边大字转场、TransitionLink
    ambient.tsx            板块动态背景（缓漂斜条 / 自转虚线圆 / 星芒 / 浮动方块 / 网点带）
    float.tsx              元素长周期漂浮容器（头像缓动循环）
    p5-calendar.tsx        P5 日历牌（实时日期 / 星期 / 时段）
lib/
  site.ts                  外链、视频、项目、友链、联系方式、图片路径与 albums 数据
  utils.ts                 通用工具
public/images/             所有内容图片（含 photography/ 与 albums/）
```

## 内容与行为

- 每次打开页面先显示红底欢迎页，只有一个 ENTER 按钮；点击后播放五层斜切色带横扫（红 / 黑 / 白 / 黑 / 红 + 网点扩散 + 星芒 + “LAUG ROOM” 描边大字），再进入主页。
- 进站首屏是 P5 游戏菜单：左半暗红底 + 白色大星 + 六条斜切菜单（关于 / 图集 / 作品 / GitHub / 友链 / 联系，和顶栏一致），右半是斜切的星空主视觉（手机端换竖版图），左上角是实时日历牌；右半中心是「欢迎来到 / LAUG 的小窝」双行标题，下方一行打字机独白按 打字→停留→退格 循环四句话，每句约 3 秒。
- 顶栏要等 02 图集板块滚到顶才淡入（首屏已有完整菜单），滚回首屏自动隐藏。
- 全站右下角是 P5 风「了解LAUG的进度」条：顶部 0%、页底 100%；圆形 ↑ 在滚动 360px 后淡入，和进度条上下错开。
- 主页与相册页最下方都有两行小字：咲 ICP 备 20261207 号 / ®2026 LAUG.All Rights Reserved.
- 欢迎页背景有缓慢漂浮的黑 / 白 / 深红彩条、方块与自转星芒，全部 `pointer-events-none`，不挡 ENTER 与文案。
- 最新作品区固定三条投稿，卡片下方是「播放量 / 弹幕」两行元信息；三张卡下面接一条长条形合集入口「从心开始」（41 集 · 2316.7 万播放），点击直接打开 B 站合集。
- 全站底部常驻高斯模糊透明胶囊「不懂的可以问问可可…」：和顶部导航一样跟着页面走，里面是可直接打字的输入框，回车即展开手机 AI 样式面板（彩球 + 在线状态 + 2×2 推荐问题 + 唯一免责声明「内容由 AI 生成，可能有误」）。18 条站内预设问答做模糊匹配（标点与小写归一 + 二元组重叠 + 关键词计分），命中就答；未命中时经公共 CORS 代理请求必应 RSS，取第一条的标题与摘要并附来源链接，请求不通则只回「这不是可可范围内能做到事情哦，换个说法试试呢」并给一个必应直达链接。
- 悬浮件：右下角圆形 ↑ 在滚动超过 360px 后淡入；底部「SCROLL ↓」指引在六个板块与相册页都出现，滚动超过 80px 自动淡出；相册页左上角「← 返回主页」同样是悬浮胶囊，不随内容滚走。
- 六个板块与相册页都有动态背景（缓漂斜条、自转虚线圆、星芒、浮动方块、网点带），头像与相册封面套了 26s 的 kenburns 缓推；欢迎页与首屏头像另有长周期漂浮。出场动画统一放慢到 1.0–1.25s，缓动 `[0.16,1,0.3,1]`，尊重 `prefers-reduced-motion`。
- 站点只有一套 P5 视觉，不再有二次元 / 专业双主题，也没有主题切换与 localStorage 主题读写。
- 站内转场（主页 → 相册页、相册页 → 主页）与欢迎页进入共用同一套横扫动画；降级动效时直接跳转。
- 顶部导航是斜切标签条，当前板块高亮反色；手机端为汉堡按钮 + 全屏红色斜切菜单。
- 视频和项目卡片点击后先播放缩放/展开动画，再打开目标外链。
- GitHub 板块的招牌项目卡是 `pixelbus`（像素状态总线，Python · SSE · MCP）：把任意没有 API 的图形界面变成可订阅的语义事件流，用 YAML 定义区域与像素判据，状态一变就推 appear / disappear / change 事件。
- 摄影图集板块排在「关于」之后、B站作品之前；六个城市的相册封面横向排成「手里的一把牌」，左右叠压、右侧压在上层，悬停会抬起并正牌面。手机端整把牌可以左右滑动。
- 点任意一张封面 → `/albums#<id>`，用站内斜切转场进入相册介绍页，并自动展开、滚动到对应城市的介绍。
- `/albums`（相册展示）标题为「摄影图集」，先用 P5 卡片把六张封面列出来；点封面 → 同页展开：左边放大封面，右边是城市介绍与日期，下面是「查看相册」按钮（新窗口打开 QQ 相册），另带上一本 / 下一本 / 收起。
- `/albums` 数据来自 `lib/site.ts` 的 `ALBUMS`，六个相册固定顺序为北京、广州、西安、深圳、四川、重庆。
- QQ、QQ群号码可一键复制，复制成功弹出 COPIED! 提示。
- 所有动画尊重 `prefers-reduced-motion`。
- 移动端页面无横向滚动（横排卡片自身是可滑动容器），图片自适应容器，点击区域不小于 44px。

## 外链清单

- B站主页：<https://b23.tv/c9zpmaL>
- 视频 1：<https://bili2233.cn/lTXnOo8>
- 视频 2：<https://bili2233.cn/rgjwUUc>
- 视频 3：<https://bili2233.cn/B3akygB>
- 合集《从心开始》：<https://bili2233.cn/Ka7ODSt>
- GitHub：<https://github.com/Chisalaug>
- 项目：<https://github.com/Chisalaug/pixelbus>
- 友链：<https://b23.tv/djTvxZd>、<https://b23.tv/JRJDUuR>、<https://b23.tv/vqLxGAw>、<https://b23.tv/7mvEQQz>
- YouTube：<https://youtube.com/@jl-3-v9q?si=CuUm15UXGBHzoXxy>







## v7 首屏

- 切割线改为 "\"，左窄右宽；菜单六条畸形四边形剪影放在线右侧，按图一阶梯排布。
- 手机端右上主视觉 / 左下暗红双背景，按钮左、标题与独白右；独白框固定两行高度。
- 进度条按图三：白底 X + LAUG 字母块 + 百分比 + 红条 + 小字说明；首屏背景 34s 循环缓速缩放。

