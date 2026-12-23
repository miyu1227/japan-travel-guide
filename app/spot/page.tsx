import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PrepBanner from "../components/PrepBanner";
import AuthorCard from "../components/AuthorCard";
import PrepBannerCompact from "../components/PrepBannerCompact";
import RelatedArticles from "../components/RelatedArticles";
import FaqSection from "../components/FaqSection";
import { photoStyle } from "@/lib/photoDims";

import MapButton from "../components/MapButton";
import MapListCard from "../components/MapListCard";
const PAGE_URL = "https://www.japantrippicks.com/spot";
const OG_IMAGE = "/spot/shinjuku-1.jpg";

export const metadata: Metadata = {
  title: "東京野餐推薦3選｜新宿御苑¥500・代代木公園免費✅實訪",
  description:
    "東京野餐去哪裡？新宿御苑（¥500・禁止帶酒・週一休園）、代代木公園（免費・24小時）、日比谷公園（免費・部分工事中）。附交通、年末年始休園、外帶麵包店與最佳季節。",
  alternates: {
    canonical: PAGE_URL,
    // 台湾・香港の両方を対象にする（同一URLで両地域を明示）
    languages: {
      "zh-Hant": PAGE_URL,
      "zh-TW": PAGE_URL,
      "zh-HK": PAGE_URL,
      "zh-MO": PAGE_URL,
      "x-default": PAGE_URL,
    },
  },
  openGraph: {
    title: "東京野餐推薦3選｜新宿御苑¥500・代代木公園免費✅實訪",
    description: "新宿御苑・代代木公園・日比谷公園。門票、規定、交通與外帶美食🧺",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "東京野餐推薦・新宿御苑" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "東京野餐推薦3選｜新宿御苑¥500・代代木公園免費✅實訪",
    description: "新宿御苑・代代木公園・日比谷公園。門票、規定、交通與外帶美食🧺",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "東京野餐推薦3選｜新宿御苑¥500・代代木公園免費✅實訪",
  description: "東京野餐去哪裡？新宿御苑（¥500・禁止帶酒・週一休園）、代代木公園（免費・24小時）、日比谷公園（免費・部分工事中）。附交通、年末年始休園、外帶麵包店與最佳季節。",
  url: PAGE_URL,
  inLanguage: ["zh-TW", "zh-HK"],
  author: { "@type": "Person", name: "ぽやぴよ", url: "https://www.japantrippicks.com/about" },
  publisher: { "@type": "Organization", name: "Japan Trip Picks", url: "https://www.japantrippicks.com" },
  datePublished: "2026-07-01T00:00:00+09:00",
  dateModified: "2026-12-23T00:00:00+09:00",
  image: `https://www.japantrippicks.com${OG_IMAGE}`,
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首頁", item: "https://www.japantrippicks.com" },
    { "@type": "ListItem", position: 2, name: "景點推薦", item: PAGE_URL },
  ],
};

const shinjukuPhotos = [
  "/spot/shinjuku-1.jpg",
  "/spot/shinjuku-2.jpg",
  "/spot/shinjuku-3.jpg",
];

const yoyogiPhotos = [
  "/spot/yoyogi-3.jpg",
  "/spot/yoyogi-4.jpg",
];

const yoyogiAlts = [
  "代代木公園的草地上鋪著野餐墊，放著萬聖節造型的便當（南瓜、幽靈起司、黑貓飯糰）和一杯TULLY'S COFFEE",
  "晴天的代代木公園，大片草坪和高大的雪松，有人坐在草地上休息",
];

const hibiyaPhotos = [
  "/spot/hibiya-1.jpg",
  "/spot/hibiya-2.jpg",
];

const hibiyaTakeoutPhotos = [
  "/spot/hibiya-3.jpg",
  "/spot/hibiya-4.jpg",
  "/spot/hibiya-5.jpg",
  "/spot/hibiya-6.jpg",
  "/spot/hibiya-7.jpg",
];

const picnicFood = [
  { emoji: "🍙", name: "飯糰", desc: "便利商店種類超豐富，挑不完" },
  { emoji: "🥪", name: "三明治", desc: "輕食首選，好拿好吃" },
  { emoji: "🍗", name: "炸雞", desc: "便利商店熱食必買" },
  { emoji: "🍮", name: "甜點", desc: "布丁・大福・聖代都很好吃" },
];

const relatedLinks = [
  { href: "/ramen", label: "🍜 東京必吃拉麵推薦7選｜排隊名店・柚子鹽・家系", desc: "三軒茶屋無招牌名店・台場豚骨・六本木柚子鹽" },
  { href: "/cafe", label: "☕ 自由之丘咖啡推薦｜東京最值得去的咖啡店指南", desc: "貝果・義式冰淇淋・起司披薩3間人氣店" },
  { href: "/hakone", label: "🚃 箱根一日遊推薦｜從東京搭浪漫特快出發", desc: "美術館・足湯・神社的完美行程" },
  { href: "/tocho-projection-mapping", label: "🌃 東京都廳燈光秀｜免費・每月時間表", desc: "逛完新宿御苑，晚上到都廳看免費的光雕投影" },
];

const faqItems = [
  { q: "三個公園要門票嗎？", a: "新宿御苑大人¥500・高中生以上的學生¥250・中學生以下免費；代代木公園與日比谷公園都是免費入場。" },
  { q: "開放時間是幾點？", a: "新宿御苑10/1〜3/14是9:00〜16:30（最後入園16:00），3/15〜9/30開到18:00（6/11〜7/31到19:00），週一休園（遇假日改隔天平日）。2026-27年末年始12/28〜1/4休園。代代木公園與日比谷公園24小時開放。" },
  { q: "野餐的食物在哪裡買？", a: "便利商店或超市最方便又便宜。日比谷公園的話，東京中城日比谷買好走1〜2分鐘就到野餐區。" },
  { q: "公園野餐可以喝酒、搭帳篷嗎？", a: "新宿御苑禁止帶酒，也不能搭帳篷和遮陽傘架，球和羽球等運動用具也不能玩。鋪野餐墊坐著吃東西沒問題。" },
  { q: "哪一個公園最好到？", a: "代代木公園從JR「原宿」駅徒步約3分、日比谷公園從地下鐵「日比谷」駅徒步約2分，都非常近。" },
];

export default function SpotPicnicPage() {
  return (
    <div className="min-h-screen bg-amber-50 wagara font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Header */}
      <header className="sticky top-16 z-40 bg-white/90 backdrop-blur-md border-b border-yellow-100 shadow-sm">
        <div className="max-w-2xl xl:max-w-[920px] mx-auto px-4 h-14 flex items-center gap-3">
          <Link href="/" className="text-stone-500 hover:text-stone-800 transition-colors text-sm flex items-center gap-1">
            ← 返回
          </Link>
          <span className="text-stone-300">|</span>
          <span className="text-sm font-semibold text-stone-700 truncate">景點推薦</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-green-100 text-green-700 border border-green-300 text-xs font-semibold px-3 py-1 rounded-full">🌿 景點・公園</span>
          <span className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">📍 東京</span>
          <span className="bg-pink-50 text-pink-600 border border-pink-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際造訪</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          東京野餐推薦3選｜<br />新宿御苑・代代木・日比谷🧺
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3"><strong>東京野餐去哪裡好？</strong>想拍照選新宿御苑，想輕鬆選代代木公園👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🌸 新宿御苑</span>
              <span className="text-right">¥500・週一休園・不能帶酒</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🕘 御苑時間</span>
              <span className="text-right">9:00〜16:30（最後入園16:00）</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🎍 御苑年末年始</span>
              <span className="text-right">12/28〜1/4休園，1/5起開</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🌳 代代木公園</span>
              <span className="text-right">免費・全年無休・原宿站3分</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🏙️ 日比谷公園</span>
              <span className="text-right">免費・大噴水工事中不能進</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 2026年12月官網資訊。御苑3/15起開到18:00。代代木公園1/11前每晚17:00〜22:00有燈光活動。</p>
        </section>

        {/* Why picnic in Tokyo */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">為什麼要在東京野餐？</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            來東京旅遊，不只是逛街吃美食——其實<strong>東京野餐</strong>也是非常受歡迎的行程🌿 日本人很愛在公園鋪墊子、帶便當、慢慢放鬆。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed mb-3">
            這次分享3個東京最受歡迎的野餐公園：<strong>新宿御苑</strong>、<strong>代代木公園</strong>和<strong>日比谷公園</strong>。3個公園氣氛完全不同，可以依照旅行風格選擇✨
          </p>
          <div className="flex flex-col gap-1.5">
            {["新宿御苑 → 安靜優雅・拍照首選", "代代木公園 → 自由輕鬆・生活感十足", "日比谷公園 → 都心綠洲・外帶美食天堂"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-stone-700">
                <span className="w-5 h-5 rounded-full bg-green-100 text-green-600 text-xs flex items-center justify-center shrink-0">✔</span>
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>
        </section>

        <PrepBannerCompact />

        {/* H2: 公園推薦 */}
        <h2 className="text-lg font-black text-stone-800 mb-4 piyo-h piyo-jump">東京野餐公園推薦（推介）・3選</h2>

        {/* Spot 1: 新宿御苑 */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-6 card-split">
          <div className="photo-strip">
            {shinjukuPhotos.map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image
                  src={src}
                  alt="新宿御苑 - 東京野餐推薦"
                  fill
                  sizes="33vw"
                  className="object-cover"
                  {...(i === 0 ? { priority: true } : {})}
                />
              </div>
            ))}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-black shrink-0">1</div>
              <div>
                <h3 className="text-base font-black text-stone-800">新宿御苑</h3>
                <span className="text-xs text-stone-400">Shinjuku Gyoen National Garden</span>
              </div>
            </div>

            {/* 介紹 */}
            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              東京最漂亮、最乾淨的公園之一。草地非常大，很適合鋪野餐墊放鬆🧺 整體環境安靜優雅，有點像歐洲公園的感覺。
            </p>

            {/* 推薦理由 */}
            <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-green-600 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                非常適合拍照，情侶或女生旅行都很推薦💑 春天櫻花季來這裡野餐更是夢幻🌸 整個公園維護得很好，讓人感受不到身處東京市區。
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["📸 拍照首選", "💑 情侶・女生旅行推薦", "🌸 春天櫻花季更美"].map((t) => (
                <span key={t} className="text-xs bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            {/* 基本資訊 */}
            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">東京都新宿区内藤町11</p>
              <MapButton name="新宿御苑" address="東京都新宿区内藤町11" />
              <p className="text-xs text-stone-600 ib ib-train">地下鉄「新宿御苑前」駅 徒歩約5分</p>
              <p className="text-xs text-stone-600 ib ib-clock">9:00〜16:30（最後入園16:00・3/15起到18:00）・週一休園・12/28〜1/4休園</p>
              <p className="text-xs text-stone-600 ib ib-yen">門票：大人¥500・高中生以上的學生¥250・中學生以下免費</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600">不能帶酒進去，也不能搭帳篷；入口會先買票，環境真的非常值得</p>
            </div>

            <a href="https://www.env.go.jp/garden/shinjukugyoen/index.html" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2">
              🔗 官方網站
            </a>
          </div>
        </section>

        {/* Spot 2: 代々木公園 */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            {yoyogiPhotos.map((src, i) => (
              <div key={src} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image src={src} alt={yoyogiAlts[i] ?? "代代木公園 - 東京野餐"} fill sizes="50vw" className="object-cover" />
              </div>
            ))}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-black shrink-0">2</div>
              <div>
                <h3 className="text-base font-black text-stone-800">代代木公園</h3>
                <span className="text-xs text-stone-400">Yoyogi Park</span>
              </div>
            </div>

            {/* 介紹 */}
            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              更自由、更日常感的公園。不用門票，可以隨意進出🎉 很多日本人會帶食物來野餐🍱 有時還會看到街頭表演，熱鬧又有趣。
            </p>

            {/* 推薦理由 */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-blue-600 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                免費入場，在原宿・表參道逛完之後可以順路過來放鬆☕ 氣氛輕鬆，非常適合帶著便利商店（便利店）食物來隨興野餐。
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["💬 適合輕鬆聊天", "🥡 帶便利商店食物來", "🏙️ 生活感十足", "🆓 免費入場"].map((t) => (
                <span key={t} className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            {/* 基本資訊 */}
            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">東京都渋谷区代々木神園町2-1</p>
              <MapButton q="代々木公園" />
              <p className="text-xs text-stone-600 ib ib-train">JR「原宿」駅 徒歩約3分</p>
              <p className="text-xs text-stone-600 ib ib-clock">24小時開放</p>
              <p className="text-xs text-stone-600 ib ib-yen">入場免費</p>
            </div>

            <a href="https://www.tokyo-park.or.jp/park/yoyogi/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2">
              🔗 官方網站
            </a>
          </div>
        </section>

        {/* Spot 3: 日比谷公園 */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            {hibiyaPhotos.map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image src={src} alt="日比谷公園 - 東京野餐推薦" fill sizes="50vw" className="object-cover" />
              </div>
            ))}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-black shrink-0">3</div>
              <div>
                <h3 className="text-base font-black text-stone-800">日比谷公園</h3>
                <span className="text-xs text-stone-400">Hibiya Park</span>
              </div>
            </div>

            {/* 介紹 */}
            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              位於東京站・銀座旁邊的<strong>都心綠洲</strong>🌿 日本最早的西洋式公園，1903年開園至今超過120年的歷史。被高樓大廈包圍，卻有著歐式噴水池、玫瑰花壇、寬廣草地——是商務區內難得的療癒空間。（2026年12月：大噴水廣場工事中不能進入，園內部分區域有圍籬。）
            </p>

            {/* 推薦理由 */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-amber-700 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                逛完銀座或東京中城日比谷之後，最適合來這裡野餐放鬆🥪 公園旁就是<strong>東京中城日比谷</strong>，地下1樓有超人氣麵包店，可以買好外帶來公園享用，是<strong>「都心野餐」</strong>的最佳組合！
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🏙️ 都心綠洲", "🌹 歐式花壇", "🥖 外帶美食天堂", "🆓 免費入場"].map((t) => (
                <span key={t} className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            {/* 基本資訊 */}
            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">東京都千代田区日比谷公園1</p>
              <MapButton name="日比谷公園" address="東京都千代田区日比谷公園1" />
              <p className="text-xs text-stone-600 ib ib-train">地下鉄「日比谷」「霞ヶ関」「内幸町」駅 徒歩約2分</p>
              <p className="text-xs text-stone-600 ib ib-clock">24小時開放</p>
              <p className="text-xs text-stone-600 ib ib-yen">入場免費</p>
            </div>

            <a href="https://www.tokyo-park.or.jp/park/hibiya/index.html" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2 mb-5">
              🔗 官方網站
            </a>

            {/* おすすめテイクアウト */}
            <div className="mt-5 pt-5 border-t border-stone-100">
              <h4 className="text-sm font-black text-stone-800 mb-1">🥡 推薦外帶美食（東京中城日比谷）</h4>
              <p className="text-xs text-stone-500 mb-3">買好直接走到公園，1〜2分就到🌿</p>

              <div className="grid grid-cols-2 gap-1 mb-4">
                {hibiyaTakeoutPhotos.map((src, i) => {
                  const isLast = i === hibiyaTakeoutPhotos.length - 1;
                  return (
                    <div key={i} className={`relative bg-stone-100 rounded-xl overflow-hidden ${isLast ? "col-span-2 aspect-[16/9]" : "aspect-square"}`}>
                      <Image src={src} alt="日比谷公園 外帶美食" fill sizes={isLast ? "100vw" : "50vw"} className="object-cover" />
                    </div>
                  );
                })}
              </div>

              {/* JEAN FRANÇOIS */}
              <div className="bg-amber-50 border border-amber-100 rounded-2xl px-4 py-3 mb-3">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-lg">🥐</span>
                  <p className="text-sm font-black text-stone-800">JEAN FRANÇOIS 東京中城日比谷店</p>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed mb-2">
                  巴黎風人氣麵包店！可頌、法棍、三明治都很受歡迎，是日比谷野餐的<strong>首選麵包店</strong>🥖 地下1樓・10:00〜21:00
                </p>
                <a href="https://bread-jeanfrancois.com/1308/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2">
                  🔗 店舖資訊
                </a>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 flex items-start gap-2">
                <span className="text-sm shrink-0">💡</span>
                <p className="text-xs text-stone-600">之前介紹的日比谷焙煎珈琲已在2026年7月1日結束營業</p>
              </div>
            </div>
          </div>
        </section>

        {/* 野餐食物推薦 */}
        <section className="mb-8">
          <h2 className="text-lg font-black text-stone-800 mb-1 piyo-h piyo-jump">🍱 野餐食物推薦</h2>
          <p className="text-xs text-stone-500 mb-4">👉 在便利商店或超市準備，方便又便宜</p>
          <div className="grid grid-cols-2 gap-3">
            {picnicFood.map((item) => (
              <div key={item.name} className="bg-white rounded-2xl border border-stone-100 shadow-sm p-4 flex items-center gap-3">
                <span className="text-2xl shrink-0">{item.emoji}</span>
                <div>
                  <p className="font-bold text-stone-800 text-sm">{item.name}</p>
                  <p className="text-xs text-stone-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-stone-500 mt-3 text-center">或像我一樣準備簡單便當也很有氛圍✨</p>
        </section>

        {/* 旅遊小建議 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">旅遊小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ 記得帶野餐墊，日本超市・百圓店都有賣</li>
            <li>✅ 天氣好的時候最適合，出發前查一下天氣☀️</li>
            <li>✅ 春（3〜5月）・秋（9〜11月）最舒服</li>
            <li>✅ 新宿御苑週一休園、年末年始12/28〜1/4也休</li>
            <li>✅ 食物可以在公園附近的便利商店買，省時又方便</li>
          </ul>
        </section>

        {/* eSIM CTA */}
        <section className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl border border-blue-200 p-6 mb-8">
          <div className="flex items-start gap-3 mb-3">
            <span className="text-2xl">📱</span>
            <div>
              <h2 className="font-black text-stone-800 text-base mb-1">來東京前先準備網路</h2>
              <p className="text-sm text-stone-600 leading-relaxed">
                在東京野餐時常常需要用 Google Map 找地點或查路線📍<br />
                建議出發前先準備好 eSIM，到日本就能直接使用！
              </p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-blue-200 px-4 py-3 text-center">
            <Link href="/japan-esim" className="text-xs font-bold text-blue-500 hover:underline">
              👉 日本 eSIM 使用指南｜出發前先把上網搞定 →
            </Link>
          </div>
        </section>

        {/* ぽやぴよ */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <div className="flex items-start gap-3">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-1">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「帶著便當來公園野餐，是我最喜歡的東京行程🌿 推薦大家一定要試試！」</p>
            </div>
          </div>
        </div>

        <FaqSection items={faqItems} />

        <MapListCard list="tokyo" />
        <AuthorCard />
        <PrepBanner />

        {/* 延伸閱讀 */}
        <section>
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">📚 延伸閱讀</h2>
          <div className="space-y-3">
            {relatedLinks.map((link) => (
              <Link key={link.href} href={link.href}
                className="flex items-center justify-between bg-white border border-stone-100 rounded-2xl px-4 py-3 shadow-sm hover:border-yellow-300 transition-colors">
                <div>
                  <p className="text-sm font-bold text-stone-800">{link.label}</p>
                  <p className="text-xs text-stone-400">{link.desc}</p>
                </div>
                <span className="text-stone-300 text-sm">›</span>
              </Link>
            ))}
          </div>
        </section>

        <RelatedArticles slug="spot" exclude={["/tocho-projection-mapping", "/cafe", "/hakone", "/ramen"]} />

      </article>

      {/* Footer */}
      <footer className="bg-white border-t border-yellow-100 mt-8 py-6 px-4 text-center text-xs text-stone-400">
        <div className="flex justify-center items-center gap-2 mb-2">
          <span className="text-base">🐣</span>
          <span className="font-semibold text-stone-600">Japan Trip Picks</span>
        </div>
        <p>© 2026 Japan Trip Picks</p>
      </footer>
    </div>
  );
}
