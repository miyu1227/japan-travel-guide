import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PrepBanner from "../components/PrepBanner";
import AuthorCard from "../components/AuthorCard";
import RelatedArticles from "../components/RelatedArticles";
import { photoStyle } from "@/lib/photoDims";

import MapButton from "../components/MapButton";
import MapListCard from "../components/MapListCard";
const PAGE_URL = "https://www.japantrippicks.com/conrad-osaka";
const OG_IMAGE = "/conrad-osaka/atmos-1.jpg";

const KLOOK_CONRAD_STAY =
  "https://affiliate.klook.com/redirect?aid=124502&aff_adid=1381759&k_site=https%3A%2F%2Fwww.klook.com%2Fzh-TW%2Fhotels%2Fdetail%2F282449-conrad-osaka%2F";

export const metadata: Metadata = {
  title: "大阪自助餐推介｜康萊德酒店40樓Atmos價錢・時段✅實訪",
  description:
    "大阪酒店自助餐推介：康萊德大阪40樓Atmos。平日午餐¥7,200、晚餐¥8,800，週末午餐¥8,200起，草莓甜點自助餐¥8,300。肥後橋站直結，附飯店年末年始價格與訂位重點。",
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
    title: "大阪自助餐推介｜康萊德酒店40樓Atmos價錢・時段✅實訪",
    description: "康萊德大阪40樓的景觀自助餐，午餐¥7,200起🥂附時段與年末年始價格",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "康萊德大阪 Atmos Italian Dining 挑高用餐空間" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "大阪自助餐推介｜康萊德酒店40樓Atmos價錢・時段✅實訪",
    description: "康萊德大阪40樓的景觀自助餐，午餐¥7,200起🥂附時段與年末年始價格",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "大阪自助餐推介｜康萊德酒店40樓Atmos價錢・時段✅實訪",
  description: "大阪酒店自助餐推介：康萊德大阪40樓Atmos。平日午餐¥7,200、晚餐¥8,800，週末午餐¥8,200起，草莓甜點自助餐¥8,300。肥後橋站直結，附飯店年末年始價格與訂位重點。",
  url: PAGE_URL,
  inLanguage: ["zh-TW", "zh-HK"],
  author: { "@type": "Person", name: "ぽやぴよ", url: "https://www.japantrippicks.com/about" },
  publisher: { "@type": "Organization", name: "Japan Trip Picks", url: "https://www.japantrippicks.com" },
  datePublished: "2026-08-12T00:00:00+09:00",
  dateModified: "2026-12-23T00:00:00+09:00",
  image: `https://www.japantrippicks.com${OG_IMAGE}`,
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首頁", item: "https://www.japantrippicks.com" },
    { "@type": "ListItem", position: 2, name: "康萊德大阪 Atmos", item: PAGE_URL },
  ],
};

const photos = [
  { src: "/conrad-osaka/atmos-1.jpg", alt: "康萊德大阪 Atmos Italian Dining 挑高用餐空間與螺旋吊燈" },
  { src: "/conrad-osaka/atmos-2.jpg", alt: "Atmos Italian Dining 的幾何磁磚牆與開放式廚房" },
  { src: "/conrad-osaka/atmos-3.jpg", alt: "康萊德大阪自助餐的義式前菜、烤牛肉與燉飯" },
  { src: "/conrad-osaka/atmos-4.jpg", alt: "40樓落地窗前的水晶藝術裝置" },
];

const relatedLinks = [
  { href: "/osaka-gourmet", label: "🍻 大阪鐵板燒・居酒屋推薦｜梅田出發10分的在地2店", desc: "想吃在地一點的店，可以接這篇" },
  { href: "/kansai-ramen", label: "🍜 大阪沾麵推薦｜肥後橋つじ田的濃厚豚骨魚介沾麵", desc: "肥後橋站附近，走過去就到" },
  { href: "/steak-zen", label: "🥩 神戶牛推薦｜ステーキハウスZEN 三宮店", desc: "從大阪當天來回，關西的另一頓大餐" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
  {
    "@type": "Question",
    "name": "大阪自助餐推薦哪一間？康萊德的價位大概多少？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "本站實際吃過、最推的是康萊德大阪40樓的Atmos：地上200公尺的落地窗配義式料理，早餐・午餐・甜點・晚餐四個時段價位不同，平日午餐¥7,200、晚餐¥8,800，週末假日午餐¥8,200、晚餐¥9,300（2027年1月起），草莓甜點自助餐¥8,300（〜2/23）。12/19〜1/3的年末年始是午餐¥10,000、晚餐¥12,000。以上是大人價格，含稅與服務費。"
    }
  },
  {
    "@type": "Question",
    "name": "一定要事先訂位嗎？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "建議先訂。這裡是時間制的自助餐，座位數有限，週末與假日的午餐時段常常會滿。官網可以線上訂位，選好日期與時段比較安心。"
    }
  },
  {
    "@type": "Question",
    "name": "有服裝規定嗎？穿得太隨便會不會不好意思？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "這裡是自助餐廳，不需要正式服裝，但畢竟是五星飯店的最上層，穿得整齊一點會比較自在。實際上不少人是觀光途中順道過來的，不用太緊張，只是別穿夾腳拖或運動短褲那種太休閒的裝扮。"
    }
  },
  {
    "@type": "Question",
    "name": "不會日文也能點餐嗎？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "自助餐最大的好處就是幾乎不用開口，想吃什麼自己去拿就好。這裡是國際連鎖飯店，服務人員也習慣應對外國旅客，飲料點單用英文都通。"
    }
  },
  {
    "@type": "Question",
    "name": "可以帶小孩去嗎？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "自助餐本來就比較適合帶小孩——不用等上菜、想吃什麼自己選。年末年始的自助餐6〜12歲半價，5歲以下每位大人可免費帶1位。其他時期的兒童價請看官網，建議訂位時先告知人數與年齡，座位安排會比較順。"
    }
  },
  {
    "@type": "Question",
    "name": "一定看得到景色嗎？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "窗邊座位不保證，人多的時候會被安排到內側。不過這間店的挑高空間與水晶裝置本身就很有看頭，就算不是窗邊也不會失望。真的很在意的話，可以在訂位時備註希望靠窗，但還是要看當天狀況。"
    }
  }
],
};

export default function ConradOsakaPage() {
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
          <span className="text-sm font-semibold text-stone-700 truncate">康萊德大阪 Atmos</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-red-100 text-red-700 border border-red-300 text-xs font-semibold px-3 py-1 rounded-full">🍽️ 飯店（酒店）美食</span>
          <span className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">📍 大阪・中之島</span>
          <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際造訪</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          大阪自助餐推介｜康萊德酒店<br />40樓Atmos 價錢與時段🥂
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3">想在大阪的飯店（酒店）吃景觀自助餐，<strong>康萊德大阪40樓的Atmos平日午餐¥7,200起</strong>。不過<strong>年末年始的價格比較高</strong>👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">平日（1/4〜）</span>
              <span className="text-right">午餐¥7,200／晚餐¥8,800</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">週末・假日（1/9〜4/4）</span>
              <span className="text-right">午餐¥8,200／晚餐¥9,300</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">年末年始（12/19〜1/3）</span>
              <span className="text-right">午餐¥10,000／晚餐¥12,000</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍓 草莓甜點自助餐（〜2/23）</span>
              <span className="text-right">¥8,300・每天</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🕦 時段</span>
              <span className="text-right">午餐11:30〜／甜點14:30〜／晚餐17:30〜</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 2026年12月官網的大人價格，含稅與服務費。平日是「5選1主菜＋約40種自助餐」。年末年始6〜12歲半價，甜點時段改為15:30〜。</p>
        </section>

        {/* Intro */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">在大阪，想吃一頓「有氣氛」的飯店料理</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            大阪的美食很強，但幾乎都是熱鬧路邊的那一種。行程裡如果想安排<strong>一頓安靜、可以慢慢吃、拍起來也好看</strong>的餐，飯店的自助餐是最好用的選項🥂
          </p>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            這次去的是<strong>康萊德大阪（Conrad Osaka）40樓</strong>的義式餐廳<strong>「Atmos Italian Dining」</strong>。位在中之島、<strong>地上200公尺</strong>的高度，挑高10.5公尺的落地窗整面採光，本身就是很值得看的空間。
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            這篇寫給<strong>想在大阪安排一頓紀念日、或想找室內備案</strong>的台灣・香港旅人。<strong>你會知道</strong>：空間長什麼樣、自助餐大概吃得到什麼、早餐／午餐／甜點（甜品）／晚餐時段怎麼選、從肥後橋站怎麼走，還有要不要訂位與穿著上的注意。
          </p>
        </section>

        {/* 餐廳卡片 */}
        <h2 className="text-lg font-black text-stone-800 mb-4 piyo-h piyo-stand">康萊德大阪 Atmos Italian Dining</h2>

        <section className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden mb-8 card-split">
          <div className="photo-strip">
            {photos.map((p, i) => (
              <div key={p.src} className="relative bg-stone-100" style={photoStyle(p.src)}>
                <Image
                  src={p.src}
                  alt={p.alt}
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
              <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center text-sm font-black shrink-0">★</div>
              <div>
                <h3 className="text-base font-black text-stone-800">Atmos Italian Dining</h3>
                <span className="text-xs text-stone-400">アトモス・イタリアンダイニング／康萊德大阪 40F</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-3">
              康萊德大阪最上層的義式餐廳。主打<strong>「日常的義大利菜」</strong>，自助餐檯上大約會有<strong>45道以上</strong>的義式料理輪番登場——前菜、義大利麵、燉飯、窯烤披薩、現切烤肉到甜點都有。空間走的是<strong>現代設計感</strong>，不是傳統飯店那種金碧輝煌的路線。
            </p>

            <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-red-600 mb-1">✨ 推薦（推介）給旅客的理由</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                最有記憶點的其實是<strong>空間</strong>。一整面挑高到10.5公尺的窗、垂掛下來的水晶裝置在陽光下會折射出彩虹色，坐在裡面就已經值回票價✨ 自助餐的好處是<strong>不用看菜單、不用日文點餐</strong>，想吃什麼自己拿，帶長輩或小孩來也很輕鬆。義式料理對台灣・香港旅人來說接受度也高，不會有「踩到地雷」的風險。
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {["🏙️ 地上200公尺", "🪟 挑高落地窗", "🍝 義式自助餐", "📸 拍照好看", "🈚 不用日文點餐"].map((t) => (
                <span key={t} className="text-xs bg-red-50 text-red-700 border border-red-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
              <p className="text-xs font-bold text-amber-700 mb-2">🍽️ 實際吃到的（依季節與時段變動）</p>
              <ul className="text-xs text-stone-600 space-y-1">
                <li>・前菜盤：煙燻鮭魚（三文魚）、生火腿、章魚沙拉、鮮蝦、義式冷肉</li>
                <li>・現切烤牛肉，淋上巴薩米克醬汁</li>
                <li>・番茄燉飯、青醬義大利麵、千層麵</li>
                <li>・蔬菜湯與炸蔬菜、麵包與披薩</li>
                <li>・甜點與當季水果</li>
              </ul>
            </div>

            <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
              <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
              <p className="text-xs text-stone-600 ib ib-pin">大阪市北區中之島3-2-4 康萊德大阪 40F</p>
              <MapButton q="コンラッド大阪 アトモス ダイニング" />
              <p className="text-xs text-stone-600 ib ib-train">大阪Metro四橋線「肥後橋」駅 4號出口直結／京阪中之島線「渡邊橋」駅 13號出口直結</p>
              <p className="text-xs text-stone-600">🚶 大阪Metro御堂筋線・京阪本線「淀屋橋」駅 7號出口 徒歩約6分</p>
              <p className="text-xs text-stone-600 ib ib-clock">早餐 6:30〜／午餐 11:30〜／甜點自助餐 14:30〜／晚餐 17:30〜（各時段有最後入店時間）</p>
              <p className="text-xs text-stone-600 ib ib-yen">平日午餐¥7,200・晚餐¥8,800／週末假日午餐¥8,200・晚餐¥9,300（2027年1月起・年末年始另計）</p>
              <p className="text-xs text-stone-600">📞 建議事前訂位（官網或電話）</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-2 mb-3 flex items-start gap-2">
              <span className="text-sm shrink-0">💡</span>
              <p className="text-xs text-stone-600">想拍到水晶裝置折射的光，白天的時段最漂亮；想看夜景就選晚餐時段，是完全不同的兩種畫面</p>
            </div>

            <a
              href="https://conrad-osaka.hiltonjapan.co.jp/restaurants/atmos"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
            >
              🔗 官方網站（訂位・最新時段）
            </a>
          </div>
        </section>

        {/* 空間 */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">最大的亮點：挑高10.5公尺的窗與水晶裝置</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            一走進去先抬頭。天花板垂下來的是一圈一圈的<strong>金色螺旋吊燈</strong>，柱子上則掛著大大小小的玻璃圓盤，光線穿過的時候會慢慢晃動✨
          </p>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            最讓人停下腳步的是<strong>落地窗前那一整片水晶簾</strong>——數不清的透明結晶從天花板一路垂到地面，白天有陽光的時候會折射出淡淡的彩虹色，拍起來很不真實。這也是這間餐廳最多人拍的角度📸
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            座位是<strong>淺薄荷綠的椅子＋木質圓桌</strong>，配色明亮不壓迫。窗外看出去是淀川與遠方的山稜線，<strong>地上200公尺</strong>的高度讓整個大阪市區都在腳下。
          </p>
        </section>

        {/* 時段の選び方 */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">早餐、午餐、甜點、晚餐——該挑哪個時段？</h2>
          <div className="space-y-3">
            <div className="flex gap-3">
              <span className="text-red-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">早餐（6:30〜）</p>
                <p className="text-xs text-stone-500 leading-relaxed">住宿房客為主的時段。早晨的光線最柔和，人也最少，如果剛好住這裡就別睡過頭。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-red-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">午餐（11:30〜）</p>
                <p className="text-xs text-stone-500 leading-relaxed">最推薦給觀光客的時段。白天的窗景與水晶裝置最漂亮，價格也比晚餐親民，吃完還有整個下午可以逛。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-red-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">甜點自助餐（14:30〜・季節限定）</p>
                <p className="text-xs text-stone-500 leading-relaxed">依季節換主題。這個冬天是草莓（12/1〜2/23），期間每天都有，大人¥8,300。其他季節出發前先查官網當期的內容。</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-red-400 font-black text-sm shrink-0">▸</span>
              <div>
                <p className="text-sm font-bold text-stone-700">晚餐（17:30〜）</p>
                <p className="text-xs text-stone-500 leading-relaxed">想看夜景就選這個。日落前後入座的話，可以一次看到夕陽與亮燈後的市區。適合紀念日。</p>
              </div>
            </div>
          </div>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">
            ※ 各時段都設有最後入店時間，也多半採用時間制（約90〜100分鐘）。實際的營業時間與內容可能調整，請以官網為準。
          </p>
        </section>

        {/* 交通 */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-walk">怎麼去康萊德大阪？</h2>
          <div className="space-y-2 text-sm text-stone-600">
            <p>🚇 <strong>大阪Metro四橋線「肥後橋」駅</strong>：4號出口<strong>直結</strong>，下雨天也不用撐傘</p>
            <p>🚇 <strong>京阪中之島線「渡邊橋」駅</strong>：13號出口<strong>直結</strong></p>
            <p>🚶 <strong>大阪Metro御堂筋線・京阪本線「淀屋橋」駅</strong>：7號出口 徒歩約6分</p>
            <p>🚕 <strong>JR大阪站</strong>：搭車約5分鐘</p>
          </div>
          <p className="text-sm text-stone-600 leading-relaxed mt-3">
            餐廳在飯店的40樓，入口在<strong>Festival Tower West</strong>這一側。從關西機場過來的話，搭南海線到難波、再轉四橋線到肥後橋是最單純的走法，全程大約1小時。
          </p>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">
            當天如果還要跑大阪其他地方，可以先看看
            <Link href="/kansai-ramen" className="text-blue-600 underline underline-offset-2">大阪沾麵推薦</Link>——肥後橋站附近就有一間，散步過去就到。
          </p>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-hatena">康萊德大阪自助餐 常見問題</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 大阪自助餐推薦哪一間？康萊德的價位大概多少？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                本站實際吃過、最推的是<strong>康萊德大阪40樓的Atmos</strong>：地上200公尺的落地窗配義式料理，早餐・午餐・甜點・晚餐四個時段價位不同，<strong>平日午餐¥7,200、晚餐¥8,800</strong>，週末假日午餐¥8,200、晚餐¥9,300（2027年1月起），草莓甜點自助餐¥8,300（〜2/23）。12/19〜1/3的年末年始是午餐¥10,000、晚餐¥12,000。以上是大人價格，含稅與服務費。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 一定要事先訂位嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                建議先訂。這裡是<strong>時間制的自助餐</strong>，座位數有限，週末與假日的午餐時段常常會滿。官網可以線上訂位，選好日期與時段比較安心。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 有服裝規定嗎？穿得太隨便會不會不好意思？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                這裡是自助餐廳，不需要正式服裝，但畢竟是五星飯店的最上層，<strong>穿得整齊一點會比較自在</strong>。實際上不少人是觀光途中順道過來的，不用太緊張，只是別穿夾腳拖或運動短褲那種太休閒的裝扮。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 不會日文也能點餐嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                自助餐最大的好處就是<strong>幾乎不用開口</strong>，想吃什麼自己去拿就好。這裡是國際連鎖飯店，服務人員也習慣應對外國旅客，飲料點單用英文都通。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 可以帶小孩去嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                自助餐本來就比較適合帶小孩——不用等上菜、想吃什麼自己選。年末年始的自助餐<strong>6〜12歲半價</strong>，5歲以下每位大人可免費帶1位。其他時期的兒童價請看官網，建議<strong>訂位時先告知人數與年齡</strong>，座位安排會比較順。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 一定看得到景色嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                窗邊座位不保證，人多的時候會被安排到內側。不過這間店的<strong>挑高空間與水晶裝置本身就很有看頭</strong>，就算不是窗邊也不會失望。真的很在意的話，可以在訂位時備註希望靠窗，但還是要看當天狀況。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 下雨天適合當室內備案嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                很適合。大阪Metro四橋線「肥後橋」駅<strong>4號出口直結</strong>，京阪中之島線「渡邊橋」駅13號出口也直結，<strong>下雨天完全不用撐傘</strong>。用餐時段多是90〜100分鐘的時間制，剛好可以把雨最大的那段時間放進來。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 想看夜景要選哪個時段？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                選<strong>晚餐時段（17:30〜）</strong>。日落前後入座的話，可以一次看到夕陽與亮燈後的市區，適合紀念日。相反地，想拍水晶裝置折射的光就要選白天的時段——是完全不同的兩種畫面。
              </p>
            </div>
          </div>
        </section>

        {/* 旅遊小建議 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">用餐小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ <strong>白天想拍照、晚上想看夜景</strong>，先決定要哪一種再選時段</li>
            <li>✅ 時間制大約90〜100分鐘，<strong>先繞一圈看有什麼再拿</strong>比較不會吃不完</li>
            <li>✅ 現切烤肉與現做的品項通常在同一區，趁熱去拿最好吃（好食）</li>
            <li>✅ 肥後橋站<strong>4號出口直結</strong>，下雨天完全不用淋雨，很適合當室內備案</li>
            <li>✅ 甜點自助餐會<strong>隨季節換主題</strong>，出發前務必到官網確認當期內容</li>
          </ul>
        </section>

        {/* ぽやぴよ */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            大阪的行程總是塞滿了熱鬧的街邊美食，但中間放一頓這樣安靜、慢慢吃的飯，整趟旅行的節奏會舒服很多🥂<br />
            而且比起「吃到什麼」，這裡更讓人記得的是坐在那片光裡的感覺。
          </p>
          <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-0.5">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「水晶簾在陽光下閃出彩虹色的那一瞬間，整個人都看呆了✨」</p>
            </div>
          </div>
        </div>

        {/* Klook 住宿バナー */}
        <section className="mb-8">
          <a
            href={KLOOK_CONRAD_STAY}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="block relative bg-gradient-to-br from-pink-100 via-amber-50 to-sky-100 border-2 border-pink-200/80 rounded-3xl p-5 shadow-md overflow-hidden hover:shadow-lg transition-all"
          >
            <span className="absolute top-3 right-3 text-2xl opacity-50 select-none">🏨</span>

            <div className="relative flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-pink-700 bg-white/80 backdrop-blur px-3 py-1 rounded-full tracking-wide shadow-sm">
                🛏️ Travel Tips
              </span>
              <span className="text-[10px] text-stone-500 bg-white/60 backdrop-blur px-2 py-0.5 rounded-full">大阪・中之島住宿</span>
            </div>

            <div className="relative mx-auto max-w-[300px] rounded-2xl overflow-hidden border-2 border-white shadow-sm mb-3">
              <Image
                src="/conrad-osaka/klook-hotel.png"
                alt="康萊德大阪（Conrad Osaka）與中之島街景"
                width={300}
                height={250}
                sizes="300px"
                className="w-full h-auto"
              />
            </div>

            <h3 className="relative text-base font-black text-stone-800 leading-tight mb-1">
              想乾脆就住在康萊德大阪？
            </h3>
            <p className="relative text-xs text-stone-700 leading-relaxed mb-4">
              這篇介紹的 Atmos 就在飯店的40樓，住宿的話早餐也在同一個空間吃。想連住宿一起安排的人，可以先看看房型與空房狀況——房價會依日期與季節變動很大，實際金額請以訂房頁面為準。
            </p>

            <div className="relative block w-full text-center text-sm font-bold text-white bg-gradient-to-r from-pink-400 via-rose-400 to-orange-400 rounded-full py-3 shadow-md">
              🏨 在 Klook 查看康萊德大阪住宿 →
            </div>
            <p className="relative text-[10px] text-stone-500 mt-2 text-center">※ 內含聯盟行銷連結，讀者不會因此支付額外費用。</p>
          </a>
        </section>

        {/* アフィリエイト表記 */}
        <section className="bg-stone-50 border border-stone-200 rounded-2xl p-4 mb-10">
          <p className="text-xs text-stone-500 leading-relaxed">
            📎 本網站部分連結包含聯盟行銷連結。若您透過連結預訂或購買，我們可能會獲得佣金，讀者不會因此支付額外費用。感謝您的支持，我們會繼續分享有用的日本旅遊資訊。
          </p>
        </section>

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

        <RelatedArticles slug="conrad-osaka" exclude={["/kansai-ramen", "/osaka-gourmet", "/steak-zen"]} />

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
