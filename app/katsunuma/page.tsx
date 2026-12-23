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
const KLOOK_KOUSHIEN =
  "https://affiliate.klook.com/redirect?aid=124502&aff_adid=1339963&k_site=https%3A%2F%2Fwww.klook.com%2Fzh-TW%2Fhotels%2Fdetail%2F491613-meitei-no-yado-hotel-koushien%2F";

const PAGE_URL = "https://www.japantrippicks.com/katsunuma";
const OG_IMAGE = "/katsunuma/cover.jpg";

export const metadata: Metadata = {
  title: "山梨勝沼酒莊2天1夜｜新宿出發・品酒¥3,000・採桃✅實訪",
  description:
    "山梨勝沼怎麼玩？新宿搭特急約1小時40分〜2小時・¥3,110。Château Mercian酒莊品酒導覽¥3,000、葡萄之丘試飲¥2,200、採桃¥1,760、石和溫泉住一晚，附交通與季節。",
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
    title: "山梨勝沼酒莊2天1夜｜新宿出發・品酒¥3,000・採桃✅實訪",
    description: "新宿搭特急約1小時40分〜2小時。酒莊品酒・採桃・石和溫泉2天1夜🍇",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "山梨勝沼一日遊・葡萄鄉之旅" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "山梨勝沼酒莊2天1夜｜新宿出發・品酒¥3,000・採桃✅實訪",
    description: "新宿搭特急約1小時40分〜2小時。酒莊品酒・採桃・石和溫泉2天1夜🍇",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "山梨勝沼酒莊2天1夜｜新宿出發・品酒¥3,000・採桃✅實訪",
  description: "山梨勝沼怎麼玩？新宿搭特急約1小時40分〜2小時・¥3,110。Château Mercian酒莊品酒導覽¥3,000、葡萄之丘試飲¥2,200、採桃¥1,760、石和溫泉住一晚，附交通與季節。",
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
    { "@type": "ListItem", position: 2, name: "山梨勝沼一日遊", item: PAGE_URL },
  ],
};

const gingetsuPhotos = [
  "/katsunuma/gingetsu-1.jpg",
  "/katsunuma/gingetsu-2.jpg",
  "/katsunuma/gingetsu-3.jpg",
  "/katsunuma/gingetsu-4.jpg",
  "/katsunuma/gingetsu-5.jpg",
];
const mercianPhotos = [
  "/katsunuma/mercian-1.jpg",
  "/katsunuma/mercian-2.jpg",
  "/katsunuma/mercian-3.jpg",
  "/katsunuma/mercian-4.jpg",
];
const koushienHotelPhotos = [
  "/katsunuma/koushien/koushien-1.jpg",
  "/katsunuma/koushien/koushien-2.jpg",
  "/katsunuma/koushien/koushien-3.jpg",
  "/katsunuma/koushien/koushien-4.jpg",
  "/katsunuma/koushien/koushien-5.jpg",
];
const koushienMealPhotos = [
  "/katsunuma/koushien/koushien-meal-1.jpg",
  "/katsunuma/koushien/koushien-meal-2.jpg",
  "/katsunuma/koushien/koushien-meal-3.jpg",
];
const asunaroPhotos = [
  "/katsunuma/asunaro/asunaro-1.jpg",
  "/katsunuma/asunaro/asunaro-2.jpg",
  "/katsunuma/asunaro/asunaro-3.jpg",
];
const shingenPhotos = [
  "/katsunuma/shingen/shingen-1.jpg",
  "/katsunuma/shingen/shingen-2.jpg",
];
const ichinomiyaPhotos = [
  "/katsunuma/ichinomiya/ichinomiya-1.jpg",
  "/katsunuma/ichinomiya/ichinomiya-2.jpg",
  "/katsunuma/ichinomiya/ichinomiya-3.jpg",
  "/katsunuma/ichinomiya/ichinomiya-4.jpg",
];

const relatedLinks = [
  { href: "/kamikochi", label: "🏔️ 上高地攻略2026｜交通、開山期間、散策路線", desc: "日本阿爾卑斯絕景・河童橋・溫泉療癒之旅" },
  { href: "/hikone", label: "🏯 彥根城觀光推薦", desc: "日本國寶城・吉祥物彥根貓・江戶城下町散步" },
  { href: "/utsunomiya", label: "🎋 宇都宮觀光推薦3選", desc: "夢幻竹林・餃子・神社，東京近郊一日遊隱藏寶地" },
];

const faqs = [
  { q: "從東京怎麼去？", a: "從新宿搭JR特急かいじ到「勝沼ぶどう郷」站，約1小時40分〜2小時、¥3,110（多數班次要在途中換一次普通車）。只搭普通車約2小時、¥2,090。車站到各酒莊有一段距離，接駁多半靠計程車（的士）或自駕。" },
  { q: "勝沼葡萄之丘（ぶどうの丘）怎麼去？可以試喝嗎？", a: "從勝沼ぶどう郷站徒步約15〜20分（有上下坡），計程車約5分。地下酒窖付¥2,200買試飲杯就能試喝，9:00〜17:30。2027年1月18日〜2月5日設備檢查休館，溫泉「天空の湯」整修中，預計2027年春天重開。" },
  { q: "採水果要預約嗎？", a: "採桃、採葡萄多半是預約制而且有季節限制，出發前先確認當期的開放時間。酒莊的付費品酒也建議先查好時段。" },
  { q: "勝沼・山梨可以買什麼伴手禮（手信）？", a: "回程順路去「桔梗信玄餅工場」最有效率。信玄餅是山梨的代表伴手禮，常溫保存，很適合帶回台灣・香港送人；工場可以參觀，裡面的咖啡廳（咖啡店）還吃得到信玄餅霜淇淋。" },
  { q: "下雨天去也可以嗎？", a: "酒莊行程本來就是室內為主，影響不大。シャトー・メルシャン的品酒空間旁有爬滿葡萄藤的露台庭園，下雨天反而別有一番療癒感。只有採桃、採葡萄這類戶外體驗會受天氣影響，出發前先跟果園確認。" },
];

export default function KatsunumaPage() {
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
          <span className="text-sm font-semibold text-stone-700 truncate">山梨勝沼一日遊</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-blue-100 text-blue-600 border border-blue-300 text-xs font-semibold px-3 py-1 rounded-full">📍 景點</span>
          <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">📍 山梨・勝沼</span>
          <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際造訪</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          山梨勝沼2天1夜｜<br />酒莊品酒・採桃・石和溫泉🍇
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3"><strong>勝沼（勝沼ぶどう郷）</strong>是日本葡萄酒的故鄉，從新宿搭特急就能到👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚃 從新宿</span>
              <span className="text-right">特急 約1小時40分〜2小時・¥3,110</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">💴 省錢</span>
              <span className="text-right">普通車 約2小時・¥2,090</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍷 酒莊導覽</span>
              <span className="text-right">Château Mercian 約90分・¥3,000（預約）</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍇 葡萄之丘</span>
              <span className="text-right">地下酒窖試飲¥2,200</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍑 採桃</span>
              <span className="text-right">6/20左右〜8月下旬・¥1,760</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍇 採葡萄</span>
              <span className="text-right">7月中旬〜11月中旬</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 2026年12月查詢。葡萄之丘1/18〜2/5休館，溫泉整修到2027年春天。未滿20歲不能喝酒。</p>
        </section>

        {/* Intro */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">從東京出發！葡萄酒故鄉「勝沼」＆石和溫泉一泊二日</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            從新宿搭中央線特急約1小時40分〜2小時，就能抵達山梨縣的<strong>「勝沼ぶどう郷」</strong>車站🍇 這裡是<strong>日本葡萄酒的發源地</strong>，四周被葡萄園與酒莊環繞，是東京近郊很適合安排一泊二日小旅行的地方。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            這次從「勝沼ぶどう郷」駅出發，造訪了車站旁的在地食堂<strong>「銀月食堂」</strong>、日本代表性酒莊<strong>「シャトー・メルシャン」</strong>，並住進<strong>石和溫泉「銘庭の宿 ホテル甲子園」</strong>享受溫泉＆桑拿🧖 隔天到<strong>「あすなろ園」</strong>採桃🍑、順路去<strong>「桔梗信玄餅工場」</strong>買伴手禮（手信），最後在<strong>「里の駅 いちのみや」</strong>吃山梨B級美食鳥もつ煮＆葡萄汁。以下是實際造訪的完整紀錄✨
          </p>
        </section>

        {/* 到着 station photo */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="relative bg-stone-100" style={photoStyle("/katsunuma/station-1.jpg")}>
            <Image
              src="/katsunuma/station-1.jpg"
              alt="抵達勝沼ぶどう郷駅 - 山梨勝沼一日遊"
              fill
              sizes="(max-width: 672px) 100vw, 672px"
              className="object-cover"
              priority
            />
          </div>
          <div className="p-4">
            <p className="text-sm text-stone-600 leading-relaxed">
              🚃 <strong>抵達「勝沼ぶどう郷」駅（CO36）</strong>。一走出月台，眼前就是被雲霧籠罩的山坡與整片葡萄園，空氣清新、瞬間切換成度假心情。旅程就從這裡開始！
            </p>
          </div>
        </section>

        {/* Quick compare */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">一泊二日行程快速看</h2>
          <div className="space-y-3">
            <div className="flex gap-3">
              <span className="text-green-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">Day 1｜銀月食堂 → シャトー・メルシャン → 石和溫泉ホテル甲子園</p>
                <p className="text-xs text-stone-500 leading-relaxed">車站在地食堂→酒莊品酒導覽→溫泉旅館・桑拿・會席料理過夜</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-green-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">Day 2｜あすなろ園採桃 → 桔梗信玄餅工場 → 里の駅いちのみや</p>
                <p className="text-xs text-stone-500 leading-relaxed">桃狩り體驗🍑→山梨代表伴手禮信玄餅→鳥もつ煮＆葡萄汁</p>
              </div>
            </div>
          </div>
        </section>

        {/* H2 */}
        <h2 className="text-lg font-black text-stone-800 mb-4 piyo-h piyo-stand">勝沼＆石和一泊二日・造訪紀錄</h2>

        {/* Spot 1: 銀月食堂 */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-6 card-split">
          <div className="photo-strip">
            {gingetsuPhotos.slice(0, 3).map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image src={src} alt="銀月食堂 - 勝沼在地食堂" fill sizes="33vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div className="photo-strip">
            {gingetsuPhotos.slice(3, 5).map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image src={src} alt="銀月食堂 - 勝沼在地食堂料理" fill sizes="50vw" className="object-cover" />
              </div>
            ))}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-black shrink-0">1</div>
              <div>
                <h3 className="text-base font-black text-stone-800">銀月食堂</h3>
                <span className="text-xs text-stone-400">Gingetsu Shokudo</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              就位在「勝沼ぶどう郷」駅<strong>徒步約1分</strong>的在地食堂，白色暖簾配上「營業中」小木牌，門口還擺著一整箱空酒瓶，滿滿的葡萄鄉氣息🍇 招牌是山梨名物<strong>ほうとう</strong>（放了約10種蔬菜的味噌燉煮麵），另外也有煮干高湯的<strong>支那麵（中華そば）</strong>，走的是懷舊、清爽的老派路線。
            </p>

            <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-green-700 mb-1">✨ 推薦（推介）給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                一出車站就能吃到、完全不用花力氣找路！這次點了清爽的<strong>支那麵</strong>和份量十足的<strong>生薑燒定食</strong>（附荷包蛋、高麗菜絲、味噌湯與白飯），還有葡萄產地才有的濃郁<strong>葡萄汁</strong>🍇 價位親民、氛圍樸實，很適合抵達後先在這裡補充體力再出發。
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🚃 車站徒步1分", "🍜 煮干支那麵", "🍚 定食豐盛", "🍇 葡萄鄉氛圍"].map((t) => (
                <span key={t} className="text-xs bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">山梨県甲州市勝沼町菱山2609</p>
              <MapButton name="銀月食堂" address="山梨県甲州市勝沼町菱山2609" />
              <p className="text-xs text-stone-600 ib ib-train">JR中央線「勝沼ぶどう郷」駅 徒歩約1分</p>
              <p className="text-xs text-stone-600 ib ib-clock">平日11:30〜14:00／17:00〜21:00・週六日假日11:30〜21:00（不定休）</p>
              <p className="text-xs text-stone-600 ib ib-yen">麵類・定食（銅板價位）</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600">最招牌的是山梨名物「ほうとう」，天氣涼的時候很推薦來一碗暖呼呼的味噌燉煮麵</p>
            </div>

            <a
              href="https://www.instagram.com/gin_getu3"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
            >
              🔗 Instagram
            </a>
          </div>
        </section>

        {/* Spot 2: シャトー・メルシャン */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            {mercianPhotos.map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image src={src} alt="シャトー・メルシャン勝沼酒莊 - 品酒導覽" fill sizes="50vw" className="object-cover" />
              </div>
            ))}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-black shrink-0">2</div>
              <div>
                <h3 className="text-base font-black text-stone-800">シャトー・メルシャン（勝沼酒莊）</h3>
                <span className="text-xs text-stone-400">Château Mercian Katsunuma Winery</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              勝沼最具代表性的酒莊之一，以「讓日本成為葡萄酒銘釀地」為理念，釀造細膩優雅（Finesse &amp; Elegance）的日本葡萄酒🍷 這次參加了約90分鐘的品酒導覽<strong>「Discovery Tour（ディスカバリーツアー）」</strong>，跟著導覽依序走過資料館、祝村葡萄園與釀造酒窖，最後進行品飲。
            </p>

            <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-green-700 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                走進昏暗的百年木造酒窖，一整排巨大橡木桶的畫面超有氣氛📷 導覽最後可以試飲<strong>紅白各2款、共4款</strong>葡萄酒（甲州きいろ香・北信Chardonnay・穂坂Muscat Bailey A・鹽尻Merlot），慢慢比較不同產地與品種的風味。品酒空間旁還有爬滿葡萄藤的露台庭園，即使下雨天也很療癒✨
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🍷 品酒體驗", "🏛️ 百年酒窖", "🍇 葡萄園導覽", "📅 需事先預約"].map((t) => (
                <span key={t} className="text-xs bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">山梨県甲州市勝沼町下岩崎1425-1</p>
              <MapButton name="シャトー・メルシャン（勝沼酒莊）" address="山梨県甲州市勝沼町下岩崎1425-1" />
              <p className="text-xs text-stone-600 ib ib-train">JR「勝沼ぶどう郷」駅搭計程車（的士）約8分</p>
              <p className="text-xs text-stone-600 ib ib-clock">葡萄酒商店 10:00〜16:30・付費試飲櫃台到16:00（年末年始休・冬天不定期休）</p>
              <p className="text-xs text-stone-600 ib ib-yen">Discovery Tour ¥3,000（約90分・限額10名・需預約・限20歲以上）</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600">導覽行程名額有限、需事先於官網預約，建議安排行程前先確認梯次與空位</p>
            </div>

            <a
              href="https://www.chateaumercian.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
            >
              🔗 官方網站
            </a>
          </div>
        </section>

        {/* Spot 3: 銘庭の宿 ホテル甲子園 */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-6 card-split">
          <div className="photo-strip">
            {koushienHotelPhotos.slice(0, 3).map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image src={src} alt="銘庭の宿 ホテル甲子園 - 石和溫泉住宿" fill sizes="33vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div className="photo-strip">
            {koushienHotelPhotos.slice(3, 5).map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image src={src} alt="ホテル甲子園 - 桑拿・室內" fill sizes="50vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div className="photo-strip">
            {koushienMealPhotos.map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image src={src} alt="ホテル甲子園 - 會席料理晚餐" fill sizes="33vw" className="object-cover" />
              </div>
            ))}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-black shrink-0">3</div>
              <div>
                <h3 className="text-base font-black text-stone-800">銘庭の宿 ホテル甲子園</h3>
                <span className="text-xs text-stone-400">Hotel Koushien（石和溫泉）</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              位在<strong>石和溫泉</strong>的老字號溫泉旅館，以日式庭園、露天風呂與豐盛的<strong>山梨山幸會席料理</strong>為特色🍶 這次入住剛好還能體驗到旅館內的<strong>桑拿（サウナ）</strong>，泡完溫泉再進桑拿，整個人放鬆到骨頭裡🧖‍♀️
            </p>

            <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-green-700 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                酒莊行程結束後直接住進石和溫泉，Day 1 從<strong>用餐→品酒→泡湯→會席晚餐→再泡一次</strong>的節奏超舒服✨ 晚餐是山梨在地食材做成的<strong>會席料理</strong>，一道道端上來的儀式感，配一杯甲州葡萄酒剛剛好🍷 對想遠離都市喧囂的訪日旅客特別推薦。
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["♨️ 石和溫泉", "🧖 桑拿完備", "🍶 會席料理", "🌿 日式庭園"].map((t) => (
                <span key={t} className="text-xs bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">山梨県笛吹市石和町松本394</p>
              <MapButton name="銘庭の宿 ホテル甲子園" address="山梨県笛吹市石和町松本394" />
              <p className="text-xs text-stone-600 ib ib-train">JR中央線「石和溫泉」站 徒步約10分（新宿搭特急直達約1小時38分・¥4,000）</p>
              <p className="text-xs text-stone-600 ib ib-clock">Check-in 15:00／Check-out 10:00</p>
              <p className="text-xs text-stone-600 ib ib-yen">一泊二食：官網確認</p>
            </div>

            <a
              href="https://www.hotel-koushien.jp/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
            >
              🔗 官方網站
            </a>

            {/* Klook ホテル甲子園バナー */}
            <a
              href={KLOOK_KOUSHIEN}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="mt-5 block relative bg-gradient-to-br from-pink-100 via-amber-50 to-sky-100 border-2 border-pink-200/80 rounded-3xl p-5 shadow-md overflow-hidden hover:shadow-lg transition-all"
            >
              <span className="absolute top-3 right-3 text-2xl opacity-50 select-none">♨️</span>
              <div className="relative flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-pink-700 bg-white/80 backdrop-blur px-3 py-1 rounded-full tracking-wide shadow-sm">
                  🎫 Travel Tips
                </span>
                <span className="text-[10px] text-stone-500 bg-white/60 backdrop-blur px-2 py-0.5 rounded-full">石和溫泉旅館・空房查詢</span>
              </div>
              <div className="relative flex items-center gap-3 mb-4">
                <div className="relative w-20 h-20 shrink-0">
                  <div className="absolute inset-0 bg-white/70 backdrop-blur rounded-2xl border-2 border-white shadow-sm"></div>
                  <Image src="/poyapiyo-flag.png" alt="ぽやぴよ" fill sizes="80px" className="object-contain p-1 relative -rotate-[4deg]" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-black text-stone-800 leading-tight mb-1">銘庭の宿 ホテル甲子園・空房查詢</h3>
                  <p className="text-xs text-stone-700 leading-relaxed">石和溫泉的老字號溫泉旅館。日式庭園＋露天風呂＋會席料理，出發前先看看空房與價格更方便安排一泊二日行程♨️</p>
                </div>
              </div>
              <div className="relative block w-full text-center text-sm font-bold text-white bg-gradient-to-r from-pink-400 via-rose-400 to-orange-400 rounded-full py-3 shadow-md">
                🏨 查看 銘庭の宿 ホテル甲子園 →
              </div>
              <p className="relative text-[10px] text-stone-500 mt-2 text-center">※ 內含聯盟行銷連結，讀者不會因此支付額外費用。</p>
            </a>
          </div>
        </section>

        {/* Spot 4: あすなろ園 */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-6 card-split">
          <div className="photo-strip">
            {asunaroPhotos.map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image src={src} alt="あすなろ園 - 山梨採桃體驗" fill sizes="33vw" className="object-cover" />
              </div>
            ))}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-black shrink-0">4</div>
              <div>
                <h3 className="text-base font-black text-stone-800">あすなろ園（採桃體驗）</h3>
                <span className="text-xs text-stone-400">Asunaro-en Peach Picking</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              山梨是全日本<strong>桃子產量第一</strong>的縣，Day 2 就選了在地果園<strong>「あすなろ園」</strong>體驗<strong>桃狩り（採桃）</strong>🍑 果園中一整片粉紅色的桃樹超級好拍📸 可以邊採邊當場切來吃，剛採下的桃子多汁又香甜。
            </p>

            <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-green-700 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                訪日旅客也能參加的體驗型行程，一價含<strong>吃到飽＋伴手禮</strong>，帶2顆自己挑的桃子回家🍑 果園主人親切、還會教你怎麼分辨熟成度。<strong>採桃是6/20左右〜8月下旬</strong>，葡萄是7月中旬〜11月中旬，草莓是1月中旬〜5月，出發前務必先上官網確認。
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🍑 桃狩り", "🌸 一整片桃園", "📸 拍照必備", "📅 產季7〜8月"].map((t) => (
                <span key={t} className="text-xs bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">山梨県甲州市勝沼町等々力1825-1</p>
              <MapButton name="あすなろ園（採桃體驗）" address="山梨県甲州市勝沼町等々力1825-1" />
              <p className="text-xs text-stone-600 ib ib-train">JR中央線「勝沼ぶどう郷」站 車程約5分</p>
              <p className="text-xs text-stone-600 ib ib-clock">產季期間 9:00〜17:00</p>
              <p className="text-xs text-stone-600 ib ib-yen">採桃吃到飽40分＋伴手禮2顆 ¥1,760（3〜6歲¥900）・建議事先預約</p>
            </div>

            <a
              href="https://asunaroen.com/peach/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
            >
              🔗 官方網站
            </a>
          </div>
        </section>

        {/* Spot 5: 桔梗信玄餅工場 */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-6 card-split">
          <div className="photo-strip">
            {shingenPhotos.map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image src={src} alt="桔梗信玄餅 - 山梨伴手禮" fill sizes="50vw" className="object-cover" />
              </div>
            ))}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-black shrink-0">5</div>
              <div>
                <h3 className="text-base font-black text-stone-800">桔梗信玄餅 工場テーマパーク</h3>
                <span className="text-xs text-stone-400">Kikyō Shingen Mochi Factory Theme Park</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              山梨最具代表性的伴手禮就是<strong>「桔梗信玄餅」</strong>——三塊軟糯的求肥麻糬撒上黃豆粉、淋上黑蜜的和菓子。這個<strong>工場テーマパーク</strong>是製造工廠開放參觀的主題園區，可以看製作過程、逛周邊商品，還有出名的<strong>「詰め放題（塞好塞滿）」</strong>優惠🎁
            </p>

            <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-green-700 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                山梨最有名的和菓子伴手禮之一，包裝可愛、常溫可保存數日，很適合帶回台灣・香港送人🎁 工場內也有咖啡廳（咖啡店）可以吃到<strong>信玄餅霜淇淋</strong>＆<strong>信玄餅風味甜點（甜品）</strong>，逛累了剛好休息。回程前先來這裡採買最有效率。
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🎁 山梨伴手禮", "🏭 工場參觀OK", "🍡 常溫保存", "☕ 附設咖啡廳"].map((t) => (
                <span key={t} className="text-xs bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">山梨県笛吹市一宮町坪井1928</p>
              <MapButton name="桔梗信玄餅 工場テーマパーク" address="山梨県笛吹市一宮町坪井1928" />
              <p className="text-xs text-stone-600 ib ib-train">中央自動車道「一宮御坂IC」約5分／JR「石和溫泉」駅車程約20分</p>
              <p className="text-xs text-stone-600 ib ib-clock">賣店 9:00〜17:00左右（詳情官網確認）</p>
              <p className="text-xs text-stone-600 ib ib-yen">信玄餅裝到滿（詰め放題）¥220・售完為止／工場參觀免費 9:00〜16:00</p>
            </div>

            <a
              href="https://themepark.kikyouya.co.jp/info/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
            >
              🔗 官方網站
            </a>
          </div>
        </section>

        {/* Spot 6: 里の駅 いちのみや */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            {ichinomiyaPhotos.map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image src={src} alt="里の駅 いちのみや - 鳥もつ煮＆葡萄汁" fill sizes="50vw" className="object-cover" />
              </div>
            ))}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-black shrink-0">6</div>
              <div>
                <h3 className="text-base font-black text-stone-800">里の駅 いちのみや</h3>
                <span className="text-xs text-stone-400">Sato-no-eki Ichinomiya</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              一宮町的道の駅風格農產直銷所，兼具<strong>物產館＆和食餐廳</strong>。這次在和食區點了山梨B級美食代表<strong>「甲州鳥もつ煮」</strong>（雞內臟砂糖醬油燒煮）＆<strong>葡萄產地才有的濃郁ぶどうジュース</strong>🍇 果汁真的濃到有點像果昔！
            </p>

            <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-green-700 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                在地農產直銷所才有的價位與新鮮度✨ 訪日旅客也能低門檻嘗到<strong>山梨B級美食「鳥もつ煮」</strong>（B-1グランプリ優勝的甲州名物），再配一杯剛榨的葡萄汁，就是一頓完美的午餐。物產館還可以買到當地水果、酒類、伴手禮，適合回程順路採買。
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🍗 鳥もつ煮", "🍇 濃郁葡萄汁", "🛍️ 農產直銷", "🍱 和食コーナー"].map((t) => (
                <span key={t} className="text-xs bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">山梨県笛吹市一宮町東原65</p>
              <MapButton name="里の駅 いちのみや" address="山梨県笛吹市一宮町東原65" />
              <p className="text-xs text-stone-600 ib ib-train">中央自動車道「一宮御坂IC」約3分</p>
              <p className="text-xs text-stone-600 ib ib-clock">物產館 平日9:00〜17:00・週末假日9:00〜18:00（冬季）</p>
              <p className="text-xs text-stone-600 ib ib-yen">鳥もつ煮＋葡萄汁 銅板價</p>
            </div>

            <a
              href="https://satonoeki.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
            >
              🔗 官方網站
            </a>
          </div>
        </section>

        {/* 帰路：石和溫泉駅 */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="relative bg-stone-100" style={photoStyle("/katsunuma/isawa-station.jpg")}>
            <Image
              src="/katsunuma/isawa-station.jpg"
              alt="石和溫泉駅 - 山梨勝沼一泊二日回程"
              fill
              sizes="(max-width: 672px) 100vw, 672px"
              className="object-cover"
            />
          </div>
          <div className="p-4">
            <p className="text-sm text-stone-600 leading-relaxed">
              🚃 最後從<strong>「石和溫泉」駅</strong>搭中央線回東京，結束一泊二日的山梨小旅行。從葡萄酒＆會席料理、桑拿溫泉，到採桃＆伴手禮採買，兩天下來收穫滿滿✨
            </p>
          </div>
        </section>

        {/* 旅遊小建議 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">勝沼小旅行小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ 從新宿搭中央線特急（かいじ等）到「勝沼ぶどう郷」約1小時40分〜2小時（¥3,110），當天來回也可以</li>
            <li>✅ 車站到各酒莊有段距離，建議善用計程車或事先查好接駁方式🚕</li>
            <li>✅ 酒莊導覽多需事先預約，出發前務必上官網確認梯次</li>
            <li>✅ 要品酒的話別開車，搭電車前來最安心🍷</li>
            <li>✅ 葡萄產季（夏〜秋）造訪，還能順便體驗採葡萄的樂趣🍇</li>
          </ul>
        </section>

        {/* ぽやぴよ */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            車站旁的樸實在地食堂，加上日本代表性酒莊的品酒導覽——一次就能感受到勝沼「葡萄與葡萄酒之鄉」的魅力🍇🍷<br />
            從東京出發的近郊小旅行，想遠離人潮、悠閒放鬆的話非常推薦！
          </p>
          <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-0.5">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「在葡萄園環繞的小鎮，喝一杯當地釀的葡萄酒，就是最幸福的小旅行🍷」</p>
            </div>
          </div>
        </div>

        <FaqSection items={faqs} />

        <MapListCard list="daytrip" />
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

        <RelatedArticles slug="katsunuma" exclude={["/hikone", "/kamikochi", "/utsunomiya"]} />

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
