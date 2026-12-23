import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PrepBanner from "../components/PrepBanner";
import AuthorCard from "../components/AuthorCard";
import PrepBannerCompact from "../components/PrepBannerCompact";
import RelatedArticles from "../components/RelatedArticles";
import MapButton from "../components/MapButton";
import MapListCard from "../components/MapListCard";
import { photoStyle } from "@/lib/photoDims";

const PAGE_URL = "https://www.japantrippicks.com/ikejiri-gourmet";
const OG_IMAGE = "/ikejiri-gourmet/nichinichi-1.jpg";

export const metadata: Metadata = {
  title: "池尻大橋美食｜日日烏龍麵¥690起・雞肉天婦羅✅實吃",
  description:
    "澀谷搭1站3分的池尻大橋美食：日日烏龍麵（日日うどん），招牌雞肉天婦羅烏龍麵¥900、基本款¥690起。東口走2分、週二公休、晚上只到20:00，可刷卡・支付寶・微信支付。",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      "zh-Hant": PAGE_URL,
      "zh-TW": PAGE_URL,
      "zh-HK": PAGE_URL,
      "zh-MO": PAGE_URL,
      "x-default": PAGE_URL,
    },
  },
  openGraph: {
    title: "池尻大橋美食｜日日烏龍麵¥690起・雞肉天婦羅✅實吃",
    description: "澀谷搭1站・東口走2分。烏龍麵¥690起，可用支付寶・微信支付🍜",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 1600, alt: "日日烏龍麵 池尻大橋 炸舞菇明太子奶油拌烏龍麵" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "池尻大橋美食｜日日烏龍麵¥690起・雞肉天婦羅✅實吃",
    description: "澀谷搭1站・東口走2分。烏龍麵¥690起，可用支付寶・微信支付🍜",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "池尻大橋美食｜日日烏龍麵¥690起・雞肉天婦羅✅實吃",
  description: "澀谷搭1站3分的池尻大橋美食：日日烏龍麵（日日うどん），招牌雞肉天婦羅烏龍麵¥900、基本款¥690起。東口走2分、週二公休、晚上只到20:00，可刷卡・支付寶・微信支付。",
  url: PAGE_URL,
  inLanguage: ["zh-TW", "zh-HK"],
  author: { "@type": "Person", name: "ぽやぴよ", url: "https://www.japantrippicks.com/about" },
  publisher: { "@type": "Organization", name: "Japan Trip Picks", url: "https://www.japantrippicks.com" },
  datePublished: "2026-12-02T00:00:00+09:00",
  dateModified: "2026-12-23T00:00:00+09:00",
  image: `https://www.japantrippicks.com${OG_IMAGE}`,
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首頁", item: "https://www.japantrippicks.com" },
    { "@type": "ListItem", position: 2, name: "東京美食推薦", item: "https://www.japantrippicks.com/tokyo-gourmet" },
    { "@type": "ListItem", position: 3, name: "日日烏龍麵 池尻大橋", item: PAGE_URL },
  ],
};

const faqs = [
  {
    q: "日日烏龍麵是什麼？怎麼唸？",
    a: "東京池尻大橋的烏龍麵店，日文店名「日日うどん」，讀音にちにちうどん（Nichinichi Udon／Nichi Nichi Udon），正式名稱是「日日うどん 池尻大橋本店」，2025年4月19日開幕。主打國產小麥100%的粗長Q彈麵條，和每天早上在店裡熬的無添加飛魚高湯（あご出汁）。",
  },
  {
    q: "日日烏龍麵必點什麼？",
    a: "店家標示人氣No.1的是雞肉天婦羅烏龍麵（とり天うどん）¥900，用國產品牌雞的雞胸肉炸成。最便宜的飛魚高湯熱烏龍麵（あご出汁温かけ）¥690，天婦羅可以單點加，例如雞肉天婦羅2塊¥250、茼蒿炸什錦¥250。",
  },
  {
    q: "日日烏龍麵的價錢多少？",
    a: "烏龍麵¥690〜¥1,200（含稅），大碗加¥300。網路上的預算標示是午餐約¥1,000〜¥1,500、晚餐約¥2,000〜¥2,500，沒有收小菜費（お通し）。",
  },
  {
    q: "日日烏龍麵怎麼點餐？",
    a: "食記提到是先在入口的收銀台點餐付款，再到座位等。天かす（炸麵衣碎）在入口可以自己拿。",
  },
  {
    q: "可以刷卡嗎？可以用支付寶嗎？",
    a: "可以。信用卡（VISA・Master・JCB・AMEX・Diners）、Suica等交通IC卡、PayPay，還有支付寶（Alipay）和微信支付（WeChat Pay）都能用。",
  },
  {
    q: "有中文菜單嗎？",
    a: "目前沒看到中文菜單的資訊，但有英文菜單（官方Instagram的精選動態也有「English menu」）。看不懂的話，用Google翻譯的相機功能拍菜單最快。",
  },
  {
    q: "幾點去比較不用排隊？",
    a: "食記提到週六中午會排隊。店家資料寫的尖峰是晚上19點前，想避開人潮可以選平日中午，或是剛開店的11:30。週二公休（遇到國定假日也休）。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const relatedLinks = [
  { href: "/ikejiri-cafe", label: "🍓 池尻大橋咖啡廳｜UN LIVRE法式甜點", desc: "同一站的甜點名店，吃完烏龍麵接著喝咖啡" },
  { href: "/shibuya-gohan", label: "🍽️ 澀谷一個人的一餐", desc: "從池尻大橋搭田園都市線1站就到澀谷" },
  { href: "/sangenjaya-gourmet", label: "🥟 萬豚記 三軒茶屋", desc: "同一條田園都市線再往郊外1站" },
];

const photos = [
  { src: "/ikejiri-gourmet/nichinichi-1.jpg", alt: "日日烏龍麵的炸舞菇明太子奶油拌烏龍麵，粗烏龍麵上放著炸舞菇、明太子、海苔絲與芝麻，後面是牛肉烏龍麵和茼蒿炸什錦" },
  { src: "/ikejiri-gourmet/nichinichi-2.jpg", alt: "日日烏龍麵的天婦羅，左邊是綠色的茼蒿炸什錦，右邊是兩塊雞肉天婦羅" },
  { src: "/ikejiri-gourmet/nichinichi-3.jpg", alt: "日日烏龍麵秋季新菜單海報，鴨肉末九條蔥勾芡烏龍麵1200日圓、炸舞菇明太子奶油拌烏龍麵900日圓" },
  { src: "/ikejiri-gourmet/nichinichi-4.jpg", alt: "日日烏龍麵門口的黑板，寫著營業時間11:30〜15:00、17:30〜20:00、秋季菜單和外帶・Uber" },
];

export default function IkejiriGourmetPage() {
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
          <span className="text-sm font-semibold text-stone-700 truncate">池尻大橋美食｜日日烏龍麵</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-red-100 text-red-700 border border-red-300 text-xs font-semibold px-3 py-1 rounded-full">🍜 烏龍麵</span>
          <span className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">📍 東京・池尻大橋</span>
          <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際品嚐</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          池尻大橋美食推薦｜<br />日日烏龍麵¥690起🍜
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3"><strong>池尻大橋</strong>就在澀谷隔壁1站，想安靜吃一碗烏龍麵就來這間👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍗 人氣No.1</span>
              <span className="text-right">雞肉天婦羅烏龍麵¥900</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍜 最便宜</span>
              <span className="text-right">飛魚高湯烏龍麵¥690</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🕚 時間</span>
              <span className="text-right">11:30〜15:00／17:30〜20:00</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">📅 公休</span>
              <span className="text-right">週二（遇假日也休）</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚃 從澀谷</span>
              <span className="text-right">東急田園都市線 1站3分・¥140</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">💳 付款</span>
              <span className="text-right">刷卡・Suica・支付寶・微信支付</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 食べログ・Hot Pepper的資訊（2026年12月）。年末年始的營業日請看店家Instagram。</p>
        </section>

        {/* Intro */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">池尻大橋美食（必食），澀谷隔壁一站的烏龍麵</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            <strong>池尻大橋</strong>是從澀谷搭東急田園都市線<strong>1站</strong>就到的住宅區，車站旁邊就是目黑川的上游和「目黑天空庭園」🌳 人潮比澀谷少很多，適合想安靜吃一頓的時候。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            這次介紹的是<strong>東口走2分鐘</strong>的<strong>日日烏龍麵（にちにちうどん／Nichinichi Udon）</strong>。<strong>國產小麥100%</strong>的粗長Q彈麵條，配上每天早上在店裡熬的<strong>無添加飛魚高湯</strong>，一碗<strong>¥690起</strong>。還能用<strong>支付寶・微信支付</strong>，台灣・香港旅客很方便✨
          </p>
        </section>

        <PrepBannerCompact />

        <h2 className="text-lg font-black text-stone-800 mb-4 piyo-h piyo-jump">池尻大橋美食推薦（推介）</h2>

        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="flex flex-col gap-[2px]">
            {[photos.slice(0, 2), photos.slice(2)].map((row, r) => (
              <div key={r} className="photo-strip">
                {row.map((photo, i) => (
                  <div key={photo.src} className="relative bg-stone-100" style={photoStyle(photo.src)}>
                    <Image src={photo.src} alt={photo.alt} fill sizes="50vw" className="object-cover" {...(r === 0 && i === 0 ? { priority: true } : {})} />
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center text-sm font-black shrink-0">1</div>
              <div>
                <h3 className="text-base font-black text-stone-800">日日烏龍麵 池尻大橋本店</h3>
                <span className="text-xs text-stone-400">にちにちうどん／NICHINICHI UDON</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              2025年4月開幕的烏龍麵店，在大樓的<strong>中二樓（M2F）</strong>，從路邊的黑板旁爬樓梯上去就到。麵條是自家調配的<strong>國產小麥100%</strong>，又粗又長、口感Q彈；湯頭是以<strong>飛魚乾（あご）</strong>為底、<strong>每天早上在店裡熬</strong>的無添加高湯，店家說後味很清爽。招牌是用<strong>國產品牌雞雞胸肉</strong>炸的<strong>雞肉天婦羅（とり天）</strong>，天婦羅都是大塊的。
            </p>

            <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-red-600 mb-1">✨ 這次實際點的（實吃・秋季）</p>
              <ul className="text-sm text-stone-600 leading-relaxed space-y-1.5">
                <li>🍄 <strong>炸舞菇明太子奶油拌烏龍麵</strong>（揚げ舞茸と明太子バターまぜうどん）¥900：秋季限定。粗麵上放滿炸舞菇、明太子、海苔絲和芝麻，附一小杯高湯</li>
                <li>🥩 <strong>牛肉烏龍麵</strong>（牛肉うどん）¥980：熱湯烏龍麵上鋪滿牛肉片和蔥</li>
                <li>🍗 <strong>雞肉天婦羅</strong>（とり天）2塊¥250＋🌿 <strong>茼蒿炸什錦</strong>（春菊のかき揚げ）¥250：天婦羅單點，放在木托盤上一起送來</li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🚃 東口徒步2分", "🌾 國產小麥100%", "🐟 無添加飛魚高湯", "🍗 招牌雞肉天婦羅", "💳 支付寶・微信支付可", "👶 可帶小孩・嬰兒車", "🚭 全店禁菸"].map((t) => (
                <span key={t} className="text-xs bg-red-50 text-red-700 border border-red-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-amber-700 mb-2">🍜 菜單與價格（含稅・大碗＋¥300）</p>
              <ul className="text-xs text-stone-600 space-y-1.5">
                <li><strong>熱烏龍麵</strong>：飛魚高湯熱烏龍麵¥690／豆皮¥780／<strong>雞肉天婦羅烏龍麵¥900（人氣No.1）</strong>／牛肉¥980／咖哩¥980／蛤蜊海帶芽¥1,200</li>
                <li><strong>冷烏龍麵</strong>：飛魚高湯冷湯烏龍麵¥690／ぶっかけ（淋醬汁）¥690／溫泉蛋ぶっかけ¥950／山藥泥月見ぶっかけ¥980</li>
                <li><strong>釜玉（拌生蛋）</strong>：釜玉¥780／肉釜玉¥1,100</li>
                <li><strong>天婦羅單點</strong>：雞肉天婦羅2塊¥250／鯛魚竹輪天婦羅¥280／半熟蛋天婦羅¥250／茼蒿炸什錦¥250／舞菇¥180</li>
                <li><strong>飯</strong>：雞肉天婦羅溫泉蛋小丼¥580／魩仔魚飯¥350／生蛋拌飯¥350</li>
                <li><strong>關東煮（飛魚高湯）</strong>：拼盤6種¥1,200／蘿蔔¥390</li>
                <li><strong>晚上限定</strong>：炒烏龍麵¥980／炒烏龍麵套餐¥1,180／高湯馬鈴薯沙拉¥780</li>
                <li><strong>飲料</strong>：生啤酒¥690／檸檬沙瓦¥500／Highball¥600</li>
              </ul>
              <p className="text-xs text-stone-500 mt-2">價格是食べログ菜單（2026年12月更新）的資料，季節限定菜單會換，以店內為準。</p>
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-amber-700 mb-2">📝 怎麼點餐（怎麼點）</p>
              <ol className="text-xs text-stone-600 space-y-1.5 list-decimal list-inside">
                <li>上樓進店後，先在<strong>入口的收銀台點餐・付款</strong></li>
                <li>天かす（炸麵衣碎）在<strong>入口可以自己拿</strong></li>
                <li>到座位等餐點送來。第一次來就點<strong>雞肉天婦羅烏龍麵</strong>，或是基本款烏龍麵＋單點天婦羅</li>
                <li>有<strong>英文菜單</strong>，看不懂日文時可以問店員，或用Google翻譯的相機功能拍菜單</li>
              </ol>
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">東京都目黑區東山3-1-9 クレデウス第2ビル M2F</p>
              <p className="text-xs text-stone-600 ib ib-train">東急田園都市線「池尻大橋站」東口 徒步2分（澀谷站搭1站・約3分・¥140）</p>
              <p className="text-xs text-stone-600 ib ib-clock">11:30〜15:00／17:30〜20:00（L.O.各到結束）・週二公休（國定假日也休）</p>
              <p className="text-xs text-stone-600 ib ib-yen">烏龍麵¥690〜¥1,200・午餐約¥1,000〜¥1,500・晚餐約¥2,000〜¥2,500・無小菜費</p>
              <p className="text-xs text-stone-600">💳 付款：信用卡（VISA・Master・JCB・AMEX・Diners）・Suica等交通IC卡・PayPay・支付寶・微信支付</p>
              <p className="text-xs text-stone-600">🪑 座位：22席（吧檯8席・桌位14席）・全店禁菸・可訂位</p>
              <p className="text-xs text-stone-600">👶 可帶小孩、嬰兒車可入店</p>
              <p className="text-xs text-stone-600">📖 菜單：有英文菜單（沒看到中文菜單的資訊）</p>
              <p className="text-xs text-stone-600">🛵 外帶・Uber Eats可（門口黑板）</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600">
                <strong>晚上只開到20:00</strong>，而且<strong>週二公休</strong>，排行程時要注意。週六中午會排隊，想快點吃到就選平日或11:30剛開店的時候。門口的黑板會寫當季菜單和「本日のごはん」（每日飯），可以先看再上樓。
              </p>
            </div>

            <MapButton name="日日うどん 池尻大橋本店" address="東京都目黑區東山3-1-9" />

            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3">
              <a href="https://www.instagram.com/nichinichiudon_ikejiriohashi/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2">
                📷 官方Instagram
              </a>
              <a href="https://tabelog.com/tokyo/A1317/A131705/13307746/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2">
                🔗 食べログ
              </a>
              <a href="https://www.hotpepper.jp/strJ004723182/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2">
                🔗 HOT PEPPER（訂位）
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-hatena">常見問題 FAQ</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="text-sm font-bold text-stone-700 mb-1">❓ {f.q}</h3>
                <p className="text-xs text-stone-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 旅遊小建議 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">旅遊小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ 從<strong>澀谷搭田園都市線1站</strong>就到池尻大橋，走<strong>東口</strong></li>
            <li>✅ <strong>週二公休</strong>、晚上<strong>20:00</strong>就結束，安排在午餐最保險</li>
            <li>✅ <strong>支付寶・微信支付</strong>都能用，不用特地準備現金</li>
            <li>✅ 天婦羅可以單點，<strong>基本款烏龍麵＋2〜3樣天婦羅</strong>自己搭配</li>
            <li>✅ 吃完走一下就是<strong>目黑天空庭園</strong>，或是同一站的甜點店<strong>UN LIVRE</strong></li>
          </ul>
        </section>

        {/* ぽやぴよ */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            國產小麥的粗烏龍麵、每天早上熬的飛魚高湯、大塊的雞肉天婦羅🍜<br />
            澀谷隔壁一站、車站走2分鐘，逛街逛累了就過來吃一碗吧！
          </p>
          <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-0.5">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「秋天限定的舞菇明太子拌烏龍麵，下一季會換成什麼呢🍄」</p>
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

        <RelatedArticles slug="ikejiri-gourmet" exclude={["/ikejiri-cafe", "/shibuya-gohan", "/sangenjaya-gourmet"]} />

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
