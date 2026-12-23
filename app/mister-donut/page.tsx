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
const PAGE_URL = "https://www.japantrippicks.com/mister-donut";
const OG_IMAGE = "/mister-donut/motchurin-1.jpg";

export const metadata: Metadata = {
  title: "日本Mister Donut菜單2026｜冬季限定寶可夢甜甜圈價格",
  description:
    "日本Mister Donut冬季限定：寶可夢甜甜圈皮卡丘¥345、巧克力波堤¥194起、12/26開賣的2027福袋。附限定菜單價格、怎麼買，以及秋季地瓜與もっちゅりん實吃介紹。",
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
    title: "日本Mister Donut菜單2026｜冬季限定寶可夢甜甜圈價格",
    description: "日本Mister Donut冬季限定🍩 寶可夢甜甜圈¥345、巧克力波堤¥194起",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Mister Donut 期間限定甜甜圈" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "日本Mister Donut菜單2026｜冬季限定寶可夢甜甜圈價格",
    description: "日本Mister Donut冬季限定🍩 寶可夢甜甜圈¥345、巧克力波堤¥194起",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "日本Mister Donut菜單2026｜冬季限定寶可夢甜甜圈價格",
  description: "日本Mister Donut冬季限定：寶可夢甜甜圈皮卡丘¥345、巧克力波堤¥194起、12/26開賣的2027福袋。附限定菜單價格、怎麼買，以及秋季地瓜與もっちゅりん實吃介紹。",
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
    { "@type": "ListItem", position: 2, name: "Mister Donut期間限定推薦", item: PAGE_URL },
  ],
};

const relatedLinks = [
  { href: "/tokyo-cookies", label: "🍪 東京伴手禮推薦｜高級手工餅乾", desc: "奧地利認證大師的手工餅乾禮盒" },
  { href: "/isehara-gelato", label: "🍦 伊勢原ジェラート｜石田牧場めぐり", desc: "牧場直送鮮牛奶的隱藏名店" },
  { href: "/daikanyama-cafe", label: "☕ 代官山咖啡廳推薦2選｜PRINCI＆DOLCE TACUBO", desc: "義式烘焙＆星級甜點" },
];

export default function MisterDonutPage() {
  return (
    <div className="min-h-screen bg-amber-50 wagara font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Header */}
      <header className="sticky top-16 z-40 bg-white/90 backdrop-blur-md border-b border-yellow-100 shadow-sm">
        <div className="max-w-2xl xl:max-w-[920px] mx-auto px-4 h-14 flex items-center gap-3">
          <Link href="/" className="text-stone-500 hover:text-stone-800 text-sm">← 返回</Link>
          <span className="text-stone-300">|</span>
          <span className="text-sm font-semibold text-stone-700 truncate">Mister Donut推薦</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-orange-100 text-orange-700 border border-orange-300 text-xs font-semibold px-3 py-1 rounded-full">🍩 期間限定</span>
          <span className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">📍 日本全國</span>
          <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際購買</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          日本Mister Donut菜單2026<br />冬季限定寶可夢甜甜圈價格🍩
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3"><strong>日本Mister Donut現在買得到的限定</strong>，是<strong>寶可夢甜甜圈</strong>和<strong>巧克力波堤</strong>👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">⚡ 皮卡丘</span>
              <span className="text-right">¥345</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">⚡ 呆呆獸</span>
              <span className="text-right">¥345</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🎄 波堤花圈</span>
              <span className="text-right">¥205</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍫 巧克力波堤</span>
              <span className="text-right">¥194〜226</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">❄️ 下雪版巧克力波堤</span>
              <span className="text-right">¥248</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🐑 2027福袋（12/26〜）</span>
              <span className="text-right">¥3,900／¥6,800</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 2026年12月官網的外帶價（含稅），內用貴幾日圓。各店原料用完就結束。</p>
        </section>

        {/* Intro */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">日本才吃得到的季節限定甜甜圈</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            日本最大連鎖甜甜圈店<strong>Mister Donut（ミスタードーナツ／ミスド）</strong>最好玩的地方，是它<strong>一年到頭都在換季節限定</strong>🍩 每一季都有只在那幾個月買得到的口味，賣完就要等明年，所以日本人自己也會追。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            這一頁整理我們<strong>實際買來吃過</strong>的期間限定品項——每年秋天登場的<strong>「さつまいもド」地瓜甜甜圈</strong>，以及夏天掀起話題的<strong>「もっちゅりん」</strong>。這兩種2026年的販售都已經結束，所以先整理<strong>現在買得到的冬季限定</strong>。從台灣・香港來日本旅遊，這是最好入手、又最有「當季感」的伴手禮（手信）與下午茶✨
          </p>
        </section>

        <PrepBannerCompact />

        {/* Shop */}
        <h2 className="text-lg font-black text-stone-800 mb-4 piyo-h piyo-jump">日本期間限定甜點推薦（推介）</h2>

        {/* 冬：2026-27 の限定（公式の商品一覧・発表資料で確認。写真なし） */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm p-5 mb-6">
          <h3 className="text-base font-black text-stone-800 mb-1">2026-27冬季限定甜甜圈</h3>
          <p className="text-xs text-stone-400 mb-3">外帶／內用・含稅</p>
          <p className="text-sm font-bold text-stone-700 mb-1">⚡ 寶可夢甜甜圈（11月4日〜）</p>
          <ul className="space-y-1 text-xs text-stone-600 mb-4">
            <li><strong>毛茸茸皮卡丘</strong>：¥345／¥352</li>
            <li><strong>波堤・阿羅拉地鼠</strong>：¥367／¥374</li>
            <li><strong>呆呆獸</strong>（11月25日〜）：¥345／¥352</li>
            <li><strong>天使鮮奶油＆卡士達</strong>：¥237／¥242 — 包裝套有4種寶可夢圖案，隨機</li>
            <li><strong>波堤花圈（焦糖・白巧克力）</strong>：各¥205／¥209</li>
          </ul>
          <p className="text-sm font-bold text-stone-700 mb-1">🍫 巧克力波堤（ポン・デ・ショコラ）</p>
          <ul className="space-y-1 text-xs text-stone-600 mb-4">
            <li><strong>原味</strong>：¥194／¥198</li>
            <li><strong>雙倍巧克力</strong>：¥205／¥209</li>
            <li><strong>脆粒巧克力</strong>：¥226／¥231</li>
            <li><strong>下雪版 餅乾＆生巧克力鮮奶油</strong>（12月2日〜）：¥248／¥253</li>
            <li><strong>下雪版 脆片＆生巧克力鮮奶油</strong>（12月2日〜）：¥248／¥253</li>
          </ul>
          <p className="text-sm font-bold text-stone-700 mb-1">🐑 2027福袋（12月26日起依店舖開賣）</p>
          <p className="text-xs text-stone-600 leading-relaxed mb-3">
            分成<strong>¥3,900（附20個甜甜圈兌換卡）</strong>和<strong>¥6,800（附35個兌換卡）</strong>兩種，兌換卡可以換¥220以下的甜甜圈。數量限定，各店的開賣日不同。
          </p>
          <p className="text-xs text-stone-500 leading-relaxed mb-3">※ 各店原料用完就結束。官方的網路預訂目前暫停，請直接到店購買。</p>
          <a href="https://www.misterdonut.jp/m_menu/donut/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2">🔗 官方甜甜圈菜單（可切換繁體中文）</a>
        </section>

        {/* 秋：さつまいもド */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-6 card-split">
          <div className="photo-strip">
            {["/mister-donut/satsumaimo-1.jpg", "/mister-donut/satsumaimo-2.jpg"].map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image
                  src={src}
                  alt="Mister Donut さつまいもド - 秋季期間限定甜甜圈"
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
              <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center text-sm font-black shrink-0">1</div>
              <div>
                <h3 className="text-base font-black text-stone-800">さつまいもド（地瓜甜甜圈）全5款</h3>
                <span className="text-xs text-stone-400">2026年秋季限定・目前已經不在官網的限定菜單上</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              <strong>「さつまいもド」</strong>是ミスド<strong>每年秋天的固定班底</strong>🍠 日本人一到秋天就開始想吃地瓜（さつまいも），而ミスド把地瓜粉直接揉進麵團裡——2026年版的麵團含<strong>1.3%的地瓜粉</strong>，主打「ホクホク」，也就是烤地瓜那種鬆綿的口感。今年共有<strong>5種口味</strong>，2026年9月2日開賣。
            </p>

            <div className="bg-orange-50 border border-orange-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-orange-600 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                <strong>一顆¥183起</strong>，5款全買也不到¥1,100——這大概是日本最便宜的「季節感」🍠 而且每一款的外型都完全不同：有撒糖粉的、有擠上一整圈地瓜餡的、有整顆裹上紫色地瓜糖霜的，擺在托盤上一排就很好拍📸 我們是在店內配一杯咖啡吃的，<strong>ミスド的咖啡可以續杯</strong>，坐著慢慢吃很划算。想帶走的話外帶價還更便宜幾円（日本內用外帶稅率不同）。
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🍠 每年秋天限定", "💰 ¥183起", "🎨 5款造型都不同", "☕ 咖啡可續杯", "🍂 秋季限定的季節感"].map((t) => (
                <span key={t} className="text-xs bg-orange-50 text-orange-700 border border-orange-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-amber-700 mb-2">🍠 全5款與價格（外帶／內用・含稅）</p>
              <ul className="text-xs text-stone-600 space-y-1.5">
                <li><strong>原味（プレーン）</strong>：¥183／¥187 — 單吃地瓜麵團本身，最能吃出鬆綿感</li>
                <li><strong>石烤地瓜風</strong>：¥194／¥198 — 裹上仿石烤地瓜的糖霜，紫色外皮最好認</li>
                <li><strong>濃郁鹽奶油</strong>：¥194／¥198 — 擠上鹹奶油醬，鹹甜派必點</li>
                <li><strong>香脆焦糖布丁</strong>：¥216／¥220 — 濃厚奶餡＋脆脆的焦糖片</li>
                <li><strong>濃厚地瓜燒</strong>：¥216／¥220 — 擠入地瓜餡後再烤，最像日式地瓜燒</li>
              </ul>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600">
                <strong>秋天的限定</strong>，現在官網的限定菜單已經換成冬季商品。它是每年秋天的固定班底，明年秋天來日本可以再找找看
              </p>
            </div>

            <a
              href="https://www.misterdonut.jp/m_menu/new/260902_autumn_donut/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
            >
              🔗 官方商品頁
            </a>
          </div>
        </section>

        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            <div className="relative bg-stone-100" style={photoStyle("/mister-donut/motchurin-1.jpg")}>
              <Image src="/mister-donut/motchurin-1.jpg" alt="Mister Donut もっちゅりん - 期間限定推薦" fill sizes="100vw" className="object-cover" />
            </div>
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center text-sm font-black shrink-0">2</div>
              <div>
                <h3 className="text-base font-black text-stone-800">Mister Donut「もっちゅりん」</h3>
                <span className="text-xs text-stone-400">Mochurin Limited Donut Series</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              「<strong>もっちゅりん</strong>」是ミスド在<strong>2025年（創業55週年）</strong>推出的限定甜甜圈，名字來自它主打的<strong>「もっちゅり」口感</strong>——比一般甜甜圈更有彈性、更有嚼勁的麵團，口味走黃豆粉、御手洗醬油這類<strong>日式和菓子路線</strong>。第一年就賣到到處缺貨，<strong>2026年6月3日再度登場</strong>，口味換成黃豆粉・御手洗・草莓3種。<strong>2026年的販售已在8月中旬前後結束</strong>，目前店裡買不到。
            </p>

            <div className="bg-orange-50 border border-orange-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-orange-600 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                這款限定甜甜圈只有<strong>日本Mister Donut</strong>才買得到🇯🇵 黃豆粉、御手洗這種和菓子口味做成甜甜圈，在台灣・香港的分店看不到。2026年<strong>一顆¥216〜¥237（外帶）</strong>，價格跟一般甜甜圈差不多💰 因為連續兩年都是初夏登場，如果明年同一時期來日本，可以先上官網看看有沒有再推出。
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🍩 期間限定", "🍡 和菓子口味", "💰 ¥216〜¥237", "🇯🇵 日本才有", "📅 2026年已結束"].map((t) => (
                <span key={t} className="text-xs bg-orange-50 text-orange-700 border border-orange-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            {/* 推薦菜單 */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-amber-700 mb-2">🍩 2026年的3種口味（外帶／內用・含稅）</p>
              <ul className="text-xs text-stone-600 space-y-1">
                <li>・<strong>もっちゅりん 黃豆粉（きなこ）</strong>：¥216／¥220</li>
                <li>・<strong>もっちゅりん 御手洗（みたらし）</strong>：¥226／¥231</li>
                <li>・<strong>もっちゅりん 草莓（いちご）</strong>：¥237／¥242 — 2026年的新口味</li>
              </ul>
              <p className="text-xs text-stone-500 mt-2">2025年第一次推出時是黃豆粉・御手洗・紅豆・黑糖＆蕨餅4種。</p>
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">日本全國Mister Donut各店舗</p>
              <MapButton q="ミスタードーナツ" nearby />
              <p className="text-xs text-stone-600 ib ib-train">各車站・商業設施內多數有店舖</p>
              <p className="text-xs text-stone-600 ib ib-clock">各店不同（多數7:00〜21:00）</p>
              <p className="text-xs text-stone-600 ib ib-yen">¥216〜¥237／個（2026年・外帶價）</p>
              <p className="text-xs text-stone-600">📅 2026年6月3日開賣，8月中旬前後結束</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600"><strong>2026年的販售已經結束</strong>，現在去店裡買不到。之後會不會再推出官方還沒公布，出發前先看Mister Donut官網的新品頁</p>
            </div>

            <a
              href="https://www.misterdonut.jp/m_menu/new/260603_motchurin/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
            >
              🔗 官方網站
            </a>
          </div>
        </section>

        {/* Mister Donut 品牌背景 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">關於 Mister Donut（ミスド）</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            Mister Donut（ミスタードーナツ／ミスド）是<strong>日本最大的甜甜圈連鎖店</strong>🍩 起源於1955年的美國，1970年由日本Duskin引進，目前在日本已有超過<strong>950家分店</strong>。招牌商品「<strong>Pon de Ring（ポン・デ・リング）</strong>」是2003年推出的Q彈波堤造型甜甜圈，是ミスド的代表商品。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            ミスド的季節限定商品變化豐富，經常與<strong>森半・GODIVA・祇園辻利・銀座木村家</strong>等品牌聯名，是日本人非常熟悉的甜點日常。光是秋天就有地瓜系列、栗子與南瓜，冬天換聖誕，春天是草莓——每次來日本看到的都不一樣，這也是逛ミスド的樂趣🍮
          </p>
        </section>

        {/* もっちゅりん 詳細 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">もっちゅりん的細節</h2>
          <div className="space-y-3">
            <div className="flex gap-3">
              <span className="text-orange-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">口感特色</p>
                <p className="text-xs text-stone-500 leading-relaxed">官方主打的是<strong>「もっちゅり」</strong>——有彈性、有嚼勁的麵團口感，跟招牌的ポン・デ・リング（波堤）是不同的商品。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-orange-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">口味種類</p>
                <p className="text-xs text-stone-500 leading-relaxed">2025年是黃豆粉・御手洗・紅豆・黑糖＆蕨餅4種，2026年是黃豆粉・御手洗・草莓3種。每年的口味會換，以官網當期公告為準。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-orange-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">價格參考</p>
                <p className="text-xs text-stone-500 leading-relaxed">2026年外帶<strong>¥216〜¥237（含稅）</strong>，內用貴幾円（日本內用外帶稅率不同）。</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-hatena">常見問題 FAQ</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓「もっちゅりん」是什麼？中文怎麼唸、怎麼點？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                「もっちゅりん」（羅馬拼音 <strong>mocchurin／mochurin</strong>）是 Mister Donut 在2025年推出的限定甜甜圈，主打<strong>「もっちゅり」的彈牙口感</strong>，口味是黃豆粉、御手洗這類日式和菓子路線。2026年6月3日再度登場、8月中旬前後結束，<strong>目前沒有販售</strong>。菜單上只會寫日文，之後如果再推出，點餐時直接指著照片給店員看最快。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ もっちゅりん 的價錢多少？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                2026年的外帶價是黃豆粉¥216、御手洗¥226、草莓¥237（含稅），內用貴幾日圓。現在店裡買得到的是冬季限定，<strong>巧克力波堤¥194起、寶可夢甜甜圈¥205〜¥367</strong>。都是日本的期間限定商品，售完為止。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 這些限定商品是常態販售嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                目前是<strong>期間限定＋話題商品</strong>，售完為止。想吃務必盡早去，都心店常常上午就售完。ミスド經常會再度推出人氣款式，關注官網＆Twitter最新情報。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 哪間店比較容易買到？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                <strong>郊外店＆非車站型分店</strong>比都心大車站店更好買。東京都心的話推薦上野・池袋郊外店，關西則推薦大阪郊外店。避開澀谷・新宿等激戰區。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 可以外帶多久？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                甜甜圈類<strong>當天內</strong>食用最美味，冷藏保存約1〜2天但口感會變。飯店（酒店）冰箱冰過再吃反而別有一番風味，但建議當天吃完。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 需要事先預約嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                官方的網路預訂目前暫停（2026年12月），直接到店買就好。「早鳥策略」＝<strong>開店時間就到店</strong>最實際。或者一次買8顆以上有BOX包裝折扣。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 附近哪裡可以買到？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                ミスド的分店查詢：<a href="https://misterdonut.jp/shop/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">官方分店檢索</a>。日本各都道府縣都有分店，特別是東京・大阪・京都・名古屋等大都市集中。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 可以當伴手禮（手信）帶回台灣・香港嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                不建議。甜甜圈是<strong>當天內吃最好吃</strong>的類型，常溫大約只放半天，冷藏1〜2天口感就會變。這是「在日本當場吃的伴手禮」，不是帶回國的那種。真的要帶回去的話，看看
                <Link href="/tokyo-cookies" className="text-blue-600 underline underline-offset-2">東京伴手禮推薦</Link>
                的餅乾禮盒會比較合適。
              </p>
            </div>
          </div>
        </section>

        {/* 旅遊小建議 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">購買小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ <strong>上午〜中午</strong>前去最容易買到，下午常常售完</li>
            <li>✅ <strong>都市中心人氣店</strong>競爭激烈，車站周邊或郊外店比較好買</li>
            <li>✅ 期間限定商品，<strong>售完即止</strong>，看到就買！</li>
            <li>✅ 可<strong>多買幾顆當點心</strong>，常溫保存約半天，當天吃完最美味</li>
            <li>✅ 搭配店內的咖啡或紅茶，悠閒度過一個午後☕</li>
          </ul>
        </section>

        {/* ぽやぴよ */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            秋天是地瓜、初夏是和菓子口味——ミスド的限定款每一季都不一樣✨<br />
            來日本旅遊的話，看到當季的限定款就直接買，錯過就要等明年了！
          </p>
          <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-0.5">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「限定款真的會賣完，在店裡看到就先買🍩」</p>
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

        <RelatedArticles slug="mister-donut" exclude={["/daikanyama-cafe", "/isehara-gelato", "/tokyo-cookies"]} />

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
