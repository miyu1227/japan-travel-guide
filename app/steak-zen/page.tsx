import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PrepBanner from "../components/PrepBanner";
import AuthorCard from "../components/AuthorCard";
import RelatedArticles from "../components/RelatedArticles";
import { photoStyle } from "@/lib/photoDims";

import MapButton from "../components/MapButton";
import MapListCard from "../components/MapListCard";
const PAGE_URL = "https://www.japantrippicks.com/steak-zen";
const OG_IMAGE = "/steak-zen/zen-1.jpg";

export const metadata: Metadata = {
  title: "神戶三宮神戶牛推薦｜牛排館ZEN午餐・晚餐價錢✅實吃",
  description:
    "神戶三宮的鐵板燒牛排館ZEN（ステーキハウスZEN）。和牛漢堡排午餐¥2,310起、神戶牛套餐¥19,140起，附營業時間、週二公休、年末年始休息日與預約方式。",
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
    title: "神戶三宮神戶牛推薦｜牛排館ZEN午餐・晚餐價錢✅實吃",
    description: "三宮鐵板燒ZEN：午餐¥2,310起・神戶牛套餐¥19,140起🥩",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "神戶牛推薦・ステーキハウスZEN 三宮店" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "神戶三宮神戶牛推薦｜牛排館ZEN午餐・晚餐價錢✅實吃",
    description: "三宮鐵板燒ZEN：午餐¥2,310起・神戶牛套餐¥19,140起🥩",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "神戶三宮神戶牛推薦｜牛排館ZEN午餐・晚餐價錢✅實吃",
  description: "神戶三宮的鐵板燒牛排館ZEN（ステーキハウスZEN）。和牛漢堡排午餐¥2,310起、神戶牛套餐¥19,140起，附營業時間、週二公休、年末年始休息日與預約方式。",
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
    { "@type": "ListItem", position: 2, name: "神戶牛推薦", item: PAGE_URL },
  ],
};

const photos = [
  "/steak-zen/zen-1.jpg",
  "/steak-zen/zen-2.jpg",
  "/steak-zen/zen-3.jpg",
  "/steak-zen/zen-4.jpg",
  "/steak-zen/zen-5.jpg",
  "/steak-zen/zen-6.jpg",
];

const relatedLinks = [
  { href: "/ramen", label: "🍜 東京必吃拉麵推薦7選｜排隊名店・柚子鹽・家系", desc: "三軒茶屋無招牌名店・台場豚骨・六本木柚子鹽" },
  { href: "/shukugawa", label: "☕ 夙川咖啡廳推薦2選｜兵庫", desc: "法式鹹可麗餅午餐＆自家烘焙咖啡" },
  { href: "/museum", label: "🎨 東京美術館推薦｜國立新美術館＆根津美術館", desc: "現代建築・日本庭園" },
];

export default function SteakZenPage() {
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
          <span className="text-sm font-semibold text-stone-700 truncate">神戶牛推薦</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-red-100 text-red-700 border border-red-300 text-xs font-semibold px-3 py-1 rounded-full">🥩 神戶牛</span>
          <span className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">📍 神戶・三宮</span>
          <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際品嚐</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          神戶三宮神戶牛推薦｜<br />牛排館ZEN價錢與菜單🥩
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3">想吃<strong>真正的神戶牛</strong>，預算抓<strong>¥19,140起</strong>。預算少一點，午餐的和牛漢堡排¥2,310就吃得到鐵板燒👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍽️ 午餐最便宜</span>
              <span className="text-right">黑毛和牛漢堡排¥2,310（限量）</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🥩 國產牛菲力</span>
              <span className="text-right">午餐¥3,850／晚餐¥5,280起</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">👑 神戶牛套餐</span>
              <span className="text-right">¥19,140起（午・晚都有）</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🕚 午餐</span>
              <span className="text-right">11:30〜14:00點餐截止</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🌙 晚餐</span>
              <span className="text-right">17:00〜21:00點餐截止</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚫 公休</span>
              <span className="text-right">週二（遇假日改隔天）</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🎍 年末年始</span>
              <span className="text-right">12/30〜1/2休，1/3從12:00開</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 2026年11月版官方菜單，含稅。17:00以後另收10%服務費。12/24・25只有聖誕套餐。</p>
        </section>

        {/* Intro */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-jump">來神戶旅遊，必吃（必食）的當然是「神戶牛」</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            來日本關西旅遊，<strong>神戶牛</strong>絕對是必吃名單第一名🥩 油花細緻、入口即化，是世界知名的和牛代表。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            這次推薦（推介）的是位於三宮的人氣鐵板燒名店<strong>「ステーキハウスZEN 三宮店」</strong>。由主廚在你眼前現場煎烤，從聲音到香氣都是一場饗宴✨ 很適合台灣・香港旅客來體驗。
          </p>
        </section>

        {/* Spot: ZEN */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            {photos.map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image
                  src={src}
                  alt="ステーキハウスZEN 三宮店 - 神戶牛推薦"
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
              <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center text-sm font-black shrink-0">★</div>
              <div>
                <h3 className="text-base font-black text-stone-800">ステーキハウスZEN 三宮店</h3>
                <span className="text-xs text-stone-400">Steak House ZEN Sannomiya</span>
              </div>
            </div>

            {/* 介紹 */}
            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              位於三宮的人氣神戶牛專門店，主打<strong>神戶牛和黑毛和牛</strong>的鐵板燒。坐在吧台前看著主廚現場切肉、煎烤，整個過程就像表演一樣✨ 環境高級但不會太拘謹，一個人也能輕鬆享用。
            </p>

            {/* 推薦理由 */}
            <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-red-600 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                神戶牛油花分布超完美，入口即化、肉汁滿溢🤤 中午有¥2,310起的平價套餐，想吃神戶牛則是¥19,140起，可以看預算選。主廚會用簡單英文解說，外國旅客也能放心。記得一定要事先預約！
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {["🥩 神戶牛", "🔥 鐵板燒現煎", "💰 午餐¥2,310起", "🚉 三宮徒步", "🌍 外國旅客友善"].map((t) => (
                <span key={t} className="text-xs bg-red-50 text-red-700 border border-red-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            {/* 推薦菜單 */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-amber-700 mb-2">🍽️ 推薦菜單</p>
              <ul className="text-xs text-stone-600 space-y-1">
                <li>・午餐：黑毛和牛漢堡排¥2,310（限量）／國產牛菲力90g ¥3,850／黑毛和牛¥10,890</li>
                <li>・午餐神戶牛：沙朗120g ¥19,140／菲力90g ¥21,450</li>
                <li>・晚餐神戶牛套餐：沙朗130g ¥19,140起／菲力100g ¥22,110起</li>
              </ul>
            </div>

            {/* 基本資訊 */}
            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">兵庫縣神戶市中央區三宮町1-10-1 神戶交通中心大樓9樓</p>
              <MapButton q="ステーキハウスZEN 三宮店" />
              <p className="text-xs text-stone-600 ib ib-train">JR・阪急・阪神「三宮」駅 徒歩約5分</p>
              <p className="text-xs text-stone-600 ib ib-clock">午餐 11:30〜14:00 L.O.／晚餐 17:00〜21:00 L.O.・週二公休（遇假日改隔天）</p>
              <p className="text-xs text-stone-600 ib ib-yen">午餐 ¥2,310〜／晚餐 ¥5,280〜／神戶牛套餐 ¥19,140〜（17:00後另收10%服務費）</p>
              <p className="text-xs text-stone-600">📞 078-392-2989（建議事前預約）</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600">神戶牛套餐午餐和晚餐都是¥19,140起，但午餐不收服務費。想省錢就選午餐的漢堡排或國產牛菲力</p>
            </div>

            <a
              href="https://steak-zen.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
            >
              🔗 官方網站
            </a>
          </div>
        </section>

        {/* 神戶牛小知識 */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">什麼是「神戶牛」？</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            神戶牛是兵庫縣產<strong>但馬牛</strong>中，符合嚴格等級標準的頂級和牛品牌。油花細緻、肉質柔軟，世界知名度非常高，常被列為人生必吃清單之一。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            最推薦的吃法是<strong>鐵板燒</strong>——主廚現場煎烤，能完整品嚐到油脂香氣與肉汁🥩 通常會搭配蒜片、岩鹽、和風醬油等簡單調味，讓肉本身的味道發揮到極致。
          </p>
        </section>

        {/* 神戶牛 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">關於神戶牛（Kobe Beef）</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            神戶牛是<strong>「兵庫縣產但馬牛」</strong>中，經過嚴格認證的最高等級和牛🥩 與松阪牛、近江牛並稱<strong>「日本三大和牛」</strong>，2010年被英國米其林指南評為世界頂級牛肉，享譽國際。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            要被稱為「神戶牛」必須達到以下嚴苛條件：<strong>①兵庫縣內飼養的但馬牛未經產雌牛或去勢公牛、②肉質等級4以上、③BMS（脂肪交雜度）6以上、④枝肉重量499.9kg以下</strong>。年間認證量僅約4,000〜5,000頭，稀有度極高。頂級神戶牛的<strong>「霜降紋路」</strong>細膩如大理石，入口即化的口感是最大特色。
          </p>
        </section>

        {/* 神戶牛料理方式 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">神戶牛的3種料理方式</h2>
          <div className="space-y-3">
            <div className="flex gap-3">
              <span className="text-red-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">鐵板燒（Teppanyaki）</p>
                <p className="text-xs text-stone-500 leading-relaxed">主廚在客人面前現煎，享受表演感＆最高等級的火候控制。是神戶牛最經典的享用方式，客單價¥15,000〜。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-red-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">壽喜燒（Sukiyaki）</p>
                <p className="text-xs text-stone-500 leading-relaxed">薄切神戶牛蘸醬燒煮，加上蛋液更能凸顯脂肪的甘甜。傳統日式吃法，家庭氛圍。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-red-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">燒肉（Yakiniku）</p>
                <p className="text-xs text-stone-500 leading-relaxed">自己烤，可以享受不同部位（レバー、上ロース、ハラミ等）的差異。CP值相對親民，¥6,000〜。</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-hatena">常見問題 FAQ</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 神戶牛跟松阪牛差在哪？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                都是最高等級和牛，但飼育地區不同：<strong>神戶牛</strong>是兵庫縣但馬地區、<strong>松阪牛</strong>是三重縣松阪地區。神戶牛脂肪細膩、香氣清爽；松阪牛脂肪更豐富、風味更濃郁。兩者都是世界頂級。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 為什麼一定要預約？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                神戶牛專門店多數是<strong>店主親自服務＆座位有限（10〜20席）</strong>。假日一週前就常客滿。特別鐵板燒需要預留主廚烹調時間。建議<strong>2週前預約</strong>最保險。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 客單價大約多少？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                <strong>鐵板燒晚餐 ¥15,000〜¥30,000／人</strong>是常見價位。以ZEN來說，神戶牛套餐¥19,140起；不一定要吃神戶牛的話，午餐¥2,310起就能吃到黑毛和牛漢堡排。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 神戶牛可以帶回台灣・香港嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                原則上<strong>生鮮牛肉入境是被限制的</strong>（台灣禁止、香港限量）。想帶伴手禮（手信）的話，可以買<strong>神戶牛咖哩包、牛肉乾、神戶牛餅乾（曲奇）</strong>等常溫加工品。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 素食者可以陪同嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                多數店家會準備<strong>蔬菜料理＆海鮮</strong>作為替代方案。預約時提前告知，主廚可以彈性調整套餐。
              </p>
            </div>
          </div>
        </section>

        {/* 旅遊小建議 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">吃神戶牛小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ 一定要<strong>事前預約</strong>，特別是假日與晚餐時段</li>
            <li>✅ 想省錢就選<strong>午餐套餐</strong>，¥2,310起，而且不收服務費</li>
            <li>✅ 神戶牛建議點<strong>中等熟度（Medium）</strong>，最能感受油脂風味</li>
            <li>✅ 三宮駅周邊店家集中，吃完還能順遊舊居留地・元町</li>
            <li>✅ 多數高級店都接受信用卡，不必擔心帶大量現金</li>
          </ul>
        </section>

        {/* ぽやぴよ */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            主廚在眼前現煎神戶牛，從香氣到口感都是完美的體驗✨<br />
            來神戶旅遊，請務必把ステーキハウスZEN排進行程，讓味蕾留下深刻的回憶🥩
          </p>
          <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-0.5">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「神戶牛真的入口即化，來神戶絕對不能錯過！想省錢就中午去🥩」</p>
            </div>
          </div>
        </div>

        <MapListCard list="kansai" />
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

        <RelatedArticles slug="steak-zen" exclude={["/museum", "/ramen", "/shukugawa"]} />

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
