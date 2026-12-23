import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PrepBanner from "../components/PrepBanner";
import AuthorCard from "../components/AuthorCard";
import RelatedArticles from "../components/RelatedArticles";
import FaqSection from "../components/FaqSection";
import MapButton from "../components/MapButton";
import MapListCard from "../components/MapListCard";
import { photoStyle } from "@/lib/photoDims";

const PAGE_URL = "https://www.japantrippicks.com/kyoto-ramen";
const OG_IMAGE = "/kyoto-ramen/mita-1.jpg";

export const metadata: Metadata = {
  title: "京都沾麵・拉麵推薦｜四條站1分三田製麵所 菜單價格✅實吃",
  description:
    "京都市區的沾麵推薦：三田製麵所 京都四條烏丸店，沾麵¥960起、200g到500g同價。四條站4號出口1分，9:00〜22:30，附菜單價格、麵量、點餐方式與年末年始時間。",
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
    title: "京都沾麵・拉麵推薦｜四條站1分三田製麵所 菜單價格✅實吃",
    description: "京都四條站1分的沾麵🍜 ¥960起、麵量200g〜500g同價",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, alt: "三田製麵所 京都四條烏丸店的全部加料沾麵" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "京都沾麵・拉麵推薦｜四條站1分三田製麵所 菜單價格✅實吃",
    description: "京都四條站1分的沾麵🍜 ¥960起、麵量200g〜500g同價",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "京都沾麵・拉麵推薦｜四條站1分三田製麵所 菜單價格✅實吃",
  description:
    "京都市區的沾麵推薦：三田製麵所 京都四條烏丸店，沾麵¥960起、200g到500g同價。四條站4號出口1分，9:00〜22:30，附菜單價格、麵量、點餐方式與年末年始時間。",
  url: PAGE_URL,
  inLanguage: ["zh-TW", "zh-HK"],
  author: { "@type": "Person", name: "ぽやぴよ", url: "https://www.japantrippicks.com/about" },
  publisher: { "@type": "Organization", name: "Japan Trip Picks", url: "https://www.japantrippicks.com" },
  datePublished: "2026-12-10T00:00:00+09:00",
  dateModified: "2026-12-23T00:00:00+09:00",
  image: `https://www.japantrippicks.com${OG_IMAGE}`,
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首頁", item: "https://www.japantrippicks.com" },
    { "@type": "ListItem", position: 2, name: "三田製麵所 京都四條烏丸", item: PAGE_URL },
  ],
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "つけ麺専門店 三田製麺所 京都四条烏丸店",
  servesCuisine: "つけ麺（沾麵）",
  address: {
    "@type": "PostalAddress",
    streetAddress: "下京区烏丸通綾小路下る二帖半敷町643-1",
    addressLocality: "京都市",
    addressRegion: "京都府",
    postalCode: "600-8412",
    addressCountry: "JP",
  },
  telephone: "+81-75-585-2432",
  url: "https://www.mita-seimen.com/",
  priceRange: "¥900〜¥1,500",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "09:00",
      closes: "22:30",
    },
  ],
};

const photos = [
  { src: "/kyoto-ramen/mita-1.jpg", alt: "三田製麵所 京都四條烏丸店的全部加料沾麵（叉燒・溏心蛋・筍乾・海苔）與桌上5種調味料" },
  { src: "/kyoto-ramen/mita-2.jpg", alt: "三田製麵所 京都四條烏丸店的外觀與紅色門簾" },
  { src: "/kyoto-ramen/mita-3.jpg", alt: "三田製麵所 京都四條烏丸店門口的菜單看板（附英文・簡體中文）" },
];

const menu = [
  { name: "沾麵（つけ麺）", price: "¥960", note: "最基本的豚骨魚介沾麵" },
  { name: "特濃沾麵（特濃つけ麺）", price: "¥1,110", note: "店家標「王道」的招牌，湯更濃" },
  { name: "全部加料沾麵（全部のせつけ麺）", price: "¥1,370", note: "叉燒・溏心蛋・筍乾・海苔全部加" },
  { name: "旨辣沾麵（旨辛つけ麺）", price: "¥1,060", note: "加自家製辣油，加辣 +¥100" },
  { name: "旨辣特濃沾麵（旨辛特濃つけ麺）", price: "¥1,210", note: "特濃湯頭＋辣" },
  { name: "鯛魚高湯鹽味沾麵（鯛だし塩つけ麺）", price: "¥930", note: "清爽系，不吃重口味的人選這個" },
  { name: "中華拉麵（豚骨魚介／澄清鹽味）", price: "各¥960", note: "不想吃沾麵也有湯麵" },
];

const noodleSizes = [
  { size: "小盛", gram: "200g", price: "同價" },
  { size: "並盛", gram: "300g", price: "同價" },
  { size: "中盛", gram: "400g", price: "同價" },
  { size: "大盛", gram: "500g", price: "同價" },
  { size: "特盛", gram: "800g", price: "+¥300" },
  { size: "超特盛", gram: "1kg", price: "+¥450" },
];

const faqs = [
  {
    q: "三田製麵所是什麼店？",
    a: "2008年在東京港區三田開出第一間的沾麵（つけ麺，簡體寫作沾面）專門店，現在全日本有50間左右。京都四條烏丸店是京都府的第一間，2024年9月開幕。",
  },
  {
    q: "三田製麵所京都店一碗多少錢？",
    a: "看店門口的菜單：沾麵¥960、特濃沾麵¥1,110、全部加料沾麵¥1,370、旨辣沾麵¥1,060、鯛魚高湯鹽味沾麵¥930。麵量從小盛200g到大盛500g都是同一個價錢，特盛800g +¥300、超特盛1kg +¥450。",
  },
  {
    q: "麵量要點多少？",
    a: "並盛就有300g，比一般拉麵多。女生或食量普通的人點小盛（200g）或並盛就很飽；反正到大盛500g都同價，很會吃的人可以直接點大盛。",
  },
  {
    q: "不會日文怎麼點餐？可以刷卡嗎？",
    a: "門口的菜單看板有英文和簡體中文標示。開幕時官方公告寫著是用桌上的QR碼以手機點餐，畫面有英文・簡體中文・韓文，沒有手機也可以口頭點。付款可以用信用卡（VISA・Mastercard・JCB・銀聯等）、Suica等交通IC卡、iD・QUICPay，也收現金。",
  },
  {
    q: "營業時間和交通？",
    a: "官網寫每天09:00〜22:30（L.O. 22:00）。2026-27年末年始是12月31日9:00〜15:30、1月1日12:00〜21:00，1月2日起照常。地下鐵烏丸線「四條」站4號出口走1分鐘，阪急京都線「烏丸」站走約3分鐘。",
  },
  {
    q: "京都拉麵是什麼口味？",
    a: "京都拉麵其實意外地重口味，以背脂醬油、濃稠的雞白湯為代表。三田製麵所是東京來的豚骨魚介沾麵，跟京都在地系不一樣，適合想在京都吃一碗濃厚沾麵、又不想排隊找店的時候。",
  },
];

const relatedLinks = [
  { href: "/kansai-ramen", label: "🍜 大阪沾麵推薦｜肥後橋つじ田的濃厚豚骨魚介沾麵", desc: "濃厚沾麵¥1,050・酢橘與黑七味三段吃法" },
  { href: "/kyoto-cafe", label: "☕ 藍瓶咖啡 京都六角｜Blue Bottle 百年町家咖啡廳", desc: "四條烏丸走路可到的町家咖啡" },
  { href: "/ramen", label: "🍜 東京必吃拉麵推薦｜排隊名店・柚子鹽・家系", desc: "東京的拉麵・沾麵名店整理" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function KyotoRamenArticle() {
  return (
    <div className="min-h-screen bg-amber-50 wagara font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Header */}
      <header className="sticky top-16 z-40 bg-white/90 backdrop-blur-md border-b border-yellow-100 shadow-sm">
        <div className="max-w-2xl xl:max-w-[920px] mx-auto px-4 h-14 flex items-center gap-3">
          <Link href="/" className="text-stone-500 hover:text-stone-800 transition-colors text-sm flex items-center gap-1">
            ← 返回
          </Link>
          <span className="text-stone-300">|</span>
          <span className="text-sm font-semibold text-stone-700 truncate">京都拉麵・沾麵</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-red-100 text-red-600 border border-red-300 text-xs font-semibold px-3 py-1 rounded-full">🍜 沾麵・拉麵</span>
          <span className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">📍 京都・四條烏丸</span>
          <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際吃過</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          京都沾麵・拉麵推薦｜<br />三田製麵所 四條烏丸店🍜
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23（價格為2026年12月店門口菜單）</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3">在京都市區想吃<strong>濃厚的沾麵（つけ麺）</strong>，<strong>四條站走1分鐘的三田製麵所</strong>很方便，早上9點就開👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍜 沾麵</span>
              <span className="text-right">¥960（200g〜500g同價）</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🔥 特濃沾麵</span>
              <span className="text-right">¥1,110</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🥩 全部加料</span>
              <span className="text-right">¥1,370</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🕘 營業</span>
              <span className="text-right">9:00〜22:30（最後點餐22:00）</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🚇 交通</span>
              <span className="text-right">地下鐵四條站4號出口 1分</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🎍 年末年始</span>
              <span className="text-right">12/31〜15:30・1/1 12:00〜21:00</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 價格是2026年12月店門口的菜單，年末年始時間來自官網。1/2起照常營業。</p>
        </section>

        {/* Intro */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">逛完四條烏丸，來一碗濃厚沾麵</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            京都的美食大家先想到的是抹茶、湯豆腐、懷石料理，但<strong>京都拉麵（京都ラーメン）</strong>其實意外地重口味，是日本拉麵迷會專程來吃的城市🍜 這次吃的是從東京來的沾麵專門店<strong>「三田製麵所 京都四條烏丸店」</strong>，地下鐵四條站出口走1分鐘就到。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            這篇寫給<strong>在京都市區想吃一碗不踩雷的拉麵・沾麵</strong>的台灣・香港旅人。<strong>你會知道</strong>：菜單與價格（沾麵¥960起）、200g〜500g同價的麵量怎麼選、營業時間與交通、怎麼點餐和付款。
          </p>
          <div className="mt-3 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3">
            <p className="text-xs text-stone-600">
              🏯 在大阪也想吃沾麵？請看 <Link href="/kansai-ramen" className="text-blue-600 underline underline-offset-2 font-semibold">大阪沾麵推薦｜肥後橋つじ田的濃厚豚骨魚介沾麵</Link>
            </p>
          </div>
        </section>

        {/* Shop card */}
        <h2 className="text-lg font-black text-stone-800 mb-4 piyo-h piyo-jump">京都沾麵推薦・推介（實際吃過）</h2>

        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            {photos.map((p, i) => (
              <div key={p.src} className="relative bg-stone-100" style={photoStyle(p.src)}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="33vw"
                  className="object-cover"
                  {...(i === 0 ? { priority: true } : {})}
                />
              </div>
            ))}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center text-sm font-black shrink-0">1</div>
              <div>
                <h3 className="text-base font-black text-stone-800">三田製麵所 京都四條烏丸店</h3>
                <span className="text-xs text-stone-400">Mita Seimenjo Kyoto Shijo Karasuma（つけ麺専門店 三田製麺所）</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              <strong>2008年</strong>在東京港區三田開出第一間的沾麵專門店，現在全日本有50間左右，京都四條烏丸店是<strong>京都府的第一間</strong>（2024年9月開幕）。紅色門簾上畫著稻穗的家紋，1樓是吧台、2樓是桌位，一個人或帶朋友來都好坐。
            </p>

            <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-red-500 mb-1">✨ 推薦給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                這次點的是<strong>全部加料沾麵（¥1,370）</strong>：粗麵上鋪滿叉燒、兩顆溏心蛋、粗筍乾和海苔，沾醬是豚骨魚介的濃湯，上面還放了一大匙<strong>魚粉</strong>，攪開後鰹魚香整個出來🐟 最佛心的是<strong>小盛200g到大盛500g都同一個價錢</strong>，食量小的人不浪費、很會吃的人也不用多付錢。桌上有<strong>鰹魚鹽、三味辣椒、蒜味七味、粗粒黑胡椒、香料醋</strong>5種調味料，吃到一半可以自己換口味。
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🍜 豚骨魚介沾麵", "⚖️ 200g〜500g同價", "🚇 四條站1分", "🌅 早上9點開", "💳 可刷卡・IC卡", "🈯 菜單有簡中"].map((t) => (
                <span key={t} className="text-xs bg-red-50 text-red-700 border border-red-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">京都市下京區烏丸通綾小路下る二帖半敷町643-1（〒600-8412）</p>
              <MapButton name="三田製麺所 京都四条烏丸店" address="京都府京都市下京区烏丸通綾小路下る二帖半敷町643-1" />
              <p className="text-xs text-stone-600 ib ib-train">地下鐵烏丸線「四條」站4號出口 徒步1分／阪急京都線「烏丸」站 徒步約3分</p>
              <p className="text-xs text-stone-600 ib ib-clock">每天 09:00〜22:30（L.O. 22:00）・年底年初時間另行公告</p>
              <p className="text-xs text-stone-600 ib ib-yen">沾麵 ¥960〜¥1,370（小盛〜大盛同價）</p>
              <p className="text-xs text-stone-600">💳 信用卡（VISA・Mastercard・JCB・銀聯等）・Suica等交通IC卡・iD・QUICPay・現金</p>
              <p className="text-xs text-stone-600">🪑 1F吧台11席・2F桌位26席</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600">早上9點就開，<strong>可以當早午餐</strong>；沾麵吃完跟店員要特製的鰹魚高湯，倒進剩下的沾醬就能把湯喝完</p>
            </div>

            <a
              href="https://www.mita-seimen.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
            >
              🔗 官方網站
            </a>
          </div>
        </section>

        {/* Menu */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">菜單與價格（2026年12月店門口看板）</h2>
          <div className="space-y-2 mb-4">
            {menu.map((m) => (
              <div key={m.name} className="flex items-start justify-between gap-3 border-b border-stone-100 pb-2">
                <div>
                  <p className="text-sm font-bold text-stone-700">{m.name}</p>
                  <p className="text-xs text-stone-500">{m.note}</p>
                </div>
                <span className="text-sm font-black text-red-500 shrink-0">{m.price}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-stone-500 leading-relaxed">
            加點：溏心蛋叉燒 ¥310・叉燒 ¥160・溏心蛋 ¥150・筍乾 ¥240・全部加料 ¥410。套餐：沾麵＋炸雞2塊 +¥300、＋蔥花飯 +¥300。價格會調整，以店內為準。
          </p>
        </section>

        {/* Noodle size */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">麵量怎麼選？200g到500g都同價</h2>
          <div className="grid grid-cols-3 gap-2 mb-3">
            {noodleSizes.map((s) => (
              <div key={s.size} className="bg-amber-50 border border-amber-100 rounded-xl px-3 py-2 text-center">
                <p className="text-sm font-black text-stone-700">{s.size}</p>
                <p className="text-xs text-stone-500">{s.gram}</p>
                <p className={`text-xs font-bold ${s.price === "同價" ? "text-green-600" : "text-red-500"}`}>{s.price}</p>
              </div>
            ))}
          </div>
          <ul className="space-y-1.5 text-sm text-stone-600">
            <li>🍜 <strong>並盛就有300g</strong>，比一般拉麵多，食量普通點小盛或並盛就很飽</li>
            <li>💪 很會吃的人直接點<strong>大盛500g</strong>，不用加錢</li>
            <li>🚫 店家寫著<strong>不能多人分食一份麵</strong>，要一人點一份</li>
          </ul>
        </section>

        {/* Tips */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">京都吃沾麵・拉麵小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ 沾麵是<strong>一口麵沾一點醬</strong>，不要把麵全倒進去，會太鹹</li>
            <li>✅ 一個人來坐<strong>1樓吧台</strong>、多人同行可以上<strong>2樓桌位</strong>，帶小孩也有兒童餐</li>
            <li>✅ 從四條烏丸走到錦市場約5〜10分，可以排在逛錦市場・河原町的前後</li>
            <li>✅ 京都在地的拉麵是<strong>背脂醬油、濃稠雞白湯</strong>系，想比較的話可以兩種都吃吃看</li>
            <li>✅ 這間可以刷卡和用IC卡，不過京都老店不少只收現金，身上還是帶點日幣（日圓）</li>
          </ul>
        </section>

        {/* ぽやぴよ */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            京都不是只有和食，逛累了來一碗濃厚沾麵也很幸福✨<br />
            車站出口就到、早上就開、可以刷卡，旅行中很好安排的一間。
          </p>
          <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-0.5">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「大盛都同價，ぽやぴよ每次都忍不住點大一號🍜」</p>
            </div>
          </div>
        </div>

        <FaqSection items={faqs} />

        <MapListCard list="kansai" />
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

        <RelatedArticles slug="kyoto-ramen" exclude={["/kansai-ramen", "/kyoto-cafe", "/ramen"]} />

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
