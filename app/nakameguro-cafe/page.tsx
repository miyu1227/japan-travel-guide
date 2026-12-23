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
const PAGE_URL = "https://www.japantrippicks.com/nakameguro-cafe";
const OG_IMAGE = "/nakameguro-cafe/starbucks-1.jpg";

export const metadata: Metadata = {
  title: "中目黑咖啡廳4選｜星巴克臻選營業時間・要預約嗎✅實訪",
  description:
    "中目黑咖啡廳4間：星巴克臻選東京烘焙工坊（平常不用預約）、拉花冠軍STREAMER、開到23點的GOOD SOUND COFFEE、有插座的OPEN。附營業時間、年末年始與價位。",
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
    title: "中目黑咖啡廳4選｜星巴克臻選營業時間・要預約嗎✅實訪",
    description: "中目黑星巴克臻選要預約嗎？☕ 4間咖啡廳的營業時間與價位",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "中目黑咖啡廳推薦・星巴克臻選東京烘焙工坊" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "中目黑咖啡廳4選｜星巴克臻選營業時間・要預約嗎✅實訪",
    description: "中目黑星巴克臻選要預約嗎？☕ 4間咖啡廳的營業時間與價位",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "中目黑咖啡廳4選｜星巴克臻選營業時間・要預約嗎✅實訪",
  description: "中目黑咖啡廳4間：星巴克臻選東京烘焙工坊（平常不用預約）、拉花冠軍STREAMER、開到23點的GOOD SOUND COFFEE、有插座的OPEN。附營業時間、年末年始與價位。",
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
    { "@type": "ListItem", position: 2, name: "中目黑咖啡廳推薦4選", item: PAGE_URL },
  ],
};

const photos = [
  "/nakameguro-cafe/starbucks-1.jpg",
  "/nakameguro-cafe/starbucks-2.jpg",
  "/nakameguro-cafe/starbucks-3.jpg",
  "/nakameguro-cafe/starbucks-4.jpg",
];

// 2回目の実訪（2026-09）で撮った写真
const starbucksVisit2Photos = [
  { src: "/nakameguro-cafe/starbucks-5.jpg", alt: "星巴克臻選東京烘焙工坊的拿鐵與Princi卡士達可頌" },
  { src: "/nakameguro-cafe/starbucks-6.jpg", alt: "星巴克臻選東京烘焙工坊・三種咖啡豆的品飲比較" },
  { src: "/nakameguro-cafe/starbucks-7.jpg", alt: "星巴克臻選東京烘焙工坊的焦糖脆殼咖啡與生火腿起司麵包" },
];

const streamerPhotos = [
  "/nakameguro-cafe/streamer-1.jpg",
  "/nakameguro-cafe/streamer-2.jpg",
  "/nakameguro-cafe/streamer-3.jpg",
];

const openPhotos = [
  { src: "/nakameguro-cafe/open-1.jpg", alt: "OPEN NAKAMEGURO 的半戶外露台，屋簷下擺著長椅與摺疊桌，窗上寫著 The Story Starts with Coffee" },
  { src: "/nakameguro-cafe/open-2.jpg", alt: "OPEN NAKAMEGURO 的店內，裸露天花板、軌道燈與木頭桌椅，像藝廊一樣的空間" },
  { src: "/nakameguro-cafe/open-3.jpg", alt: "OPEN NAKAMEGURO 的巧克力餅乾與冰咖啡，牆上就有插座" },
];

const goodsoundPhotos = [
  { src: "/nakameguro-cafe/goodsound-5.jpg", alt: "GOOD SOUND COFFEE 中目黑店的粉紅色迷你甜甜圈、瑪德蓮與冰飲" },
  { src: "/nakameguro-cafe/goodsound-2.jpg", alt: "GOOD SOUND COFFEE 中目黑店的甜甜圈展示櫃，五顏六色的甜甜圈掛成一整面" },
  { src: "/nakameguro-cafe/goodsound-1.jpg", alt: "GOOD SOUND COFFEE 中目黑店的入口，黃色招牌與木門上的音符咖啡杯標誌" },
  { src: "/nakameguro-cafe/goodsound-3.jpg", alt: "GOOD SOUND COFFEE 中目黑店的黃色義式咖啡機、天花板的方塊喇叭與茶飲菜單" },
  { src: "/nakameguro-cafe/goodsound-4.jpg", alt: "GOOD SOUND COFFEE 中目黑店的窗邊座位與大型觀葉植物" },
];

const relatedLinks = [
  { href: "/shimokitazawa-cafe", label: "☕ 下北澤美食・咖啡廳推薦4選｜甜點、派、純素烘焙", desc: "純素烘焙・起司蛋糕・自家焙煎・BONUS TRACK" },
  { href: "/cafe", label: "☕ 自由之丘咖啡推薦｜東京必去咖啡散步地區", desc: "貝果・義式冰淇淋・起司披薩" },
  { href: "/koyo", label: "🍁 東京紅葉2026｜神宮外苑銀杏並木時期與交通", desc: "金黃銀杏大道・東京秋天必去景點" },
];

const faqItems = [
  { q: "GOOD SOUND COFFEE 是什麼樣的店？", a: "中目黑站徒步約3分、過了目黑川的音樂咖啡廳。店內裝了30個以上的喇叭（天花板吊著訂製的方塊喇叭，連吧台桌面都是喇叭），播放專門製作的音樂，坐在不同位子聽到的聲音不一樣。有彩色甜甜圈、瑪德蓮、馬芬和沙拉。" },
  { q: "GOOD SOUND COFFEE 幾點開？價錢多少？", a: "官方IG寫8:00〜23:00，不定休。店內菜單板上茶飲S ¥480〜L ¥780（國產抹茶無糖拿鐵 M ¥680），沙拉全部¥1,000。" },
  { q: "星巴克臻選需要預約嗎？", a: "平常可以直接進去，但3月下旬〜4月上旬的櫻花季會採預約制入場，那段期間出發前一定要先查官網。" },
  { q: "從中目黑站要走多久？", a: "都是從東急東橫線・東京メトロ日比谷線「中目黑」駅沿著目黑川走：STREAMER約7分、星巴克臻選約14分。沿路都是特色小店，走起來不會無聊。" },
  { q: "幾點去比較不擠？", a: "星巴克臻選這個冬天是8:00〜22:00（2026年12月31日〜2027年1月3日到20:00），其他季節會變動；STREAMER約8:00〜19:00，但官網不公告固定時間，建議看店家IG。兩間都是平日早上或傍晚最鬆，週末的午餐時段人最多。" },
  { q: "一個人大概要花多少？", a: "星巴克臻選飲品¥600〜¥1,500、調酒¥1,200〜；STREAMER飲品約¥600〜¥900、甜點¥400〜¥600。限定周邊商品也很適合當伴手禮。" },
  { q: "星巴克臻選除了咖啡還有什麼可以吃？", a: "1樓的Princi烘焙坊是現場烤的義式麵包與甜點。實訪時點到夾滿卡士達（吉士）醬的可頌，還有生火腿＋莫札瑞拉起司的布里歐麵包，鹹的甜的都有。飲品除了臻選咖啡，也有表面烤成焦糖脆殼的季節限定款，另外還能一次點幾種豆子喝比較。菜單會隨季節更換，以現場為準。" },
  { q: "兩間可以同一天一起去嗎？", a: "可以。兩間都在目黑區青葉台、走路約6分鐘就到，很適合排成一條目黑川散步路線。星巴克臻選慢慢逛要1〜2小時，STREAMER則是坐下來喝一杯的節奏。" },
  { q: "想要安靜工作的話選哪間？", a: "STREAMER COFFEE 中目黑店或 OPEN NAKAMEGURO。STREAMER 店內有免費Wi-Fi、窗邊吧台有插座；OPEN 空間寬敞、座位多，我們坐的靠牆長桌前面就有插座。" },
  { q: "OPEN NAKAMEGURO 是什麼樣的店？", a: "中目黑站東口徒步約5分的咖啡站，地址是目黑區上目黑2-9-17 Nakameguro Crossover 1F。概念是「敞開的地方」，平常賣咖啡，也會當展覽會場、快閃活動和攝影棚使用。營業11:00〜18:00，美式咖啡與冷萃咖啡¥600、拿鐵¥670、抹茶拿鐵¥750。" },
];

export default function NakameguroCafePage() {
  return (
    <div className="min-h-screen bg-amber-50 wagara font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Header */}
      <header className="sticky top-16 z-40 bg-white/90 backdrop-blur-md border-b border-yellow-100 shadow-sm">
        <div className="max-w-2xl xl:max-w-[920px] mx-auto px-4 h-14 flex items-center gap-3">
          <Link href="/" className="text-stone-500 hover:text-stone-800 text-sm">← 返回</Link>
          <span className="text-stone-300">|</span>
          <span className="text-sm font-semibold text-stone-700 truncate">中目黑咖啡廳推薦4選</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-pink-100 text-pink-700 border border-pink-300 text-xs font-semibold px-3 py-1 rounded-full">☕ 咖啡廳（咖啡店）</span>
          <span className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">📍 東京・中目黑</span>
          <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際造訪</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          中目黑咖啡廳推薦4選｜<br />星巴克臻選・STREAMER☕
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3"><strong>中目黑的星巴克臻選</strong>平常<strong>不用預約</strong>，只有櫻花季可能要。從中目黑站沿著目黑川走約14分鐘👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">⭐ 星巴克臻選</span>
              <span className="text-right">8:00〜22:00</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">　12/31〜1/3</span>
              <span className="text-right">8:00〜20:00</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🎵 GOOD SOUND</span>
              <span className="text-right">8:00〜23:00・站3分</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🔌 OPEN</span>
              <span className="text-right">11:00〜18:00・站5分</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🏆 STREAMER</span>
              <span className="text-right">約8:00〜19:00・站7分</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">💴 飲料</span>
              <span className="text-right">約¥480〜¥1,500</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 星巴克為官網公告的這個冬天的時間，其他季節可能更早開、更晚關，出發前請看官網。</p>
        </section>

        {/* Intro */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">中目黑——東京最有氛圍的咖啡散步區</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            <strong>中目黑</strong>是東京最受歡迎的文青散步區之一，沿著<strong>目黑川</strong>延伸的街道充滿質感小店和特色咖啡廳☕ 春天兩岸800棵櫻花盛開的景象更是東京最著名的賞櫻景點之一🌸
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            這次推薦（推介）兩間走路約6分鐘就能串起來的咖啡廳：中目黑的超級地標<strong>「STARBUCKS RESERVE ROASTERY TOKYO」</strong>，以及由<strong>拉花世界冠軍</strong>澤田洋史創立的<strong>「STREAMER COFFEE COMPANY」</strong>。一間看建築、一間喝咖啡，一個下午剛剛好✨
          </p>
          <p className="text-sm text-stone-600 leading-relaxed mt-2">
            另外加上中目黑站東口走5分鐘、像藝廊一樣的咖啡站<strong>「OPEN NAKAMEGURO」</strong>，有插座、座位多，想一個人坐下來休息或滑手機時很好用🔌
          </p>
          <p className="text-sm text-stone-600 leading-relaxed mt-2">
            還有中目黑站走3分鐘、<strong>店裡裝了30個以上喇叭</strong>的音樂咖啡廳<strong>「GOOD SOUND COFFEE」</strong>，早上8點開到晚上11點，晚上想找地方坐也很方便🎵
          </p>
        </section>

        <PrepBannerCompact />

        {/* Quick compare */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">快速比較</h2>
          <div className="space-y-3">
            <div className="flex gap-3">
              <span className="text-pink-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">星巴克臻選烘焙工坊 → 全球6間之一・隈研吾建築</p>
                <p className="text-xs text-stone-500 leading-relaxed">4層樓咖啡主題樂園、目黑川賞櫻特等席，適合慢慢逛1〜2小時</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-pink-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">STREAMER COFFEE → 拉花世界冠軍的濃厚拿鐵</p>
                <p className="text-xs text-stone-500 leading-relaxed">玻璃屋般的明亮空間、有Wi-Fi與插座，適合坐下來喘口氣</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-pink-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">OPEN NAKAMEGURO → 藝廊般的咖啡站</p>
                <p className="text-xs text-stone-500 leading-relaxed">中目黑站東口5分、座位多有插座，11:00〜18:00</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-pink-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">GOOD SOUND COFFEE → 被音樂包圍的甜甜圈咖啡廳</p>
                <p className="text-xs text-stone-500 leading-relaxed">中目黑站3分、8:00〜23:00營業，早餐到宵夜都能來</p>
              </div>
            </div>
          </div>
          <p className="text-xs text-stone-500 leading-relaxed mt-3 pt-3 border-t border-stone-100">
            💡 兩間都在<strong>目黑區青葉台</strong>，沿著目黑川走約6分鐘就能到，很推薦排在同一天。
          </p>
        </section>

        {/* Spot */}
        <h2 className="text-lg font-black text-stone-800 mb-4 piyo-h piyo-jump">中目黑咖啡廳推薦・4選（持續更新中）</h2>

        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            {photos.map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image
                  src={src}
                  alt="STARBUCKS RESERVE ROASTERY TOKYO - 中目黑咖啡廳推薦"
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
              <div className="w-8 h-8 rounded-full bg-pink-500 text-white flex items-center justify-center text-sm font-black shrink-0">1</div>
              <div>
                <h3 className="text-base font-black text-stone-800">STARBUCKS RESERVE® ROASTERY TOKYO</h3>
                <span className="text-xs text-stone-400">星巴克臻選東京烘焙工坊</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              全世界只有6間的<strong>星巴克臻選烘焙工坊</strong>，由日本建築大師<strong>隈研吾</strong>設計，2019年開幕🏛️ 整棟4層樓建築本身就是一件藝術品，被譽為「咖啡與茶的主題樂園」。每一層樓都有不同的主題與體驗，是中目黑最具代表性的地標。
            </p>

            <div className="bg-pink-50 border border-pink-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-pink-600 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                就算不是星巴克迷也會被圈粉！建築本身超有魅力📸 4樓露台可以俯瞰目黑川，<strong>春天賞櫻</strong>絕佳位置🌸 這裡還能買到只有東京店才有的<strong>限定商品</strong>和周邊，是最棒的伴手禮（手信）選擇！每層樓都有獨特體驗，建議慢慢逛約1〜2小時。
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🏛️ 隈研吾設計", "🌸 目黑川賞櫻", "🌍 全球6間之一", "🥐 Princi現烤麵包", "🎁 限定商品", "📸 IG拍照聖地"].map((t) => (
                <span key={t} className="text-xs bg-pink-50 text-pink-700 border border-pink-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            {/* 樓層特色 */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-amber-700 mb-2">🏢 樓層特色</p>
              <ul className="text-xs text-stone-600 space-y-1.5">
                <li><strong>1F 咖啡吧</strong>：臻選咖啡・多種沖煮法・Princi烘焙坊現烤麵包</li>
                <li><strong>2F TEAVANA茶館</strong>：手工磁磚裝飾・季節限定茶飲</li>
                <li><strong>3F ARRIVIAMO酒吧</strong>：濃縮咖啡馬丁尼・俯瞰目黑川</li>
                <li><strong>4F AMU INSPIRATION LOUNGE</strong>：露台座位・最佳賞櫻位置</li>
              </ul>
            </div>

            {/* 2回目の実訪：実際に頼んだもの */}
            <div className="rounded-xl border border-stone-100 overflow-hidden mb-3">
              <div className="photo-strip">
                {starbucksVisit2Photos.map((photo) => (
                  <div key={photo.src} className="relative bg-stone-100" style={photoStyle(photo.src)}>
                    <Image src={photo.src} alt={photo.alt} fill sizes="33vw" className="object-cover" />
                  </div>
                ))}
              </div>
              <div className="px-4 py-3">
                <p className="text-xs font-bold text-stone-500 mb-2">🍽️ 第二次造訪實際點的（2026年9月）</p>
                <ul className="text-xs text-stone-600 space-y-2">
                  <li><strong>拿鐵＋Princi 可頌（牛角包）</strong>：1樓的Princi烘焙坊是現場烤的，可頌撒滿糖粉、裡面夾滿卡士達（吉士）醬，甜度比看起來收斂，配熱拿鐵剛好。連黑陶杯、木托盤、杯墊都是烘焙工坊專屬設計📸</li>
                  <li><strong>三種咖啡豆一次喝比較</strong>：實訪時是RWANDA、TANZANIA MONDUL ESTATE，加上只有東京店才有的<strong>TOKYO ROASTERY BLEND</strong>。三杯都不加糖不加奶換著喝，酸味和厚度的差別馬上就喝得出來。豆單會換，想喝哪一支建議直接問吧台的咖啡師。</li>
                  <li><strong>焦糖脆殼咖啡＋生火腿起司麵包</strong>：飲品表面烤出一層像焦糖布蕾的脆殼，用湯匙先敲破再喝；鹹的那邊是Princi的布里歐麵包夾生火腿、莫札瑞拉起司（芝士）和生菜，一鹹一甜剛好解膩。</li>
                </ul>
                <p className="text-xs text-stone-500 leading-relaxed mt-3 pt-3 border-t border-stone-100">
                  💡 季節限定的飲品與麵包會換季，菜單以現場為準。人多的時候，先確認有沒有位子再點餐比較安心（實訪時是用木托盤端上桌）。
                </p>
              </div>
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">東京都目黑區青葉台2-19-23</p>
              <MapButton name="STARBUCKS RESERVE® ROASTERY TOKYO" address="東京都目黑區青葉台2-19-23" />
              <p className="text-xs text-stone-600 ib ib-train">東急東橫線・東京メトロ日比谷線「中目黑」駅 徒歩約14分（沿目黑川）</p>
              <p className="text-xs text-stone-600 ib ib-clock">8:00〜22:00（2026年冬季）／12/31〜1/3 8:00〜20:00（依季節變動，出發前看官網）</p>
              <p className="text-xs text-stone-600 ib ib-yen">飲品 ¥600〜¥1,500／調酒 ¥1,200〜</p>
              <p className="text-xs text-stone-600">📞 03-6417-0202</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600">櫻花季（3月下旬〜4月上旬）會採預約制入場，出發前請先查官網</p>
            </div>

            <a
              href="https://www.starbucks.co.jp/reserve/roastery/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
            >
              🔗 官方網站
            </a>
          </div>
        </section>

        {/* Spot 2: STREAMER COFFEE COMPANY */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            {streamerPhotos.map((src, i) => (
              <div key={i} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image
                  src={src}
                  alt="STREAMER COFFEE COMPANY NAKAMEGURO - 中目黑咖啡廳推薦"
                  fill
                  sizes="33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-pink-500 text-white flex items-center justify-center text-sm font-black shrink-0">2</div>
              <div>
                <h3 className="text-base font-black text-stone-800">STREAMER COFFEE COMPANY NAKAMEGURO</h3>
                <span className="text-xs text-stone-400">ストリーマー コーヒーカンパニー 中目黑店</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              創辦人<strong>澤田洋史</strong>在2008年的拉花世界大賽（西雅圖）以<strong>亞洲人首位</strong>的身分奪冠🏆 這裡就是他一手打造的咖啡品牌，中目黑店在2016年開幕。整面落地玻璃圍出明亮的空間，門口一塊「TAKEOUT, ALL DAY. GRAB &amp; GO!」的立牌，是那種可以隨性走進去的日常咖啡店☕
            </p>

            <div className="bg-pink-50 border border-pink-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-pink-600 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                逛完星巴克臻選之後，走6分鐘就能換一種完全不同的咖啡體驗。招牌的<strong>STREAMER LATTE</strong>用偏濃的濃縮咖啡，配上冠軍等級的拉花，喝起來紮實不甜膩。櫃檯上還有現做的<strong>肉桂捲、蘋果派、焦糖核桃甜甜圈</strong>🍩 店內有<strong>免費Wi-Fi和插座</strong>，走累了想坐下來整理照片、規劃下一站，這裡比人潮洶湧的臻選店輕鬆得多。
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🏆 拉花世界冠軍", "☕ STREAMER LATTE", "🍩 現做甜點", "🔌 Wi-Fi・插座", "🥤 全時段外帶"].map((t) => (
                <span key={t} className="text-xs bg-pink-50 text-pink-700 border border-pink-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            {/* 人氣品項 */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-amber-700 mb-2">🍰 實訪時看到的甜點（價格供參考）</p>
              <ul className="text-xs text-stone-600 space-y-1.5">
                <li><strong>BIG CINNAMON ROLL / MOCHA ROLL</strong>：各 ¥600・份量很大，兩個人分剛好</li>
                <li><strong>APPLE PIE</strong>：¥600・現場加熱，配黑咖啡很搭</li>
                <li><strong>CARAMEL WALNUT DOUGHNUT</strong>：¥550・焦糖核桃，甜度偏高</li>
                <li><strong>CHOCO CHIP COOKIE</strong>：¥400・大塊巧克力，外帶方便</li>
              </ul>
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">東京都目黑區青葉台2-16-6</p>
              <MapButton name="STREAMER COFFEE COMPANY NAKAMEGURO" address="東京都目黑區青葉台2-16-6" />
              <p className="text-xs text-stone-600 ib ib-train">東急東橫線・東京メトロ日比谷線「中目黑」駅 徒步約7分（沿目黑川）</p>
              <p className="text-xs text-stone-600 ib ib-clock">約 8:00〜19:00（各家資訊略有出入，請以官方IG公告為準）</p>
              <p className="text-xs text-stone-600 ib ib-yen">飲品約 ¥600〜¥900／甜點 ¥400〜¥600</p>
              <p className="text-xs text-stone-600">📞 03-6427-8302</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600">官網不公告固定營業時間，出發前請先看店家IG的最新公告</p>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <a
                href="https://www.instagram.com/streamer_nakameguro/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
              >
                📷 中目黑店 Instagram
              </a>
              <a
                href="https://streamer.coffee/stores/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
              >
                🔗 官方網站（分店一覽）
              </a>
            </div>
          </div>
        </section>

        {/* OPEN NAKAMEGURO */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            {openPhotos.map((photo) => (
              <div key={photo.src} className="relative bg-stone-100" style={photoStyle(photo.src)}>
                <Image src={photo.src} alt={photo.alt} fill sizes="33vw" className="object-cover" />
              </div>
            ))}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-pink-500 text-white flex items-center justify-center text-sm font-black shrink-0">3</div>
              <div>
                <h3 className="text-base font-black text-stone-800">OPEN NAKAMEGURO</h3>
                <span className="text-xs text-stone-400">オープン中目黒・咖啡站＆展演空間</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              店名就叫「OPEN」——概念是<strong>對中目黑這條街、也對想發表作品的人「敞開」的地方</strong>。平常是咖啡站，也會當作展覽會場、快閃活動和攝影棚使用。店內是挑高的<strong>裸露天花板</strong>、灰白色的牆面和一排軌道燈，還裝了投影機，比起咖啡廳更像一間<strong>藝廊</strong>🎨
            </p>
            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              座位很多，木頭桌配上不同款式的椅子，空間寬敞不擁擠。玻璃窗外是有屋頂的<strong>半戶外露台（騎樓）</strong>，擺著長椅和摺疊桌，看得到外面的行道樹。
            </p>

            <div className="bg-pink-50 border border-pink-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-pink-600 mb-1">✨ 實際點的（實訪）</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                點了<strong>冰咖啡</strong>和一片<strong>巧克力餅乾</strong>🍪 餅乾很大一片、裡面的巧克力塊切得很粗；冰咖啡放在印著紅色 OPEN 字樣的杯墊上。我們坐的是靠牆的長桌，<strong>座位正前方的牆上就有插座</strong>，邊喝邊幫手機充電剛好。
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-amber-700 mb-2">☕ 官方菜單（含稅）</p>
              <ul className="text-xs text-stone-600 space-y-1">
                <li>・<strong>冷萃咖啡（Cold Brew）</strong>¥600／<strong>美式咖啡</strong>（冰・熱）¥600</li>
                <li>・<strong>拿鐵</strong>・卡布奇諾 ¥670／焦糖拿鐵・摩卡 ¥700</li>
                <li>・燕麥奶拿鐵・豆漿拿鐵 ¥720</li>
                <li>・<strong>抹茶拿鐵</strong> ¥750／印度奶茶拿鐵（Chai Latte）¥670</li>
                <li>・自家製檸檬汁・自家製薑汁汽水 ¥670</li>
              </ul>
              <p className="text-[11px] text-stone-500 leading-relaxed mt-2 pt-2 border-t border-amber-200">
                ※ 餅乾和開放式三明治等餐點，價格請看現場。季節限定飲品會更換。
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🎨 藝廊般的空間", "🔌 有插座", "🌿 半戶外露台", "🍪 大片巧克力餅乾", "💻 適合一個人坐"].map((t) => (
                <span key={t} className="text-xs bg-pink-50 text-pink-700 border border-pink-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">東京都目黑區上目黑2-9-17 Nakameguro Crossover 1F</p>
              <p className="text-xs text-stone-600 ib ib-train">「中目黑」駅 東口 徒步約5分</p>
              <p className="text-xs text-stone-600 ib ib-clock">11:00〜18:00（官網）</p>
              <p className="text-xs text-stone-600 ib ib-yen">飲品 ¥600〜¥750</p>
              <p className="text-xs text-stone-600">🔌 有插座（實際看到）</p>
              <p className="text-xs text-stone-600">⏱️ 建議預留約30分〜1小時</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600"><strong>11點才開門、18點就關</strong>，比另外兩間短很多。有時會因為展覽或活動調整營業，出發前看一下官方IG比較保險</p>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <a
                href="https://open-nakameguro.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
              >
                🔗 官方網站
              </a>
              <a
                href="https://www.instagram.com/open_nakameguro/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
              >
                📷 官方 Instagram
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=OPEN+NAKAMEGURO"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
              >
                🗺️ Google 地圖
              </a>
            </div>
          </div>
        </section>


        {/* GOOD SOUND COFFEE */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          {/* 5枚を1列に並べると小さくなるので、3枚＋2枚の2段に分ける */}
          <div className="flex flex-col gap-[2px]">
            {[goodsoundPhotos.slice(0, 3), goodsoundPhotos.slice(3)].map((row, r) => (
              <div key={r} className="photo-strip">
                {row.map((photo) => (
                  <div key={photo.src} className="relative bg-stone-100" style={photoStyle(photo.src)}>
                    <Image src={photo.src} alt={photo.alt} fill sizes={row.length === 2 ? "50vw" : "33vw"} className="object-cover" />
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-pink-500 text-white flex items-center justify-center text-sm font-black shrink-0">4</div>
              <div>
                <h3 className="text-base font-black text-stone-800">GOOD SOUND COFFEE 中目黑店</h3>
                <span className="text-xs text-stone-400">グッドサウンドコーヒー 中目黒店・音樂咖啡廳</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              店名就是「好聲音的咖啡」🎵 黃色招牌和木門上，是<strong>音符和咖啡杯合在一起</strong>的標誌。店內的音響是和日本唱片公司 avex 的音響團隊一起做的：天花板吊著十幾個<strong>訂製的方塊喇叭</strong>，牆裡和窗邊也有，<strong>全店加起來30個以上</strong>，連吧台桌面本身都是會震動的喇叭。
            </p>
            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              播的音樂是專門為這間店做的——鋼琴、鼓、鳥叫聲、流水聲分別從不同的喇叭出來，<strong>坐在不同位子聽到的聲音都不一樣</strong>。店內挑高到2樓，木頭牆面配上大株的觀葉植物，窗邊座位看得到中目黑的街道。
            </p>
            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              點餐櫃檯前有一整面<strong>掛滿甜甜圈的玻璃櫃</strong>，紫色、黃色、粉紅色撒著彩色糖粒，光看就很開心🍩 另外還有瑪德蓮、馬芬，和沙拉（全部¥1,000）。
            </p>

            <div className="bg-pink-50 border border-pink-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-pink-600 mb-1">✨ 實際點的（實訪）</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                點了<strong>粉紅色糖霜的迷你甜甜圈</strong>和一顆<strong>瑪德蓮</strong>，配一杯綿密的冰飲，插著店裡代表色的<strong>黃色吸管</strong>。甜甜圈小小一個、撒滿白色糖粒，配飲料剛好不會太膩。坐在窗邊的位子，頭上就有喇叭在放音樂。
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-amber-700 mb-2">🍵 茶飲菜單（店內菜單板・含稅）</p>
              <ul className="text-xs text-stone-600 space-y-1">
                <li>・伯爵茶・大吉嶺・有機錫蘭・南非國寶茶・洋甘菊・靜岡綠茶：S ¥480／M ¥530／L ¥580（冰・熱）</li>
                <li>・<strong>國產抹茶無糖拿鐵</strong>：S ¥580／M ¥680／L ¥780</li>
                <li>・印度奶茶（Chai）・焙茶牛奶・皇家奶茶：S ¥530／M ¥620／L ¥700</li>
                <li>・沙拉：全部 ¥1,000</li>
              </ul>
              <p className="text-[11px] text-stone-500 leading-relaxed mt-2 pt-2 border-t border-amber-200">
                ※ 2026年造訪時店內菜單板的價格。咖啡與甜甜圈的價格請看現場，季節限定飲品會更換。
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🎵 30個以上喇叭", "🍩 彩色甜甜圈", "🌙 開到晚上11點", "🚃 中目黑站3分", "🪴 窗邊座位"].map((t) => (
                <span key={t} className="text-xs bg-pink-50 text-pink-700 border border-pink-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">東京都目黑區上目黑1-6-5 森ビル</p>
              <p className="text-xs text-stone-600 ib ib-train">東急東橫線・東京メトロ日比谷線「中目黑」駅 徒步約3分（過目黑川）</p>
              <p className="text-xs text-stone-600 ib ib-clock">8:00〜23:00（官方IG）／不定休</p>
              <p className="text-xs text-stone-600 ib ib-yen">茶飲 ¥480〜¥780、沙拉 ¥1,000</p>
              <p className="text-xs text-stone-600">⏱️ 建議預留約30分〜1小時</p>
              <p className="text-xs text-stone-600">📞 03-6303-0869</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600">這4間裡<strong>唯一開到晚上11點</strong>的店。晚餐後想找個地方坐、或是星巴克臻選太擠的時候，可以改來這裡</p>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <a
                href="https://www.instagram.com/goodsoundcoffee_nakameguro/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
              >
                📷 GOOD SOUND COFFEE 中目黑店 官方 Instagram
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=GOOD+SOUND+COFFEE+%E4%B8%AD%E7%9B%AE%E9%BB%92"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
              >
                🗺️ Google 地圖
              </a>
            </div>
          </div>
        </section>

        {/* 旅遊小建議 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">中目黑咖啡散步小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ 從中目黑站沿著<strong>目黑川</strong>散步，先到STREAMER（約7分）再往星巴克臻選（約14分），路線最順</li>
            <li>✅ 平日早上或傍晚比較不擠，週末午餐時段人最多</li>
            <li>✅ 星巴克臻選<strong>3月下旬〜4月上旬櫻花季</strong>會採預約制，強烈建議提前預約</li>
            <li>✅ 限定周邊商品適合當伴手禮，送給星巴克迷的朋友很適合🎁</li>
            <li>✅ STREAMER的甜點份量偏大，兩個人分著吃比較剛好</li>
            <li>✅ 想找有插座、能坐久一點的地方，可以去<strong>OPEN NAKAMEGURO</strong>（11:00〜18:00）🔌</li>
            <li>✅ 晚上想喝一杯或吃甜點，<strong>GOOD SOUND COFFEE 開到23:00</strong>🎵</li>
            <li>✅ 附近的中目黑・代官山區域也很好逛，可安排半日行程</li>
          </ul>
        </section>

        {/* ぽやぴよ */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            星巴克臻選光是建築本身就值得專程造訪，裡面的咖啡體驗更是超乎想像✨<br />
            再走6分鐘到STREAMER喝一杯冠軍拿鐵，累了就到OPEN找個位子坐下來，晚上還有GOOD SOUND☕
          </p>
          <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-0.5">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「一間看建築、一間喝咖啡，中目黑這兩間走路6分鐘就到，同一天排剛剛好☕」</p>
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

        <RelatedArticles slug="nakameguro-cafe" exclude={["/cafe", "/koyo", "/shimokitazawa-cafe"]} />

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
