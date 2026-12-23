import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PrepBanner from "../components/PrepBanner";
import AuthorCard from "../components/AuthorCard";
import RelatedArticles from "../components/RelatedArticles";
import FaqSection from "../components/FaqSection";
import { photoStyle } from "@/lib/photoDims";

import MapButton from "../components/MapButton";
import MapListCard from "../components/MapListCard";
const KLOOK_INE_TOUR =
  "https://affiliate.klook.com/redirect?aid=124502&aff_adid=1339927&k_site=https%3A%2F%2Fwww.klook.com%2Fzh-TW%2Factivity%2F150458-amanohashidate-iegan-day-trip-iegan-boat-house-iegan-bay-cruise-aman";

const PAGE_URL = "https://www.japantrippicks.com/ine";
const OG_IMAGE = "/ine/town-1.jpg";

export const metadata: Metadata = {
  title: "伊根舟屋一日遊｜伊根咖啡廳、遊覽船、京都交通✅實訪",
  description:
    "京都伊根舟屋怎麼玩：伊根灣遊覽船¥1,200（9:00〜16:00每30分一班）、海景咖啡廳INE CAFE 10:30〜17:00。從京都市區約3小時，附一日遊排法與天橋立住宿。",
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
    title: "伊根舟屋一日遊｜伊根咖啡廳、遊覽船、京都交通✅實訪",
    description: "京都伊根舟屋一日遊🏘️ 遊覽船¥1,200、海景咖啡廳INE CAFE與交通",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "伊根町舟屋・京都隱藏絕景" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "伊根舟屋一日遊｜伊根咖啡廳、遊覽船、京都交通✅實訪",
    description: "京都伊根舟屋一日遊🏘️ 遊覽船¥1,200、海景咖啡廳INE CAFE與交通",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "伊根舟屋一日遊｜伊根咖啡廳、遊覽船、京都交通✅實訪",
  description: "京都伊根舟屋怎麼玩：伊根灣遊覽船¥1,200（9:00〜16:00每30分一班）、海景咖啡廳INE CAFE 10:30〜17:00。從京都市區約3小時，附一日遊排法與天橋立住宿。",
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
    { "@type": "ListItem", position: 2, name: "伊根町觀光推薦", item: PAGE_URL },
  ],
};

const townPhotos = ["/ine/town-1.jpg", "/ine/town-2.jpg"];
const cafePhotos = ["/ine/cafe-1.jpg", "/ine/cafe-2.jpg"];
const jinpusoPhotos = ["/ine/jinpuso-1.jpg"];

const relatedLinks = [
  { href: "/hikone", label: "🏯 彥根貓＆彥根城攻略2026｜登場時間、門票、交通", desc: "日本國寶＋彥根貓＋江戶城下町" },
  { href: "/kobe-cafe", label: "☕ 神戶咖啡推薦｜フロインドリーブ＆異人館咖啡", desc: "教堂改建咖啡廳・北野洋館咖啡" },
  { href: "/kamikochi", label: "🏔️ 上高地攻略2026｜交通、開山期間、散策路線", desc: "河童橋・新穂高纜車・奧飛騨溫泉" },
];

const faqs = [
  { q: "伊根咖啡廳推薦哪一間？", a: "本站實際去過的是面海的INE CAFE。平日10:30〜17:00（最後點餐16:30）、週末和假日10:30〜17:30（最後點餐17:00），可以看著伊根灣喝咖啡。傍晚就關門，建議中午前後去。" },
  { q: "從京都市區當天來回可行嗎？", a: "可行，但車程不算短。想慢慢逛建議住一晚；當天來回的話，把重點放在舟屋群的海上遊覽與 INE CAFE 就夠。" },
  { q: "舟屋可以住嗎？", a: "伊根有少數改建成住宿的舟屋，但房間很少、旺季很快就滿。訂不到的話，住在搭巴士約1小時的天橋立也很方便，文章介紹的「仁風荘」就在天橋立站旁。" },
];


const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function InePage() {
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
          <span className="text-sm font-semibold text-stone-700 truncate">伊根町觀光推薦</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-green-100 text-green-700 border border-green-300 text-xs font-semibold px-3 py-1 rounded-full">🏘️ 隱藏村落</span>
          <span className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">📍 京都・伊根町</span>
          <span className="bg-pink-50 text-pink-600 border border-pink-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際造訪</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          京都伊根舟屋一日遊｜<br />伊根咖啡廳、遊覽船、交通與住宿🏘️
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3"><strong>伊根舟屋</strong>最值得做的兩件事，是<strong>搭遊覽船從海上看舟屋</strong>、在<strong>海邊的INE CAFE</strong>坐一下👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚤 伊根灣遊覽船</span>
              <span className="text-right">¥1,200・約25分</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">　班次</span>
              <span className="text-right">9:00〜16:00・每30分一班</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">☕ INE CAFE 平日</span>
              <span className="text-right">10:30〜17:00（最後點餐16:30）</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">☕ INE CAFE 週末假日</span>
              <span className="text-right">10:30〜17:30（最後點餐17:00）</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚃 京都→伊根</span>
              <span className="text-right">約3小時（特急＋巴士）</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 2026年12月官網資訊。遊覽船遇到天候不佳會停航，年末年始與咖啡廳的休息日請出發前再確認。</p>
        </section>

        {/* Intro */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">京都隱藏的秘境——「日本最美村落」伊根町</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            <strong>伊根町（伊根の舟屋）</strong>位於京都府北部，是<strong>日本最美村落聯盟</strong>認定的夢幻海邊聚落🌊 230棟<strong>舟屋（funaya）</strong>沿著伊根灣排列，1樓是船庫、2樓是住家，形成全世界都罕見的獨特街景。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            因為交通較不便，反而保留了純樸的漁村風情，被譽為<strong>「京都的小威尼斯」</strong>🚤 這次推薦（推介）伊根町觀光的<strong>3個要素</strong>——舟屋村絕景＋舟屋咖啡<strong>「INE CAFE」</strong>＋住在天橋立的溫泉旅館<strong>「仁風荘」</strong>，安排一日遊或慢遊兩日都很棒✨
          </p>
        </section>

        {/* H2 */}
        <h2 className="text-lg font-black text-stone-800 mb-4 piyo-h piyo-jump">伊根町觀光推薦・3要素</h2>

        {/* Spot 1: 伊根町 舟屋 */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-6 card-split">
          <div className="photo-strip">
            {townPhotos.map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image src={src} alt="伊根町舟屋村 - 京都觀光推薦" fill sizes="50vw" className="object-cover" priority={i === 0} />
              </div>
            ))}
          </div>
          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-black shrink-0">1</div>
              <div><h3 className="text-base font-black text-stone-800">伊根町 舟屋村</h3><span className="text-xs text-stone-400">Ine Funaya Village</span></div>
            </div>
            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              沿著<strong>伊根灣</strong>排列的<strong>230棟舟屋</strong>，是日本唯一的<strong>「重要傳統建築物群保存地區」</strong>類型🏘️ 舟屋特色是1樓直接面海作為船庫，2樓為住家，可以從家裡直接出船捕魚。漫步在舟屋小道、搭船遊覽海面、品嚐當地海鮮，都是經典體驗。
            </p>
            <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-green-700 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                與京都市中心完全不同的<strong>純樸海邊風情</strong>，是台灣・香港旅客最容易感動的隱藏秘境📸 推薦<strong>「伊根灣めぐり」遊覧船</strong>（25分鐘・¥1,200）從海上欣賞舟屋全景，或租電動腳踏車環島散步。早晨的霧氣景色和傍晚的夕陽特別夢幻。
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">{["🏘️ 230棟舟屋", "🌊 京都的小威尼斯", "🚤 遊覽船體驗", "📸 IG絕景"].map((t) => (<span key={t} className="text-xs bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full">{t}</span>))}</div>
            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">京都府與謝郡伊根町</p>
              <MapButton q="伊根の舟屋" />
              <p className="text-xs text-stone-600 ib ib-train">京都站搭特急到「天橋立」約2小時→巴士約60分到「伊根」</p>
              <p className="text-xs text-stone-600">🚤 伊根灣遊覽船：9:00〜16:00每30分一班・大人¥1,200、小學生¥600</p>
              <p className="text-xs text-stone-600">🚲 電動腳踏車租借 ¥1,000〜／日</p>
            </div>
            <a href="https://www.ine-kankou.jp/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2">🔗 官方觀光網站</a>

            {/* Klook 天橋立＆伊根舟屋一日遊バナー */}
            <a
              href={KLOOK_INE_TOUR}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="mt-5 block relative bg-gradient-to-br from-pink-100 via-amber-50 to-sky-100 border-2 border-pink-200/80 rounded-3xl p-5 shadow-md overflow-hidden hover:shadow-lg transition-all"
            >
              <span className="absolute top-3 right-3 text-2xl opacity-50 select-none">🚤</span>
              <span className="absolute bottom-4 left-4 text-base opacity-40 select-none">✨</span>

              <div className="relative flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-pink-700 bg-white/80 backdrop-blur px-3 py-1 rounded-full tracking-wide shadow-sm">
                  🎫 Travel Tips
                </span>
                <span className="text-[10px] text-stone-500 bg-white/60 backdrop-blur px-2 py-0.5 rounded-full">天橋立＆伊根舟屋一日遊</span>
              </div>

              <div className="relative flex items-center gap-3 mb-4">
                <div className="relative w-20 h-20 shrink-0">
                  <div className="absolute inset-0 bg-white/70 backdrop-blur rounded-2xl border-2 border-white shadow-sm"></div>
                  <Image
                    src="/poyapiyo-flag.png"
                    alt="ぽやぴよ"
                    fill
                    sizes="80px"
                    className="object-contain p-1 relative -rotate-[4deg]"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-black text-stone-800 leading-tight mb-1">
                    想輕鬆去伊根舟屋＋天橋立？
                  </h3>
                  <p className="text-xs text-stone-700 leading-relaxed">
                    伊根町交通不便，自己排電車＋巴士很花時間。有<strong>天橋立＋伊根舟屋＋伊根灣遊覽船</strong>的一日遊行程，不用自己算車班，適合行程有限的旅客🚤
                  </p>
                </div>
              </div>

              <div className="relative w-full aspect-[1200/628] rounded-2xl overflow-hidden mb-3 border border-white/60 shadow-sm">
                <Image
                  src="/ine/klook-ine.png"
                  alt="天橋立＆伊根舟屋一日遊 Klook 行程"
                  fill
                  sizes="(max-width: 672px) 100vw, 672px"
                  className="object-cover"
                />
              </div>

              <div className="relative block w-full text-center text-sm font-bold text-white bg-gradient-to-r from-pink-400 via-rose-400 to-orange-400 rounded-full py-3 shadow-md">
                🎫 查看天橋立＆伊根舟屋一日遊 →
              </div>
              <p className="relative text-[10px] text-stone-500 mt-2 text-center">※ 內含聯盟行銷連結，讀者不會因此支付額外費用。</p>
            </a>
          </div>
        </section>

        {/* Spot 2: INE CAFE */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-6 card-split">
          <div className="photo-strip">
            {cafePhotos.map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image src={src} alt="INE CAFE - 伊根町咖啡推薦" fill sizes="50vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-pink-500 text-white flex items-center justify-center text-sm font-black shrink-0">2</div>
              <div><h3 className="text-base font-black text-stone-800">INE CAFE</h3><span className="text-xs text-stone-400">Ine Cafe / 舟屋咖啡廳（咖啡店）</span></div>
            </div>
            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              由<strong>舟屋改建</strong>的人氣咖啡廳☕ 1樓是船庫＆露台座位，可以一邊喝咖啡一邊看著海水拍打船庫的迷人景色🌊 提供當地新鮮素材製作的咖啡、甜點（甜品）、輕食，是伊根散步途中休息的最佳選擇。
            </p>
            <div className="bg-pink-50 border border-pink-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-pink-600 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                坐在<strong>露台座位</strong>就能直接看到海面與舟屋並列的絕景📸 招牌的<strong>「伊根のブルー」拿鐵</strong>用蝶豆花做出夢幻藍色，呼應伊根灣的海洋意象。也有<strong>當地特產「鰤魚海鮮丼」</strong>，能一次品嚐伊根灣的鮮味。
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">{["☕ 舟屋改建", "🌊 海景露台", "💙 伊根藍拿鐵", "🐟 鰤魚海鮮丼"].map((t) => (<span key={t} className="text-xs bg-pink-50 text-pink-700 border border-pink-200 px-3 py-1 rounded-full">{t}</span>))}</div>
            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">京都府與謝郡伊根町平田593-1</p>
              <MapButton name="INE CAFE" address="京都府與謝郡伊根町平田593-1" />
              <p className="text-xs text-stone-600 ib ib-train">伊根バス停 徒歩約3分</p>
              <p className="text-xs text-stone-600 ib ib-clock">平日10:30〜17:00（最後點餐16:30）／週末・假日10:30〜17:30（最後點餐17:00）</p>
              <p className="text-xs text-stone-600 ib ib-yen">飲品 ¥600〜／海鮮丼 ¥1,800〜</p>
            </div>
            <a href="https://funayabiyori.com/food/#cafe" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2">🔗 店家資訊</a>
          </div>
        </section>

        {/* Spot 3: 仁風荘 */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            <div className="relative bg-stone-100" style={photoStyle(jinpusoPhotos[0])}>
              <Image src={jinpusoPhotos[0]} alt="仁風荘的海鮮會席晚餐 - 天橋立溫泉旅館" fill sizes="100vw" className="object-cover" />
            </div>
          </div>
          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center text-sm font-black shrink-0">3</div>
              <div><h3 className="text-base font-black text-stone-800">仁風荘（Jinpuso）</h3><span className="text-xs text-stone-400">天橋立溫泉 Amanohashidate Onsen Jinpuso</span></div>
            </div>
            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              位於「日本三景」<strong>天橋立</strong>旁的溫泉旅館🏨 從京都丹後鐵道「天橋立」站走路只要<strong>3分鐘</strong>，2樓的房間看得到天橋立的松林。2016年翻新的<strong>露天風呂</strong>窗外就是松樹林，也有可以包下來的私人浴池。
            </p>
            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-amber-700 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                伊根町裡的住宿很少、巴士班次也不多，<strong>晚上住天橋立、白天搭巴士去伊根</strong>（約1小時）是最輕鬆的排法✨ 晚餐是丹後近海的<strong>海鮮會席</strong>：生魚片、紅燒魚、螃蟹、蠑螺，再加上一鍋涮涮鍋，份量很足🦀 冬天有松葉蟹方案、夏天有岩牡蠣，小旅館房間不多，建議早點訂。
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">{["🚉 天橋立站步行3分", "♨️ 露天風呂", "🦀 海鮮會席", "🌲 看得到天橋立"].map((t) => (<span key={t} className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-full">{t}</span>))}</div>
            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">京都府宮津市文殊185-18（天橋立站旁）</p>
              <MapButton q="天橋立温泉 仁風荘" />
              <p className="text-xs text-stone-600 ib ib-train">京都丹後鐵道「天橋立」站 步行約3分／到伊根搭巴士約60分</p>
              <p className="text-xs text-stone-600 ib ib-yen">價格依季節方案而異，以官網為準</p>
              <p className="text-xs text-stone-600">🛏️ 小旅館房間不多，建議提前預約</p>
            </div>
            <a href="https://www.jinpuso.jp/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2">🔗 官方網站</a>
          </div>
        </section>

        {/* 旅遊小建議 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">伊根町旅行小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ 從<strong>京都市區</strong>到伊根町約<strong>3小時</strong>（搭特急＋巴士），建議<strong>住一晚</strong>慢遊</li>
            <li>✅ 可順遊<strong>「日本三景」天橋立</strong>（從伊根往南60分巴士）</li>
            <li>✅ 冬季的<strong>寒鰤（11〜2月）</strong>是伊根的旬味，住宿用餐絕對要選這時期</li>
            <li>✅ 巴士班次不多，<strong>查好時刻表</strong>很重要⏰</li>
            <li>✅ 自駕也方便，可以更彈性安排行程🚗</li>
            <li>✅ 早晨的霧氣景色＆傍晚夕陽是攝影的黃金時段📸</li>
          </ul>
        </section>

        {/* ぽやぴよ */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            京都不只有清水寺＆嵐山——伊根町這個隱藏絕景才是真正讓人感動的地方✨<br />
            白天慢慢呼吸伊根的海風，晚上回天橋立泡溫泉、吃海鮮，是來日本旅遊最特別的體驗！
          </p>
          <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-0.5">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「看到舟屋沿著海灣排成一排的瞬間，覺得這趟旅行值得了🏘️」</p>
            </div>
          </div>
        </div>

        <FaqSection items={faqs} />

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

        <RelatedArticles slug="ine" exclude={["/hikone", "/kamikochi", "/kobe-cafe"]} />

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
