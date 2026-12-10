import { ARTICLE_BY_SLUG, type Article } from "./articles";

export type HubSection = { heading: string; note: string; slugs: string[] };

export type Hub = {
  slug: string;
  /** SERP用タイトル（全角30字以内） */
  title: string;
  description: string;
  h1: string;
  /** パンくず用の短い名前 */
  crumb: string;
  emoji: string;
  /** トップの「想去哪裡？」カードに使う代表写真。所属記事の1枚目だと
      地味な写真や他ハブとの重複が出るので、ハブごとに明示する。 */
  image?: string;
  badge: string;
  intro: string[];
  /** 選び方ガイド */
  guide: { q: string; a: string }[];
  sections: HubSection[];
  relatedHubs: string[];
};

export const HUBS: Hub[] = [
  {
    slug: "tokyo-cafe",
    title: "東京咖啡廳推薦8選｜人氣咖啡店・甜品推介",
    description:
      "澀谷、代官山、中目黑、下北澤、清澄白河⋯⋯東京8間實際造訪過的咖啡廳（香港說的咖啡店），依區域整理成散步路線。含交通、營業時間、必點甜點甜品與價位，台灣・香港旅客第一次自由行也不會挑錯。",
    h1: "東京咖啡廳推薦8選",
    crumb: "東京咖啡廳推薦",
    emoji: "☕",
    image: "/nakameguro-cafe/starbucks-1.jpg",
    badge: "☕ 咖啡廳總覽",
    intro: [
      "東京的咖啡廳多到會選擇障礙，但其實只要先決定「今天要走哪一區」，就會輕鬆很多☕ 因為東京的咖啡文化是<strong>依街區長出不同性格</strong>的——清澄白河是烘焙工廠聚集的咖啡聖地，代官山・中目黑走時尚甜點路線，下北澤則是二手衣店旁的個性小店。",
      "這一頁把我們實際走過的8間東京咖啡廳，<strong>依區域整理成散步路線</strong>，也是最常被問到的東京咖啡廳推薦・東京咖啡店推介清單。每篇都附交通方式、營業時間、必點甜點（香港說的甜品）與價位，可以直接照著排半天行程。",
    ],
    guide: [
      {
        q: "只有半天，該選哪一區？",
        a: "想一次逛多間就選澀谷〜代官山〜中目黑，三站之內就能連走；想安靜坐久一點，選清澄白河或池尻大橋。",
      },
      {
        q: "想拍照打卡的話？",
        a: "中目黑的星巴克臻選烘焙工坊（隈研吾設計）和代官山的義式烘焙店最好拍，目黑川沿岸櫻花季更是滿版。",
      },
      {
        q: "帶寵物、或想坐戶外座位？",
        a: "代代木上原的BOLT是寵物友善店，池尻大橋的UN LIVRE有戶外露台座位。",
      },
      {
        q: "香港朋友問的「東京咖啡店推介」，和台灣說的「東京咖啡廳推薦」一樣嗎？",
        a: "是同一件事，只是叫法不同：台灣講咖啡廳・推薦・甜點，香港講咖啡店・推介・甜品。這一頁兩邊的說法都寫上去，用哪個詞搜尋都找得到同樣的8間店。",
      },
      {
        q: "咖啡廳大多能刷卡嗎？要帶多少現金？",
        a: "連鎖與大型店幾乎都能刷卡或用手機支付，但個人小店仍有只收現金的。建議身上留¥5,000〜10,000的日幣（日圓）零鈔，一天喝兩間咖啡加甜點大約¥2,000〜3,000。",
      },
    ],
    sections: [
      {
        heading: "澀谷・代官山・中目黑・學藝大學（東急沿線）",
        note: "全部在東急東橫線上、彼此幾站之內，最適合一天連走2〜3間。",
        slugs: ["shibuya-cafe", "gotcha-shibuya", "daikanyama-cafe", "nakameguro-cafe", "gakugeidaigaku-cafe", "ikejiri-cafe"],
      },
      {
        heading: "下北澤・代代木上原・代代木公園（小田急沿線）",
        note: "個性小店密集，散步＋二手衣店＋咖啡的組合。",
        slugs: ["shimokitazawa-cafe", "bolt-uehara", "yoyogi-park-cafe"],
      },
      {
        heading: "清澄白河・自由之丘（咖啡聖地與甜點街）",
        note: "自家烘焙的濃度最高的兩區，適合安靜久坐。",
        slugs: ["kiyosumi-cafe", "cafe"],
      },
      {
        heading: "銀座・六本木・乃木坂・丸之內（逛街與美術館中途）",
        note: "百貨、精品與美術館之間的一站，適合排在行程的前後。東京站周邊的飯店甜點也在這裡。",
        slugs: ["ginza-cafe", "roppongi-cafe", "nogizaka-cafe", "palace-lounge"],
      },
    ],
    relatedHubs: ["tokyo-gourmet", "tokyo-spot"],
  },
  {
    slug: "tokyo-gourmet",
    title: "東京美食推薦・必食推介｜拉麵・燒肉・手信",
    description:
      "東京必吃・必食美食總覽：排隊拉麵6選、高級燒肉與內臟燒肉、新大久保韓國街、銀座希臘料理、外帶蛋糕與伴手禮手信。每篇都實際吃過，附交通、價位與訂位重點，台灣・香港旅客都適用。",
    h1: "東京美食推薦總整理",
    crumb: "東京美食推薦",
    emoji: "🍜",
    image: "/tokyo-yakiniku/cover.jpg",
    badge: "🍜 美食總覽",
    intro: [
      "東京的美食情報太多，反而不知道從哪吃起🍜 台灣朋友問「必吃」、香港朋友問「必食」，其實想知道的是同一件事：哪幾間值得排。這一頁把我們<strong>實際吃過</strong>的東京美食依「想吃什麼」分類整理，包含帶回飯店或帶回台灣・香港的伴手禮。",
      "每一篇都附<strong>地址・交通・價位・訂位規則</strong>。特別是燒肉與人氣拉麵店，先看清楚幾點去比較好進，可以省下一小時排隊。",
    ],
    guide: [
      {
        q: "預算抓多少？",
        a: "拉麵一碗約¥1,000〜1,500、內臟燒肉一人約¥3,000〜5,000。想吃得抵食一點，高級燒肉的午餐從¥2,640起就吃得到，晚餐則要再往上抓。",
      },
      {
        q: "要事先訂位嗎？",
        a: "燒肉與話題餐廳建議先訂；拉麵店多半不能訂位，改成避開12〜13點與19〜20點的尖峰比較實際。",
      },
      {
        q: "想買伴手禮（香港說的手信）回台灣・香港？",
        a: "手工餅乾（曲奇）禮盒需要預約才買得到，外帶蛋糕則適合當天在飯店（酒店）吃完，別放進行李帶回去。液體與生鮮類記得先確認能不能帶上飛機。",
      },
      {
        q: "「東京必吃」和「東京必食」搜到的會不一樣嗎？",
        a: "指的是同一批店。台灣習慣打必吃・推薦，香港習慣打必食・推介，這一頁兩種說法都收錄，所以兩地搜到的都是同一份實際吃過的清單。",
      },
    ],
    sections: [
      {
        heading: "拉麵・燒肉・燒鳥（東京的主戰場）",
        note: "先決定要濃厚系還是清爽系，再決定去哪一區。想輕鬆喝一杯就選燒鳥居酒屋。",
        slugs: ["ramen", "tokyo-yakiniku", "shibuya-yakiniku", "torikizoku"],
      },
      {
        heading: "街區美食・異國料理",
        note: "整條街走起來最有旅行感的區域。",
        slugs: ["shin-okubo", "akasaka-chungsol", "futakotamagawa", "ginza-apollo"],
      },
      {
        heading: "一個人的一餐・輕食",
        note: "不用訂位、不用排很久，車站附近就能解決的一餐。",
        slugs: ["shibuya-gohan", "shimokitazawa-gohan", "sangenjaya-gourmet", "ikejiri-gourmet"],
      },
      {
        heading: "甜點・伴手禮",
        note: "帶回飯店當宵夜，或帶回台灣・香港送人。",
        slugs: ["takeout-cake", "tokyo-cookies", "mister-donut", "gong-cha-japan"],
      },
    ],
    relatedHubs: ["tokyo-cafe", "tokyo-day-trip"],
  },
  {
    slug: "tokyo-spot",
    title: "東京景點推薦推介10選｜地標・公園・美術館",
    description:
      "東京必去景點總覽：晴空塔與東京鐵塔的差別、上野動物園、昭和紀念公園、美術館、季節限定的紫陽花與紅葉，以及不進園也能玩的迪士尼周邊。附門票、交通與最佳造訪時期。",
    h1: "東京景點推薦10選",
    crumb: "東京景點推薦",
    emoji: "🗼",
    image: "/tokyo-tower/tower-1.jpg",
    badge: "🗼 景點總覽",
    intro: [
      "第一次來東京，行程通常是「地標＋公園＋一個體驗」的組合🗼 這一頁把東京的必去景點依<strong>類型</strong>整理，方便對照著排行程。",
      "季節景點（紫陽花、紅葉）有明確的花期，時間沒對上就白跑一趟，所以每一篇都寫了<strong>最佳造訪時期</strong>。門票與交通也一併整理好了。",
    ],
    guide: [
      {
        q: "晴空塔和東京鐵塔只能選一個？",
        a: "想看最遠的展望與新式設施選晴空塔；想拍「有東京鐵塔入鏡」的照片，反而是待在鐵塔周邊比較划算。",
      },
      {
        q: "帶小孩的話？",
        a: "上野動物園門票只要¥600，昭和紀念公園腹地廣可以跑一整天，兩個都是親子CP值最高的選擇。",
      },
      {
        q: "遇到雨天怎麼辦？",
        a: "美術館與室內的畫畫體驗不受天氣影響；舞浜周邊不進園的玩法也適合雨天備案。",
      },
      {
        q: "門票要先在網路上買嗎？",
        a: "晴空塔與舞浜周邊的票券建議先訂，假日與傍晚的人氣時段現場排隊會花掉不少時間。公園類多半現場買票就好。",
      },
      {
        q: "香港朋友問的「東京景點推介」，和台灣說的「東京景點推薦」一樣嗎？",
        a: "是同一件事，只是叫法不同。這一頁兩種說法都寫上去，用哪個詞搜尋都會找到同一份實際走過的清單。",
      },
      {
        q: "門票要先在網路上買嗎？",
        a: "晴空塔與迪士尼周邊的票券建議先訂，假日與傍晚的人氣時段現場排隊會花掉不少時間。公園類多半現場買票就好。",
      },
      {
        q: "香港朋友問的「東京景點推介」，和台灣的「東京景點推薦」一樣嗎？",
        a: "是同一件事，只是叫法不同。這一頁兩種說法都寫上去，用哪個詞搜尋都會找到同一份實際走過的清單。",
      },
    ],
    sections: [
      {
        heading: "地標・展望台・夜景",
        note: "第一次來東京的定番，先卡進行程裡。",
        slugs: ["skytree", "tokyo-tower", "tocho-projection-mapping", "tokyo-disney-around"],
      },
      {
        heading: "公園・動物園（親子・放鬆）",
        note: "走累的那一天安排這裡最剛好。",
        slugs: ["ueno-zoo", "showa-kinen-park", "otaguro-park", "kyu-furukawa-garden", "spot"],
      },
      {
        heading: "神社・季節限定・文化體驗",
        note: "花期與展期有時間限制，出發前先確認。",
        slugs: ["meiji-jingu", "ajisai", "koyo", "showa-kinen-koyo", "museum", "artbar-tokyo"],
      },
    ],
    relatedHubs: ["tokyo-cafe", "tokyo-day-trip"],
  },
  {
    slug: "tokyo-day-trip",
    title: "東京近郊一日遊推介｜箱根・橫濱・湘南推薦",
    description:
      "從東京出發1〜2小時的近郊小旅行：箱根浪漫特快一日遊、橫濱野毛續攤掃街、湘南海灘野餐、宇都宮餃子、山梨勝沼酒莊與溫泉。附交通方式、所需時間與當天來回的可行性判斷，台灣・香港旅客都用得上。",
    h1: "東京近郊一日遊推薦",
    crumb: "東京近郊一日遊",
    emoji: "🚃",
    image: "/chigasaki/cover.jpg",
    badge: "🚃 近郊小旅行",
    intro: [
      "在東京待5天以上的話，中間安排一天往郊外跑，整趟旅行的印象會完全不一樣🚃 從新宿或東京站出發，<strong>1〜2小時內</strong>就能到溫泉、海邊、酒莊和餃子之都。",
      "這一頁整理實際走過的近郊路線，每篇都寫了<strong>交通方式、所需時間，以及當天來回到底夠不夠</strong>。想住一晚的行程也會標註。",
    ],
    guide: [
      {
        q: "只有一天，最好選哪裡？",
        a: "想要溫泉＋絕景選箱根（新宿搭浪漫特快約1.5小時）；想吃喝為主選橫濱野毛（東京站約35分）。",
      },
      {
        q: "夏天想去海邊？",
        a: "湘南的茅崎從東京出發約一小時，早上去海邊野餐、下午回市區剛剛好。",
      },
      {
        q: "想住一晚的話？",
        a: "山梨勝沼可以把酒莊品酒與石和溫泉排成一泊二日，採水果的季節體驗也在同一區。飯店（酒店）建議提早訂，溫泉區旺季很快就滿。",
      },
      {
        q: "行李怎麼辦？當天來回要帶著跑嗎？",
        a: "不用。新宿・東京・橫濱等大站都有投幣式置物櫃，另外也可以直接寄放在飯店櫃檯。搭浪漫特快或新幹線時，大件行李記得確認有沒有指定的放置區。",
      },
    ],
    sections: [
      {
        heading: "神奈川方向（橫濱・湘南・箱根）",
        note: "最近、最好排，當天來回完全沒問題。",
        slugs: ["hakone", "enoshima-kamakura", "noge", "chigasaki", "isehara-gelato", "atsugi-ebina"],
      },
      {
        heading: "栃木・山梨方向（餃子與葡萄酒）",
        note: "新幹線或中央線，適合想吃當地名物的人。",
        slugs: ["utsunomiya", "utsunomiya-gyoza", "katsunuma"],
      },
    ],
    relatedHubs: ["tokyo-gourmet", "tokyo-spot"],
  },
  {
    slug: "kobe",
    title: "神戶一日遊推薦｜神戶牛、有馬溫泉、北野異人館推介",
    description:
      "從大阪搭電車約30分就到神戶。北野異人館的咖啡廳、三宮的A5神戶牛、布引香草園纜車、六甲山與有馬溫泉，7篇實際造訪的神戶必食與必去整理成一日〜兩日行程。",
    h1: "神戶一日遊推薦",
    crumb: "神戶一日遊",
    emoji: "⛲",
    image: "/kobe-herb-garden/cover.jpg",
    badge: "⛲ 神戶總覽",
    intro: [
      "神戶是關西最好安排的城市之一⛲ <strong>大阪梅田到三宮只要約30分鐘</strong>，山、海、溫泉、洋菓子全都擠在同一個範圍裡，一天就能玩得很滿。",
      "這一頁整理我們實際走過的神戶：北野異人館的咖啡廳、三宮的神戶牛鐵板燒、纜車上的香草園，還有六甲山下山直接泡有馬溫泉的路線。香港朋友問最多的<strong>「神戶有什麼必食」</strong>，答案也都在這裡。",
    ],
    guide: [
      {
        q: "只有一天，怎麼排最順？",
        a: "上午北野異人館與布引香草園、下午在三宮喝咖啡、晚上吃神戶牛。四個點都在三宮徒步或纜車可達的範圍。",
      },
      {
        q: "神戶牛的預算要抓多少？",
        a: "鐵板燒名店的午餐比晚餐好入手，先看午間套餐再決定要不要訂晚餐時段。想抵食一點的話，午餐時段是關鍵。",
      },
      {
        q: "要住神戶還是住大阪？",
        a: "兩地約30分鐘，住大阪當基地當天來回就夠，不用特地換飯店。想泡溫泉才考慮在有馬住一晚。",
      },
      {
        q: "咖啡廳（咖啡店）幾點去比較不用排隊？",
        a: "四間都是人氣店，平日上午最鬆。熊熊主題的麵包吃到飽（香港說的任食）甚至開店前就有人排。",
      },
      {
        q: "從關西機場過來要多久？",
        a: "關西機場到三宮，搭利木津巴士（機場巴士）約1小時5分、灣岸高速船＋接駁約50分。香港與台灣的班機多半降落關西機場，直接殺到神戶不用先進大阪。",
      },
    ],
    sections: [
      {
        heading: "神戶美食（神戶牛・蕎麥麵）",
        note: "三宮周邊，晚餐或午餐都好安排。",
        slugs: ["steak-zen", "kobe-gourmet", "sanda-soba"],
      },
      {
        heading: "咖啡廳・洋菓子（推介必食）",
        note: "神戶是日本最早接觸咖啡與西式點心的城市之一。",
        slugs: ["kobe-cafe", "shukugawa", "nishinomiya-gardens"],
      },
      {
        heading: "自然・溫泉（半日〜一日）",
        note: "纜車與溫泉，離市區都很近。",
        slugs: ["kobe-herb-garden", "rokko-arima"],
      },
    ],
    relatedHubs: ["osaka", "kansai"],
  },
  {
    slug: "osaka",
    title: "大阪必食推介｜梅田在地美食、沾麵、飯店自助餐",
    description:
      "大阪必食、大阪美食推薦總覽：梅田出發10分的在地鐵板燒與居酒屋、肥後橋的濃厚魚介沾麵、康萊德40樓的景觀自助餐。不用排一小時也吃得到，附交通、預算帶與訂位重點。",
    h1: "大阪必食推介・美食推薦",
    crumb: "大阪必食",
    emoji: "🍻",
    image: "/osaka-gourmet/teppan-1.jpg",
    badge: "🍻 大阪總覽",
    intro: [
      "大阪的觀光美食集中在道頓堀，但<strong>在地人自己吃的店多半在梅田周邊</strong>🍻 這一頁整理我們實際吃過、不用排一小時也吃得到的大阪店。",
      "香港與台灣朋友問的<strong>「大阪必食」「有什麼抵食的」</strong>，這裡的答案是：中午吃沾麵、晚上去肥後橋的居酒屋，想吃有氣氛的一餐再上40樓。三間都在地下鐵幾站之內。",
    ],
    guide: [
      {
        q: "第一次來大阪，晚餐去哪？",
        a: "梅田周邊。北邊西中島南方的精緻鐵板燒、南邊肥後橋的話題居酒屋，從梅田搭地鐵都在10分鐘內，比道頓堀好吃也好進。",
      },
      {
        q: "想吃有氣氛的一餐？",
        a: "康萊德大阪40樓的景觀自助餐，地上200公尺的落地窗配義式料理。肥後橋站直結，需要預約。",
      },
      {
        q: "大阪和神戶要分開住嗎？",
        a: "不用。梅田到神戶三宮約30分鐘，住大阪當基地就能兩邊玩，不必換飯店（酒店）。",
      },
      {
        q: "在大阪吃飯，大概要準備多少現金？",
        a: "居酒屋與拉麵店有不少只收現金。一天抓¥8,000〜12,000的日幣（日圓）就很夠，刷卡與手機支付則在百貨、飯店與連鎖店普遍可用。",
      },
    ],
    sections: [
      {
        heading: "在地人氣店（梅田周邊）",
        note: "觀光區以外的大阪，才是真正好吃的部分。",
        slugs: ["osaka-gourmet", "kansai-ramen"],
      },
      {
        heading: "特別的一餐",
        note: "想吃有氣氛、能看夜景的那一餐。",
        slugs: ["conrad-osaka"],
      },
    ],
    relatedHubs: ["kobe", "kansai"],
  },
  {
    slug: "kansai",
    title: "關西自由行推薦｜大阪・神戶・京都近郊推介",
    description:
      "關西旅遊與必食總覽：大阪梅田在地美食與飯店自助餐、神戶牛鐵板燒、神戶咖啡廳4間、六甲山與有馬溫泉、京都伊根舟屋、和歌山白浜與滋賀彥根城。附交通、價位與行程排法。",
    h1: "關西自由行推薦",
    crumb: "關西自由行",
    emoji: "🏯",
    image: "/kansai-ramen/tsujita-2.jpg",
    badge: "🏯 關西總覽",
    intro: [
      "關西的優點是<strong>移動距離短</strong>🏯 大阪梅田到神戶三宮只要約30分鐘，所以「白天神戶、晚上大阪」這種排法完全可行。",
      "這一頁把關西的美食與景點依縣市整理。除了大阪神戶，也放了京都伊根的舟屋、和歌山白浜與滋賀彥根城——這些是<strong>第二次以後來關西</strong>時最值得加進行程的地方。",
    ],
    guide: [
      {
        q: "大阪和神戶要各住幾晚？",
        a: "兩地之間約30分鐘，住其中一邊當基地就夠，不用特地換飯店。",
      },
      {
        q: "想吃神戶牛，預算多少？",
        a: "鐵板燒名店的午餐比晚餐好入手，先看店家的午間套餐再決定要不要訂晚餐時段。",
      },
      {
        q: "第二次來關西，去哪裡？",
        a: "京都伊根的舟屋村、和歌山白浜的海岸與動物樂園，都是離開市區才看得到的風景。",
      },
      {
        q: "台灣・香港出發，關西怎麼進出最順？",
        a: "兩地飛關西機場的班次都很密。台灣旅客多從桃園・松山出發，香港旅客則有香港快運與國泰等選擇。落地後先在機場買好交通票券與上網卡（網路卡）再進市區，最省時間。",
      },
    ],
    sections: [
      {
        heading: "大阪（美食為主）",
        note: "梅田周邊的在地店，比道頓堀更好吃。",
        slugs: ["osaka-gourmet", "conrad-osaka", "kansai-ramen"],
      },
      {
        heading: "神戶・兵庫（牛排・咖啡・溫泉）",
        note: "從三宮出發半天就能玩一區。",
        slugs: ["steak-zen", "kobe-cafe", "kobe-herb-garden", "rokko-arima", "shukugawa", "nishinomiya-gardens", "sanda-soba"],
      },
      {
        heading: "京都・和歌山・滋賀（近郊絕景）",
        note: "從大阪或京都市區出發的一日〜兩日行程。",
        slugs: ["kyoto-ramen", "kyoto-cafe", "ine", "shirahama", "hikone"],
      },
    ],
    relatedHubs: ["kobe", "osaka"],
  },
];

export const HUB_BY_SLUG: Record<string, Hub> = Object.fromEntries(
  HUBS.map((h) => [h.slug, h])
);

/** 記事 → 所属ハブ（最初に見つかったもの） */
export const HUB_OF_ARTICLE: Record<string, Hub> = (() => {
  const map: Record<string, Hub> = {};
  for (const hub of HUBS) {
    for (const s of hub.sections) {
      for (const slug of s.slugs) {
        if (!map[slug]) map[slug] = hub;
      }
    }
  }
  return map;
})();

export function hubMembers(hub: Hub): Article[] {
  return hub.sections
    .flatMap((s) => s.slugs)
    .map((slug) => ARTICLE_BY_SLUG[slug])
    .filter(Boolean);
}
