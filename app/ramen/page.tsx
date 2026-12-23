import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PrepBanner from "../components/PrepBanner";
import AuthorCard from "../components/AuthorCard";
import PrepBannerCompact from "../components/PrepBannerCompact";
import RelatedArticles from "../components/RelatedArticles";

import MapButton from "../components/MapButton";
import MapListCard from "../components/MapListCard";
const PAGE_URL = "https://www.japantrippicks.com/ramen";
const OG_IMAGE = "/ramen/washo-1.jpg";

export const metadata: Metadata = {
  title: "東京必吃拉麵推薦7選｜柚子鹽・沾麵・家系價格✅實際吃過",
  description:
    "東京必吃拉麵7間：六本木AFURI柚子鹽、池尻大橋和利道沾麵、三軒茶屋めん和正、新宿油拌麵¥800起、台場神仙、中目黑俺流鹽味、家系町田商店。附價格、地址與公休日。",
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
    title: "東京必吃拉麵推薦7選｜柚子鹽・沾麵・家系價格✅實際吃過",
    description: "實際吃過的東京拉麵7選🍜 柚子鹽・沾麵・家系・油拌麵，附價格與地址",
    url: PAGE_URL,
    type: "article",
    locale: "zh_TW",
    alternateLocale: ["zh_HK"],
    siteName: "Japan Trip Picks",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "東京拉麵推薦・めん和正的中華麵" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "東京必吃拉麵推薦7選｜柚子鹽・沾麵・家系價格✅實際吃過",
    description: "實際吃過的東京拉麵7選🍜 柚子鹽・沾麵・家系・油拌麵，附價格與地址",
    images: [OG_IMAGE],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "東京必吃拉麵推薦7選｜柚子鹽・沾麵・家系價格✅實際吃過",
  description: "東京必吃拉麵7間：六本木AFURI柚子鹽、池尻大橋和利道沾麵、三軒茶屋めん和正、新宿油拌麵¥800起、台場神仙、中目黑俺流鹽味、家系町田商店。附價格、地址與公休日。",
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
    { "@type": "ListItem", position: 2, name: "東京拉麵推薦", item: PAGE_URL },
  ],
};

type Shop = {
  id: string;
  number: number;
  name: string;
  highlight: string;
  url: string;
  tag: string;
  recommend: string;
  images: string[];
  /** 直式照片（菜單・店面）不想被裁掉時：第1張橫的滿版、其餘用3:4顯示 */
  portrait?: boolean;
  intro: string;
  reason: string;
  menu?: { name: string; price: string; desc: string }[];
  menuNote?: string;
  order?: string[];
  basicInfo: { address: string; access: string; price: string; hours?: string; seats?: string; payment?: string };
  mapQuery?: string;
  instagram?: string;
  tags: string[];
};

const shops: Shop[] = [
  {
    id: "washo",
    number: 1,
    name: "めん 和正（Men Washo）",
    highlight: "三軒茶屋・無招牌的煮干魚介名店",
    url: "https://tabelog.com/tokyo/A1317/A131706/13050021/",
    tag: "東京",
    recommend: "中華麵（中華麺）／沾麵（つけ麺）",
    images: ["/ramen/washo-1.jpg", "/ramen/washo-2.jpg"],
    intro:
      "位在三軒茶屋、開在246大馬路旁卻幾乎沒有招牌的隱藏名店。店主出身自東京煮干系的傳奇名店「永福町大勝軒」，湯頭以煮干（小魚乾）與柴魚熬成，香氣濃烈、帶著微微的稠度，卻是無添加化學調味料的做法。菜單只有「中華麵」與「沾麵」兩種，連白飯類都沒有，是一間把全部力氣都放在麵上的店。",
    reason:
      "門口只掛著一塊小小的木牌，第一次去100%會走過頭😅 但推開拉門後端出來的那碗，是東京少見的正統煮干系——湯色偏深卻不死鹹，捲曲的粗麵吸滿魚介香，配上厚實的煮豬叉燒與大量筍乾，滿足度極高🔥 麵量可以用<strong>0.5玉為單位加價增量</strong>，食量大的人也不怕。座位只有10席、僅收現金，是很有「東京在地拉麵店」感覺的一間。",
    basicInfo: {
      address: "東京都世田谷區太子堂2-6-2",
      access: "東急田園都市線・世田谷線「三軒茶屋」駅 徒歩約7分（沿國道246號往澀谷方向）",
      price: "¥900〜¥1,200（僅收現金）",
    },
    tags: ["🐟 煮干魚介系", "🏮 永福町大勝軒系", "🈚 無招牌隱藏店", "💵 僅收現金"],
  },
  {
    id: "warido",
    number: 2,
    name: "和利道",
    highlight: "東京排隊名店・濃厚魚介",
    url: "https://www.hotpepper.jp/strJ000815400/",
    tag: "東京",
    recommend: "つけ麺",
    images: ["/ramen/warido.jpg"],
    intro: "東京人氣極高的排隊拉麵店，以濃厚魚介系湯頭聞名。味道偏重但非常香濃，令人印象深刻。",
    reason: "很多人專程來吃，常常需要排隊，但真的很值得🔥 如果你來東京旅遊想吃拉麵，這間是非常推薦的選擇之一。建議平日早點去避開人潮。",
    basicInfo: {
      address: "東京都目黑區青葉台3-7-10",
      access: "東急田園都市線「池尻大橋」駅 徒歩約7分",
      price: "¥1,100〜¥1,600",
      hours: "11:00〜14:30（週二・週三公休，出發前請再確認）",
    },
    tags: ["🔥 排隊名店", "🐟 濃厚魚介", "⭐ 東京必吃"],
  },
  {
    id: "oreryuu",
    number: 3,
    name: "俺流鹽味拉麵 中目黑",
    mapQuery: "俺流塩らーめん 中目黒駅前店",
    highlight: "配料自由搭配・清爽鹽味",
    url: "https://oreryushio.co.jp/?page_id=129",
    tag: "東京",
    recommend: "鹽味拉麵（自由加配料）",
    images: ["/ramen/oreryuu-1.jpg", "/ramen/oreryuu-2.jpg"],
    intro: "位於中目黑的人氣鹽味拉麵店，湯頭清爽卻帶有深度，是不分客層都喜愛的一碗。氛圍輕鬆，一個人也很容易進去用餐。",
    reason: "最大魅力是配料自由度超高！種類豐富，可以依自己喜好客製化，這次點的一碗加了滿滿的叉燒和半熟蛋，分量十足✨ 不會太油膩，無論午餐或晚餐都剛剛好。",
    basicInfo: {
      address: "中目黑站前店：目黑區上目黑3-3-2／中目黑店：目黑區青葉台1-28-11",
      access: "東急東橫線・東京地下鐵日比谷線「中目黑」駅（站前店離車站最近）",
      price: "¥800〜¥1,200",
      hours: "站前店 10:00〜翌6:00（週日〜23:00）／中目黑店 11:00〜翌4:00（週二〜23:00）",
    },
    tags: ["🧂 清爽鹽味", "🥚 配料自由", "🌙 開到深夜"],
  },
  {
    id: "shinsen",
    number: 4,
    name: "金澤濃厚豚骨拉麵 神仙 台場店",
    highlight: "金澤發祥・濃厚豚骨醬油",
    url: "https://tabelog.com/tokyo/A1313/A131306/13206967/",
    tag: "東京",
    recommend: "特製王道豚骨醬油拉麵",
    images: [
      "/ramen/shinsen/shinsen-5.jpg",
      "/ramen/shinsen/shinsen-2.jpg",
      "/ramen/shinsen/shinsen-1.jpg",
      "/ramen/shinsen/shinsen-3.jpg",
      "/ramen/shinsen/shinsen-4.jpg",
    ],
    intro: "位於台場AQUA CiTY 5樓「東京拉麵國技館 舞」內的人氣店，本店在金澤，以濃厚豚骨醬油系拉麵聞名。這次點了王道豚骨醬油拉麵＋叉燒飯＋葱花煎餃，湯頭濃郁但不會膩，搭配半熟糖心蛋和厚切叉燒非常滿足。",
    reason: "台場逛街逛累了直接進來一碗超補血🍜 湯頭表面浮著豚骨油、但入口意外地圓潤好喝，麵條偏粗有嚼勁。叉燒飯上的葱和海苔香氣十足，跟拉麵是絕配。台場觀光行程中吃飯很方便，帶行李入店也OK。",
    basicInfo: {
      address: "東京都港區台場1-7-1 AQUA CiTY ODAIBA 5F 東京拉麵國技館 舞",
      access: "百合海鷗線「台場」駅 徒歩約1分／臨海線「東京Teleport」駅 徒歩約6分",
      price: "¥1,200〜¥1,800",
      hours: "11:00〜23:00（L.O. 22:00）",
    },
    tags: ["🐷 濃厚豚骨醬油", "🏬 台場AQUA CiTY內", "🍥 金澤發祥"],
  },
  {
    id: "afuri",
    number: 5,
    name: "AFURI 六本木",
    highlight: "柚子鹽拉麵・東京話題名店",
    url: "https://afuri.com/findus/",
    tag: "東京",
    recommend: "柚子鹽拉麵",
    images: ["/ramen/afuri-1.jpg"],
    intro: "東京最具話題的柚子鹽拉麵名店「AFURI」的六本木店。位於六本木Hills內，是觀光客也方便造訪的人氣店。湯頭以雞骨、煮干、柚子調製，清澈卻香氣豐富。",
    reason: "招牌的「柚子鹽拉麵」是日本拉麵的革命性存在！柚子的清香完美襯托雞骨高湯的鮮甜🍋 麵條細而Q彈，搭配低溫慢煮的雞肉叉燒，每一口都很驚艷。海外旅客也容易接受的口味，是東京拉麵入門的首選。",
    basicInfo: {
      address: "東京都港區六本木6-4-1 六本木Hills METRO HAT／Hollywood Plaza B2F",
      access: "東京地下鐵日比谷線「六本木」駅 徒歩約3分",
      price: "¥1,200〜¥1,600",
      hours: "11:00〜23:00（L.O. 22:30・湯頭賣完為止・無公休）",
      payment: "不收現金（完全無現金店舖）",
    },
    tags: ["🍋 柚子鹽", "🐔 雞骨清湯", "🏬 六本木Hills內"],
  },
  {
    id: "machida",
    number: 6,
    name: "町田商店",
    highlight: "家系拉麵・全國連鎖",
    url: "https://www.machidashoten.com/menu",
    tag: "全國",
    recommend: "豚骨醬油拉麵",
    images: ["/ramen/machida.jpg"],
    intro: "日本超有名的連鎖家系拉麵，特色是濃厚豚骨醬油湯頭，搭配海苔和白飯完美絕配！東京各地都有分店，臨時想吃拉麵時最方便。",
    reason: "可以選擇麵硬度、湯頭濃度、油量，自由度很高，非常適合第一次體驗日本拉麵的旅客👍 日本各地都有分店，隨時都能去。",
    basicInfo: {
      address: "東京都內多間分店（全國連鎖）",
      access: "各地都有，可用Google Map搜尋最近分店",
      price: "¥800〜¥1,200",
    },
    tags: ["🐷 豚骨醬油", "🏪 全國連鎖", "👶 初次挑戰OK"],
  },
  {
    id: "aburato",
    number: 7,
    name: "日本油党 新宿東南口支部（日本油黨／Nihon Aburato）",
    highlight: "新宿・沒有湯的拉麵「油拌麵（油そば）」",
    url: "https://www.aburatou.com/",
    instagram: "https://www.instagram.com/koushiki_nihon.aburato/",
    tag: "東京",
    recommend: "釜玉油拌麵（釜玉油そば）¥800／味噌油拌麵（味噌油そば）¥950",
    images: [
      "/ramen/aburato-1.jpg",
      "/ramen/aburato-2.jpg",
      "/ramen/aburato-3.jpg",
      "/ramen/aburato-4.jpg",
      "/ramen/aburato-5.jpg",
    ],
    portrait: true,
    intro:
      "離JR新宿站徒步約3分的油拌麵專門店，2025年10月開幕，紅色的大「油」字招牌很好認。油そば（Abura Soba）就是「沒有湯的拉麵」：碗底是醬汁和油，把麵從下往上拌開來吃，類似台灣的乾拌麵、香港的撈麵。名字裡雖然有「そば」，用的卻是小麥做的拉麵麵條，不是蕎麥麵。",
    reason:
      "一碗<strong>¥800起</strong>，而且<strong>大碗（大盛）免費</strong>：普通200g、大碗300g（煮前重量）同價，在新宿想省預算又想吃飽很實用。桌上有<strong>12種調味料</strong>，從花椒、麻辣、咖哩粉到魚粉、辣椒檸檬都有，再加上醋和辣油，一碗可以吃出好幾種味道。飲料方面，<strong>國寶茶（路易波士茶）和茉莉花茶免費喝到飽</strong>。店門口有英文菜單，不會日文也看得懂。",
    menu: [
      { name: "油拌麵（油そば）", price: "¥880", desc: "招牌款。叉燒・筍乾・青蔥" },
      { name: "黑色重口味油拌麵（ブラックジャンク油そば）", price: "¥950", desc: "叉燒・筍乾・高麗菜・豆芽菜・豬背脂・大蒜" },
      { name: "味噌油拌麵（味噌油そば）", price: "¥950", desc: "味噌肉燥・筍乾・青蔥" },
      { name: "釜玉油拌麵（釜玉油そば）", price: "¥800", desc: "生蛋黃・海苔・柴魚片・青蔥" },
    ],
    menuNote:
      "想多加料可以選套餐：前三款的A套餐＋¥120（炸洋蔥・蛋黃）、B套餐＋¥200（再加帕瑪森起司）、C套餐＋¥350（再加叉燒增量）；釜玉的套餐內容和價格不同。單點加料¥50〜¥250。另有冬季限定的激辛冬蔭功油拌麵（2026-12-14〜2027-02-28，每天限量40碗）。",
    order: [
      "有人排隊時，<strong>先不要買餐券</strong>，全員到齊後面向店門往左邊排（門口有中文說明）",
      "進店後在<strong>餐券機</strong>選口味，大碗不用加錢",
      "麵上桌後先從碗底把<strong>麵・醬汁・油拌勻</strong>，第一口直接吃原味",
      "吃到一半加<strong>醋、辣油和桌上的調味料</strong>換味道",
      "最後把剩下的醬汁加入<strong>免費的特製湯</strong>，或加點小碗白飯（追い飯・¥100）拌著吃完",
    ],
    basicInfo: {
      address: "東京都新宿區新宿3-35-13 SHOWAKAN-BLD 1F",
      access: "JR各線「新宿」站 徒步約3分（東南口方向）",
      price: "¥800〜¥1,300",
      hours: "10:00〜23:00",
      seats: "吧台20席・不接受訂位",
      payment: "信用卡・電子錢包可用，不支援掃碼支付（依食べログ資訊，建議備一點現金）",
    },
    mapQuery: "日本油党 新宿東南口支部 東京都新宿区新宿3-35-13",
    tags: ["🍜 無湯油拌麵", "🆓 大碗免費", "🌶️ 12種調味料", "📖 有英文菜單", "🚶 新宿站徒步3分"],
  },
];

const ramenTypes = [
  { name: "つけ麺（沾麵）", desc: "麵和湯分開，把麵沾著濃湯吃。湯頭通常很濃郁，非常有特色。" },
  { name: "家系拉麵", desc: "發源自橫濱的濃厚豚骨醬油系拉麵，配料通常有海苔、菠菜、叉燒。" },
  { name: "煮干・魚介系", desc: "使用小魚乾與柴魚等魚貝類熬製的湯底，帶有濃厚海鮮香氣，是東京拉麵的代表流派之一。" },
  { name: "柚子鹽", desc: "以雞骨清湯搭配柚子皮香氣的清爽系拉麵，口味清淡，海外旅客接受度很高。" },
  { name: "油そば（油拌麵）", desc: "沒有湯的拉麵，把麵和碗底的醬汁・油拌勻再吃，途中加醋或辣油換味道。" },
];

const relatedLinks = [
  { href: "/kansai-ramen", label: "🍜 大阪沾麵推薦｜肥後橋つじ田的濃厚豚骨魚介沾麵", desc: "濃厚沾麵¥1,050・酢橘與黑七味三段吃法" },
  { href: "/shibuya-yakiniku", label: "🥩 澀谷燒肉推薦｜ホルモン千葉・內臟燒肉名店", desc: "京都發跡・店員全程代烤" },
  { href: "/shin-okubo", label: "🍲 新大久保美食推薦｜韓國料理・咖啡・甜點", desc: "ナッコプセ鍋・韓系咖啡廳・杜拜巧克力" },
  { href: "/tocho-projection-mapping", label: "🌃 東京都廳燈光秀｜免費・每月時間表", desc: "在新宿吃完拉麵，順路看免費的光雕投影" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
  {
    "@type": "Question",
    "name": "東京必吃拉麵有哪些？第一次來要選哪一間？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "這篇7間都是實際吃過的店：三軒茶屋的無招牌名店めん和正、池尻大橋的和利道、中目黑的俺流鹽味拉麵、台場的金澤濃厚豚骨神仙、六本木的AFURI柚子鹽、到處都有的家系町田商店，以及新宿的油拌麵日本油黨。第一次來東京、不吃太重口味的人先選AFURI柚子鹽；想體驗日本人排隊的那種店就去めん和正。"
    }
  },
  {
    "@type": "Question",
    "name": "東京拉麵一碗多少錢？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "2026年的行情是¥800〜¥1,600。油拌麵（油そば）約¥800〜¥950，清湯系（柚子鹽、醬油）約¥900〜¥1,200，濃厚豚骨與沾麵約¥1,100〜¥1,800，加叉燒或味玉再多¥150〜¥300。很多老店只收現金。"
    }
  },
  {
    "@type": "Question",
    "name": "油そば是什麼？跟拉麵、蕎麥麵有什麼不同？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "油そば（Abura Soba・油拌麵）是沒有湯的拉麵，把麵和碗底的醬汁、油拌勻後吃，類似台灣的乾拌麵、香港的撈麵。名字有「そば」，但用的是小麥做的拉麵麵條，不是蕎麥麵。想在新宿試的話，日本油黨一碗¥800起，大碗免費。"
    }
  },
  {
    "@type": "Question",
    "name": "排隊名店大概要等多久？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "12:00〜13:30的午餐尖峰最慘，人氣店排30分鐘以上很常見。抓開店後不久或下午2點以後，通常可以直接進去。"
    }
  },
  {
    "@type": "Question",
    "name": "不會日文也點得到嗎？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "多數店是食券機先買餐券，機器上有照片，有些能切換中文或英文。真的看不懂時，按最上排左邊那格通常就是招牌拉麵。"
    }
  },
  {
    "@type": "Question",
    "name": "可以刷卡或用行動支付嗎？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "新一點的店與連鎖店多半可以，但老店只收現金的情況還是不少。身上留一點日幣現金比較保險。"
    }
  },
  {
    "@type": "Question",
    "name": "這幾間可以排在同一天嗎？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "中目黑與六本木都在日比谷線上，串在同一天很順；新宿、三軒茶屋與台場要另外換車。"
    }
  }
],
};

export default function RamenArticle() {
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
          <span className="text-sm font-semibold text-stone-700 truncate">東京拉麵推薦</span>
        </div>
      </header>

      <article className="max-w-2xl xl:max-w-[920px] mx-auto px-4 py-6">

        {/* Badge */}
        <div className="mb-4 flex items-center gap-2 flex-wrap">
          <span className="bg-red-100 text-red-600 border border-red-300 text-xs font-semibold px-3 py-1 rounded-full">🍜 拉麵</span>
          <span className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-full">📍 東京</span>
          <span className="bg-green-50 text-green-600 border border-green-200 text-xs font-semibold px-3 py-1 rounded-full">✅ 實際吃過</span>
        </div>

        {/* H1 */}
        <h1 className="text-2xl font-black text-stone-800 leading-tight mb-2">
          東京必吃拉麵推薦7選｜<br />柚子鹽・沾麵・家系🍜
        </h1>
        <p className="text-xs text-stone-400 mb-6">最後更新：2026-12-23</p>

        {/* 先に答え（2026-12-23 公式で確認） */}
        <section className="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-5 mb-5">
          <p className="text-sm text-stone-700 leading-relaxed mb-3"><strong>第一次來東京</strong>選<strong>AFURI的柚子鹽</strong>，<strong>想吃濃的</strong>選和利道的沾麵，<strong>想省錢</strong>選新宿的油拌麵👇</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍋 六本木 AFURI</span>
              <span className="text-right">柚子鹽・11:00〜23:00</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🐟 池尻大橋 和利道</span>
              <span className="text-right">濃厚沾麵・中午營業</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍜 新宿 日本油黨</span>
              <span className="text-right">油拌麵¥800〜・大碗免費</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🧂 中目黑 俺流鹽味</span>
              <span className="text-right">中目黑有2間・開到深夜</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🌊 台場 神仙</span>
              <span className="text-right">濃厚豚骨・11:00〜23:00</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🏮 三軒茶屋 めん和正</span>
              <span className="text-right">週一休・只收現金</span>
            </li>
            <li className="flex items-baseline justify-between gap-3 border-b border-amber-200 pb-1.5">
              <span className="font-semibold shrink-0">🍚 町田商店（家系）</span>
              <span className="text-right">¥880〜・分店很多</span>
            </li>
          </ul>
          <p className="text-xs text-stone-500 leading-relaxed mt-3">※ 2026年12月確認。一碗大約¥800〜¥1,800。AFURI六本木Hills店不收現金，要準備信用卡或交通IC卡。</p>
        </section>

        {/* Why ramen */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-wave">來東京一定要吃拉麵！</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-2">
            <strong>東京</strong>是全世界拉麵店密度最高的城市，光是市區就有<strong>數千間</strong>拉麵店，而且流派非常多元——醬油、鹽味、豚骨、煮干、沾麵⋯⋯每一間都有自己的個性🍜
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            這篇整理了<strong>7間我實際吃過的東京拉麵</strong>：三軒茶屋幾乎沒有招牌的煮干名店「めん和正」、池尻大橋的排隊名店和利道、中目黑可以自由加配料的鹽味拉麵、台場「神仙」的金澤濃厚豚骨醬油、六本木AFURI的柚子鹽清湯、全國到處都有的家系連鎖町田商店，以及新宿沒有湯的油拌麵「日本油黨」。從硬派老饕店到觀光客友善店都有，請依行程選擇！
          </p>
          <p className="text-sm text-stone-600 leading-relaxed mt-2">
            這篇寫給<strong>不知道該挑哪一碗、又怕踩雷</strong>的台灣・香港旅人。<strong>你會知道</strong>：東京拉麵有哪些流派、7間店各自的位置與價格帶、食券機怎麼買、排隊時間怎麼抓，以及一個人去會不會尷尬。
          </p>
          <div className="mt-3 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3">
            <p className="text-xs text-stone-600">
              🚄 找關西的拉麵嗎？請看 <Link href="/kansai-ramen" className="text-blue-600 underline underline-offset-2 font-semibold">大阪沾麵推薦｜肥後橋つじ田的濃厚豚骨魚介沾麵</Link>
            </p>
          </div>
        </section>

        <PrepBannerCompact />

        {/* H2: 拉麵種類 */}
        <section className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">東京拉麵種類簡單說明</h2>
          <div className="space-y-3">
            {ramenTypes.map((type) => (
              <div key={type.name} className="flex gap-3">
                <span className="text-red-400 font-black text-sm shrink-0">▸</span>
                <div>
                  <p className="text-sm font-bold text-stone-700">{type.name}</p>
                  <p className="text-xs text-stone-500 leading-relaxed">{type.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* H2: 推薦 */}
        <h2 className="text-lg font-black text-stone-800 mb-4 piyo-h piyo-jump">東京拉麵推薦（推介）・7間必吃（必食）</h2>

        {/* Shops */}
        <div className="space-y-8 mb-10">
          {shops.map((shop) => (
            <section key={shop.id} className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden">
              {/* Photos */}
              <div className={`grid ${shop.images.length > 1 ? "grid-cols-2" : "grid-cols-1"} gap-0.5`}>
                {shop.images.map((src, i) => (
                  <div key={i} className={`relative bg-stone-100 ${shop.portrait ? (i === 0 ? "col-span-2 aspect-[4/3]" : "aspect-[3/4]") : "aspect-[4/3]"}`}>
                    <Image
                      src={src}
                      alt={`${shop.name} - 東京拉麵推薦`}
                      fill
                      sizes={shop.images.length > 1 && !(shop.portrait && i === 0) ? "50vw" : "100vw"}
                      className="object-cover"
                      {...(shop.number === 1 && i === 0 ? { priority: true } : {})}
                    />
                  </div>
                ))}
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-red-400 text-white flex items-center justify-center text-sm font-black shrink-0">
                    {shop.number}
                  </div>
                  <div>
                    <h3 className="text-base font-black text-stone-800 leading-tight">{shop.name}</h3>
                    <p className="text-xs text-stone-400">{shop.highlight}</p>
                  </div>
                </div>

                {/* 介紹 */}
                <p className="text-sm text-stone-600 leading-relaxed mb-3">{shop.intro}</p>

                {/* 推薦理由 */}
                <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3 mb-3">
                  <p className="text-xs font-bold text-red-500 mb-1">✨ 推薦給旅客的理由</p>
                  <p className="text-sm text-stone-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: shop.reason }} />
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {shop.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-red-50 text-red-600 border border-red-200 px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>

                {/* 菜單 */}
                {shop.menu && (
                  <div className="border border-red-100 rounded-xl px-4 py-3 mb-3">
                    <p className="text-xs font-bold text-red-500 mb-2">🍜 菜單與價格（2026年12月店頭標示）</p>
                    <ul className="space-y-2">
                      {shop.menu.map((m) => (
                        <li key={m.name}>
                          <div className="flex justify-between gap-3 text-sm font-bold text-stone-700">
                            <span>{m.name}</span>
                            <span className="shrink-0">{m.price}</span>
                          </div>
                          <p className="text-xs text-stone-500">{m.desc}</p>
                        </li>
                      ))}
                    </ul>
                    {shop.menuNote && <p className="text-xs text-stone-600 leading-relaxed mt-2">{shop.menuNote}</p>}
                  </div>
                )}

                {/* 怎麼點餐 */}
                {shop.order && (
                  <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
                    <p className="text-xs font-bold text-amber-700 mb-2">🎫 怎麼點餐・怎麼吃</p>
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-stone-600 leading-relaxed">
                      {shop.order.map((step) => (
                        <li key={step} dangerouslySetInnerHTML={{ __html: step }} />
                      ))}
                    </ol>
                  </div>
                )}

                {/* 基本資訊 */}
                <div className="bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 mb-3 space-y-1">
                  <p className="text-xs font-bold text-stone-500 mb-1">📋 基本資訊</p>
                  <p className="text-xs text-stone-600 ib ib-pin">{shop.basicInfo.address}</p>
                  <MapButton name={shop.name} address={shop.basicInfo.address} q={shop.mapQuery} />
                  <p className="text-xs text-stone-600 ib ib-train">{shop.basicInfo.access}</p>
                  <p className="text-xs text-stone-600 ib ib-yen">{shop.basicInfo.price}</p>
                  {shop.id === "washo" && (
                    <p className="text-xs text-stone-600 ib ib-clock">11:30〜14:30／18:30〜22:00（週一公休）</p>
                  )}
                  {shop.basicInfo.hours && <p className="text-xs text-stone-600 ib ib-clock">{shop.basicInfo.hours}</p>}
                  {shop.basicInfo.seats && <p className="text-xs text-stone-600">🪑 {shop.basicInfo.seats}</p>}
                  {shop.basicInfo.payment && <p className="text-xs text-stone-600">💳 {shop.basicInfo.payment}</p>}
                  <p className="text-xs text-red-600 font-semibold">💡 推薦：{shop.recommend}</p>
                </div>

                <a
                  href={shop.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
                >
                  🔗 {shop.instagram ? "官方網站" : "查看店家資訊"}
                </a>
                {shop.instagram && (
                  <a
                    href={shop.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-4 inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2"
                  >
                    📷 官方Instagram
                  </a>
                )}
              </div>
            </section>
          ))}
        </div>

        {/* 旅遊小建議 */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-stand">東京吃拉麵小建議</h2>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>✅ 熱門店通常需要排隊，建議<strong>平日、開店後不久</strong>前往</li>
            <li>✅ 很多店是<strong>食券機（售票機）先買餐券</strong>，也有像和正一樣後付現金的店</li>
            <li>✅ つけ麺可以選麵量（並・中・大），通常同價或加價很少</li>
            <li>✅ 家系拉麵可以選麵硬度・湯頭濃淡・油量，不確定就說「普通」</li>
            <li>✅ 吃完沾麵可以加湯（割りスープ），把濃湯稀釋成清湯喝完</li>
            <li>✅ 老店不少<strong>只收現金</strong>，建議隨身帶日幣（日圓）紙鈔</li>
          </ul>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-8">
          <h2 className="text-base font-black text-stone-800 mb-3 piyo-h piyo-hatena">東京必吃拉麵 常見問題</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 東京必吃拉麵有哪些？第一次來要選哪一間？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                這7間都是實際吃過的店。<strong>第一次來東京、不吃太重口味</strong>的人，先選六本木的AFURI柚子鹽；想體驗<strong>日本人排隊的那種店</strong>就去三軒茶屋的めん和正；想吃濃的選台場的神仙或家系的町田商店；<strong>不想喝熱湯、想省預算</strong>就去新宿的日本油黨吃油拌麵。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 東京拉麵一碗多少錢？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                2026年的行情是<strong>¥800〜¥1,600</strong>。油拌麵（油そば）約¥800〜¥950，清湯系（柚子鹽、醬油）約¥900〜¥1,200，濃厚豚骨與沾麵約¥1,100〜¥1,800，加叉燒或味玉再多¥150〜¥300。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 油そば是什麼？跟拉麵、蕎麥麵有什麼不同？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                油そば（Abura Soba・油拌麵）是<strong>沒有湯的拉麵</strong>，把麵和碗底的醬汁、油拌勻後吃，類似台灣的乾拌麵、香港的撈麵。名字有「そば」，但用的是<strong>小麥做的拉麵麵條，不是蕎麥麵</strong>。想在新宿試的話，日本油黨一碗¥800起，大碗免費。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 排隊名店大概要等多久？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                看時段差很多。<strong>12:00〜13:30 的午餐尖峰</strong>是最慘的，人氣店排上30分鐘以上很常見。想省時間就抓<strong>開店後不久或下午2點以後</strong>，通常可以直接進去。拉麵店的翻桌很快，隊伍看起來長也不代表要等很久。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 不會日文也點得到嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                多數店是<strong>食券機（售票機）先買餐券</strong>，機器上大多有照片，有些也有中文或英文切換，指著按就可以。真的看不懂時，按最上排左邊那格通常就是招牌拉麵——這是日本拉麵店不成文的排法。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 可以刷卡或用行動支付嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                新一點的店與連鎖店多半可以，但<strong>老店只收現金的情況還是不少</strong>。食券機有些也只吃紙鈔硬幣。建議身上留一點日幣現金，會比較不會卡住。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 一個人去會不會很奇怪？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                完全不會，<strong>拉麵店本來就是一個人吃的地方</strong>，吧台座位就是為此設計的。反而是三、四個人一起去比較難併桌。吃完就走是常態，不用擔心要待多久才禮貌。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-700 mb-1">❓ 這幾間可以排在同一天嗎？</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                中目黑與六本木都在東京メトロ日比谷線上，串在同一天很順；新宿、三軒茶屋與台場則要另外換車。如果當天會搭好幾趟地下鐵，可以順便看看
                <Link href="/tokyo-subway-ticket" className="text-blue-600 underline underline-offset-2">Tokyo Subway Ticket 划不划算</Link>。
              </p>
            </div>
          </div>
        </section>

        {/* ぽやぴよ總結 */}
        <div className="bg-white rounded-3xl border border-yellow-200 shadow-sm p-6 mb-10">
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            這7間各有特色✨ 三軒茶屋的硬派煮干、目黑的排隊名店、中目黑的自由配料鹽味、台場的濃厚豚骨、六本木的柚子鹽清湯，隨處可見的家系拉麵，還有新宿的無湯油拌麵——<br />
            來東京旅遊，一定要安排一餐專程去吃拉麵！
          </p>
          <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
            <div className="text-3xl shrink-0">🐥</div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-0.5">ぽやぴよ的話</p>
              <p className="text-sm text-stone-600">「東京的拉麵真的每一間都有自己的個性，吃完一碗還想再來一碗🍜」</p>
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

        <RelatedArticles slug="ramen" exclude={["/tocho-projection-mapping", "/kansai-ramen", "/shibuya-yakiniku", "/shin-okubo"]} />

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
