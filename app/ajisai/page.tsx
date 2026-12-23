import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PrepBanner from "../components/PrepBanner";
import AuthorCard from "../components/AuthorCard";
import PrepBannerCompact from "../components/PrepBannerCompact";
import RelatedArticles from "../components/RelatedArticles";
import FaqSection from "../components/FaqSection";

import MapButton from "../components/MapButton";
import MapListCard from "../components/MapListCard";
const PAGE_URL = "https://www.japantrippicks.com/ajisai";
const OG_IMAGE = "/ajisai/cover.jpg";

export const metadata: Metadata = {
  title: "東京繡球花2027｜台場・白山神社花期、祭典日期與交通",
  description:
    "東京繡球花（紫陽花）的花期是6月上旬〜下旬。介紹2個免費景點：白山神社（約3,000株，2026年祭典是6/6〜6/14）與台場的散步道公園。附花期、交通、哪一站下車與實拍照片。",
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
    title: "東京繡球花2027｜台場・白山神社花期、祭典日期與交通",
    description: "6月的免費繡球花景點2個：文京區白山神社與台場。花期、祭典日期與交通一次看懂🌸",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "東京繡球花景點・紫陽花" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "東京繡球花2027｜台場・白山神社花期、祭典日期與交通",
    description: "6月的免費繡球花景點2個：文京區白山神社與台場。花期、祭典日期與交通一次看懂🌸",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "東京繡球花2027｜台場・白山神社花期、祭典日期與交通",
  description: "東京繡球花（紫陽花）的花期是6月上旬〜下旬。介紹2個免費景點：白山神社（約3,000株，2026年祭典是6/6〜6/14）與台場的散步道公園。附花期、交通、哪一站下車與實拍照片。",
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
    { "@type": "ListItem", position: 2, name: "東京繡球花景點", item: PAGE_URL },
  ],
};

const spots = [
  {
    id: "symbol-promenade",
    number: 1,
    name: "台場 象徵散步道公園（シンボルプロムナード公園）",
    mapQ: "シンボルプロムナード公園",
    highlight: "台場・免費賞紫陽花散步道",
    url: "https://www.tptc.co.jp/park/flower/ajisai",
    recommend: "沿散步道漫步・拍紫陽花與都市共演",
    images: [
      "/ajisai/symbol/symbol-1.jpg",
      "/ajisai/symbol/symbol-2.jpg",
      "/ajisai/symbol/symbol-3.jpg",
      "/ajisai/symbol/symbol-4.jpg",
    ],
    intro:
      "橫貫東京臨海副都心（台場）的<strong>免費開放</strong>散步道公園🌸 每年6月，藍・紫・粉的繡球花沿路盛開，可以跟台場的高樓一起入鏡。官方介紹的看花地點是<strong>東京電訊站前的「出會橋」旁邊</strong>和「生物之谷」周邊，隔壁的<strong>水之廣場公園</strong>（青海站旁）也看得到。",
    reason:
      "免費入場，觀光間隙輕鬆順路造訪✨ 不像鎌倉那樣人擠人，可以慢慢散步慢慢拍。剛好排在台場逛街行程的中間。花況高峰通常落在<strong>6月中旬</strong>，官網6月會更新開花狀況。",
    basicInfo: {
      address: "東京都江東區青海1・港區台場1〜2 一帶",
      access: "百合海鷗線「青海」站、臨海線「東京電訊（東京テレポート）」站旁邊（新橋到台場約15分・¥330）",
      price: "免費",
      season: "6月（高峰是6月中旬）",
    },
    tags: ["🌸 免費入場", "🏙️ 台場都市景", "📸 散步邊拍", "🚝 百合海鷗線便利"],
  },
  {
    id: "hakusan-jinja",
    number: 2,
    name: "白山神社（文京繡球花祭）",
    mapQ: "白山神社 文京区白山5-31-26",
    highlight: "文京區・約3,000株紫陽花＆祭典",
    url: "https://www.city.bunkyo.lg.jp/b014/p003948.html",
    recommend: "白山神社＋隔壁的白山公園連走",
    images: [
      "/ajisai/hakusan/hakusan-1.jpg",
      "/ajisai/hakusan/hakusan-2.jpg",
      "/ajisai/hakusan/hakusan-3.jpg",
      "/ajisai/hakusan/hakusan-4.jpg",
    ],
    intro:
      "文京區代表性的紫陽花名所，神社境內＆隔壁的白山公園合計約<strong>3,000株</strong>紫陽花🌿 每年6月會舉辦<strong>「文京繡球花祭（文京あじさいまつり）」</strong>，2026年第42回是<strong>6月6日〜6月14日</strong>。期間每天有繡球花盆栽販售和餐車（10:00〜16:00），週六日還有攤位，是東京都心賞紫陽花最有廟會氛圍的景點。",
    reason:
      "神社的階梯兩旁被紫陽花包圍，是IG熱門構圖點📸 平常不開放的<strong>「富士塚」（種滿繡球花的小山）只在祭典期間開放</strong>，想看就要配合祭典日期。神社免費，隔壁的白山公園也能一起散步。從都營三田線「白山」站徒步約3分就到。",
    basicInfo: {
      address: "東京都文京區白山5-31-26",
      access: "都營三田線「白山」站 徒步約3分（從新宿轉1次車約25分）",
      price: "免費（富士塚只在祭典期間開放）",
      season: "6月上旬〜下旬（2026年祭典是6/6〜6/14）",
    },
    tags: ["⛩️ 神社階梯", "🎪 祭典有攤位", "🚇 白山站徒步3分", "🌸 都心賞花"],
  },
];

const relatedLinks = [
  { href: "/tokyo-tower", label: "🗼 東京鐵塔攻略｜門票、營業時間、夜景與附近景點", desc: "333公尺東京象徵・主展望台＆頂層展望台夜景" },
  { href: "/skytree", label: "🌃 東京晴空塔攻略｜門票、交通、夜景整理", desc: "Tokyo Skytree展望台和樓下商場的逛法" },
  { href: "/tokyo-disney-around", label: "🎢 東京迪士尼周邊玩法｜不進園也能玩！", desc: "迪士尼單軌電車一日券和周邊美食" },
];

const faqs = [
  { q: "東京繡球花（紫陽花）幾月開？什麼時候最美？", a: "6月上旬〜下旬，最美的是6月中旬。台場和白山神社差不多同時開。實際會隨當年天氣前後移動，梅雨季的雨後最漂亮。" },
  { q: "白山神社的繡球花祭2027年是哪幾天？", a: "還沒公布。2026年第42回是6月6日（六）〜6月14日（日），共9天。祭典期間才會開放種滿繡球花的富士塚，也有盆栽販售和餐車。建議先抓6月的第2個週末前後，5月再看文京區的公告。" },
  { q: "這兩個景點要門票嗎？好到嗎？", a: "都免費。台場的散步道公園就在百合海鷗線「青海」站和臨海線「東京電訊」站旁邊；白山神社從都營三田線「白山」站徒步約3分，不用搭計程車（的士）也很好到。" },
];


const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function AjisaiPage() {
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
          <span className="text-sm font-semibold text-stone-700 truncate">東京繡球花景點</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-blue-100 text-blue-700 border border-blue-300 text-xs font-semibold px-3 py-1 rounded-full">📍 景點</span>
          <span className="bg-purple-50 text-purple-600 border border-purple-200 text-xs font-semibold px-3 py-1 rounded-full">🌸 6月限定</span>
          <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際造訪</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          東京繡球花2027<br />白山神社＆台場花期・祭典🌸
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3"><strong>東京的繡球花在6月，兩個地方都免費。</strong>想看祭典和神社選白山，想順便逛台場就選散步道公園👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🌸 花期</span>
              <span className="text-right">6月上旬〜下旬</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">⛩️ 白山神社</span>
              <span className="text-right">都營三田線白山站走3分<br />約3,000株</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🎪 白山的祭典</span>
              <span className="text-right">2026年是6/6〜6/14</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🌉 台場</span>
              <span className="text-right">青海站・東京電訊站旁邊<br />散步道公園</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">💴 門票</span>
              <span className="text-right">兩處都免費</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 2027年的祭典日期還沒公布。往年都在6月上旬〜中旬，5月左右再確認文京區的公告。</p>
        </section>

        {/* Cover */}
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-sm mb-6 bg-stone-100">
          <Image
            src={OG_IMAGE}
            alt="東京繡球花景點・紫陽花"
            fill
            sizes="(max-width: 768px) 100vw, 700px"
            className="object-cover"
            priority
          />
        </div>

        {/* Intro */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">6月的東京限定：紫陽花景色🌸</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            提到日本的<strong>紫陽花（あじさい／Hydrangea）</strong>，大家會想到鎌倉的明月院或箱根登山電車，但其實<strong>東京都心也有免費且交通方便的紫陽花景點</strong>。台灣說繡球花、香港也叫紫陽花，指的是同一種花。這篇整理2個實際造訪過的地方，都免費，搭電車就能到。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            如果你的東京自由行剛好排在6月，別錯過這個<strong>期間限定</strong>的畫面。花期通常落在<strong>6月上旬〜下旬</strong>，梅雨季的雨後花色會更飽和，是攝影迷的黃金時段📸
          </p>
        </section>

        <PrepBannerCompact />

        {/* H2: 推薦 */}
        <h2 className="text-lg font-black text-stone-800 mb-4 piyo-h piyo-jump">東京紫陽花景點・2選</h2>

        {/* Spots */}
        <div className="space-y-8 mb-10">
          {spots.map((spot) => (
            <section key={spot.id} className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden">
              {/* Photos */}
              <div className="grid grid-cols-2 gap-0.5">
                {spot.images.map((src, i) => (
                  <div key={i} className="relative aspect-square bg-stone-100">
                    <Image
                      src={src}
                      alt={`${spot.name} - 東京繡球花景點`}
                      fill
                      sizes="50vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-purple-400 text-white flex items-center justify-center text-sm font-black shrink-0">
                    {spot.number}
                  </div>
                  <div>
                    <h3 className="text-base font-black text-stone-800 leading-tight">{spot.name}</h3>
                    <p className="text-xs text-stone-400">{spot.highlight}</p>
                  </div>
                </div>

                <p className="text-sm text-stone-600 leading-relaxed mb-3" dangerouslySetInnerHTML={{ __html: spot.intro }} />

                <div className="bg-purple-50 border border-purple-100 rounded-xl px-4 py-3 mb-3">
                  <p className="text-xs font-bold text-purple-500 mb-1">✨ 推薦（推介）給旅客的理由</p>
                  <p className="text-sm text-stone-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: spot.reason }} />
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  {spot.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-purple-50 text-purple-600 border border-purple-200 px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>

                <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
                  <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
                  <p className="text-xs text-stone-600 ib ib-pin">{spot.basicInfo.address}</p>
                  <MapButton q={spot.mapQ} />
                  <p className="text-xs text-stone-600 ib ib-train">{spot.basicInfo.access}</p>
                  <p className="text-xs text-stone-600 ib ib-yen">{spot.basicInfo.price}</p>
                  <p className="text-xs text-stone-600">🌸 花期：{spot.basicInfo.season}</p>
                  <p className="text-xs text-purple-600 font-semibold">💡 推薦：{spot.recommend}</p>
                </div>

                <a
                  href={spot.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
                >
                  🔗 查看官方資訊
                </a>
              </div>
            </section>
          ))}
        </div>

        {/* 旅遊小建議 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">賞紫陽花小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ 花期以<strong>6月中旬</strong>為顛峰，行程可以往這個時段靠近</li>
            <li>✅ 雨後花色會更飽和，帶把小傘反而是攝影加分項☔</li>
            <li>✅ 兩個景點都<strong>免費入場</strong>，適合排進東京市內散步行程</li>
            <li>✅ 白山神社的祭典，<strong>週六日攤位和活動比較多</strong>；想安靜拍照就選平日早上🎪</li>
            <li>✅ 兩處離得比較遠，同一天去的話，早上白山神社、下午台場比較順</li>
          </ul>
        </section>

        {/* 延伸閱讀 */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">延伸閱讀</h2>
          <div className="space-y-3">
            {relatedLinks.map((link) => (
              <Link key={link.href} href={link.href} className="block bg-amber-50 border border-yellow-100 rounded-xl px-4 py-3 hover:bg-amber-100 transition-colors">
                <p className="text-sm font-bold text-stone-700 mb-0.5">{link.label}</p>
                <p className="text-xs text-stone-500">{link.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        <FaqSection items={faqs} />

        <MapListCard list="tokyo" />
        <AuthorCard />
        <PrepBanner />

        {/* Back */}
        <div className="text-center mt-8">
          <Link href="/" className="inline-block text-sm text-stone-500 hover:text-stone-800 underline underline-offset-2">
            ← 返回首頁
          </Link>
        </div>

        <RelatedArticles slug="ajisai" exclude={["/skytree", "/tokyo-disney-around", "/tokyo-tower"]} />

      </article>
    </div>
  );
}
