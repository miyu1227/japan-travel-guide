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
const PAGE_URL = "https://www.japantrippicks.com/tokyo-cookies";
const OG_IMAGE = "/tokyo-cookies/kayanuma-1.jpg";

export const metadata: Metadata = {
  title: "東京伴手禮推薦｜赤坂必買手工餅乾・價錢與預約✅實購",
  description:
    "赤坂必買的手工餅乾Zuckerbäckerei Kayanuma：餅乾罐¥4,320起，可以放2週。附電話預約方式、限購數量、營業時間、年末年始休息日，以及從銀座・東京站怎麼去。",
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
    title: "東京伴手禮推薦｜赤坂必買手工餅乾・價錢與預約✅實購",
    description: "赤坂手工餅乾罐¥4,320起🍪 預約方式・限購・營業時間",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "東京伴手禮推薦・ツッカベッカライ カヤヌマ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "東京伴手禮推薦｜赤坂必買手工餅乾・價錢與預約✅實購",
    description: "赤坂手工餅乾罐¥4,320起🍪 預約方式・限購・營業時間",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "東京伴手禮推薦｜赤坂必買手工餅乾・價錢與預約✅實購",
  description: "赤坂必買的手工餅乾Zuckerbäckerei Kayanuma：餅乾罐¥4,320起，可以放2週。附電話預約方式、限購數量、營業時間、年末年始休息日，以及從銀座・東京站怎麼去。",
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
    { "@type": "ListItem", position: 2, name: "伴手禮推薦", item: PAGE_URL },
  ],
};

const relatedLinks = [
  { href: "/cafe", label: "☕ 自由之丘咖啡推薦｜東京必去咖啡散步地區", desc: "貝果・義式冰淇淋・起司披薩" },
  { href: "/ramen", label: "🍜 東京必吃拉麵推薦7選｜排隊名店・柚子鹽・家系", desc: "三軒茶屋無招牌名店・台場豚骨・六本木柚子鹽" },
  { href: "/museum", label: "🎨 東京美術館推薦｜國立新美術館＆根津美術館", desc: "現代建築・日本庭園" },
];

export default function TokyoCookiesPage() {
  return (
    <div className="min-h-screen bg-amber-50 wagara font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Header */}
      <header className="sticky top-16 z-40 bg-white/90 backdrop-blur-md border-b border-yellow-100 shadow-sm">
        <div className="max-w-2xl xl:max-w-[920px] mx-auto px-4 h-14 flex items-center gap-3">
          <Link href="/" className="text-stone-500 hover:text-stone-800 text-sm">← 返回</Link>
          <span className="text-stone-300">|</span>
          <span className="text-sm font-semibold text-stone-700 truncate">伴手禮推薦</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-orange-100 text-orange-700 border border-orange-300 text-xs font-semibold px-3 py-1 rounded-full">🍪 伴手禮（手信）</span>
          <span className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">📍 東京・赤坂</span>
          <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際購買</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          東京伴手禮推薦｜<br />赤坂必買的手工餅乾罐🍪
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3">赤坂的<strong>Kayanuma</strong>餅乾罐，<strong>最好先打電話預約</strong>，店裡不一定有現貨👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍪 價錢</span>
              <span className="text-right">¥4,320／¥5,400／¥6,480</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">📅 保存</span>
              <span className="text-right">購買日起2週</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">📞 預約</span>
              <span className="text-right">03-3582-5689（最多8罐）</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🛍️ 沒預約</span>
              <span className="text-right">一組最多3罐，賣完為止</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🕚 時間</span>
              <span className="text-right">11:00〜16:00</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚫 公休</span>
              <span className="text-right">週日・週一・國定假日</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🎍 年末年始</span>
              <span className="text-right">12/27〜1/5休</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚇 銀座</span>
              <span className="text-right">銀座線5分到溜池山王・¥180</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 2026年12月官網資訊，含稅。今年的預約已經額滿。不寄送，只能到店裡拿。</p>
        </section>

        {/* Intro */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">來東京旅遊，帶什麼伴手禮回去最有面子？</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            來日本旅遊，<strong>伴手禮</strong>是行程中很重要的一環🎁 不想買到處都有的觀光零食？那就試試東京當地人才知道的<strong>高級手工餅乾（曲奇）</strong>。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            這次推薦（推介）的是位於赤坂的老字號甜點（甜品）名店<strong>「ツッカベッカライ カヤヌマ」</strong>——由奧地利國家認證甜點大師手工製作，需要<strong>預約才能買到</strong>的超人氣餅乾禮盒✨ 不論送禮或自用，都是最有品味的選擇。
          </p>
        </section>

        <PrepBannerCompact />

        {/* Shop */}
        <h2 className="text-lg font-black text-stone-800 mb-4 piyo-h piyo-jump">東京伴手禮推薦（持續更新中）</h2>

        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            <div className="relative bg-stone-100" style={photoStyle("/tokyo-cookies/kayanuma-1.jpg")}>
              <Image
                src="/tokyo-cookies/kayanuma-1.jpg"
                alt="ツッカベッカライ カヤヌマ - 東京伴手禮推薦"
                fill
                sizes="100vw"
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center text-sm font-black shrink-0">★</div>
              <div>
                <h3 className="text-base font-black text-stone-800">ツッカベッカライ カヤヌマ</h3>
                <span className="text-xs text-stone-400">Zuckerbäckerei Kayanuma</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              1987年創業，由<strong>奧地利國家認證</strong>的日本人甜點大師所開設。店名來自德語「Zucker（糖）+ Bäckerei（烘焙坊）」，是赤坂在地人心目中的頂級甜點名店。外觀以奧地利國旗為標誌，店內充滿歐式高級感。
            </p>

            {/* 推薦理由 */}
            <div className="bg-orange-50 border border-orange-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-orange-600 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                招牌<strong>餅乾禮盒</strong>有三種口味：<strong>香草・巧克力・肉桂</strong>，每一片都是手工製作🍪 入口即化、酥鬆細緻，帶有濃郁奶油香氣，甜度恰到好處。黑色高級包裝非常適合送禮，送給家人朋友絕對會被稱讚！因為是手工製作、數量有限，建議出發前先<strong>電話預約</strong>📞
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {["🍪 手工餅乾", "🎁 送禮首選", "📞 需預約", "🇦🇹 奧地利認證"].map((t) => (
                <span key={t} className="text-xs bg-orange-50 text-orange-700 border border-orange-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            {/* 推薦菜單 */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-amber-700 mb-2">🍽️ 推薦商品</p>
              <ul className="text-xs text-stone-600 space-y-1">
                <li>・餅乾罐 A罐¥4,320／B罐¥5,400／C罐¥6,480（含稅）</li>
                <li>・加包裝 ＋¥380</li>
                <li>・口味：香草（Vanille）・巧克力（Schokolade）・肉桂（Zimt）</li>
              </ul>
            </div>

            {/* 基本資訊 */}
            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">東京都港區赤坂1-4-5</p>
              <MapButton name="ツッカベッカライ カヤヌマ" address="東京都港區赤坂1-4-5" />
              <p className="text-xs text-stone-600 ib ib-train">東京メトロ銀座線・南北線「溜池山王」駅9號出口 徒歩約2分</p>
              <p className="text-xs text-stone-600 ib ib-clock">11:00〜16:00（週日・週一・國定假日公休）</p>
              <p className="text-xs text-stone-600 ib ib-yen">餅乾罐 ¥4,320〜6,480</p>
              <p className="text-xs text-stone-600">📞 03-3582-5689（可電話預約到下個月底，最多8罐）</p>
              <p className="text-xs text-stone-600">💳 僅收現金</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600">數量有限，建議出發前先電話預約。沒預約的話一組最多買3罐。2026年的預約已額滿，12/27〜1/5休息</p>
            </div>

            <a
              href="http://www.z-kayanuma.com/menu2.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
            >
              🔗 官方網站
            </a>
          </div>
        </section>

        {/* 東京伴手禮文化 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">關於日本的「手土產」文化</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            在日本，帶回<strong>「手土產（てみやげ／お土産）」</strong>是重要的社交禮儀🎁 從商務拜訪到探親、旅行歸來送同事，都會挑選有地方特色＆包裝精美的甜點。因此日本的手工餅乾、和菓子、洋菓子文化發達，各地都有代表性的伴手禮品牌。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            東京作為日本首都，匯集了全國各地的伴手禮，也孕育出<strong>「銀座木村家」「銀座千疋屋」「toraya」</strong>等百年老店，以及新一代設計感十足的品牌。挑選時可以優先考慮：<strong>常溫可保存＆包裝精美＆單獨包裝</strong>——這三點是好伴手禮的關鍵。
          </p>
        </section>

        {/* 其他東京伴手禮推薦 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">其他東京人氣伴手禮</h2>
          <div className="space-y-2 text-sm text-stone-600">
            <p>🍯 <strong>東京香蕉（東京ばな奈）</strong> — 東京車站就買得到，最經典的東京伴手禮</p>
            <p>🍪 <strong>NEW YORK PERFECT CHEESE</strong> — 東京車站高人氣起司（芝士）餅乾</p>
            <p>🎂 <strong>PRESS BUTTER SAND</strong> — 焦糖奶油夾心餅，包裝時尚</p>
            <p>🍰 <strong>Pierre Marcolini 生chocolat</strong> — 比利時巧克力大師，銀座本店</p>
            <p>🥮 <strong>ヨックモック（YOKU MOKO）</strong> — 蛋捲餅乾世界知名，藍色鐵盒經典</p>
            <p>🍡 <strong>とらや（Toraya）</strong> — 500年歷史和菓子老舖，最中＆羊羹是招牌</p>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-hatena">常見問題 FAQ</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 保存期限多久？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Kayanuma的餅乾罐是<strong>購買日起2週</strong>，建議排在回國前幾天去拿。其他伴手禮看包裝上的日期，夏天避免高溫。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 帶回台灣・香港會壞嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                只要是<strong>密封包裝的常溫食品</strong>基本上沒問題。飛機行李託運或手提都可以。避開<strong>生鮮＆奶油含量高</strong>的商品（如生chocolat）。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 東京車站有哪些伴手禮店？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                東京車站的<strong>「Gransta（グランスタ）」＆「東京銘品館」</strong>集中販售東京代表伴手禮，回程前來一次採買最有效率。營業時間8:00〜22:00。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 預算大概多少？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                單盒<strong>¥1,000〜¥3,000</strong>是常見範圍，Kayanuma的餅乾罐是¥4,320起。高級品牌如Pierre Marcolini可達¥5,000以上。多人分享建議選<strong>小包裝＋多顆入</strong>的款式，方便分送。
              </p>
            </div>
          </div>
        </section>

        {/* 旅遊小建議 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">買伴手禮小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ 一定要<strong>事先電話預約</strong>，直接去可能會撲空</li>
            <li>✅ 僅收現金，記得準備好日幣（日圓）💴</li>
            <li>✅ 營業時間到16:00，建議安排在中午前後前往</li>
            <li>✅ 餅乾常溫保存即可，適合帶回台灣送禮</li>
            <li>✅ 附近就是溜池山王・赤坂，可以順便散步觀光</li>
          </ul>
        </section>

        {/* ぽやぴよ */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            需要預約才買得到的手工餅乾，光是這一點就讓人覺得特別珍貴✨<br />
            送給重要的人，絕對是最有品味的東京伴手禮！
          </p>
          <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-0.5">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「入口即化的餅乾，一打開黑色禮盒的瞬間就覺得好高級🍪」</p>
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

        <RelatedArticles slug="tokyo-cookies" exclude={["/cafe", "/museum", "/ramen"]} />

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
