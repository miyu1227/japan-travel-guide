import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PrepBanner from "../components/PrepBanner";
import AuthorCard from "../components/AuthorCard";
import PrepBannerCompact from "../components/PrepBannerCompact";
import RelatedArticles from "../components/RelatedArticles";
import { photoStyle } from "@/lib/photoDims";

import MapButton from "../components/MapButton";
import MapListCard from "../components/MapListCard";
const PAGE_URL = "https://www.japantrippicks.com/tokyo-tower";
const OG_IMAGE = "/tokyo-tower/tower-1.jpg";

export const metadata: Metadata = {
  title: "東京鐵塔門票・夜景2026-27｜東京站・上野・六本木怎麼去",
  description:
    "東京鐵塔門票：150m主展望台¥1,500、250m頂層¥3,300起，9:00〜23:00。從東京站約13分、上野約24分、六本木1站、原宿約21分，附各站路線、票價與看夜景的時間。",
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
    title: "東京鐵塔門票・夜景2026-27｜東京站・上野・六本木怎麼去",
    description: "東京鐵塔門票¥1,500🗼 開到23:00，附東京站・上野・原宿・六本木的走法",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "東京鐵塔推薦・東京必去地標" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "東京鐵塔門票・夜景2026-27｜東京站・上野・六本木怎麼去",
    description: "東京鐵塔門票¥1,500🗼 開到23:00，附東京站・上野・原宿・六本木的走法",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "東京鐵塔門票・夜景2026-27｜東京站・上野・六本木怎麼去",
  description: "東京鐵塔門票：150m主展望台¥1,500、250m頂層¥3,300起，9:00〜23:00。從東京站約13分、上野約24分、六本木1站、原宿約21分，附各站路線、票價與看夜景的時間。",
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
    { "@type": "ListItem", position: 2, name: "東京鐵塔推薦", item: PAGE_URL },
  ],
};

const photos = [
  "/tokyo-tower/tower-1.jpg",
  "/tokyo-tower/tower-2.jpg",
  "/tokyo-tower/tower-3.jpg",
  "/tokyo-tower/tower-4.jpg",
  "/tokyo-tower/tower-5.jpg",
  "/tokyo-tower/tower-6.jpg",
  "/tokyo-tower/tower-7.jpg",
];

const relatedLinks = [
  { href: "/ueno-zoo", label: "🐼 上野動物園推薦｜東京必去親子景點", desc: "日本最古老的動物園，門票¥600就能逛一整天" },
  { href: "/koyo", label: "🍁 東京紅葉2026｜神宮外苑銀杏並木時期與交通", desc: "金黃銀杏大道・東京秋天必去景點" },
  { href: "/museum", label: "🎨 東京美術館推薦｜國立新美術館＆根津美術館", desc: "現代建築・日本庭園" },
  { href: "/tocho-projection-mapping", label: "🌃 東京都廳燈光秀｜免費・每月時間表", desc: "另一個免費的東京夜景，還有45樓展望室" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
  {
    "@type": "Question",
    "name": "東京鐵塔門票多少錢？營業到幾點？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Main Deck（150m）大人¥1,500、高中生¥1,200、中小學生¥900，可自由入場；Top Deck Tour（250m）¥3,300（現場¥3,500）需預約時段。營業9:00〜23:00，Main Deck最後入場22:30。看夜景的話晚餐後再上去也來得及。"
    }
  },
  {
    "@type": "Question",
    "name": "東京鐵塔 vs 東京晴空塔，該選哪個？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "東京鐵塔復古氛圍＆浪漫氣氛強，位在都心便於周邊行程串連；東京晴空塔高度更高（634m）＆展望更廣，但位置在墨田區。喜歡經典氛圍＆想拍地標本身選東京鐵塔，追求高度與新設施選晴空塔。"
    }
  },
  {
    "@type": "Question",
    "name": "Main Deck 和 Top Deck Tour 差在哪？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Main Deck（150m）可自由參觀＆隨時入場，¥1,500。Top Deck Tour（250m）需事先預約時段、含導覽＋一杯飲品，¥3,300（網路）／¥3,500（現場）。想看更高更遠、有充裕時間的話推薦 Top Deck Tour。"
    }
  },
  {
    "@type": "Question",
    "name": "幾點去最好？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "最推薦日落前1小時到達——可以一次看到白天景色、黃昏、以及夜景轉換的三段風景。網站可查各月份的日落時間，冬天16:30左右、夏天19:00左右。"
    }
  },
  {
    "@type": "Question",
    "name": "天氣不好還值得去嗎？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "晴朗時可以看到富士山、天氣不佳時能見度會下降。但雨天有「雨天限定的雲海景色」，夜晚燈光穿透雨霧也別有一番風味。強風時Top Deck可能會停止營運，建議事先查詢官網。"
    }
  },
  {
    "@type": "Question",
    "name": "有中文語音導覽嗎？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Top Deck Tour 提供13種語言的語音導覽，包含繁體中文與簡體中文。入場時可以拿導覽器材，跟著語音認識展望台看到的東京景色。"
    }
  }
],
};

export default function TokyoTowerPage() {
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
          <span className="text-sm font-semibold text-stone-700 truncate">東京鐵塔推薦</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-red-100 text-red-700 border border-red-300 text-xs font-semibold px-3 py-1 rounded-full">🗼 地標景點</span>
          <span className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">📍 東京・港區</span>
          <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際造訪</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          東京鐵塔門票・夜景｜<br />東京站・上野怎麼去🗼
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3"><strong>東京鐵塔門票¥1,500</strong>，開到<strong>晚上23:00</strong>，吃完晚餐再去看夜景也來得及👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🎫 150m展望台</span>
              <span className="text-right">¥1,500</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🎫 150m＋250m</span>
              <span className="text-right">網路¥3,300／現場¥3,500</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🕘 營業</span>
              <span className="text-right">9:00〜23:00（最後入場22:30）</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚇 東京站</span>
              <span className="text-right">約13分・¥180</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚇 上野</span>
              <span className="text-right">約24分・¥210</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚇 六本木</span>
              <span className="text-right">搭1站・約2分</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚇 原宿</span>
              <span className="text-right">約21分・¥180</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 2026年12月官網資訊。時間是搭車到車站，再走5〜7分到鐵塔。年末年始的時間，出發前請看官網。</p>
        </section>

        {/* Intro */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">來東京旅遊，一定要看的經典地標！</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            <strong>東京鐵塔</strong>（Tokyo Tower）是東京最具代表性的地標之一，1958年完工至今已有60多年歷史🗼 高度333公尺，以艾菲爾鐵塔為藍本設計，紅白相間的身影已經成為東京的象徵。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            白天可以登上展望台欣賞<strong>東京360度全景</strong>，夜晚則被絢麗的<strong>燈光點亮</strong>，是東京最浪漫的夜景景點之一✨ 不論是情侶約會、家庭旅遊還是IG打卡，都是來東京絕對不能錯過的景點。
          </p>
        </section>

        {/* 各站怎麼去 */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-walk">東京鐵塔怎麼去？東京站・上野・原宿・六本木</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-3">
            最近的車站是大江戶線<strong>「赤羽橋」（走5分）</strong>和日比谷線<strong>「神谷町」（走7分）</strong>。從各區出發這樣搭最簡單👇
          </p>
          <div className="overflow-x-auto -mx-5 px-5">
            <table className="w-full text-xs text-stone-600 border-collapse">
              <thead>
                <tr className="bg-amber-50">
                  <th className="border border-stone-200 px-2 py-2 text-left font-bold text-stone-700 whitespace-nowrap">出發地</th>
                  <th className="border border-stone-200 px-2 py-2 text-left font-bold text-stone-700 whitespace-nowrap">路線</th>
                  <th className="border border-stone-200 px-2 py-2 text-left font-bold text-stone-700 whitespace-nowrap">時間</th>
                  <th className="border border-stone-200 px-2 py-2 text-left font-bold text-stone-700 whitespace-nowrap">票價</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border border-stone-200 px-2 py-2 font-semibold whitespace-nowrap">東京站</td><td className="border border-stone-200 px-2 py-2">丸之內線→霞關換日比谷線→神谷町</td><td className="border border-stone-200 px-2 py-2 whitespace-nowrap">約13分</td><td className="border border-stone-200 px-2 py-2">¥180</td></tr>
                <tr className="bg-stone-50/50"><td className="border border-stone-200 px-2 py-2 font-semibold whitespace-nowrap">上野</td><td className="border border-stone-200 px-2 py-2">日比谷線直達神谷町</td><td className="border border-stone-200 px-2 py-2 whitespace-nowrap">約24分</td><td className="border border-stone-200 px-2 py-2">¥210</td></tr>
                <tr><td className="border border-stone-200 px-2 py-2 font-semibold whitespace-nowrap">銀座</td><td className="border border-stone-200 px-2 py-2">日比谷線直達神谷町</td><td className="border border-stone-200 px-2 py-2 whitespace-nowrap">約6分</td><td className="border border-stone-200 px-2 py-2">¥180</td></tr>
                <tr className="bg-stone-50/50"><td className="border border-stone-200 px-2 py-2 font-semibold whitespace-nowrap">六本木</td><td className="border border-stone-200 px-2 py-2">日比谷線1站到神谷町，或大江戶線到赤羽橋</td><td className="border border-stone-200 px-2 py-2 whitespace-nowrap">約2〜3分</td><td className="border border-stone-200 px-2 py-2">¥180</td></tr>
                <tr><td className="border border-stone-200 px-2 py-2 font-semibold whitespace-nowrap">原宿</td><td className="border border-stone-200 px-2 py-2">明治神宮前站搭千代田線→霞關換日比谷線→神谷町</td><td className="border border-stone-200 px-2 py-2 whitespace-nowrap">約21分</td><td className="border border-stone-200 px-2 py-2">¥180</td></tr>
                <tr className="bg-stone-50/50"><td className="border border-stone-200 px-2 py-2 font-semibold whitespace-nowrap">新宿</td><td className="border border-stone-200 px-2 py-2">大江戶線直達赤羽橋</td><td className="border border-stone-200 px-2 py-2 whitespace-nowrap">約13分</td><td className="border border-stone-200 px-2 py-2">¥220</td></tr>
                <tr><td className="border border-stone-200 px-2 py-2 font-semibold whitespace-nowrap">澀谷</td><td className="border border-stone-200 px-2 py-2">JR到惠比壽→日比谷線→神谷町</td><td className="border border-stone-200 px-2 py-2 whitespace-nowrap">約19分</td><td className="border border-stone-200 px-2 py-2">¥340</td></tr>
                <tr className="bg-stone-50/50"><td className="border border-stone-200 px-2 py-2 font-semibold whitespace-nowrap">淺草</td><td className="border border-stone-200 px-2 py-2">都營淺草線→大門站換大江戶線→赤羽橋</td><td className="border border-stone-200 px-2 py-2 whitespace-nowrap">約25分</td><td className="border border-stone-200 px-2 py-2">¥220</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">
            ※ 時間是搭車到車站（含換車），不含走到鐵塔的5〜7分。東京站丸之內南口也有東急巴士「東98」，約20分、下車走2分就到。
          </p>
        </section>

        <PrepBannerCompact />

        {/* Spot */}
        <h2 className="text-lg font-black text-stone-800 mb-4 piyo-h piyo-jump">東京地標景點推薦（推介）</h2>

        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="flex flex-col gap-[2px]">
            {/* 7枚を1行に並べると1枚ずつが小さすぎるので、3枚＋4枚の2行に分ける。
                2行目の4枚は、スマホでは2×2にして小さくしすぎない */}
            {[photos.slice(0, 3), photos.slice(3)].map((row, r) => (
              <div key={r} className="photo-strip" style={row.length === 4 ? { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" } : undefined}>
                {row.map((src, i) => (
                  <div key={src} className="relative bg-stone-100" style={photoStyle(src)}>
                    <Image
                      src={src}
                      alt="東京鐵塔 - 東京必去地標"
                      fill
                      sizes={row.length === 4 ? "(min-width: 640px) 25vw, 50vw" : "33vw"}
                      className="object-cover"
                      {...(r === 0 && i === 0 ? { priority: true } : {})}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center text-sm font-black shrink-0">★</div>
              <div>
                <h3 className="text-base font-black text-stone-800">東京鐵塔</h3>
                <span className="text-xs text-stone-400">Tokyo Tower</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              1958年完工的東京象徵，高度<strong>333公尺</strong>，以法國艾菲爾鐵塔為靈感設計🏛️ 被指定為日本<strong>登錄有形文化財</strong>。分為兩個展望台：<strong>主展望台（150m）</strong>和<strong>頂層展望台（250m）</strong>，都能俯瞰360度的東京景色。
            </p>

            <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-red-500 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                比起晴空塔，東京鐵塔更有<strong>復古浪漫的氛圍</strong>💕 夜晚的燈光秀超級夢幻，從遠處看到紅橘色光芒的鐵塔讓人感動。天氣好的話，主展望台就能看到<strong>富士山</strong>🗻 附近的芝公園和增上寺也很值得一起逛！
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🗼 東京象徵", "🌃 夜景絕佳", "💕 情侶約會推薦", "🗻 可看富士山", "📸 IG必拍"].map((t) => (
                <span key={t} className="text-xs bg-red-50 text-red-700 border border-red-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            {/* 展望台比較 */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-amber-700 mb-2">🎫 展望台比較</p>
              <ul className="text-xs text-stone-600 space-y-1.5">
                <li><strong>主展望台（Main Deck・150m）</strong>：大人¥1,500／可自由參觀</li>
                <li><strong>頂層展望台（Top Deck Tour・250m）</strong>：大人¥3,300（網路預約）／¥3,500（現場）</li>
                <li>💡 Top Deck Tour 包含導覽＆飲料，景色更壯觀！</li>
              </ul>
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">東京都港區芝公園4-2-8</p>
              <MapButton q="東京タワー" />
              <p className="text-xs text-stone-600 ib ib-train">大江戶線「赤羽橋」駅 徒歩約5分／日比谷線「神谷町」駅 徒歩約7分</p>
              <p className="text-xs text-stone-600 ib ib-clock">9:00〜23:00（Main Deck・最終入場22:30）</p>
              <p className="text-xs text-stone-600 ib ib-yen">Main Deck ¥1,500／Top Deck Tour ¥3,300〜</p>
              <p className="text-xs text-stone-600">🅿️ 停車場（最初1小時¥800）</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600">傍晚上去最棒！可以一次看到白天→黃昏→夜景的三種不同風景🌅</p>
            </div>

            <a
              href="https://www.tokyotower.co.jp/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
            >
              🔗 官方網站
            </a>
          </div>
        </section>

        {/* 歷史・背景 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">東京鐵塔的歷史與背景</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            東京鐵塔於<strong>1958年12月23日</strong>完工，設計者是「塔博士」<strong>內藤多仲</strong>。高度<strong>332.9公尺</strong>，比法國艾菲爾鐵塔（324m）還高，完工當時是世界最高的自立式鐵塔🗼 建造目的是為了統一東京圈的電視電波塔，最上部曾裝設NHK＆民營電視台的天線。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            2012年東京晴空塔完工後，電波塔的主要功能移交過去，但東京鐵塔仍作為<strong>備用電波塔＆觀光地標</strong>持續運營。塔身的橘白色是為了符合航空法規（每7年重新塗裝一次），總共使用約<strong>2萬8000公升</strong>的油漆。2013年被指定為<strong>登錄有形文化財</strong>。
          </p>
        </section>

        {/* 順路推薦：附近景點 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-jump">順路推薦：東京鐵塔附近景點</h2>
          <div className="space-y-3">
            <div className="flex gap-3">
              <span className="text-red-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">增上寺（徒歩約2分）</p>
                <p className="text-xs text-stone-500 leading-relaxed">德川家康祈願・德川將軍家廟所。以東京鐵塔為背景的三解脫門構圖是IG熱門拍照點。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-red-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">芝公園（徒歩約5分）</p>
                <p className="text-xs text-stone-500 leading-relaxed">日本最古老的公園之一。從公園仰望東京鐵塔的角度超經典，春天賞櫻聖地。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-red-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">六本木Hills（電車約5分）</p>
                <p className="text-xs text-stone-500 leading-relaxed">Roppongi Hills森大廈展望台可以從對面拍到東京鐵塔全景。夜景推薦。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-red-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">Azabudai Hills（徒歩約10分）</p>
                <p className="text-xs text-stone-500 leading-relaxed">2023年開業的新地標，可以從辦公樓層免費眺望東京鐵塔。teamLab Borderless也在這裡。</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-hatena">常見問題 FAQ</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 東京鐵塔門票多少錢？營業到幾點？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                <strong>Main Deck（150m）大人¥1,500</strong>、高中生¥1,200、中小學生¥900，可自由入場；<strong>Top Deck Tour（250m）¥3,300</strong>（現場¥3,500）需預約時段。營業9:00〜23:00，Main Deck最後入場22:30。看夜景的話晚餐後再上去也來得及。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 東京鐵塔 vs 東京晴空塔，該選哪個？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                東京鐵塔<strong>復古氛圍＆浪漫氣氛</strong>強，位在都心便於周邊行程串連；東京晴空塔<strong>高度更高（634m）＆展望更廣</strong>，但位置在墨田區。喜歡經典氛圍＆想拍地標本身選東京鐵塔，追求高度與新設施選晴空塔。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ Main Deck 和 Top Deck Tour 差在哪？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                <strong>Main Deck（150m）</strong>可自由參觀＆隨時入場，¥1,500。<strong>Top Deck Tour（250m）</strong>需事先預約時段、含導覽＋一杯飲品，¥3,300（網路）／¥3,500（現場）。想看更高更遠、有充裕時間的話推薦 Top Deck Tour。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 幾點去最好？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                最推薦<strong>日落前1小時到達</strong>——可以一次看到白天景色、黃昏、以及夜景轉換的三段風景。網站可查各月份的日落時間，冬天16:30左右、夏天19:00左右。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 天氣不好還值得去嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                晴朗時可以看到富士山、天氣不佳時能見度會下降。但雨天有<strong>「雨天限定的雲海景色」</strong>，夜晚燈光穿透雨霧也別有一番風味。強風時Top Deck可能會停止營運，建議事先查詢官網。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 有中文語音導覽嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Top Deck Tour 提供<strong>13種語言</strong>的語音導覽，包含<strong>繁體中文與簡體中文</strong>。入場時可以拿導覽器材，跟著語音認識展望台看到的東京景色。
              </p>
            </div>
          </div>
        </section>

        {/* 旅遊小建議 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">逛東京鐵塔小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ 想拍最美的照片，推薦<strong>傍晚〜夜晚</strong>登塔，可看到東京從黃昏轉夜景</li>
            <li>✅ Top Deck Tour 強烈建議<strong>網路預約</strong>，比現場便宜¥200</li>
            <li>✅ 想拍東京鐵塔本身，推薦到附近的<strong>芝公園</strong>或<strong>增上寺</strong>取景📸</li>
            <li>✅ 「東京タワー」和「東京晴空塔」是不同景點，注意別搞混</li>
            <li>✅ 全年無休，但天氣不佳時可能景色不好，建議查好天氣再去</li>
          </ul>
        </section>

        {/* ぽやぴよ */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            雖然東京有很多地標，但東京鐵塔的復古浪漫感是其他地方沒有的🗼<br />
            夜晚的紅橘色光芒讓人看了就想再來一次東京！
          </p>
          <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-0.5">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「傍晚登塔，看著夕陽慢慢變夜景的瞬間真的好感動🌅」</p>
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

        <RelatedArticles slug="tokyo-tower" exclude={["/tocho-projection-mapping", "/koyo", "/museum", "/ueno-zoo"]} />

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
