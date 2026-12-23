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
const PAGE_URL = "https://www.japantrippicks.com/ueno-zoo";
const OG_IMAGE = "/ueno-zoo/zoo-1.jpg";

export const metadata: Metadata = {
  title: "上野動物園門票¥600值得去嗎？｜逛多久・年末年始休園✅實訪",
  description:
    "上野動物園門票¥600、小學生以下免費，9:30〜17:00，逛2〜3小時剛好。附週一與12/29〜1/1休園日、免費入園日、從新宿・澀谷・淺草怎麼去。大熊貓已於2026年1月返還。",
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
    title: "上野動物園門票¥600值得去嗎？｜逛多久・年末年始休園✅實訪",
    description: "上野動物園門票¥600・小學生以下免費🐘 附休園日、逛多久、怎麼去",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "上野動物園推薦・東京必去景點" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "上野動物園門票¥600值得去嗎？｜逛多久・年末年始休園✅實訪",
    description: "上野動物園門票¥600・小學生以下免費🐘 附休園日、逛多久、怎麼去",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "上野動物園門票¥600值得去嗎？｜逛多久・年末年始休園✅實訪",
  description: "上野動物園門票¥600、小學生以下免費，9:30〜17:00，逛2〜3小時剛好。附週一與12/29〜1/1休園日、免費入園日、從新宿・澀谷・淺草怎麼去。大熊貓已於2026年1月返還。",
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
    { "@type": "ListItem", position: 2, name: "動物園推薦", item: PAGE_URL },
  ],
};

const zooPhotos = ["/ueno-zoo/zoo-1.jpg", "/ueno-zoo/zoo-2.jpg", "/ueno-zoo/zoo-3.jpg", "/ueno-zoo/zoo-4.jpg"];

const relatedLinks = [
  { href: "/museum", label: "🎨 東京美術館推薦｜國立新美術館＆根津美術館", desc: "現代建築・日本庭園" },
  { href: "/spot", label: "🌿 東京野餐推薦｜新宿御苑＆代代木公園", desc: "悠閒散步的人氣公園完全指南" },
  { href: "/ramen", label: "🍜 東京必吃拉麵推薦7選｜排隊名店・柚子鹽・家系", desc: "三軒茶屋無招牌名店・台場豚骨・六本木柚子鹽" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
  {
    "@type": "Question",
    "name": "東京動物園推薦哪一間？上野動物園值得去嗎？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "東京市區交通最方便、門票最便宜的是上野動物園（大人¥600、小學生以下免費），從上野站走5分就到，逛2〜3小時剛好。想看更大範圍的放養型展示可以考慮多摩動物公園，但離市區約1小時。"
    }
  },
  {
    "@type": "Question",
    "name": "需要多久才能逛完？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "想看重點動物約2〜3小時，慢慢逛全區約半天（4〜5小時）。有小朋友的話建議預留半天以上。園區廣，記得穿好走的鞋。"
    }
  },
  {
    "@type": "Question",
    "name": "門票能現場買嗎？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "可以，但假日與櫻花季會排隊。先在官網買電子票可以省去排隊時間。門票大人¥600，中學生¥200，65歲以上¥300，小學生以下免費——超佛心！"
    }
  },
  {
    "@type": "Question",
    "name": "現在還看得到大熊貓嗎？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "看不到了。雙胞胎「曉曉・蕾蕾」已於2026年1月返還中國，日本國內目前沒有任何動物園展示大熊貓。其他動物的展示狀況（健檢日、整備日等）則可以看官網「本日的動物」頁面確認。"
    }
  },
  {
    "@type": "Question",
    "name": "帶小朋友需要注意什麼？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "園內3處可以租借嬰兒車、園內有多個育兒室＆餵奶處。夏天特別要注意防曬＆水分補給，西園有兒童動物園，可以近距離看家畜等小動物。"
    }
  },
  {
    "@type": "Question",
    "name": "雨天可以去嗎？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "可以，西園的兩棲爬蟲類館、小獸館是室內，可以避雨。動物在雨天反而較活躍，人潮也少，是拍照的好時機📸"
    }
  }
],
};

export default function UenoZooPage() {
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
          <span className="text-sm font-semibold text-stone-700 truncate">動物園推薦</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-green-100 text-green-700 border border-green-300 text-xs font-semibold px-3 py-1 rounded-full">🐼 動物園</span>
          <span className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">📍 東京・上野</span>
          <span className="bg-pink-50 text-pink-600 border border-pink-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際造訪</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          上野動物園門票¥600｜<br />值得去嗎？要逛多久🐘
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3"><strong>上野動物園值得去嗎？</strong>大熊貓已經回中國了，但門票只要<strong>¥600</strong>、離上野站走5分，帶小孩來很划算👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🎫 門票</span>
              <span className="text-right">大人¥600／中學生¥200／小學生以下免費</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🕘 時間</span>
              <span className="text-right">9:30〜17:00（最後入園16:00）</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚫 休園</span>
              <span className="text-right">週一（遇假日改隔天）</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🎍 年末年始</span>
              <span className="text-right">12/29〜1/1休園，1/2起開</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">⏱️ 逛多久</span>
              <span className="text-right">2〜3小時</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚃 東京站</span>
              <span className="text-right">約7分・¥200</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚃 新宿</span>
              <span className="text-right">約25分・¥260</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚇 淺草</span>
              <span className="text-right">約5分・¥180</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 2026年12月官網資訊。交通時間是搭車到上野站，再走5分到動物園。</p>
        </section>

        {/* Intro */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">來東京旅遊，一定要去一次動物園！</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            <strong>上野動物園</strong>是日本最古老的動物園，創立於1882年（明治15年），至今已有超過140年的歷史🏛️ 位於上野公園內，從上野車站走路只要5分鐘。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            園內有<strong>亞洲象</strong>、蘇門答臘虎、大猩猩、小熊貓等豐富的動物展示。門票只要<strong>¥600</strong>，小學生以下免費，CP值超高✨ 不論是親子旅行、情侶約會還是朋友出遊都非常適合。長年的招牌大熊貓已於<strong>2026年1月返還中國</strong>，這點出發前先知道比較不會失望。
          </p>
        </section>

        <PrepBannerCompact />

        {/* Spot */}
        <h2 className="text-lg font-black text-stone-800 mb-4 piyo-h piyo-jump">東京動物園推薦・推介（持續更新中）</h2>

        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            {zooPhotos.map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image
                  src={src}
                  alt="上野動物園 - 東京景點推薦"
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
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-black shrink-0">★</div>
              <div>
                <h3 className="text-base font-black text-stone-800">上野動物園</h3>
                <span className="text-xs text-stone-400">Ueno Zoological Gardens</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              日本歷史最悠久的動物園，園區分為<strong>東園</strong>和<strong>西園</strong>，中間走橋相連（園內接駁車從12/20起暫停）。東園有大猩猩、老虎等人氣動物；西園有長頸鹿、河馬、犀牛、狐猴和兒童動物園。整個園區走一圈約需2〜3小時，規模適中不會太累。
            </p>

            <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-green-700 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                門票只要<strong>¥600</strong>，小學生以下<strong>免費</strong>，CP值爆表💰 動物種類多、園區規模適中，慢慢逛也不會太累。園內也有餐廳和紀念品商店，逛完還可以順遊上野公園、阿美橫丁，一整天的行程安排很充實！
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["💰 門票¥600", "👶 親子推薦", "🚶 上野站徒步5分", "🆓 小學以下免費", "🐘 亞洲象"].map((t) => (
                <span key={t} className="text-xs bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            {/* 推薦看點 */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-amber-700 mb-2">🦁 必看動物</p>
              <ul className="text-xs text-stone-600 space-y-1">
                <li>・亞洲象 — 園內最大的動物，氣勢十足🐘</li>
                <li>・小熊貓（レッサーパンダ）— 萌度爆表，超療癒</li>
                <li>・蘇門答臘虎 — 稀有品種，近距離觀察很震撼🐯</li>
                <li>・大猩猩 — 東園的人氣動物，表情超有戲🦍</li>
              </ul>
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">東京都台東區上野公園9-83</p>
              <MapButton q="上野動物園" />
              <p className="text-xs text-stone-600 ib ib-train">JR・東京メトロ「上野」駅 徒歩約5分</p>
              <p className="text-xs text-stone-600 ib ib-clock">9:30〜17:00（最後入園16:00）・週一休園（遇國定假日改隔天）・12/29〜1/1休園</p>
              <p className="text-xs text-stone-600 ib ib-yen">大人 ¥600／中學生 ¥200／小學以下 免費／65歲以上 ¥300</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600">3/20開園紀念日、5/4綠之日、10/1都民之日可免費入園！建議先查官網確認</p>
            </div>

            <a
              href="https://www.tokyo-zoo.net/ueno/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
            >
              🔗 官方網站
            </a>
          </div>
        </section>

        {/* 歷史 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">上野動物園的歷史</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            上野動物園（正式名稱：<strong>東京都恩賜上野動物園</strong>）於<strong>1882年3月20日</strong>開園，是<strong>日本最古老的動物園</strong>🐘 佔地約14.3公頃，飼育約<strong>250種、3,000隻</strong>動物，是日本最具代表性的動物園之一。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            園區分為<strong>東園＆西園</strong>，兩園之間有<strong>「東園～西園架空索道（東京都営）」</strong>連結（目前運休中）。1972年中日建交紀念，中國贈送第一對大熊貓「康康＆蘭蘭」，從此上野動物園＝大熊貓的印象深植人心🐼 不過2021年出生的雙胞胎<strong>曉曉＆蕾蕾</strong>已在2026年1月返還中國，這段超過50年的緣分暫時告一段落。
          </p>
        </section>

        {/* 熊貓觀覽情報 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">大熊貓現在還看得到嗎？</h2>
          <div className="space-y-3">
            <div className="flex gap-3">
              <span className="text-orange-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">上野動物園目前沒有大熊貓</p>
                <p className="text-xs text-stone-500 leading-relaxed">「リーリー・シンシン」已於2024年9月返還中國，雙胞胎「曉曉・蕾蕾」也在2026年1月下旬返還，最後公開日是1月25日。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-orange-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">日本國內目前也沒有其他地方看得到</p>
                <p className="text-xs text-stone-500 leading-relaxed">和歌山白浜Adventure World的4隻也在2025年6月返還，所以現在全日本都沒有可以看大熊貓的動物園。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-orange-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">還是很值得去，只是別為了熊貓來</p>
                <p className="text-xs text-stone-500 leading-relaxed">門票¥600、動物種類豐富、離上野站只要5分鐘，以東京的景點來說CP值仍然很高。今後是否再引進大熊貓請以官網公告為準。</p>
              </div>
            </div>
          </div>
        </section>

        {/* 順路推薦 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-jump">順路推薦：上野動物園附近景點</h2>
          <div className="space-y-3">
            <div className="flex gap-3">
              <span className="text-orange-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">上野公園（動物園就在公園內）</p>
                <p className="text-xs text-stone-500 leading-relaxed">春天賞櫻聖地、有東京國立博物館、國立西洋美術館等文化設施。散步很療癒。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-orange-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">阿美橫丁（徒歩約5分）</p>
                <p className="text-xs text-stone-500 leading-relaxed">上野代表的商店街，海鮮丼、章魚燒、伴手禮（手信）應有盡有。逛完動物園過來吃午餐超順路。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-orange-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">東京國立博物館（徒歩約5分）</p>
                <p className="text-xs text-stone-500 leading-relaxed">日本最古老＆規模最大的博物館，收藏11萬件文物包含國寶級展品。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-orange-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">淺草（電車約5分・¥180）</p>
                <p className="text-xs text-stone-500 leading-relaxed">從上野搭銀座線只要幾站就到淺草寺・仲見世通，行程串連很順。</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-hatena">常見問題 FAQ</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 東京動物園推薦哪一間？上野動物園值得去嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                東京市區交通最方便、門票最便宜的是<strong>上野動物園</strong>（大人¥600、小學生以下免費），從上野站走5分就到，逛2〜3小時剛好。想看更大範圍的放養型展示可以考慮多摩動物公園，但離市區約1小時。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 需要多久才能逛完？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                想看重點動物約<strong>2〜3小時</strong>，慢慢逛全區約<strong>半天（4〜5小時）</strong>。有小朋友的話建議預留半天以上。園區廣，記得穿好走的鞋。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 門票能現場買嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                可以，但假日與櫻花季會排隊。<strong>先在官網買電子票</strong>可以省去排隊時間。門票大人¥600，中學生¥200，65歲以上¥300，小學生以下免費——超佛心！
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 現在還看得到大熊貓嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                看不到了。雙胞胎「曉曉・蕾蕾」已於<strong>2026年1月</strong>返還中國，日本國內目前沒有任何動物園展示大熊貓。其他動物的展示狀況（健檢日、整備日等）則可以看官網「本日的動物」頁面確認。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 帶小朋友需要注意什麼？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                園內3處可以租借嬰兒車、園內有多個育兒室＆餵奶處。夏天特別要注意<strong>防曬＆水分補給</strong>，西園有兒童動物園，可以近距離看家畜等小動物。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 雨天可以去嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                可以，西園的<strong>兩棲爬蟲類館、小獸館</strong>是室內，可以避雨。動物在雨天反而較活躍，人潮也少，是拍照的好時機📸
              </p>
            </div>
          </div>
        </section>

        {/* 旅遊小建議 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">逛動物園小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ 建議<strong>平日上午</strong>前往，假日的人氣動物區會很擠</li>
            <li>✅ 園區走一圈約需2〜3小時，穿舒適的鞋子👟</li>
            <li>✅ 園內有餐廳，也可以自帶便當在休息區用餐</li>
            <li>✅ 逛完可以順遊<strong>上野公園</strong>和<strong>阿美橫丁</strong>購物</li>
            <li>✅ 週一休園（遇國定假日改隔天休），年末年始12/29〜1/1也休</li>
          </ul>
        </section>

        {/* ぽやぴよ */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            門票超便宜、動物種類豐富、交通又方便——上野動物園是東京最值得去的景點之一✨<br />
            不論大人還是小孩，都能在這裡度過開心的一天！
          </p>
          <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-0.5">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「門票只要¥600就能看一整天，是東京最佛心的景點之一🐘」</p>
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

        <RelatedArticles slug="ueno-zoo" exclude={["/museum", "/ramen", "/spot"]} />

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
