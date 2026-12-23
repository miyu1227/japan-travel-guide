import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PrepBanner from "../components/PrepBanner";
import AuthorCard from "../components/AuthorCard";
import RelatedArticles from "../components/RelatedArticles";
import { photoStyle } from "@/lib/photoDims";

import MapButton from "../components/MapButton";
import MapListCard from "../components/MapListCard";
const PAGE_URL = "https://www.japantrippicks.com/osaka-gourmet";
const OG_IMAGE = "/osaka-gourmet/teppan-1.jpg";

export const metadata: Metadata = {
  title: "梅田居酒屋・大阪鐵板燒推薦｜晚餐2間的菜單價格✅實訪",
  description:
    "梅田晚餐吃這2間：肥後橋的居酒屋「酒場ビリー」（人均¥3,000〜4,000，17:30〜23:00）和西中島南方的「鉄板屋な。」（大分和牛牛排¥1,980）。附菜單價格、公休日、從梅田怎麼去。",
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
    title: "梅田居酒屋・大阪鐵板燒推薦｜晚餐2間的菜單價格✅實訪",
    description: "梅田晚餐2間：居酒屋酒場ビリー和鉄板屋な。菜單價格、公休日與從梅田怎麼去🍻",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "大阪鐵板燒推薦・鉄板屋な。" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "梅田居酒屋・大阪鐵板燒推薦｜晚餐2間的菜單價格✅實訪",
    description: "梅田晚餐2間：居酒屋酒場ビリー和鉄板屋な。菜單價格、公休日與從梅田怎麼去🍻",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "梅田居酒屋・大阪鐵板燒推薦｜晚餐2間的菜單價格✅實訪",
  description: "梅田晚餐吃這2間：肥後橋的居酒屋「酒場ビリー」（人均¥3,000〜4,000，17:30〜23:00）和西中島南方的「鉄板屋な。」（大分和牛牛排¥1,980）。附菜單價格、公休日、從梅田怎麼去。",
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
    { "@type": "ListItem", position: 2, name: "梅田居酒屋・大阪鐵板燒推薦", item: PAGE_URL },
  ],
};

const teppanPhotos = ["/osaka-gourmet/teppan-1.jpg", "/osaka-gourmet/teppan-2.jpg", "/osaka-gourmet/teppan-3.jpg", "/osaka-gourmet/teppan-4.jpg"];
const billiePhotos = ["/osaka-gourmet/billie-1.jpg", "/osaka-gourmet/billie-2.jpg", "/osaka-gourmet/billie-3.jpg", "/osaka-gourmet/billie-4.jpg"];

const relatedLinks = [
  { href: "/kansai-ramen", label: "🍜 大阪沾麵推薦｜肥後橋つじ田的濃厚豚骨魚介沾麵", desc: "濃厚沾麵¥1,050・酢橘與黑七味三段吃法" },
  { href: "/steak-zen", label: "🥩 神戶牛推薦｜ステーキハウスZEN 三宮店", desc: "A5鐵板燒名店・主廚現煎" },
  { href: "/ginza-apollo", label: "🍝 銀座Sophie at EDITION｜飯店14樓義大利料理", desc: "晚餐4道菜¥8,500起・菜單與訂位" },
  { href: "/torikizoku", label: "🍢 鳥貴族價格・菜單｜全品¥410必吃推薦", desc: "大阪創業的燒鳥居酒屋，第一次去也不怕點餐" },
];

export default function OsakaGourmetPage() {
  return (
    <div className="min-h-screen bg-amber-50 wagara font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Header */}
      <header className="sticky top-16 z-40 bg-white/90 backdrop-blur-md border-b border-yellow-100 shadow-sm">
        <div className="max-w-2xl xl:max-w-[920px] mx-auto px-4 h-14 flex items-center gap-3">
          <Link href="/" className="text-stone-500 hover:text-stone-800 text-sm">← 返回</Link>
          <span className="text-stone-300">|</span>
          <span className="text-sm font-semibold text-stone-700 truncate">梅田居酒屋・大阪鐵板燒推薦</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-red-100 text-red-600 border border-red-300 text-xs font-semibold px-3 py-1 rounded-full">🍽️ 美食</span>
          <span className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">📍 大阪</span>
          <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際造訪</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          梅田居酒屋・大阪鐵板燒推薦<br />晚餐2間的菜單與價格🍻
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3"><strong>梅田晚餐想避開觀光區，就搭1〜2站。</strong>往南是居酒屋，往北是和牛鐵板燒，兩間一個人都抓¥3,000〜4,000👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍻 酒場ビリー</span>
              <span className="text-right">西梅田搭1站・肥後橋<br />17:30〜23:00</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🔥 鉄板屋な。</span>
              <span className="text-right">梅田搭2站・西中島南方<br />17:00〜23:00</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">💴 預算</span>
              <span className="text-right">兩間都是一人<br />約¥3,000〜4,000</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">📅 公休</span>
              <span className="text-right">酒場ビリー：週日・國定假日<br />鉄板屋な。：週日</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚇 車票</span>
              <span className="text-right">從梅田到兩邊都是¥190</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 時間・公休日・價格是店家在Tabelog與HOT PEPPER上公布的內容（2026年12月確認）。年末年始的休息日請先看店家的Instagram。</p>
        </section>

        {/* Intro */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">梅田晚餐，往南往北各一間</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            大阪是日本知名的<strong>「美食之都」</strong>🏙️ 除了道頓堀的章魚燒、大阪燒、串炸這些觀光美食之外，從梅田搭一兩站，就有當地人下班後會去的居酒屋和鐵板燒店。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            這篇寫給<strong>想在大阪吃一次鐵板燒、或找一間在地居酒屋</strong>的台灣・香港旅人。<strong>你會知道</strong>：兩間店的位置、菜單價格與預算（一個人約¥3,000〜4,000）、要不要事先訂位、幾點去比較好進，以及<strong>梅田晚餐怎麼排成一晚</strong>。新大阪旁西中島南方的<strong>「鉄板屋な。」</strong>主打大分縣的和牛和海鮮，肥後橋的<strong>「酒場ビリー」</strong>則是只有約15個位子的小居酒屋，兩間從梅田搭地鐵都在10分鐘內✨
          </p>
        </section>

        {/* Quick compare */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">快速比較</h2>
          <div className="space-y-3">
            <div className="flex gap-3">
              <span className="text-red-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">鉄板屋な。 → 西中島南方（新大阪旁）和牛鐵板燒</p>
                <p className="text-xs text-stone-500 leading-relaxed">大分和牛牛排¥1,980・海鮮、適合約會</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-red-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">酒場ビリー → 肥後橋的小居酒屋</p>
                <p className="text-xs text-stone-500 leading-relaxed">塩軟骨排骨¥1,200・漢堡排¥1,300、適合2人小酌</p>
              </div>
            </div>
          </div>
        </section>

        {/* H2 */}
        <h2 className="text-lg font-black text-stone-800 mb-4 piyo-h piyo-jump">大阪鐵板燒＆梅田居酒屋推薦（推介）・2選</h2>

        {/* Spot 1: 鉄板屋な。 */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-6 card-split">
          <div className="photo-strip">
            {teppanPhotos.map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image src={src} alt="鉄板屋な。 - 大阪美食推薦" fill sizes="50vw" className="object-cover" priority={i === 0} />
              </div>
            ))}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center text-sm font-black shrink-0">1</div>
              <div>
                <h3 className="text-base font-black text-stone-800">鉄板屋な。</h3>
                <span className="text-xs text-stone-400">Teppan-ya Na</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              位於新大阪旁西中島南方的<strong>鐵板燒居酒屋</strong>🔥 主打的是大分縣的<strong>「大分和牛（おおいた和牛）」</strong>，也有扇貝、車蝦、星鰻等海鮮。菜名後面都加一個「な。」，菜單看起來很可愛。
            </p>

            <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-red-500 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                和牛可以<strong>單點、不用整套吃</strong>，所以預算很好抓🥩 店家公布的菜單：<strong>大分和牛牛排¥1,980</strong>、和牛淋可可味噌醬¥2,100、和牛半生切片配柚子醋¥1,090。想吃飽就加<strong>蒜香炒飯¥825</strong>或和牛筋炒麵¥660，還有蔥燒¥680、馬鈴薯沙拉¥440。氣氛安靜，適合<strong>約會</strong>💑
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🥩 大分和牛", "💴 牛排¥1,980", "🦐 扇貝・車蝦", "💑 約會推薦", "💳 可刷卡"].map((t) => (
                <span key={t} className="text-xs bg-red-50 text-red-700 border border-red-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">大阪府大阪市淀川區西中島4-9-34</p>
              <MapButton q="鉄板屋な。 大阪市淀川区西中島4-9-34" />
              <p className="text-xs text-stone-600 ib ib-train">大阪Metro御堂筋線「西中島南方」站2號出口 步行約3分／JR新大阪站西口 步行約15分</p>
              <p className="text-xs text-stone-600 ib ib-clock">17:00〜23:00（料理L.O. 22:00・飲料L.O. 22:30）／公休：週日</p>
              <p className="text-xs text-stone-600 ib ib-yen">一人約 ¥3,000〜4,000（牛排¥1,980・宴會套餐¥3,500，可刷卡）</p>
              <p className="text-xs text-stone-600">📞 建議事先預約</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600">座位有限，建議提前1〜2天電話預約，特別是週末</p>
            </div>

            <a href="https://www.hotpepper.jp/strJ001277121/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2">
              🔗 店家資訊
            </a>
          </div>
        </section>

        {/* Spot 2: 酒場ビリー */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            {billiePhotos.map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image src={src} alt="酒場ビリー - 大阪美食推薦" fill sizes="50vw" className="object-cover" />
              </div>
            ))}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center text-sm font-black shrink-0">2</div>
              <div>
                <h3 className="text-base font-black text-stone-800">酒場ビリー（Sakaba Billie）</h3>
                <span className="text-xs text-stone-400">Japanese Pub Billie</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              從西梅田搭四橋線1站，肥後橋的<strong>小居酒屋</strong>🍻 2024年9月開幕，約15個位子，杯子上印著店名和插畫。菜單是一盤一盤分著吃的下酒菜，還有<strong>日本各地的精釀啤酒</strong>（各種¥1,200）和冰淇淋蘇打調酒（¥780）。
            </p>

            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-amber-700 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                照片裡是<strong>燉到軟骨都軟的鹽味豬軟骨排骨湯</strong>（とろとろ塩ソーキ・¥1,200）、<strong>山藥明太子起司春捲</strong>（¥780）和煙燻蘿蔔培根的馬鈴薯沙拉（¥680）。另一個招牌是洋蔥醬漢堡排（¥1,300）。我們去的時候，門口黑板寫著<strong>17:30〜19:00 Highball和燒酎調酒¥300</strong>🍹 旁邊就是中之島，吃完沿著河邊散步也很舒服。
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🍲 鹽味軟骨排骨", "🍺 精釀啤酒", "🥔 下酒菜¥400〜", "🪑 約15個位子", "🚃 肥後橋站走3分"].map((t) => (
                <span key={t} className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">大阪府大阪市西區江戶堀1-20-16</p>
              <MapButton q="酒場ビリー 大阪市西区江戸堀1-20-16" />
              <p className="text-xs text-stone-600 ib ib-train">大阪Metro四橋線「肥後橋」站7號出口 步行約3分（從西梅田1站・2分）</p>
              <p className="text-xs text-stone-600 ib ib-clock">17:30〜23:00（料理L.O. 22:00・飲料L.O. 22:30）／公休：週日・國定假日（另有不定休）</p>
              <p className="text-xs text-stone-600 ib ib-yen">一人約 ¥3,000〜4,000（生啤¥650・可刷卡和用Suica）</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600">位子不多，而且有臨時休息的日子。去之前先看Instagram確認當天有沒有開</p>
            </div>

            <a href="https://www.instagram.com/japanese_pub_billie/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2">
              🔗 Instagram
            </a>
          </div>
        </section>

        {/* 旅遊小建議 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">大阪美食小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ 兩間從<strong>梅田</strong>搭地鐵都在10分鐘內（鐵板燒在北邊的西中島南方、居酒屋在南邊的肥後橋），排同一晚的話經梅田轉車就好</li>
            <li>✅ <strong>鉄板屋な。</strong>適合兩個人好好吃一頓和牛，建議先訂位</li>
            <li>✅ <strong>酒場ビリー</strong>適合2個人小酌，早一點去還有便宜的調酒時段</li>
            <li>✅ 大阪美食「邊吃邊喝」是文化，建議多人前往分享更多料理🍻</li>
            <li>✅ 兩間<strong>週日都公休</strong>，週日晚上就改去別的店</li>
          </ul>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-hatena">梅田居酒屋・大阪鐵板燒 常見問題</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 大阪鐵板燒一個人預算大概多少？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                在地型的鐵板燒居酒屋像鉄板屋な。，HOT PEPPER上寫的預算是<strong>一人約¥3,000〜4,000</strong>，和牛牛排單點¥1,980。想吃神戶牛套餐的話預算就要拉高，可以參考<Link href="/steak-zen" className="text-blue-600 underline underline-offset-2">神戶三宮的ZEN</Link>（神戶牛套餐¥19,140起）。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 梅田晚餐・居酒屋去哪裡好？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                從梅田搭御堂筋線往北2站是<strong>西中島南方</strong>（新大阪旁），從西梅田搭四橋線往南1站是<strong>肥後橋</strong>，都是大阪人自己吃晚餐的區域。想吃和牛選北邊的鐵板燒，想小酌選南邊的居酒屋。吃完回梅田逛百貨或看夜景都順路，不用特地跑道頓堀。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 需要事先訂位嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                兩間位子都不多，<strong>建議先訂</strong>。酒場ビリー只有約15個位子，週五、週六晚上想去的話更要先確認。沒訂到就早一點，剛開店的時候去。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 不會日文點餐會不會很辛苦？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                先把想吃的菜的日文名字存在手機裡最快，例如酒場ビリー的<strong>「とろとろ塩ソーキ」</strong>、鉄板屋な。的<strong>「おおいた和牛ステーキ」</strong>。不知道點什麼的時候，<strong>「おすすめは？」（推薦什麼？）</strong>這句很好用。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 居酒屋的「お通し」是什麼？要付錢嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                很多居酒屋坐下後會先送上一小碟前菜，這是<strong>お通し</strong>，等同於座位費，帳單上會另外計算。這是日本居酒屋的常見做法，不是被多收錢，看到帳單時不用嚇一跳。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 這兩間可以排在同一晚嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                可以，兩間分別在梅田的北邊和南邊，搭地鐵大約20分鐘（¥240）。兩間都是<strong>料理22:00最後點餐</strong>，17:00先吃鐵板燒、20:00前到居酒屋續攤比較安心。想再多吃一輪的話，
                <Link href="/kansai-ramen" className="text-blue-600 underline underline-offset-2">大阪沾麵推薦</Link>介紹的つじ田也在肥後橋。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 吃完可以順路看大阪夜景嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                可以。兩間從梅田搭地鐵都只要幾站，吃完回梅田逛百貨或看夜景都順路，<strong>不用特地跑到道頓堀</strong>。肥後橋旁邊就是中之島，吃完沿著河邊走也很舒服。
              </p>
            </div>
          </div>
        </section>

        {/* ぽやぴよ */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            想體驗道地的大阪美食，不要只去觀光街！從梅田搭一兩站，就能吃到當地人平常吃的晚餐✨<br />
            想吃和牛就往北，想喝一杯就往南🍻
          </p>
          <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-0.5">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「軟骨排骨湯配一杯調酒，梅田的晚上這樣過剛剛好🍻」</p>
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

        <RelatedArticles slug="osaka-gourmet" exclude={["/torikizoku", "/ginza-apollo", "/kansai-ramen", "/steak-zen"]} />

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
