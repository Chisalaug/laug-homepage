export const SITE = {
  name: "LAUG的小屋",
  shortName: "LAUG.ROOM",
  description:
    "LAUG的小屋——laug（千咲酱）的个人主页，记录动漫、科技数码、旅行摄影与最新作品。",
} as const;

export const IMAGES = {
  avatar: "/images/touxiang.jpg",
  cover1: "/images/cover1.jpg",
  cover2: "/images/cover2.jpg",
  cover3: "/images/cover3.jpg",
  githubAvatar: "/images/github-avatar.png",
} as const;

export const LINKS = {
  bilibili: "https://b23.tv/c9zpmaL",
  github: "https://github.com/Chisalaug",
  githubProject: "https://github.com/Chisalaug/dsh-codex-boot-guide",
  youtube: "https://youtube.com/@jl-3-v9q?si=CuUm15UXGBHzoXxy",
} as const;

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const PHOTOS: Photo[] = [
  {
    src: "/images/photography/photo-1.jpg",
    alt: "旅行摄影作品 1",
    width: 1440,
    height: 1920,
  },
  {
    src: "/images/photography/photo-2.jpg",
    alt: "旅行摄影作品 2",
    width: 1440,
    height: 1920,
  },
  {
    src: "/images/photography/photo-3.jpg",
    alt: "旅行摄影作品 3",
    width: 1440,
    height: 1920,
  },
  {
    src: "/images/photography/photo-4.jpg",
    alt: "旅行摄影作品 4",
    width: 1600,
    height: 2133,
  },
  {
    src: "/images/photography/photo-5.jpg",
    alt: "旅行摄影作品 5",
    width: 1080,
    height: 1440,
  },
  {
    src: "/images/photography/photo-6.jpg",
    alt: "旅行摄影作品 6",
    width: 1596,
    height: 2124,
  },
];

export type Video = {
  title: string;
  views: string;
  danmaku: string;
  href: string;
  cover: string;
  coverAlt: string;
};

export const VIDEOS: Video[] = [
  {
    title: "动漫可能没看过，但是梗一个不落p2",
    views: "656.5万",
    danmaku: "701",
    href: "https://bili2233.cn/lTXnOo8",
    cover: "/images/works/cover-1.jpg",
    coverAlt: "视频封面：动漫可能没看过，但是梗一个不落p2",
  },
  {
    title: "⚡“2027年的你，还会静下心去看一部动漫吗”⚡️",
    views: "14.3万",
    danmaku: "250",
    href: "https://bili2233.cn/rgjwUUc",
    cover: "/images/works/cover-2.jpg",
    coverAlt: "视频封面：2027年的你，还会静下心去看一部动漫吗",
  },
  {
    title: "“有些动漫，这一生看一次就够了...”",
    views: "7.1万",
    danmaku: "220",
    href: "https://bili2233.cn/B3akygB",
    cover: "/images/works/cover-3.jpg",
    coverAlt: "视频封面：有些动漫，这一生看一次就够了",
  },
];

export type Collection = {
  title: string;
  href: string;
  episodes: string;
  views: string;
  note: string;
};

/** 最新作品下面的长条形合集入口（不单独配封面） */
export const COLLECTION: Collection = {
  title: "从心开始",
  href: "https://bili2233.cn/Ka7ODSt",
  episodes: "41",
  views: "2316.7万",
  note: "合集 · 一路看完，从心开始",
};

export const GITHUB_PROFILE = {
  name: "Chisalaug",
  avatar: "/images/github-avatar.png",
  avatarAlt: "Chisalaug 的 GitHub 头像",
  href: "https://github.com/Chisalaug",
} as const;

export const GITHUB_PROJECT = {
  title: "pixelbus",
  name: "pixelbus",
  subtitle: "像素状态总线",
  description:
    "把任意没有 API 的图形界面，变成可订阅的语义事件流。YAML 定义区域与像素判据，状态一变就推 appear / disappear / change 事件，接 SSE、webhook、按键或 MCP。",
  href: "https://github.com/Chisalaug/pixelbus",
  image: "/images/github-avatar.png",
  imageAlt: "pixelbus 项目封面",
  meta: "PYTHON · SSE · MCP",
} as const;

export const FRIENDS = [
  { name: "玖宇yu", href: "https://b23.tv/djTvxZd" },
  { name: "薛定谔の哆啦酱", href: "https://b23.tv/JRJDUuR" },
  { name: "晨叶梦春", href: "https://b23.tv/vqLxGAw" },
  { name: "学姐圆", href: "https://b23.tv/7mvEQQz" },
] as const;

export const CONTACT = {
  qq: "2930836472",
  email: "yanzuw100@gmail.com",
  youtube: "https://youtube.com/@jl-3-v9q?si=CuUm15UXGBHzoXxy",
  qqGroup: "1070072593",
} as const;

export const INTRO =
  "你好呀，我是 laug，也可以叫我千咲酱。平时喜欢动漫，也喜欢折腾科技数码产品，偶尔带着相机去旅游摄影，把路上的光影和风景随手记下来。目前是一名动漫区UP主，正在慢慢把喜欢的事情做好。希望这间小屋能让你感到轻松，也欢迎常来坐坐。";

export type Album = {
  /** 锚点 id，如 /albums#beijing */
  id: string;
  /** 展示用编号，如 01 */
  index: string;
  /** 主标题，如「地道味」 */
  title: string;
  /** 副标题，如「北京之旅」 */
  subtitle: string;
  /** 城市名，如「北京」 */
  city: string;
  /** 拍摄日期，如 2026/10/03 */
  date: string;
  /** 封面图路径 */
  cover: string;
  /** QQ 相册链接 */
  url: string;
  /** 卡片上的一句短标语 */
  blurb: string;
  /** 相册介绍页里的城市介绍 */
  intro: string;
};

/** 六个城市旅行相册，顺序：北京 / 广州 / 西安 / 深圳 / 四川 / 重庆 */
export const ALBUMS: Album[] = [
  {
    id: "beijing",
    index: "01",
    title: "地道味",
    subtitle: "北京之旅",
    city: "北京",
    date: "2026/10/03",
    cover: "/images/albums/beijing.jpg",
    url: "http://user.qzone.qq.com/2930836472/photo/V53pZj760PEGdm4HKnS936ANFe0fboZh/NR8AVjZiQ2dBeU9UTXdPRE0yTkRjeVhTN0NhcEpYTmpJIQoAcGhvdG9uam1heg!!/",
    blurb: "抬头是玻璃幕墙，低头是青砖胡同",
    intro:
      "故宫的红墙、胡同的灰砖、国贸的玻璃幕墙，在同一个城市里叠了三层时间。这组照片大多是在仰头和低头之间拍的：天空被楼切成一格一格，老墙的棱角却还是几百年前那样。所谓「地道」，大概就是这种错位——老北京没有被供起来，它和新的那个自己并排站着。",
  },
  {
    id: "guangzhou",
    index: "02",
    title: "广“味”人知",
    subtitle: "广州之旅",
    city: "广州",
    date: "2025/02/10",
    cover: "/images/albums/guangzhou.jpg",
    url: "http://user.qzone.qq.com/2930836472/photo/V53pZj760PEGdm4HKnS936ANFe1p5DYa/NR8AVjZiQ2dBeU9UTXdPRE0yTkRjeTZncXFaeVY5QkJBIQoAcGhvdG9nem1heg!!/",
    blurb: "骑楼、榕树和一碗汤的温度",
    intro:
      "广州把热闹藏在树荫里。骑楼的廊柱下是茶楼和糖水铺，榕树垂下来的气根扫过摩托车棚，白天是潮湿的绿，入夜是霓虹和珠江的风。这里的好吃不是摆出来给人看的，是隔壁桌一句粤语、空调外机滴下来的水声、和一碗汤刚端上来时的那口热气。",
  },
  {
    id: "xian",
    index: "03",
    title: "长安未终之曲",
    subtitle: "西安之旅",
    city: "西安",
    date: "2026/08/13",
    cover: "/images/albums/xian.jpg",
    url: "http://user.qzone.qq.com/2930836472/photo/V53pZj760PEGdm4HKnS936ANFe0tBCFr/NR8AVjZiQ2dBeU9UTXdPRE0yTkRjeVU3UjlhdkVHKlFnIQoAcGhvdG9uam1heg!!/",
    blurb: "城墙围住的，是一座长安",
    intro:
      "城墙围住的是一座长安。钟楼、鼓楼、大雁塔，抬头就是千年；转身又撞见写字楼、地铁口和排队的奶茶店。这组照片特意挑在白天和夜幕交界的那一会儿，灯刚亮起来，屋脊还是绿的——历史在这里没有被供在玻璃柜里，它就立在马路中间，车绕着它走。",
  },
  {
    id: "shenzhen",
    index: "04",
    title: "“深”为人知",
    subtitle: "深圳之旅",
    city: "深圳",
    date: "2025/02/08",
    cover: "/images/albums/shenzhen.jpg",
    url: "http://user.qzone.qq.com/2930836472/photo/V53pZj760PEGdm4HKnS936ANFe2FdUKA/NR8AVjZiQ2dBeU9UTXdPRE0yTkRjeVE5S3BaMWFvRFRRIQoAcGhvdG9nem1heg!!/",
    blurb: "楼很高，云很低，风一直往前吹",
    intro:
      "一座用三十年长出来的城市，楼很高、云很低。蓝天下的玻璃幕墙把天空切成长条，科技园的灯到半夜还亮着，海边的风带着咸味。这里没有太多旧东西，所以每一面墙都在讲「往前」。抬头看楼顶的时候会觉得，这座城市连影子都在赶时间。",
  },
  {
    id: "sichuan",
    index: "05",
    title: "“川”之热度",
    subtitle: "四川之旅",
    city: "四川",
    date: "2026/02/10",
    cover: "/images/albums/sichuan.jpg",
    url: "http://user.qzone.qq.com/2930836472/photo/V53pZj760PEGdm4HKnS936ANFe0K28qB/NR8AVjZiQ2dBeU9UTXdPRE0yTkRjeTVneUxhZVdsa3gwIQoAcGhvdG9uam1heg!!/",
    blurb: "红油翻滚的那一锅，是最直接的自我介绍",
    intro:
      "红油翻滚的那一锅，是四川最直接的自我介绍：辣椒铺满，花椒浮在上头，热气把镜头都糊了一层。但四川不只有辣——还有雾里的山、慢下来的茶馆、古镇屋檐下打盹的猫。热的是锅，暖的是人，这组照片留的就是那股一直没散的烟火气。",
  },
  {
    id: "chongqing",
    index: "06",
    title: "“渝”味无穷",
    subtitle: "重庆之旅",
    city: "重庆",
    date: "2026/02/14",
    cover: "/images/albums/chongqing.jpg",
    url: "http://user.qzone.qq.com/2930836472/photo/V53pZj760PEGdm4HKnS936ANFe0Qbw28/NR8AVjZiQ2dBeU9UTXdPRE0yTkRjeW51aVJhVWV5ZFRvIQoAcGhvdG9nem1heg!!/",
    blurb: "轻轨穿楼，楼梯通到别人家的阳台",
    intro:
      "轻轨从楼里穿过去，楼梯往上走两步就通到别人家的阳台，江面的雾一起来就把整座城藏起来。重庆是立体的：白天爬坡，晚上看灯，霓虹一层压一层堆在窄巷里，火锅的热气从门帘后面冒出来。这里的味道是往上长的，走到哪儿都躲不开。",
  },
];

/** 按锚点 id 取相册 */
export function getAlbum(id: string): Album | undefined {
  return ALBUMS.find((album) => album.id === id);
}

export const NAV_ITEMS = [
  { id: "about", label: "关于" },
  { id: "photography", label: "图集" },
  { id: "works", label: "作品" },
  { id: "github", label: "GitHub" },
  { id: "friends", label: "友链" },
  { id: "contact", label: "联系" },
] as const;
