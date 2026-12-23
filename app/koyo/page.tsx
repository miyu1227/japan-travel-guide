import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PrepBanner from "../components/PrepBanner";
import AuthorCard from "../components/AuthorCard";
import PrepBannerCompact from "../components/PrepBannerCompact";
import RelatedArticles from "../components/RelatedArticles";
import { photoStyle } from "@/lib/photoDims";

import MapListCard from "../components/MapListCard";
const PAGE_URL = "https://www.japantrippicks.com/koyo";
const OG_IMAGE = "/koyo/gaien-1.jpg";

export const metadata: Metadata = {
  title: "東京紅葉・銀杏2027｜神宮外苑銀杏並木時期・點燈・交通",
  description:
    "東京看銀杏・紅葉的最佳時期是11月下旬〜12月上旬。神宮外苑銀杏並木免費，外苑前站走3分，2026年11/21〜11/29晚上16:30〜19:30有點燈。附新宿御苑・六義園等5個地點的時期與門票。",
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
    title: "東京紅葉・銀杏2027｜神宮外苑銀杏並木時期・點燈・交通",
    description: "神宮外苑銀杏並木免費、外苑前站走3分。最佳時期、晚上點燈時間，加上新宿御苑・六義園等5個地點🍁",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "東京紅葉推薦・神宮外苑銀杏並木" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "東京紅葉・銀杏2027｜神宮外苑銀杏並木時期・點燈・交通",
    description: "神宮外苑銀杏並木免費、外苑前站走3分。最佳時期、晚上點燈時間，加上新宿御苑・六義園等5個地點🍁",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "東京紅葉・銀杏2027｜神宮外苑銀杏並木時期・點燈・交通",
  description: "東京看銀杏・紅葉的最佳時期是11月下旬〜12月上旬。神宮外苑銀杏並木免費，外苑前站走3分，2026年11/21〜11/29晚上16:30〜19:30有點燈。附新宿御苑・六義園等5個地點的時期與門票。",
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
    { "@type": "ListItem", position: 2, name: "紅葉推薦", item: PAGE_URL },
  ],
};

const gaienPhotos = ["/koyo/gaien-1.jpg", "/koyo/gaien-2.jpg", "/koyo/gaien-3.jpg"];

const relatedLinks = [
  { href: "/spot", label: "🌿 東京野餐推薦｜新宿御苑＆代代木公園", desc: "悠閒散步的人氣公園完全指南" },
  { href: "/ramen", label: "🍜 東京必吃拉麵推薦7選｜排隊名店・柚子鹽・家系", desc: "三軒茶屋無招牌名店・台場豚骨・六本木柚子鹽" },
  { href: "/cafe", label: "☕ 自由之丘咖啡推薦｜東京必去咖啡散步地區", desc: "貝果・義式冰淇淋・起司披薩3間人氣店" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
  {
    "@type": "Question",
    "name": "東京紅葉・銀杏是幾月？什麼時候去最好？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "東京的紅葉比京都晚，最好看的是11月下旬〜12月上旬。神宮外苑銀杏並木通常11月中旬轉黃、11月下旬〜12月初達到高峰；六義園、小石川後樂園的楓葉也是11月下旬〜12月上旬。每年會因氣候差1〜2週，出發前再查一次當年的紅葉情報。"
    }
  },
  {
    "@type": "Question",
    "name": "神宮外苑銀杏並木怎麼去？要門票嗎？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "免費、全天開放。東京Metro銀座線「外苑前」站4a出口走約3分，銀座線・半藏門線・大江戶線「青山一丁目」站1號出口走約6分。11月下旬車位很難找，不建議開車。"
    }
  },
  {
    "@type": "Question",
    "name": "最佳造訪時間是幾點？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "拍照優先的話推薦早上7:00〜9:00或平日下午，人潮相對少。下午3點左右光線最柔和。"
    }
  },
  {
    "@type": "Question",
    "name": "銀杏會臭嗎？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "會有一點。日本經濟新聞的報導說，146棵裡約7成（102棵）是會結果的雌樹。11月地上有果實時，注意不要踩到就好。"
    }
  },
  {
    "@type": "Question",
    "name": "下雨天還值得去嗎？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "下雨時銀杏葉被打落，反而形成一整片金黃色地毯，人潮也少。撐傘、穿防水鞋即可。"
    }
  }
],
};

export default function KoyoPage() {
  return (
    <div className="min-h-screen bg-amber-50 wagara font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Header */}
      <header className="sticky top-16 z-40 bg-white/90 backdrop-blur-md border-b border-yellow-100 shadow-sm">
        <div className="max-w-2xl xl:max-w-[920px] mx-auto px-4 h-14 flex items-center gap-3">
          <Link href="/" className="text-stone-500 hover:text-stone-800 transition-colors text-sm flex items-center gap-1">
            ← 返回
          </Link>
          <span className="text-stone-300">|</span>
          <span className="text-sm font-semibold text-stone-700 truncate">紅葉推薦</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-orange-100 text-orange-700 border border-orange-300 text-xs font-semibold px-3 py-1 rounded-full">🍁 紅葉</span>
          <span className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">📍 東京</span>
          <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際造訪</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          東京紅葉・銀杏2027<br />神宮外苑時期・點燈・交通🍁
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3"><strong>東京的銀杏・紅葉，抓11月下旬〜12月上旬最穩。</strong>2026年已經結束，2027年的點燈日期還沒公布，先用2026年的時間來排👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍂 最佳時期</span>
              <span className="text-right">11月下旬〜12月上旬</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🌙 點燈（2026年）</span>
              <span className="text-right">11/21〜11/29<br />16:30〜19:30左右・免費</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">💴 門票</span>
              <span className="text-right">免費・全天都能走</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚇 交通</span>
              <span className="text-right">外苑前站4a出口走3分<br />（澀谷搭銀座線4分・¥180）</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🏛️ 盡頭的繪畫館</span>
              <span className="text-right">整修中，預定休館到<br />2027年8月底</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 2026年的「銀杏祭（いちょう祭り）」我們沒有找到官方公告。美食攤位不是每年都確定有，出發前要再確認。</p>
        </section>

        {/* Intro */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">東京秋天最有名的銀杏大道</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            每到11月下旬，東京就會換上最美的秋裝🍁 這次要推薦（推介）的是東京紅葉季最具代表性的景點——<strong>神宮外苑銀杏並木</strong>。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            從青山通往聖德紀念繪畫館延伸，約300公尺長的銀杏隧道鋪滿金黃落葉，整條路像是被染成金色一樣✨ 是很多電影、廣告都會取景的場所。
          </p>
        </section>

        <PrepBannerCompact />

        {/* H2 */}
        <h2 className="text-lg font-black text-stone-800 mb-4 piyo-h piyo-jump">東京看銀杏，先去神宮外苑</h2>

        {/* Spot: 神宮外苑銀杏並木 */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            {gaienPhotos.map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image
                  src={src}
                  alt="神宮外苑銀杏並木 - 東京紅葉推薦"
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
              <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center text-sm font-black shrink-0">1</div>
              <div>
                <h3 className="text-base font-black text-stone-800">神宮外苑銀杏並木</h3>
                <span className="text-xs text-stone-400">Jingu Gaien Ginkgo Avenue</span>
              </div>
            </div>

            {/* 介紹 */}
            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              從青山通的入口往繪畫館，<strong>146棵銀杏樹排成4列、約300公尺</strong>，形成一條金黃色的隧道🌟 是東京最具代表性的銀杏・紅葉景點。
            </p>

            {/* 推薦理由 */}
            <div className="bg-orange-50 border border-orange-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-orange-600 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                交通超方便，從地鐵「外苑前」站走約3分就到🚇 拍照隨手一張都像明信片，是東京秋天絕對要排進行程的景點。建議穿深色或米白色衣服，金黃銀杏會更突出📸
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {["📸 IG拍照聖地", "🚇 交通便利", "🍁 東京紅葉代表", "🆓 免費入場"].map((t) => (
                <span key={t} className="text-xs bg-orange-50 text-orange-700 border border-orange-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            {/* 基本資訊 */}
            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">東京都港區北青山2丁目</p>
              <p className="text-xs text-stone-600 ib ib-train">東京Metro銀座線「外苑前」站4a出口 徒步約3分／「青山一丁目」站1號出口 徒步約6分</p>
              <p className="text-xs text-stone-600 ib ib-clock">全天開放（2026年點燈：11/21〜11/29 16:30〜19:30左右）</p>
              <p className="text-xs text-stone-600 ib ib-yen">免費</p>
              <p className="text-xs text-stone-600">🍁 最佳觀賞期：11月下旬〜12月上旬（11月中旬開始轉黃）</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600">往年11月下旬會有「銀杏祭（いちょう祭り）」和美食攤位，但2026年我們沒有找到官方公告，不要當成一定有。附近的外苑前・青山一丁目有很多餐廳，不用擔心沒東西吃</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://maps.app.goo.gl/RJb1VLZjPF2RozdA7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
              >
                🗺️ Google Maps
              </a>
              <a
                href="https://visit-minato-city.tokyo/ja-jp/places/989"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
              >
                🔗 港區觀光情報
              </a>
            </div>
          </div>
        </section>

        {/* 銀杏並木的歷史・背景 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">神宮外苑銀杏並木的歷史</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            神宮外苑銀杏並木誕生於<strong>1923年（大正12年）</strong>，是為了配合1926年完成的「聖德紀念繪畫館」而規劃的參道🌳 這146棵銀杏是用1908年從<strong>新宿御苑</strong>的銀杏採的種子培育出來的，等於全部都是同年出生的兄弟姊妹，設計的人是造園家<strong>折下吉延</strong>，依照「越靠近繪畫館越矮」的視覺原理排列——這也是為什麼從青山通入口看過去，銀杏隧道會呈現完美的透視感📐
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            並木道全長約<strong>300公尺</strong>，樹高最高約28公尺、最低約17公尺，走在樹下抬頭看，比照片裡更有氣勢。
          </p>
        </section>

        {/* 順路推薦：附近景點 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-jump">順路推薦：附近景點</h2>
          <div className="space-y-3">
            <div className="flex gap-3">
              <span className="text-orange-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">聖德紀念繪畫館（銀杏並木的盡頭）</p>
                <p className="text-xs text-stone-500 leading-relaxed">收藏80幅描繪明治天皇時代的大型壁畫（日本畫40幅・西洋畫40幅）。現在整修中，官方公告休館到2027年8月底（預定），2026年秋天去的人拍照時會看到外面的施工圍架。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-orange-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">表參道（徒步約10分）</p>
                <p className="text-xs text-stone-500 leading-relaxed">東京最時尚的街道之一，秋天連結賞銀杏＋購物＆美食超順路。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-orange-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">青山靈園（徒步約8分）</p>
                <p className="text-xs text-stone-500 leading-relaxed">春天是東京隱藏版賞櫻名所，秋天也有紅葉。與外苑銀杏形成鮮明對比。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-orange-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">明治神宮（表參道站轉千代田線）</p>
                <p className="text-xs text-stone-500 leading-relaxed">從外苑前搭銀座線1站到表參道，轉千代田線1站到「明治神宮前〈原宿〉」。可以把銀杏大道和森林裡的參拜排在同一天。</p>
              </div>
            </div>
          </div>
        </section>

        {/* 東京其他賞紅葉地點 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">東京其他人氣賞紅葉地點</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-3">
            如果時間允許，除了神宮外苑銀杏並木，東京其實還有很多值得一去的紅葉名所：
          </p>
          <div className="space-y-2 text-sm text-stone-600">
            <p>🍁 <strong>六義園</strong>（駒込・11月下旬〜12月上旬）— 白天門票¥300。2026年的夜間特別觀賞是11/25〜12/6，18:00〜20:30，要另外買票（預售¥1,000・當天¥1,200）</p>
            <p>🍁 <strong>昭和紀念公園</strong>（立川・11月上旬〜下旬）— 兩條銀杏大道和日本庭園，也有晚上點燈。看<Link href="/showa-kinen-koyo" className="text-blue-600 underline underline-offset-2">我們11/14實訪的黃葉程度</Link></p>
            <p>🍁 <strong>高尾山</strong>（八王子・11月中旬〜下旬）— 東京近郊登山＋賞楓一次體驗</p>
            <p>🍁 <strong>新宿御苑</strong>（新宿・11月中旬〜12月上旬）— 門票¥500，銀杏和楓葉都看得到。11/1〜11/15的菊花展期間沒有休園日，其他時間週一公休</p>
            <p>🍁 <strong>小石川後樂園</strong>（水道橋・11月下旬〜12月上旬）— 門票¥300的江戶大名庭園</p>
            <p>🍁 <strong>大田黑公園</strong>（荻窪・11月下旬〜12月初）— 白天免費，還能餵錦鯉。看<Link href="/otaguro-park" className="text-blue-600 underline underline-offset-2">大田黑公園的實訪</Link></p>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-hatena">東京紅葉 常見問題</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 東京紅葉・銀杏是幾月？什麼時候去最好？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                東京的紅葉比京都晚，最好看的是<strong>11月下旬〜12月上旬</strong>。神宮外苑銀杏並木通常11月中旬轉黃、11月下旬〜12月初達到高峰；六義園、小石川後樂園的楓葉也是11月下旬〜12月上旬。每年會因氣候差1〜2週，出發前再查一次當年的紅葉情報。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 神宮外苑銀杏並木怎麼去？要門票嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                <strong>免費、全天開放</strong>。東京Metro銀座線「外苑前」站4a出口走約3分，「青山一丁目」站1號出口走約6分。從澀谷搭銀座線4分鐘（¥180），從東京站轉1次車約15分鐘。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 最佳造訪時間是幾點？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                拍照優先的話推薦<strong>早上7:00〜9:00</strong>或<strong>平日下午</strong>，人潮相對少。銀杏並木的順光是從南邊（青山通側），下午3點左右光線最柔和適合拍照。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 神宮外苑銀杏的點燈是幾點？明年也有嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                2026年是<strong>11月21日〜11月29日，每天16:30〜19:30左右</strong>，由東京都舉辦、免費。2025年也在11月下旬（11/22〜11/30）有點燈。2027年的日期還沒公布，2026年是11月中旬才發表的，出發前再確認一次。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 銀杏會臭嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                會有一點。日本經濟新聞的報導說，146棵裡<strong>約7成（102棵）是會結果的雌樹</strong>，果實掉在地上踩破會有味道。走路時看一下腳邊，不要踩到就好。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 附近有停車場嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                11月下旬人很多、車位很難找，建議搭<strong>東京Metro</strong>到「外苑前」站或「青山一丁目」站。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 下雨天還值得去嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                下雨時銀杏葉會被打落，反而形成一整片<strong>金黃色地毯</strong>，別有一番風味🍂 而且人潮較少、拍照更容易。撐傘＆穿好防水鞋即可。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 東京近郊還有哪裡可以賞紅葉？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                想離開都心的話，<strong>昭和紀念公園</strong>（立川・11月上旬〜下旬）有兩條銀杏大道，<strong>高尾山</strong>（八王子・11月中旬〜下旬）可以登山＋賞楓一次體驗。留在都心的話，<strong>新宿御苑</strong>（11月中旬〜12月上旬）門票大人¥500，<strong>小石川後樂園</strong>（水道橋・11月下旬〜12月上旬）門票¥300，是江戶時代的大名庭園。
              </p>
            </div>
          </div>
        </section>

        {/* 旅遊小建議 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">賞銀杏小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ 最佳觀賞期是11月下旬〜12月上旬，出發前先查當年的紅葉情報</li>
            <li>✅ 清晨或平日人少，拍照會更順利📸</li>
            <li>✅ 從青山通入口往內看，是最經典的拍攝角度</li>
            <li>✅ 附近的明治神宮外苑・表參道也很推薦順路散步</li>
            <li>✅ 秋天早晚溫差大，記得帶件薄外套🧥</li>
          </ul>
        </section>

        {/* ぽやぴよ */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <div className="flex items-start gap-3">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-1">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「親眼看到金黃銀杏大道的瞬間真的會忘記呼吸🍁 秋天來東京一定要安排！」</p>
            </div>
          </div>
        </div>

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

        <RelatedArticles slug="koyo" exclude={["/cafe", "/ramen", "/spot"]} />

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
