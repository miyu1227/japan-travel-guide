import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PrepBanner from "../components/PrepBanner";
import AuthorCard from "../components/AuthorCard";
import RelatedArticles from "../components/RelatedArticles";
import { photoStyle } from "@/lib/photoDims";

import MapButton from "../components/MapButton";
import MapListCard from "../components/MapListCard";
const PAGE_URL = "https://www.japantrippicks.com/sanda-soba";
const OG_IMAGE = "/sanda-soba/soba1-1.jpg";

export const metadata: Metadata = {
  title: "神戶近郊蕎麥麵推薦｜三田「蕎麦いち」十割蕎麥¥990起✅",
  description:
    "神戶近郊三田的手打蕎麥麵「蕎麦いち」：古民家裡吃100%蕎麥粉的十割蕎麥，¥990起、天婦羅套餐¥2,300。大阪搭JR直達48分，三田站700m。附營業時間、公休與預約方式。",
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
    title: "神戶近郊蕎麥麵推薦｜三田「蕎麦いち」十割蕎麥¥990起✅",
    description: "古民家吃十割蕎麥¥990起。大阪搭JR直達48分到三田🍃",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "兵庫三田蕎麥麵推薦・蕎麦いち" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "神戶近郊蕎麥麵推薦｜三田「蕎麦いち」十割蕎麥¥990起✅",
    description: "古民家吃十割蕎麥¥990起。大阪搭JR直達48分到三田🍃",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "神戶近郊蕎麥麵推薦｜三田「蕎麦いち」十割蕎麥¥990起✅",
  description: "神戶近郊三田的手打蕎麥麵「蕎麦いち」：古民家裡吃100%蕎麥粉的十割蕎麥，¥990起、天婦羅套餐¥2,300。大阪搭JR直達48分，三田站700m。附營業時間、公休與預約方式。",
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
    { "@type": "ListItem", position: 2, name: "三田蕎麥麵推薦", item: PAGE_URL },
  ],
};

const photos = ["/sanda-soba/soba1-1.jpg", "/sanda-soba/soba1-2.jpg"];

const relatedLinks = [
  { href: "/steak-zen", label: "🥩 神戶牛推薦｜ステーキハウスZEN 三宮店", desc: "A5鐵板燒名店・主廚現煎" },
  { href: "/kobe-cafe", label: "☕ 神戶咖啡推薦｜フロインドリーブ＆異人館咖啡", desc: "教堂改建咖啡廳・北野洋館咖啡" },
  { href: "/rokko-arima", label: "🏔️ 六甲山健行推薦｜神戶登山＆有馬溫泉一日遊", desc: "登山＋纜車＋有馬溫泉＋ジェラート" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
  {
    "@type": "Question",
    "name": "神戶附近哪裡吃得到好吃的蕎麥麵？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "神戶市區的蕎麥麵店不多，本站最推的是三宮搭電車約51分、位在三田的手打名店「蕎麦いち」。店裡是十割蕎麥，第一次吃點冷的「そばきり」（¥990）最能吃出香氣。可以和有馬溫泉、三田Outlet排成同一天。"
    }
  },
  {
    "@type": "Question",
    "name": "冷そば還是溫そば選哪個？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "ざるそば（冷そば）是最能品嚐蕎麥本身風味的吃法，蕎麥的香氣與Q彈麵條最佳呈現。かけそば（溫湯そば）則是冬天的暖胃選擇。第一次吃推薦「ざるそば」。"
    }
  },
  {
    "@type": "Question",
    "name": "吃蕎麥麵有什麼禮儀？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "(1) 「啜麵發出聲音」是好禮，代表美味。 (2) 吃完後「そば湯（そば湯汁）」倒入沾醬容器裡當湯喝，是傳統作法。 (3) 沾醬只沾麵條前半段，感受麵條本身風味。"
    }
  },
  {
    "@type": "Question",
    "name": "蕎麥麵對麩質過敏者友善嗎？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "十割そば（100%蕎麥粉）不含小麥麩質。但一般二八そば含20%小麥。有麩質不耐請確認店家的比例，並注意蕎麥本身可能引起過敏。"
    }
  },
  {
    "@type": "Question",
    "name": "從神戶要怎麼去？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "從大阪站搭JR寶塚線（福知山線）直達約48分、¥750到「三田」站。從神戶三宮轉1次車約51分、¥880。租車自駕約1小時，方便串連其他景點。"
    }
  }
],
};

export default function SandaSobaPage() {
  return (
    <div className="min-h-screen bg-amber-50 wagara font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Header */}
      <header className="sticky top-16 z-40 bg-white/90 backdrop-blur-md border-b border-yellow-100 shadow-sm">
        <div className="max-w-2xl xl:max-w-[920px] mx-auto px-4 h-14 flex items-center gap-3">
          <Link href="/" className="text-stone-500 hover:text-stone-800 text-sm">← 返回</Link>
          <span className="text-stone-300">|</span>
          <span className="text-sm font-semibold text-stone-700 truncate">三田蕎麥麵推薦</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-red-100 text-red-600 border border-red-300 text-xs font-semibold px-3 py-1 rounded-full">🍃 美食</span>
          <span className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">📍 兵庫・三田</span>
          <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際造訪</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          神戶近郊蕎麥麵推薦｜<br />三田「蕎麦いち」十割蕎麥🍃
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3">想在<strong>神戶・大阪近郊吃手打蕎麥麵</strong>，三田的「蕎麦いち」是超過百年的古民家👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍜 十割蕎麥</span>
              <span className="text-right">冷・熱都¥990</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍤 和み膳套餐</span>
              <span className="text-right">¥2,300（天婦羅・生魚片・甜點）</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🕚 時間</span>
              <span className="text-right">11:00〜15:00／17:00〜21:00</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">📅 公休</span>
              <span className="text-right">週三・每月第3個週二</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚃 從大阪</span>
              <span className="text-right">JR直達 約48分・¥750</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚃 從神戶三宮</span>
              <span className="text-right">轉1次車 約51分・¥880</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 官網資訊（2026年12月查詢）。最後點餐14:30和20:30。年末年始請看官網公告。</p>
        </section>

        {/* Intro */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">神戶近郊的隱藏蕎麥名店——三田「蕎麦いち」</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            <strong>兵庫縣三田市</strong>位於神戶市北部、被自然環繞的小城市🌿 從大阪・神戶搭電車約50分鐘，很適合從大阪或神戶安排<strong>半天小旅行</strong>。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            這次推薦（推介）的<strong>「蕎麦いち」</strong>是三田的手打蕎麥麵店🍜 在<strong>超過百年的古民家</strong>裡，吃得到現磨、現打、現煮的十割蕎麥，是來關西旅遊絕對能讓你刮目相看的隱藏寶藏✨
          </p>
        </section>

        {/* Shop */}
        <h2 className="text-lg font-black text-stone-800 mb-4 piyo-h piyo-jump">兵庫三田美食推薦</h2>

        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            {photos.map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image
                  src={src}
                  alt="蕎麦いち - 兵庫三田蕎麥麵推薦"
                  fill
                  sizes="50vw"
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
                <h3 className="text-base font-black text-stone-800">蕎麦いち</h3>
                <span className="text-xs text-stone-400">Soba Ichi / Handmade Soba</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              三田市的<strong>手打蕎麥麵專門店</strong>🍃 店裡講究<strong>現磨・現打・現煮</strong>，端出來的是<strong>十割蕎麥（100%蕎麥粉）</strong>。主屋是榻榻米座位，走廊盡頭的「はなれ」是桌椅座位，可以慢慢吃。
            </p>

            <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-red-500 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                台灣・香港少見的<strong>正宗日式手打蕎麥</strong>，香氣與口感是觀光地連鎖店比不上的職人水準🍜 冷的<strong>「そばきり」</strong>最能吃出蕎麥的香氣，天氣冷就點熱湯的<strong>「かけそば」</strong>，兩種都是¥990。也有螃蟹、山豬肉等<strong>季節限定的蕎麥麵</strong>✨
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🍃 手打蕎麥", "🎋 十割蕎麥", "🏠 百年古民家", "🍤 天婦羅套餐", "🅿️ 有停車場"].map((t) => (
                <span key={t} className="text-xs bg-red-50 text-red-700 border border-red-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            {/* 推薦菜單 */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-amber-700 mb-2">🍽️ 推薦菜單</p>
              <ul className="text-xs text-stone-600 space-y-1">
                <li>・<strong>そばきり</strong>（冷蕎麥麵） — ¥990</li>
                <li>・<strong>かけそば</strong>（熱湯蕎麥麵） — ¥990</li>
                <li>・<strong>大和芋のとろろ蕎麦</strong>（山藥泥・冷熱都有） — ¥1,450</li>
                <li>・<strong>和み膳</strong>（天婦羅・生魚片・滷豬肉・蕎麥麵・甜點） — ¥2,300</li>
                <li>・<strong>季節限定</strong>：蟹蕎麦（螃蟹）¥1,540・ぼたん蕎麦（山豬肉）¥1,700</li>
              </ul>
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">兵庫縣三田市三田町26-3</p>
              <MapButton q="蕎麦いち 兵庫県三田市三田町26-3" />
              <p className="text-xs text-stone-600 ib ib-train">JR「三田」站 約700m（徒步約9分）／神鐵「三田本町」站 約600m</p>
              <p className="text-xs text-stone-600 ib ib-clock">11:00〜15:00（最後點餐14:30）／17:00〜21:00（最後點餐20:30）・週三和每月第3個週二公休</p>
              <p className="text-xs text-stone-600 ib ib-yen">蕎麥麵 ¥990〜¥1,700／和み膳 ¥2,300</p>
              <p className="text-xs text-stone-600">🅿️ 有專用停車場（21台）</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600"><strong>週末假日的午餐不能預約</strong>；平日午餐點「和み膳」可以預約（11點或13點），晚餐每天都能預約（LINE或電話）</p>
            </div>

            <a
              href="https://soba1.jp/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
            >
              🔗 官方網站
            </a>
          </div>
        </section>

        {/* 蕎麥麵文化 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">關於日本蕎麥麵（そば）</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            蕎麥麵是日本代表性的傳統麵食，江戶時代起就是庶民的日常美食🍃 依據蕎麥粉比例分為：<strong>「二八そば」（蕎麥粉8：麵粉2）</strong>是最常見比例、<strong>「十割そば」（100%蕎麥粉）</strong>是最高級也最難製作、<strong>「更科そば」</strong>則使用精製的白色蕎麥芯製作。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            吃冷蕎麥麵時，先不沾醬吃一口麵的香氣，再沾一點醬汁，配山葵和蔥。日本人吃蕎麥麵時「刻意發出啜麵聲」是禮儀的一部分——代表「好吃（好食）」「感謝廚師」的意思。
          </p>
        </section>

        {/* 三田地區介紹 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">關於三田（Sanda）</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            三田市位於<strong>兵庫縣中部</strong>，離神戶市中心約30分鐘車程🌾 這裡以<strong>「三田牛」「三田米」</strong>等優質農產聞名，也是關西人熟悉的<strong>神戶近郊小旅行目的地</strong>。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            周邊還有<strong>有馬富士公園、KOBE三田Premium Outlets（アウトレット）</strong>等景點，可以規劃半天到一天的行程。搭電車從神戶三宮到三田約51分。
          </p>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-hatena">常見問題 FAQ</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 神戶附近哪裡吃得到好吃的蕎麥麵？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                神戶市區的蕎麥麵店不多，本站最推的是三宮搭電車約51分、位在三田的手打名店<strong>「蕎麦いち」</strong>。店裡是十割蕎麥，第一次吃點冷的「そばきり」（¥990）最能吃出香氣。可以和有馬溫泉、三田Outlet排成同一天。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 冷そば還是溫そば選哪個？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                <strong>ざるそば（冷そば）</strong>是最能品嚐蕎麥本身風味的吃法，蕎麥的香氣與Q彈麵條最佳呈現。<strong>かけそば（溫湯そば）</strong>則是冬天的暖胃選擇。第一次吃推薦「<strong>ざるそば</strong>」。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 吃蕎麥麵有什麼禮儀？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                (1) 「啜麵發出聲音」是好禮，代表美味。 (2) 吃完後<strong>「そば湯（そば湯汁）」</strong>倒入沾醬容器裡當湯喝，是傳統作法。 (3) 沾醬<strong>只沾麵條前半段</strong>，感受麵條本身風味。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 蕎麥麵對麩質過敏者友善嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                <strong>十割そば（100%蕎麥粉）</strong>不含小麥麩質。但一般<strong>二八そば</strong>含20%小麥。有麩質不耐請確認店家的比例，並注意<strong>蕎麥本身可能引起過敏</strong>。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 從神戶要怎麼去？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                從<strong>大阪站</strong>搭JR寶塚線（福知山線）直達約48分、¥750到「三田」站。從<strong>神戶三宮</strong>轉1次車約51分、¥880。租車自駕約1小時，方便串連其他景點。
              </p>
            </div>
          </div>
        </section>

        {/* 旅遊小建議 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">三田蕎麥麵旅行小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ 從<strong>大阪</strong>搭JR寶塚線到三田約<strong>48分</strong>、神戶三宮約<strong>51分</strong>，當天來回方便</li>
            <li>✅ <strong>週三公休</strong>，週末午餐不能預約，建議11:00剛開店就去</li>
            <li>✅ 也可順遊<strong>有馬溫泉</strong>（三田＋有馬一日遊行程）</li>
            <li>✅ 三田牛・三田米也是當地名物，可以一併品嚐</li>
            <li>✅ 店在巷子裡不好找，官網的交通頁有影片帶路</li>
          </ul>
        </section>

        {/* ぽやぴよ */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            來關西旅遊不只大阪神戶，往北邊的三田走一趟，會發現真正的職人蕎麥之味✨<br />
            手打的香氣＆Q彈口感，是台灣・香港少見的高品質日式體驗！
          </p>
          <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-0.5">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「十割蕎麥的香氣超純粹，配自家熬的高湯真的絕配🍃」</p>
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

        <RelatedArticles slug="sanda-soba" exclude={["/kobe-cafe", "/rokko-arima", "/steak-zen"]} />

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
