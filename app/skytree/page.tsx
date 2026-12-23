import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PrepBanner from "../components/PrepBanner";
import AuthorCard from "../components/AuthorCard";
import RelatedArticles from "../components/RelatedArticles";
import { photoStyle } from "@/lib/photoDims";

import MapListCard from "../components/MapListCard";
const PAGE_URL = "https://www.japantrippicks.com/skytree";
const OG_IMAGE = "/skytree/cover.png";

const KLOOK_SKYTREE =
  "https://affiliate.klook.com/redirect?aid=124502&aff_adid=1320694&k_site=https%3A%2F%2Fwww.klook.com%2Fzh-TW%2Factivity%2F41352-tokyo-skytree";

export const metadata: Metadata = {
  title: "晴空塔門票・營業時間2026-27｜品川・新橋・淺草怎麼去",
  description:
    "東京晴空塔門票¥1,800起、加450m回廊¥3,000起，現場買每張多¥500。平常10:00〜22:00，年末年始提早開門。附品川・新橋・淺草・成田機場的交通與夜景時段。",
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
    title: "晴空塔門票・營業時間2026-27｜品川・新橋・淺草怎麼去",
    description: "晴空塔門票¥1,800起、10:00〜22:00🌃 附年末年始時間與交通",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "東京晴空塔・夜景" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "晴空塔門票・營業時間2026-27｜品川・新橋・淺草怎麼去",
    description: "晴空塔門票¥1,800起、10:00〜22:00🌃 附年末年始時間與交通",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "晴空塔門票・營業時間2026-27｜品川・新橋・淺草怎麼去",
  description: "東京晴空塔門票¥1,800起、加450m回廊¥3,000起，現場買每張多¥500。平常10:00〜22:00，年末年始提早開門。附品川・新橋・淺草・成田機場的交通與夜景時段。",
  url: PAGE_URL,
  inLanguage: ["zh-TW", "zh-HK"],
  author: { "@type": "Person", name: "ぽやぴよ", url: "https://www.japantrippicks.com/about" },
  publisher: { "@type": "Organization", name: "Japan Trip Picks", url: "https://www.japantrippicks.com" },
  datePublished: "2026-07-01T00:00:00+09:00",
  dateModified: "2026-12-23T00:00:00+09:00",
  image: `https://www.japantrippicks.com${OG_IMAGE}`,
};

const faqItems = [
  {
    q: "東京晴空塔門票多少錢？",
    a: "2026年起採變動價格制，依日期不同。官網標示天望デッキ（350m）大人¥1,800起、天望デッキ＋天望回廊（450m）套票¥3,000起，小孩（6〜14歲）半價、5歲以下免費。天望回廊不能單獨買，要先有天望デッキ票再加購¥1,400。現場4樓窗口購買每張多收¥500手續費，網路先買比較划算。",
  },
  {
    q: "東京晴空塔營業時間到幾點？",
    a: "展望台10:00〜22:00，最後入場是閉館前1小時（21:00）。想看夜景的話20:00前上去最從容。2026-27年末年始會提早開門：12/28和1/3是9:00〜22:00、12/29〜12/31是9:00〜22:30、1/1和1/2是8:00〜22:00，最後入場都是閉館前1小時。",
  },
  {
    q: "品川去晴空塔怎麼去？",
    a: "在品川搭京急線（往成田・印旛方向的快特），經泉岳寺直通都營淺草線到「押上」站，約30分、¥430，多數班次不用換車。從新橋、日本橋、淺草出發也是同一條淺草線直達押上。",
  },
  {
    q: "新橋去晴空塔怎麼去？",
    a: "新橋搭都營淺草線往押上方向，直達「押上（スカイツリー前）」站，約18分、¥220，不用轉車。出站走3分鐘就是東京ソラマチ與晴空塔入口。",
  },
  {
    q: "天望デッキ和天望回廊，要買到哪一層？",
    a: "天望デッキ（350m）就是一般說的展望台，玻璃地板也在這一層，只買到這裡已經很有看頭。天望回廊（450m）是螺旋走道，能繞著塔身走一圈、視野更開闊，但要多¥1,400左右。時間或預算有限就先買天望デッキ。",
  },
  {
    q: "晴空塔和東京鐵塔只能挑一個，該選哪個？",
    a: "想看得最高最遠、順便逛ソラマチ和淺草選晴空塔；想拍紅白色的經典地標本身、走復古路線選東京鐵塔。兩座位置差很遠，同一天硬跑兩個會很趕。",
  },
  {
    q: "陰天或下雨還值得上去嗎？",
    a: "能見度會下降，看不到富士山方向。不過夜晚的市區燈光在雨天依然看得到，塔下的東京ソラマチ也完全不受天氣影響，當成室內行程不會浪費半天。",
  },
];


const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首頁", item: "https://www.japantrippicks.com" },
    { "@type": "ListItem", position: 2, name: "東京晴空塔攻略", item: PAGE_URL },
  ],
};

const relatedLinks = [
  { href: "/tokyo-tower", label: "🗼 東京鐵塔攻略｜門票、營業時間、夜景與附近景點", desc: "333公尺東京象徵・主展望台＆頂層展望台夜景" },
  { href: "/tokyo-subway-ticket", label: "🚇 東京地鐵24/48/72小時乘車券", desc: "東京自由行交通指南・地下鐵周遊券完整解說" },
  { href: "/japan-esim", label: "📱 日本自由行 eSIM 使用指南", desc: "抵達日本就能上網的事前準備" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function SkytreePage() {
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
          <span className="text-sm font-semibold text-stone-700 truncate">東京晴空塔攻略</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-blue-100 text-blue-700 border border-blue-300 text-xs font-semibold px-3 py-1 rounded-full">🌃 景點</span>
          <span className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">📍 東京・押上</span>
          <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際造訪</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          晴空塔門票・營業時間｜<br />品川・新橋・淺草怎麼去🌃
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23（票價為2026年12月官網標示）</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3"><strong>晴空塔幾點關門？平常是22:00</strong>，最後入場21:00。門票先在網路買，每張便宜¥500👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🎫 350m展望台</span>
              <span className="text-right">¥1,800起</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🎫 350m＋450m</span>
              <span className="text-right">¥3,000起</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🕙 平常</span>
              <span className="text-right">10:00〜22:00（最後入場21:00）</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🎍 12/29〜12/31</span>
              <span className="text-right">9:00〜22:30</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🎍 1/1・1/2</span>
              <span className="text-right">8:00〜22:00</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚃 品川</span>
              <span className="text-right">約30分・¥430</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚃 新橋</span>
              <span className="text-right">約18分・¥220</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 2026年12月確認。12/28和1/3是9:00〜22:00。票價每天不同，以官網當天的價格為準。</p>
        </section>

        {/* Intro */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            <strong>東京晴空塔（Tokyo Skytree）</strong>是634公尺高的東京地標，展望台門票<strong>¥1,800起</strong>、營業<strong>10:00〜22:00</strong>🌃<br />
            從350m的天望デッキ往下看，整個東京一覽無遺，<strong>夜晚的燈光特別迷人</strong>。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            這篇寫給<strong>第一次到東京、想把晴空塔排進行程</strong>的台灣・香港旅人。<strong>你會知道</strong>：門票怎麼買最便宜、兩個展望樓層差在哪、從品川・新橋・淺草怎麼去押上、白天／傍晚／夜景該選哪個時段，還有玻璃地板拍照點與ソラマチ周邊怎麼串。全部附上實際造訪的感想。
          </p>
        </section>

        {/* 基本情報 */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">東京晴空塔 基本資訊（2026年）</h2>
          <div className="overflow-x-auto -mx-5 px-5">
            <table className="w-full text-xs text-stone-600 border-collapse min-w-[420px]">
              <tbody>
                <tr><th className="border border-stone-200 bg-amber-50 px-2 py-2 text-left font-bold text-stone-700 w-28">營業時間</th><td className="border border-stone-200 px-2 py-2">10:00〜22:00（最後入場 21:00）。12/28・1/3 9:00〜22:00／12/29〜12/31 9:00〜22:30／1/1・1/2 8:00〜22:00</td></tr>
                <tr><th className="border border-stone-200 bg-amber-50 px-2 py-2 text-left font-bold text-stone-700">門票（大人）</th><td className="border border-stone-200 px-2 py-2">天望デッキ ¥1,800起／デッキ＋回廊套票 ¥3,000起。<strong>變動價格制</strong>，週末與旺季較貴</td></tr>
                <tr><th className="border border-stone-200 bg-amber-50 px-2 py-2 text-left font-bold text-stone-700">門票（小孩）</th><td className="border border-stone-200 px-2 py-2">6〜14歲半價（¥900起／套票¥1,500起）、5歲以下免費、高中生以上算大人</td></tr>
                <tr><th className="border border-stone-200 bg-amber-50 px-2 py-2 text-left font-bold text-stone-700">現場加價</th><td className="border border-stone-200 px-2 py-2">4樓窗口購票<strong>每張加收¥500</strong>，網路預購沒有這筆</td></tr>
                <tr><th className="border border-stone-200 bg-amber-50 px-2 py-2 text-left font-bold text-stone-700">展望樓層</th><td className="border border-stone-200 px-2 py-2">天望デッキ 350m（玻璃地板在這層）／天望回廊 450m（需先有デッキ票，加購¥1,400）</td></tr>
                <tr><th className="border border-stone-200 bg-amber-50 px-2 py-2 text-left font-bold text-stone-700">最近車站</th><td className="border border-stone-200 px-2 py-2">東武「とうきょうスカイツリー」站 1分／淺草線・半藏門線・京成「押上」站 3分</td></tr>
                <tr><th className="border border-stone-200 bg-amber-50 px-2 py-2 text-left font-bold text-stone-700">地址</th><td className="border border-stone-200 px-2 py-2">東京都墨田區押上1-1-2</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 2026年4月起門票改為依日期浮動的價格，上表是官網標示的最低價。實際金額以購票當下的官網或 Klook 頁面為準。</p>
        </section>

        {/* 序盤バナー */}
        <section className="mb-8">
          <a
            href={KLOOK_SKYTREE}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="block relative bg-gradient-to-br from-pink-100 via-amber-50 to-sky-100 border-2 border-pink-200/80 rounded-3xl p-5 shadow-md overflow-hidden hover:shadow-lg transition-all"
          >
            {/* 装飾 */}
            <span className="absolute top-3 right-3 text-2xl opacity-50 select-none">🌸</span>
            <span className="absolute bottom-4 left-4 text-base opacity-40 select-none">✨</span>

            <div className="relative flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-pink-700 bg-white/80 backdrop-blur px-3 py-1 rounded-full tracking-wide shadow-sm">
                🎫 Travel Tips
              </span>
              <span className="text-[10px] text-stone-500 bg-white/60 backdrop-blur px-2 py-0.5 rounded-full">熱門景點門票</span>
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
                  想先確認東京晴空塔門票資訊？
                </h3>
                <p className="text-xs text-stone-700 leading-relaxed">
                  東京晴空塔是東京自由行很受歡迎的展望景點。若想確認展望台票券、購買方式與最新資訊，可以出發前先查看票券頁面。
                </p>
              </div>
            </div>

            <div className="relative block w-full text-center text-sm font-bold text-white bg-gradient-to-r from-pink-400 via-rose-400 to-orange-400 rounded-full py-3 shadow-md">
              🎫 查看東京晴空塔門票 →
            </div>
            <p className="relative text-[10px] text-stone-500 mt-2 text-center">※ 內含聯盟行銷連結，讀者不會因此支付額外費用。</p>
          </a>
        </section>

        {/* 是什麼 */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">東京晴空塔是什麼？</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-3">
            東京晴空塔（東京スカイツリー）位於東京墨田區，是<strong>高度 634 公尺</strong>的電波塔，2012 年正式啟用，自此成為東京新的代表性地標。設有<strong>「天望デッキ（350m）」</strong>與<strong>「天望回廊（450m）」</strong>兩個展望樓層。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            塔下方還有商業設施「<strong>東京ソラマチ</strong>」，可以購物、用餐、看水族館，是搭配晴空塔一起逛半天〜一天都很適合的景點🌆
          </p>
        </section>

        {/* 訪問写真 */}
        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            {["/skytree/view-1.jpg", "/skytree/view-2.jpg"].map((src, i) => (
              <div key={src} className="relative bg-stone-100" style={photoStyle(src)}>
                <Image
                  src={src}
                  alt="東京晴空塔展望台夜景"
                  fill
                  sizes="50vw"
                  className="object-cover"
                  {...(i === 0 ? { priority: true } : {})}
                />
              </div>
            ))}
          </div>
          <div className="p-5">
            <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">實際去東京晴空塔的感想</h2>
            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              實際從展望台看到的<strong>東京夜景非常壯觀</strong>✨ 夜晚可以看到東京市區的燈光一路延伸到遠方，連<strong>東京鐵塔</strong>都能小小地看到，是只有這個高度才能體驗的視角。
            </p>
            <p className="text-sm text-stone-600 leading-relaxed">
              如果喜歡夜景，<strong>傍晚到晚上這個時間帶很適合</strong>——剛上去時還能看到夕陽，等30分鐘後就能看到完全的夜景，一次體驗「白晝→夕陽→夜景」三種畫面🌅 玻璃地板附近可以感受到<strong>高度感</strong>，但怕高的人可以先做好心理準備喔。
            </p>
          </div>
        </section>

        {/* アクセス */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-walk">交通方式：品川、新橋、淺草、澀谷到晴空塔怎麼去</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-3">
            東京晴空塔最近的車站有2個，從任一個都能直接連通至ソラマチ與晴空塔入口：
          </p>
          <ul className="space-y-2 text-sm text-stone-600 mb-4">
            <li>🚇 <strong>東武晴空塔線「とうきょうスカイツリー」站</strong> 徒步約1分</li>
            <li>🚇 <strong>都營淺草線・東京メトロ半藏門線・京成押上線「押上（スカイツリー前）」站</strong> 徒步約3分</li>
          </ul>
          <div className="overflow-x-auto -mx-5 px-5">
            <table className="w-full text-xs text-stone-600 border-collapse min-w-[520px]">
              <thead>
                <tr className="bg-amber-50">
                  <th className="border border-stone-200 px-2 py-2 text-left font-bold text-stone-700">出發地</th>
                  <th className="border border-stone-200 px-2 py-2 text-left font-bold text-stone-700">路線</th>
                  <th className="border border-stone-200 px-2 py-2 text-left font-bold text-stone-700">時間</th>
                  <th className="border border-stone-200 px-2 py-2 text-left font-bold text-stone-700">票價</th>
                  <th className="border border-stone-200 px-2 py-2 text-left font-bold text-stone-700">轉車</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border border-stone-200 px-2 py-2 font-semibold">品川</td><td className="border border-stone-200 px-2 py-2">京急線→泉岳寺→都營淺草線直通「押上」</td><td className="border border-stone-200 px-2 py-2">約30分</td><td className="border border-stone-200 px-2 py-2">¥430</td><td className="border border-stone-200 px-2 py-2">多數班次直通，部分在泉岳寺同月台換車</td></tr>
                <tr className="bg-stone-50/50"><td className="border border-stone-200 px-2 py-2 font-semibold">新橋・銀座・日本橋</td><td className="border border-stone-200 px-2 py-2">都營淺草線直達「押上」</td><td className="border border-stone-200 px-2 py-2">約18分（新橋）</td><td className="border border-stone-200 px-2 py-2">¥220</td><td className="border border-stone-200 px-2 py-2">不用</td></tr>
                <tr><td className="border border-stone-200 px-2 py-2 font-semibold">淺草</td><td className="border border-stone-200 px-2 py-2">東武晴空塔線1站，或淺草線1站到押上</td><td className="border border-stone-200 px-2 py-2">約3分</td><td className="border border-stone-200 px-2 py-2">約¥160〜180</td><td className="border border-stone-200 px-2 py-2">不用（走路約20分也可）</td></tr>
                <tr className="bg-stone-50/50"><td className="border border-stone-200 px-2 py-2 font-semibold">澀谷・表參道</td><td className="border border-stone-200 px-2 py-2">東京メトロ半藏門線直達「押上」</td><td className="border border-stone-200 px-2 py-2">約30分</td><td className="border border-stone-200 px-2 py-2">約¥260</td><td className="border border-stone-200 px-2 py-2">不用</td></tr>
                <tr><td className="border border-stone-200 px-2 py-2 font-semibold">成田機場</td><td className="border border-stone-200 px-2 py-2">京成本線・Access特急直通「押上」</td><td className="border border-stone-200 px-2 py-2">約60分</td><td className="border border-stone-200 px-2 py-2">約¥1,200〜1,400</td><td className="border border-stone-200 px-2 py-2">不用（依班次）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-stone-600 leading-relaxed mt-3">
            押上站同時是<strong>都營淺草線與半藏門線</strong>的車站，從東京大部分區域都能一班車到。當天還要跑淺草、銀座、日本橋的話，可以先看
            <Link href="/tokyo-subway-ticket" className="text-blue-600 underline underline-offset-2">東京地鐵乘車券怎麼選</Link>，再決定要不要買周遊券（注意：周遊券可搭半藏門線，但<strong>不能搭京急與東武</strong>）。
          </p>
        </section>

        {/* 時間帯比較 */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">展望台看點：白天、傍晚、夜景</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-3">
            根據造訪時間，景色感覺完全不同。可以參考下表選擇喜歡的時間帶：
          </p>
          <div className="overflow-x-auto -mx-5 px-5">
            <table className="w-full text-xs text-stone-600 border-collapse min-w-[480px]">
              <thead>
                <tr className="bg-amber-50">
                  <th className="border border-stone-200 px-2 py-2 text-left font-bold text-stone-700">時間帶</th>
                  <th className="border border-stone-200 px-2 py-2 text-left font-bold text-stone-700">適合的人</th>
                  <th className="border border-stone-200 px-2 py-2 text-left font-bold text-stone-700">看點</th>
                  <th className="border border-stone-200 px-2 py-2 text-left font-bold text-stone-700">注意點</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-stone-200 px-2 py-2 font-semibold text-sky-600">白天</td>
                  <td className="border border-stone-200 px-2 py-2">想看遠景的人</td>
                  <td className="border border-stone-200 px-2 py-2">天氣好可看到富士山方向</td>
                  <td className="border border-stone-200 px-2 py-2">能見度依當日天氣</td>
                </tr>
                <tr className="bg-stone-50/50">
                  <td className="border border-stone-200 px-2 py-2 font-semibold text-amber-600">傍晚</td>
                  <td className="border border-stone-200 px-2 py-2">想一次體驗夕陽＆夜景</td>
                  <td className="border border-stone-200 px-2 py-2">夕陽→夜景變化</td>
                  <td className="border border-stone-200 px-2 py-2">人氣時段可能較多人</td>
                </tr>
                <tr>
                  <td className="border border-stone-200 px-2 py-2 font-semibold text-pink-600">夜晚</td>
                  <td className="border border-stone-200 px-2 py-2">喜歡夜景的旅人</td>
                  <td className="border border-stone-200 px-2 py-2">整片燈光延伸到遠方</td>
                  <td className="border border-stone-200 px-2 py-2">最後入場21:00，20:00前上去最從容</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">
            ※ 天候條件會大幅影響可視範圍。出發前可以查看當日天氣。
          </p>
        </section>

        {/* ガラス床と撮影 */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">玻璃地板與拍照點</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-3">
            <strong>天望デッキ（350m）</strong>的一角有<strong>「玻璃地板」</strong>區域，可以直接看到下方街道📸 站在上面拍照很有趣，但<strong>怕高的人會有點刺激</strong>。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed mb-3">
            人氣拍照點：
          </p>
          <ul className="space-y-1.5 text-sm text-stone-600">
            <li>📸 <strong>玻璃地板</strong>—— 拍攝足下風景</li>
            <li>📸 <strong>展望台落地窗前</strong>—— 全景照</li>
            <li>📸 <strong>天望回廊（450m）</strong>—— 螺旋走道，環視360度</li>
            <li>📸 從<strong>東京ソラマチ屋頂</strong>仰望晴空塔本體</li>
            <li>📸 從<strong>隅田川對岸</strong>拍到整個塔身</li>
          </ul>
        </section>

        {/* 門票 */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">門票怎麼買最划算？（價錢比較）</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-3">
            2026年4月起門票改成<strong>依日期浮動</strong>：平日便宜、週末與連假貴。同一天內三種買法的差別是：
          </p>
          <ul className="space-y-1.5 text-sm text-stone-600 mb-3">
            <li>🖥️ <strong>官網預購</strong>：當天最低價，可指定入場時段。天望デッキ¥1,800起、套票¥3,000起</li>
            <li>📱 <strong>Klook等票券平台</strong>：價格跟官網接近，中文介面、QR Code直接掃，適合不想註冊日文網站的人</li>
            <li>🏢 <strong>現場4樓窗口</strong>：<strong>每張多¥500</strong>，假日還要排隊，只建議臨時起意的時候</li>
          </ul>
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            天望回廊（450m）不能單獨買，要先有天望デッキ票、再在展望台內加購¥1,400，或一開始就買套票。傍晚〜夜景的時段最搶手，<strong>假日想看夜景一定要先預約</strong>📲
          </p>

          {/* Klookバナー */}
          <a
            href={KLOOK_SKYTREE}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="block relative bg-gradient-to-br from-pink-100 via-amber-50 to-sky-100 border-2 border-pink-200/80 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all"
          >
            <div className="relative bg-stone-100" style={photoStyle("/skytree/ticket.png")}>
              <Image
                src="/skytree/ticket.png"
                alt="東京晴空塔展望台門票（Klook）"
                fill
                sizes="(max-width: 640px) 100vw, 600px"
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <p className="text-xs font-bold text-pink-700 mb-1">🎫 東京晴空塔展望台門票（Klook）</p>
              <p className="text-sm font-bold text-stone-800 leading-tight mb-2">出發前先確認東京晴空塔票券資訊</p>
              <span className="inline-block text-xs font-bold text-white bg-gradient-to-r from-pink-400 via-rose-400 to-orange-400 px-5 py-2 rounded-full shadow-sm">
                在 Klook 確認 Tokyo Skytree 門票 →
              </span>
            </div>
          </a>
          <p className="text-[10px] text-stone-400 mt-2 text-center">※ 內含聯盟行銷連結，讀者不會因此支付額外費用。價格與方案可能不定期更新，請以 Klook 商品頁面為準。</p>
        </section>

        {/* 周辺 */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">周邊景點：東京ソラマチ、淺草、隅田川</h2>
          <div className="space-y-3">
            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3">
              <p className="text-xs font-bold text-amber-700 mb-1">🛍️ 東京ソラマチ</p>
              <p className="text-xs text-stone-600 leading-relaxed">直接連結晴空塔的大型商業設施。商店、餐廳、咖啡廳（咖啡店）、墨田水族館＆天文館都在這裡，雨天也能逛。</p>
            </div>
            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3">
              <p className="text-xs font-bold text-amber-700 mb-1">🏯 淺草・雷門</p>
              <p className="text-xs text-stone-600 leading-relaxed">從押上駅搭電車1站到淺草。可以從淺草寺、仲見世通散步到隅田川看晴空塔。</p>
            </div>
            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3">
              <p className="text-xs font-bold text-amber-700 mb-1">🌊 隅田川河岸</p>
              <p className="text-xs text-stone-600 leading-relaxed">沿河岸散步，可以拍到整個晴空塔的最佳角度。傍晚時分特別漂亮📸</p>
            </div>
          </div>
        </section>

        {/* 行程に組み込む */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">適合安排在什麼行程？</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-3">
            推薦（推介）這樣搭配：
          </p>
          <div className="space-y-2 text-sm text-stone-600">
            <p>🌅 <strong>淺草寺早上散步</strong> → 午餐 → <strong>晴空塔傍晚〜夜景</strong></p>
            <p>🛍️ <strong>東京ソラマチ購物</strong> → 晚餐 → <strong>晴空塔夜景</strong></p>
            <p>🌊 <strong>隅田川散步＋遊覽船</strong> → <strong>晴空塔晚上上展望台</strong></p>
          </div>
          <p className="text-sm text-stone-600 leading-relaxed mt-3">
            如果是<strong>夏天</strong>，墨田川煙火大會時也可從晴空塔看到部分煙火景色🎆（需查當年安排）。
          </p>
        </section>

        {/* 注意 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">第一次去東京晴空塔的注意事項</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ <strong>能見度</strong>會依天氣變化，雨天或霧霾日可能看不遠</li>
            <li>✅ <strong>怕高的人</strong>可避開玻璃地板區域</li>
            <li>✅ 假日與旺季<strong>現場可能要排隊</strong>，事前預約可避開排隊，也省下窗口的¥500手續費</li>
            <li>✅ 展望台<strong>溫差</strong>會比地面低一些，怕冷可帶外套</li>
            <li>✅ <strong>展望台拍照</strong>時，玻璃可能會反光，建議貼近窗戶拍攝</li>
            <li>✅ 最後入場是<strong>閉館前1小時（21:00）</strong>，晚餐後再來要抓好時間</li>
            <li>✅ <strong>票價依日期浮動</strong>，出發前以官方／Klook 頁面確認當天價格</li>
          </ul>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-hatena">東京晴空塔 常見問題</h2>
          <div className="space-y-4">
            {faqItems.map((f) => (
              <div key={f.q}>
                <h3 className="text-sm font-bold text-stone-700 mb-1">❓ {f.q}</h3>
                <p className="text-xs text-stone-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 剛下飛機的那天可以直接來嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                可以，走<strong>京成線</strong>的話從成田機場約60分直達押上站。時間怎麼抓可以參考
                <Link href="/narita-airport-access" className="text-blue-600 underline underline-offset-2">成田機場到東京市區交通攻略</Link>。只是拖著行李上展望台不方便，建議先寄放或送到飯店再過來。想比較另一座地標可看<Link href="/tokyo-tower" className="text-blue-600 underline underline-offset-2">東京鐵塔</Link>。
              </p>
            </div>
          </div>
        </section>

        {/* まとめ */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">小結</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-3">
            東京晴空塔是個能<strong>「一次看完整個東京」</strong>的展望景點🌃<br />
            搭配淺草、ソラマチ、隅田川一起逛，是東京自由行很值得排進去的半日行程。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            夜景特別迷人，喜歡都會夜景的旅人請務必安排傍晚〜夜晚時段造訪✨
          </p>
        </section>

        <MapListCard list="tokyo" />
        <AuthorCard />
        <PrepBanner />

        {/* ぽやぴよ */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <div className="flex items-start gap-3">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-0.5">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「在 350m 高的展望台看夜景的瞬間，整個東京就在腳下，超感動的🌃」</p>
            </div>
          </div>
        </div>

        {/* アフィリエイト表記 */}
        <section className="bg-stone-50 border border-stone-200 rounded-2xl p-4 mb-10">
          <p className="text-xs text-stone-500 leading-relaxed">
            📎 本網站部分連結包含聯盟行銷連結。若您透過連結預訂或購買，我們可能會獲得佣金，讀者不會因此支付額外費用。感謝您的支持，我們會繼續分享有用的日本旅遊資訊。
          </p>
        </section>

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

        <RelatedArticles slug="skytree" exclude={["/japan-esim", "/tokyo-subway-ticket", "/tokyo-tower"]} />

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
