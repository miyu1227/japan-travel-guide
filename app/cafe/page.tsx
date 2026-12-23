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
const PAGE_URL = "https://www.japantrippicks.com/cafe";
const OG_IMAGE = "/cafe/gelato-1.jpg";

export const metadata: Metadata = {
  title: "自由之丘咖啡廳・甜點推薦3選｜澀谷8分・貝果¥300起✅",
  description:
    "自由之丘（自由が丘）甜點咖啡廳3選：HAL'S BAGEL貝果¥300起、GELATERIA VITALI義式冰淇淋、GOOD CHEESE GOOD PIZZA。澀谷搭東橫線8〜12分・¥180，附營業時間。",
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
    title: "自由之丘咖啡廳・甜點推薦3選｜澀谷8分・貝果¥300起✅",
    description: "澀谷搭車8〜12分。貝果・義式冰淇淋・現做起司披薩3間☕",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "自由之丘咖啡推薦" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "自由之丘咖啡廳・甜點推薦3選｜澀谷8分・貝果¥300起✅",
    description: "澀谷搭車8〜12分。貝果・義式冰淇淋・現做起司披薩3間☕",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "自由之丘咖啡廳・甜點推薦3選｜澀谷8分・貝果¥300起✅",
  description: "自由之丘（自由が丘）甜點咖啡廳3選：HAL'S BAGEL貝果¥300起、GELATERIA VITALI義式冰淇淋、GOOD CHEESE GOOD PIZZA。澀谷搭東橫線8〜12分・¥180，附營業時間。",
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
    { "@type": "ListItem", position: 2, name: "咖啡廳推薦", item: PAGE_URL },
  ],
};

const shops = [
  {
    id: "bagel",
    number: 1,
    icon: "🥯",
    name: "HAL'S BAGEL 自由之丘店",
    subtitle: "Q彈有嚼勁的人氣貝果",
    url: "https://www.instagram.com/halsbagel_tokyo/",
    urlLabel: "Instagram",
    images: ["/cafe/bagel-1.jpg", "/cafe/bagel-2.jpg"],
    intro: "東京人氣貝果專門店，主打口感Q彈紮實的手工貝果。種類豐富，從原味到各種夾餡都有，選擇困難症發作（笑）。",
    reason: "很適合買了帶著，在自由之丘散步時當輕食。只有外帶、賣完就關門，建議早一點去✨",
    basicInfo: {
      address: "東京都目黒区自由が丘1-8-23 栗山ビル1F",
      access: "「自由が丘」站 徒步約3分・10:00〜17:00（賣完為止）・只有外帶",
      price: "原味¥300・夾餡約¥530〜¥730",
    },
    tags: ["🥯 必吃貝果", "🌅 早餐推薦", "📸 拍照打卡"],
    poyaComment: "這個真的很好吃！",
  },
  {
    id: "gelato",
    number: 2,
    icon: "🍨",
    name: "GELATERIA VITALI",
    subtitle: "正統義式冰淇淋",
    url: "https://www.vitali.jp/",
    urlLabel: "官方網站",
    images: ["/cafe/gelato-1.jpg", "/cafe/gelato-2.jpg"],
    intro: "來自義大利的正統義式冰淇淋店，口感濃郁綿密，甜度剛剛好，不會過甜。",
    reason: "逛街途中吃一球剛剛好，巧克力口味特別推薦🍫 算是自由之丘東京下午茶散步的必吃甜點之一，情侶或女生旅遊都很適合。",
    basicInfo: {
      address: "東京都目黒区自由が丘2-7-19",
      access: "「自由が丘」站正面口 徒步約7分・11:30〜19:00",
      price: "¥500〜¥900",
    },
    tags: ["🍦 義式冰淇淋", "🍫 巧克力必點", "💑 情侶推薦"],
    poyaComment: null,
  },
  {
    id: "pizza",
    number: 3,
    icon: "🍕",
    name: "GOOD CHEESE GOOD PIZZA 自由之丘店",
    subtitle: "現做起司披薩",
    url: "https://goodcheesegoodpizza.com/",
    urlLabel: "官方網站",
    images: ["/cafe/pizza-1.jpg", "/cafe/pizza-2.jpg"],
    intro: "使用店內現做新鮮起司的特色披薩店，起司的濃郁香氣讓人難忘🧀",
    reason: "喜歡起司的人一定會愛上這裡！拍照也很上相，很適合在東京咖啡店巡禮途中加入這間當正餐，CP值很高✨",
    basicInfo: {
      address: "東京都目黒区自由が丘2-17-8 3F",
      access: "「自由が丘」站 徒步約5分・11:00〜22:00（最後點餐21:00）",
      price: "¥800〜¥1,500",
    },
    tags: ["🧀 起司控必訪", "🍕 現做披薩", "✨ 新鮮食材"],
    poyaComment: null,
  },
];

const relatedLinks = [
  { href: "/ramen", label: "🍜 東京必吃拉麵推薦7選｜排隊名店・柚子鹽・家系", desc: "三軒茶屋無招牌名店・台場豚骨・六本木柚子鹽" },
  { href: "/spot", label: "🌿 東京野餐推薦｜新宿御苑＆代代木公園", desc: "悠閒散步的人氣公園完全指南" },
  { href: "/hakone", label: "🚃 箱根一日遊推薦｜從東京搭浪漫特快出發", desc: "美術館・足湯・神社的完美行程" },
];

const faqs = [
  { q: "自由之丘甜點推薦哪些？", a: "自由之丘是東京甜點店最密集的區域，這篇介紹的咖啡廳都有自家甜點；車站周邊還有蒙布朗發源店與多間洋菓子名店，下午茶時段人最多，建議開店後不久前往。" },
  { q: "自由之丘這3間店要走很遠嗎？", a: "不用。三間都在東急東橫線・大井町線「自由が丘」站徒步約3〜7分的範圍內，散步順走就能一次逛完。" },
  { q: "一個人預算大概多少？", a: "貝果約¥300〜¥730、義式冰淇淋（雪糕）約¥500〜¥900、現做起司（芝士）披薩約¥800〜¥1,500。三間都吃一輪大約¥2,000上下。" },
];


const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function JiyugaokaCafePage() {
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
          <span className="text-sm font-semibold text-stone-700 truncate">咖啡廳推薦</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-pink-100 text-pink-600 border border-pink-300 text-xs font-semibold px-3 py-1 rounded-full">☕ 咖啡廳</span>
          <span className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">📍 東京・自由之丘</span>
          <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際走訪</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          自由之丘咖啡廳・甜點｜<br />實際走訪3選☕
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3"><strong>自由之丘（自由が丘）</strong>離澀谷只要8〜12分，3間都從車站走得到👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🥯 HAL&apos;S BAGEL</span>
              <span className="text-right">10:00〜17:00・原味¥300</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍨 VITALI冰淇淋</span>
              <span className="text-right">11:30〜19:00・徒步7分</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍕 GOOD CHEESE</span>
              <span className="text-right">11:00〜22:00・徒步5分</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚃 從澀谷</span>
              <span className="text-right">東急東橫線 8〜12分・¥180</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚃 從新宿</span>
              <span className="text-right">轉1次車 約27分・¥380</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">⏱️ 停留</span>
              <span className="text-right">半天剛好</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 2026年12月查詢。貝果賣完就關門，VITALI年末年始會休息較久，先看官網。</p>
        </section>

        {/* Why Jiyugaoka */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">為什麼要去自由之丘喝咖啡？</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            說到東京咖啡推薦（推介），很多人第一個想到的是澀谷或表參道——但其實<strong>自由之丘</strong>才是真正適合慢慢享受的地方☕
          </p>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            這裡街道安靜、充滿歐式氛圍，走幾步就能發現隱藏版的東京咖啡店。不趕行程、不擠人群，非常適合安排半天的悠閒散步。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            這次實際走訪了3間人氣店，整理成最實用的自由之丘咖啡指南👇
          </p>
        </section>

        <PrepBannerCompact />

        {/* H2: 自由之丘咖啡推薦 */}
        <h2 className="text-lg font-black text-stone-800 mb-4 piyo-h piyo-jump">自由之丘咖啡推薦・3間必去</h2>

        {/* Shops */}
        <div className="space-y-8 mb-10">
          {shops.map((shop) => (
            <section key={shop.id} className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden">
              {/* Photos */}
              <div className="grid grid-cols-2 gap-0.5">
                {shop.images.map((src, i) => (
                  <div key={i} className="relative aspect-[4/3] bg-stone-100">
                    <Image
                      src={src}
                      alt={`${shop.name} - 自由之丘咖啡`}
                      fill
                      sizes="50vw"
                      className="object-cover"
                      {...(shop.number === 1 && i === 0 ? { priority: true } : {})}
                    />
                  </div>
                ))}
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Shop title */}
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-pink-400 text-white flex items-center justify-center text-sm font-black shrink-0">
                    {shop.number}
                  </div>
                  <div>
                    <h3 className="text-base font-black text-stone-800 leading-tight">{shop.name}</h3>
                    <p className="text-xs text-stone-400">{shop.subtitle}</p>
                  </div>
                </div>

                {/* 介紹 */}
                <p className="text-sm text-stone-600 leading-relaxed mb-2">{shop.intro}</p>

                {/* 推薦理由 */}
                <div className="bg-pink-50 border border-pink-100 rounded-xl px-4 py-3 mb-3">
                  <p className="text-xs font-bold text-pink-600 mb-1">✨ 推薦給旅客的理由</p>
                  <p className="text-sm text-stone-600 leading-relaxed">{shop.reason}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {shop.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-pink-50 text-pink-700 border border-pink-200 px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>

                {/* ぽやぴよコメント */}
                {shop.poyaComment && (
                  <div className="flex items-center gap-2 bg-yellow-50 border border-yellow-200 rounded-xl px-3 py-2 mb-3">
                    <span className="text-lg shrink-0">🐥</span>
                    <p className="text-xs text-stone-600 font-medium">「{shop.poyaComment}」</p>
                  </div>
                )}

                {/* 基本情報 */}
                <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
                  <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
                  <p className="text-xs text-stone-600 ib ib-pin">{shop.basicInfo.address}</p>
                  <MapButton name={shop.name} address={shop.basicInfo.address} />
                  <p className="text-xs text-stone-600 ib ib-train">{shop.basicInfo.access}</p>
                  <p className="text-xs text-stone-600 ib ib-yen">{shop.basicInfo.price}</p>
                </div>

                <a
                  href={shop.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
                >
                  🔗 {shop.urlLabel}
                </a>
              </div>
            </section>
          ))}
        </div>

        {/* How to get there */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-walk">怎麼去自由之丘？</h2>
          <div className="space-y-2 text-sm text-stone-600">
            <p>🚃 <strong>從澀谷出發</strong>：東急東橫線 約8〜12分鐘・¥180</p>
            <p>🚃 <strong>從新宿出發</strong>：轉1次車 約27分鐘・¥380</p>
            <p>🚃 <strong>從品川出發</strong>：轉乘東急大井町線 約26分鐘・¥340</p>
            <p className="text-xs text-stone-400 mt-2">※ 建議用 Google Map 查詢當日最快路線</p>
          </div>
        </section>

        {/* Travel tips */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">旅遊小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ 建議安排半天，慢慢逛才能感受氛圍</li>
            <li>✅ 平日人少，拍照更方便</li>
            <li>✅ 天氣好的時候最適合，帶相機來✨</li>
            <li>✅ 附近也有很多甜點（甜品）店，可以一間一間逛</li>
          </ul>
        </section>

        {/* ぽやぴよ總結 */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            自由之丘真的很適合慢慢逛✨ 不只東京咖啡店多，整個氛圍也很歐式舒服。<br />
            如果來東京旅遊，很推薦安排半天來這裡散步＋享受東京下午茶！
          </p>
          <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-0.5">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「這裡真的很適合約會或拍照！半天散步行程完美✨」</p>
            </div>
          </div>
        </div>

        <FaqSection items={faqs} />

        <MapListCard list="tokyo" />
        <AuthorCard />
        <PrepBanner />

        {/* 延伸閱讀 */}
        <section>
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">📚 延伸閱讀</h2>
          <div className="space-y-3">
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between bg-white border border-stone-100 rounded-2xl px-4 py-3 shadow-sm hover:border-yellow-300 transition-colors"
              >
                <div>
                  <p className="text-sm font-bold text-stone-800">{link.label}</p>
                  <p className="text-xs text-stone-400">{link.desc}</p>
                </div>
                <span className="text-stone-300 text-sm">›</span>
              </Link>
            ))}
          </div>
        </section>

        <RelatedArticles slug="cafe" exclude={["/hakone", "/ramen", "/spot"]} />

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
