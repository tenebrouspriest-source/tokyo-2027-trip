// 2027/01/20 - 01/27 Tokyo Winter Trip Interactive Itinerary Data
// Parsed directly from the user's Google Sheet (Tab: 行程表)

window.TRIP_META = {
  title: "RO 東京冬日冒險 Online",
  subtitle: "01/20 — 01/27 · 麻糬旅人兔的東京 8 日遠征",
  hotel: {
    name: "MONday Apart Premium 日本橋（復活重生點）",
    note: "全程連住 7 晚（35–45㎡ 寬敞公會小屋＋房內洗脫烘＋24H 卡普拉櫃檯可代叫車＆配合 Airporter）",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJhVUStVSJGGAR3i5HgdWIAYs"
  }
};

window.TRIP_DAYS = [
  {
    day: 1,
    date: "1/20",
    weekday: "三",
    shortZone: "秋葉原",
    theme: "抵達東京・秋葉原巡禮",
    emoji: "✈️",
    biome: "akiba",
    bgFrom: "#FCE8CA",
    bgTo: "#E3EFC9",
    accent: "#D4753E",
    deco: [
      { type: "img", src: "assets/deco/ro-airship.png", side: "right", offsetRatio: 0.14, scale: 1.0 },
      { type: "img", src: "assets/deco/ro-poring.png", side: "left", offsetRatio: 0.56, scale: 0.96 },
      { type: "img", src: "assets/deco/food.png", side: "right", offsetRatio: 0.85, scale: 0.92 }
    ]
  },
  {
    day: 2,
    date: "1/21",
    weekday: "四",
    shortZone: "淺草慶生",
    theme: "淺草和服・晴空塔・慶生之夜",
    emoji: "🎂",
    biome: "asakusa",
    bgFrom: "#FDE2E6",
    bgTo: "#D2EAF9",
    accent: "#CF526B",
    deco: [
      { type: "img", src: "assets/deco/kaminarimon.png", side: "left", offsetRatio: 0.12, scale: 1.08 },
      { type: "img", src: "assets/deco/torii-cat.png", side: "right", offsetRatio: 0.45, scale: 0.98 },
      { type: "img", src: "assets/deco/skytree.png", side: "left", offsetRatio: 0.74, scale: 1.06 },
      { type: "img", src: "assets/deco/ro-amatsu.png", side: "right", offsetRatio: 0.88, scale: 0.96 }
    ]
  },
  {
    day: 3,
    date: "1/22",
    weekday: "五",
    shortZone: "川越池袋",
    theme: "小江戶川越・池袋・新宿二丁目",
    emoji: "🏮",
    biome: "kawagoe",
    bgFrom: "#E2EFC9",
    bgTo: "#DFDAF4",
    accent: "#6A8942",
    deco: [
      { type: "img", src: "assets/deco/ro-amatsu.png", side: "right", offsetRatio: 0.2, scale: 1.02 },
      { type: "img", src: "assets/deco/ro-prontera.png", side: "left", offsetRatio: 0.64, scale: 1.04 }
    ]
  },
  {
    day: 4,
    date: "1/23",
    weekday: "六",
    shortZone: "原宿澀谷",
    theme: "明治神宮・表參道調香・青山澀谷",
    emoji: "🛍️",
    biome: "harajuku",
    bgFrom: "#CDE6C8",
    bgTo: "#F7DFEE",
    accent: "#468259",
    deco: [
      { type: "img", src: "assets/deco/torii-cat.png", side: "right", offsetRatio: 0.18, scale: 0.92 },
      { type: "img", src: "assets/deco/ro-prontera.png", side: "left", offsetRatio: 0.72, scale: 0.98 }
    ]
  },
  {
    day: 5,
    date: "1/24",
    weekday: "日",
    shortZone: "春日部銀座",
    theme: "春日部小新・日本橋・銀座草莓",
    emoji: "🍓",
    biome: "ginza",
    bgFrom: "#FDF1CA",
    bgTo: "#FBDDE6",
    accent: "#D15E79",
    deco: [
      { type: "img", src: "assets/deco/ro-poring.png", side: "right", offsetRatio: 0.22, scale: 0.96 },
      { type: "img", src: "assets/deco/food.png", side: "left", offsetRatio: 0.78, scale: 1.04 }
    ]
  },
  {
    day: 6,
    date: "1/25",
    weekday: "一",
    shortZone: "富士山全景",
    theme: "富士山全景一日遊（贈纜車票）",
    emoji: "🗻",
    biome: "fuji",
    bgFrom: "#CEE8FA",
    bgTo: "#EBF6FE",
    accent: "#3A79B4",
    deco: [
      { type: "img", src: "assets/deco/fuji.png", side: "right", offsetRatio: 0.34, scale: 1.18 },
      { type: "img", src: "assets/deco/ro-lutie.png", side: "left", offsetRatio: 0.72, scale: 1.05 }
    ]
  },
  {
    day: 7,
    date: "1/26",
    weekday: "二",
    shortZone: "哈利波特鐵塔",
    theme: "哈利波特影城・東京鐵塔・麻布台",
    emoji: "🪄",
    biome: "tower",
    bgFrom: "#DBD4F2",
    bgTo: "#FADEC5",
    accent: "#B85549",
    deco: [
      { type: "img", src: "assets/deco/tokyo-tower.png", side: "left", offsetRatio: 0.5, scale: 1.12 },
      { type: "img", src: "assets/deco/ro-items.png", side: "right", offsetRatio: 0.82, scale: 0.92 }
    ]
  },
  {
    day: 8,
    date: "1/27",
    weekday: "三",
    shortZone: "築地上野",
    theme: "築地海鮮・龜有兩津・上野返台",
    emoji: "🍣",
    biome: "ueno",
    bgFrom: "#FCECC9",
    bgTo: "#CCE7FA",
    accent: "#C47A2E",
    deco: [
      { type: "img", src: "assets/deco/ro-items.png", side: "left", offsetRatio: 0.28, scale: 0.96 },
      { type: "img", src: "assets/deco/ro-airship.png", side: "right", offsetRatio: 0.76, scale: 1.1 }
    ]
  }
];

window.TRIP_SPOTS = [
  // ==================== DAY 1: 1/20 (三) ====================
  {
    id: "nrt-arrive",
    moveMode: "plane",
    day: 1,
    time: "13:30",
    name: "成田機場第 2 航廈 著陸",
    shortName: "成田機場著陸",
    icon: "✈️",
    category: "flight",
    photo: "assets/photos/nrt-arrive.webp",
    transit: "09:30 TPE → NRT（華航 CI100 桃園飛成田）",
    summary: "雙腳落地成田，東京 8 天 7 夜冬日大冒險正式開跑！辦完入境、領好 3 卡行李、刷好交通卡，搭上 Skyliner 一路飆進市中心，先把大包小包卸回基地再說！",
    tips: "行李配置：24 吋 x1 + 28 吋 x2；建議提前填好 Visit Japan Web，過關更順暢。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJOWLCT3bzImARSeoxn2vEu8Y"
  },
  {
    id: "hotel-monday",
    moveMode: "train",
    day: 1,
    time: "16:00",
    name: "日本橋曼迪飯店 Check-in",
    shortName: "日本橋曼迪",
    icon: "🏨",
    category: "hotel",
    photo: "assets/photos/hotel-monday.webp",
    transit: "🚆 14:42/15:02 搭 Skyliner（36 分）至日暮里轉 JR 神田（約 10 分，兩人 ¥4,954）或至京成上野排班搭計程車（約 60 分，兩人 ¥6,120）",
    summary: "接下來 7 晚的溫暖基地！這間走寬敞公寓式風格（35–45㎡），攤開三個大行李箱完全不會卡腳，房內還自帶洗脫烘衣機、冬天厚衣隨時都能洗。24 小時櫃檯不只可以代叫計程車，也支援 Airporter 寄送，住起來超省心。",
    tips: "連住 7 晚完全不用換飯店搬行李！放好行囊立刻輕裝出發秋葉原開逛。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJhVUStVSJGGAR3i5HgdWIAYs"
  },
  {
    id: "akihabara",
    moveMode: "train",
    day: 1,
    time: "16:45",
    name: "秋葉原：模型公仔搜刮 ＆ 藥妝採買",
    shortName: "秋葉原巡禮",
    icon: "🤖",
    category: "shop",
    photo: "assets/photos/akihabara.webp",
    transit: "🚆 16:30 飯店步行 6 分至 JR 神田站 → 搭山手線／京濱東北線 1 站（2 分，¥155）直達秋葉原",
    summary: "第一晚就先衝電氣街把宅力補滿！從滿坑滿谷公仔模型的無線電會館（AmiAmi 等都在裡面）、超好挖寶的駿河屋本館、同人誌漫畫寶庫 Melonbooks 秋葉原 1 號店，一路逛到 Yodobashi Akiba、松本清藥妝，最後還能去秋葉原必逛地標 Pop Life Department M's（整棟成人向綜合賣場，營業到 23:00！），霓虹街景加上動漫看板，立刻有「真的來到東京了」的實感。",
    tips: "順逛打烊順序：無線電會館（20:00）→ 駿河屋本館＆Melonbooks 1 號店（21:00）→ Yodobashi（22:00）→ Pop Life Department M's（23:00，吃完晚餐再慢慢逛也超充裕！）。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ__-AdayOGGAR6EGPwvcpzTA",
    extraLinks: [
      { label: "📚 Melonbooks 秋葉原 1 號店", url: "https://www.google.com/maps/search/?api=1&query=Melonbooks+Akihabara+1st+Store" },
      { label: "🔞 Pop Life Department M's", url: "https://www.google.com/maps/search/?api=1&query=Pop+Life+Department+M%27s+Akihabara" }
    ]
  },
  {
    id: "akihabara-dinner",
    moveMode: "walk",
    day: 1,
    time: "20:00",
    name: "秋葉原晚餐（5 間精選）",
    shortName: "秋葉原晚餐",
    icon: "🍽️",
    category: "meal-choice",
    photo: "assets/photos/food-yunrinbo.webp",
    transit: "🚶 秋葉原電氣街～末廣町／御徒町步行範圍內（全數開至 22:00–23:00）",
    npcPrompt: "逛完秋葉原模型公仔肚子餓了吧！附近幫你們收錄了 5 間開到 22:00 以後的高分非牛餐廳（名店擔擔麵、九州拉麵、三間印度咖哩名店），今晚想吃哪一間？",
    mealChoices: [
      {
        name: "雲林坊 秋葉原店",
        cuisine: "擔擔麵・川菜",
        icon: "🍜",
        score: "3.58",
        photo: "assets/photos/food-yunrinbo.webp",
        summary: "名店「神田雲林」打造的超人氣擔擔麵＆麻婆豆腐專門店！自家製辣油與四川花椒香氣迷人，豚雞肉基底完全無牛肉，逛完秋葉原晚吃也來得及！",
        tips: "週三營業 11:00–22:30（L.O. 22:00），從秋葉原站步行約 5 分鐘。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%9B%B2%E6%9E%97%E5%9D%8A+%E7%A7%8B%E8%91%89%E5%8E%9F%E5%BA%97",
        tabelogUrl: "https://tabelog.com/tokyo/A1310/A131002/13141638/"
      },
      {
        name: "九州じゃんがら 秋葉原本店",
        cuisine: "拉麵",
        icon: "🍜",
        score: "3.47",
        photo: "assets/photos/food-jangara.webp",
        summary: "秋葉原電氣街口步行約 3 分鐘的經典九州豚骨拉麵名店！湯頭濃郁順口、營業較晚且翻桌快，逛街後隨時都能吃。",
        tips: "週三營業 11:00–22:00，不用擔心逛到太晚吃不到。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E4%B9%9D%E5%B7%9E%E3%81%98%E3%82%83%E3%82%93%E3%81%8C%E3%82%89+%E7%A7%8B%E8%91%89%E5%8E%9F%E6%9C%AC%E5%BA%97&query_place_id=ChIJ99Gizh2MGGARuDpsme65T9s",
        tabelogUrl: "https://tabelog.com/tokyo/A1310/A131001/13000344/"
      },
      {
        name: "Andhra Kitchen",
        cuisine: "印度料理",
        icon: "🍛",
        score: "3.65",
        photo: "assets/photos/food-andhra.webp",
        summary: "秋葉原往北步行一小段（近御徒町站），連年入選 Tabelog 百名店的南印度料理名店！主打香料層次濃郁的南印度塔利套餐（Thali），烤餅有嚼勁，Mango Lassi 與 Masala Chai 必點。",
        tips: "週三晚餐 17:00–22:00。",
        mapUrl: "https://www.google.com/maps/place/?q=place_id:ChIJqW09ZqCOGGAR8zBQsJT5JJQ",
        tabelogUrl: "https://tabelog.com/tokyo/A1311/A131101/13096305/"
      },
      {
        name: "ZEERA Akihabara",
        cuisine: "印度料理",
        icon: "🍛",
        score: "3.52",
        photo: "assets/photos/food-zeera.webp",
        summary: "秋葉原外神田大樓 5F（近駿河屋與末廣町，座位寬敞具異國裝潢）；奶油雞肉咖哩（Butter Chicken）香料足而不嗆辣、起司烤餅超有飽足感且烤餅可續加！",
        tips: "週三營業 11:00–23:00，逛完駿河屋走過去超近。",
        mapUrl: "https://www.google.com/maps/place/?q=place_id:ChIJ3WEIs96NGGAR4oO9nvssiUw",
        tabelogUrl: "https://tabelog.com/tokyo/A1311/A131101/13168753/"
      },
      {
        name: "Sultan Akihabara",
        cuisine: "印度料理",
        icon: "🍛",
        score: "3.36",
        photo: "assets/photos/food-sultan.webp",
        summary: "秋葉原北側往御徒町方向，氣氛熱鬧、小巧溫馨的清真印度餐廳；咖哩濃郁、烤餅與米飯都在水準之上，店員相當親切。",
        tips: "週三營業 11:30–22:00。",
        mapUrl: "https://www.google.com/maps/place/?q=place_id:ChIJ2bvFKqGOGGARYxGkaq_IJPE",
        tabelogUrl: "https://tabelog.com/tokyo/A1311/A131101/13078915/"
      }
    ]
  },
  {
    id: "kanda-shrine",
    moveMode: "walk",
    day: 1,
    time: "彈性時間",
    name: "神田明神（神田神社）",
    shortName: "神田明神",
    icon: "⛩️",
    category: "shrine",
    optional: true,
    photo: "assets/photos/kanda-shrine.webp",
    transit: "🚶 從秋葉原步行約 7–10 分鐘",
    summary: "就在秋葉原霓虹燈海旁邊的山丘上，轉個彎竟藏著守護江戶千年的朱紅名社！除了超有梗的「IT 情報安全守護御守」與動漫聯名繪馬，入夜後隨神門點起暖黃燈火，靜謐又華麗，很有反差魅力。",
    tips: "選配行程，不強求！授與所冬季約 16:00–17:00 關門，若晚上吃飽還有餘力，散步上來看看夜間點燈也很愜意。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ7RsWzB6MGGARi3xBv7bkl_M"
  },
  {
    id: "maruetsu",
    moveMode: "train",
    day: 1,
    time: "21:35",
    name: "夜間超市買日本草莓（Maruetsu Petit）",
    shortName: "超市買草莓",
    icon: "🍓",
    category: "food",
    photo: "assets/photos/maruetsu.webp",
    transit: "🚇 21:15 末廣町站搭銀座線 2 站直達三越前站（約 8 分，¥178）→ 步行 5 分回飯店區",
    summary: "離飯店只要走 2 分鐘的深夜好夥伴！1 月正是日本草莓最香甜的季節，甘王、栃木愛果、甚至夢幻的淡雪白草莓都有機會在架上遇見；20:30 後熟食區還會陸續貼上折扣標籤，順手補齊明早早餐跟宵夜超幸福。",
    tips: "營業到 23:00，第一晚先來巡一次貨，後面幾晚隨時想吃水果飲料都超方便。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJmellWlSJGGARf9GJabLWCTc"
  },

  // ==================== DAY 2: 1/21 (四) ====================
  {
    id: "kaminarimon",
    moveMode: "train",
    day: 2,
    time: "07:30",
    name: "淺草寺 雷門（清晨無人空景＆輕早餐）",
    shortName: "淺草雷門",
    icon: "🏮",
    category: "landmark",
    photo: "assets/photos/kaminarimon.webp",
    transit: "🚇 07:00 三越前站搭東京地鐵銀座線直達淺草站（約 10 分，¥178）",
    summary: "為了跟巨大的朱紅雷門燈籠獨照，早起這趟絕對值得！清晨 7 點半的淺草褪去白天的喧囂，冷冽空氣裡帶著一點香火味，拍完無人空景後再找間附近咖啡店喝杯熱拿鐵配吐司，剛好暖暖身子迎接 9 點的和服體驗。",
    tips: "淺草這帶景點全都集中在步行 10 分鐘內，清晨光線柔和、人潮最少最容易出大片！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ0YwG28aOGGARvRKAXIBWqNk"
  },
  {
    id: "kimono-nakamise",
    moveMode: "walk",
    day: 2,
    time: "09:00",
    name: "和服拍攝體驗 ＆ 仲見世通・傳法院通",
    shortName: "和服與老街",
    icon: "👘",
    category: "experience",
    photo: "assets/photos/kimono-nakamise.webp",
    photos: [
      "assets/photos/kimono-nakamise.webp",
      "assets/photos/kimono-miyabi.webp"
    ],
    transit: "🚶 09:00 淺草站前店（和裝工房雅）著裝＋60 分攝影（約 2 小時至 11:00），隨後漫步仲見世通與傳法院通",
    summary: "換上俐落帥氣的冬季男裝和服，搭配防風羽織外套走在冬日淺草街頭超有江戶氣勢！拍完攝影師帶領的寫真後，再慢慢晃過掛滿紅燈籠的仲見世通、轉進保留古早江戶街屋的傳法院通，邊走邊拍、順手買個熱呼呼人形燒或炸肉餅。",
    tips: "冬天穿和服建議內搭輕薄 V 領發熱衣＆發熱褲保暖，腳底也可貼暖暖包；和服歸還後接著吃 12:30 淺草午餐。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJPd37MMGOGGARvJ2hfxoiNVE",
    extraLinks: [
      { label: "👘 和裝工房雅 官網", url: "https://hefumiyabi.com/zht" },
      { label: "🎟️ Klook 和裝工房雅", url: "https://www.klook.com/zh-TW/activity/8318-miyabi-kimono-yukata-rental-tokyo/" }
    ]
  },
  {
    id: "asakusa-shrine",
    moveMode: "walk",
    day: 2,
    time: "11:00",
    name: "淺草神社（三社樣）＆ 被官稻荷神社",
    shortName: "淺草＆稻荷神社",
    icon: "⛩️",
    category: "shrine",
    photo: "assets/photos/asakusa-shrine.webp",
    transit: "🚶 就在淺草寺本堂正右側（步行 1 分鐘）",
    summary: "跟熱鬧滾滾的淺草寺只隔幾步路，氣氛卻瞬間安靜下來！江戶時代留存至今的國家重要文化財「淺草神社」少了團客人潮，穿和服拍合照特別有質感；繞到正殿後方更藏著秘境般的「被官稻荷神社」，一整排迷你朱紅鳥居配小狐狸石像，超像闖進動畫場景。",
    tips: "兩座神社緊鄰在一起，順路參拜拍照約 20–30 分鐘剛剛好。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJx62FmcGOGGARDxQTl8Zx6U4",
    extraLinks: [
      { label: "📍 被官稻荷神社地圖", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ__-rmsGOGGARy_t9D0Zvd7k" }
    ]
  },
  {
    id: "yoroiya",
    moveMode: "walk",
    day: 2,
    time: "12:30",
    name: "淺草午餐（3 間精選）",
    shortName: "淺草午餐",
    icon: "🍜",
    category: "meal-choice",
    photo: "assets/photos/yoroiya.webp",
    transit: "🚶 歸還和服後於淺草寺周邊步行用餐",
    npcPrompt: "拍完和服美照歸還衣服啦！淺草幫你們精選了 3 間非牛人氣老店（柚子醬油拉麵、百年天丼、江戶前炭烤鰻魚飯），想吃哪一間呢？",
    mealChoices: [
      {
        name: "淺草名代拉麵 Yoroiya（與ろゐ屋）",
        cuisine: "拉麵",
        icon: "🍜",
        score: "3.65",
        photo: "assets/photos/yoroiya.webp",
        summary: "淺草傳法院通旁人氣老字號名代拉麵！招牌柚子香氣和風醬油拉麵與雙蛋黃玉子拉麵，冬天來上一碗熱呼呼的湯麵超級滿足。",
        tips: "就在傳法院通旁步行即達，用餐後出發去今戶神社超順路。",
        mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ-Ww7OsGOGGAR2HJo6XQShOU",
        tabelogUrl: "https://tabelog.com/tw/tokyo/A1311/A131102/13003715/"
      },
      {
        name: "Senzoku Iseya（千束 伊勢屋）",
        cuisine: "江戶前天丼",
        icon: "🍤",
        score: "3.48",
        photo: "assets/photos/food-iseya.webp",
        summary: "位在淺草寺北側千束二丁目（奧淺草區域），能巧妙避開雷門一帶的排隊人潮！百年老字號江戶前天丼，招牌酥香炸蝦與穴子天丼超犯規。",
        tips: "營業 11:30–14:30、17:00–20:00（週三公休，週四中午正常營業）。",
        mapUrl: "https://www.google.com/maps/place/?q=place_id:ChIJcYeGU5KOGGAR-v1p0XIf3m4",
        tabelogUrl: "https://tabelog.com/tokyo/A1311/A131104/13008694/"
      },
      {
        name: "雷門 うなぎ 色川（Unagi Irokawa）",
        cuisine: "百年鰻魚飯",
        icon: "🐟",
        score: "3.48",
        photo: "assets/photos/food-irokawa.webp",
        summary: "創業於 1861 年（文久元年）的淺草超傳奇炭烤鰻魚飯老舖！備長炭細火現烤、醬汁醇厚清爽，鬆軟鮮甜完全不膩口，純鰻魚料理零牛肉。",
        tips: "雷門步行約 4 分鐘；週四僅營業午餐 11:30–14:00（賣完即止，週日公休），建議早點去排！",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%9B%B7%E9%96%80+%E3%81%86%E3%81%AA%E3%81%8E+%E8%89%B2%E5%B7%9D+%E6%B5%85%E8%8D%89",
        tabelogUrl: "https://tabelog.com/tokyo/A1311/A131102/13003697/"
      }
    ]
  },
  {
    id: "imado-shrine",
    moveMode: "walk",
    day: 2,
    time: "14:15",
    name: "今戶神社（招財貓發源地）",
    shortName: "今戶神社",
    icon: "🐱",
    category: "shrine",
    photo: "assets/photos/imado-shrine.webp",
    transit: "🚶/🚕 14:00 換回便鞋步行約 12–15 分（若提重物或疲累可搭短程計程車）",
    summary: "傳說中招財貓的發源地，也是東京超有名的結緣小神社！院子裡到處都是成雙成對、笑容超療癒的招財貓石像，連繪馬都是圓滾滾的招財貓造型。冬日午後陽光灑在白色小社殿上，情侶一起來參拜求個好緣與好運氣特別溫馨。",
    tips: "開放時間 09:00–16:00，預計停留約 20–25 分鐘，別忘了摸摸石像招財貓再拍張合照！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJowLlTd2OGGARR-BEdamTD5w"
  },
  {
    id: "sakurabashi",
    moveMode: "walk",
    day: 2,
    time: "14:45",
    name: "櫻橋 ＆ 隅田川景觀步道",
    shortName: "櫻橋隅田川",
    icon: "🌉",
    category: "scenic",
    photo: "assets/photos/sakurabashi.webp",
    transit: "🚶 從今戶神社步行 5 分鐘即達",
    summary: "跨越隅田川的獨特 X 字形行人專用橋，完全沒有汽機車干擾，走到橋中央就能把整座東京晴空塔跟寬闊河景一次收進鏡頭！過橋後順著東岸的隅田公園步道一路往南散步，沿途開闊舒服、完全不走回頭路，10 分鐘就能接到牛嶋神社。",
    tips: "隅田川畔冬日微風帶點涼意，圍巾手套戴好，邊聊邊拍最享受。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ_QkWHsiPGGARzTs3Fe_iZew"
  },
  {
    id: "ushijima-shrine",
    moveMode: "walk",
    day: 2,
    time: "15:10",
    name: "牛嶋神社（三輪鳥居＆撫牛）",
    shortName: "牛嶋神社",
    icon: "🐂",
    category: "shrine",
    photo: "assets/photos/ushijima-shrine.webp",
    transit: "🚶 沿隅田川步道往晴空塔必經（隅田公園內）",
    summary: "藏在隅田公園裡的江戶老神社，擁有全日本極為罕見的「三輪鳥居」（主鳥居左右各附一座小鳥居），也是東京少數能把古老神社屋簷與高聳晴空塔收進同框的秘密角度！院內還有一尊人氣「撫牛」銅像，據說自己身體哪裡痠痛就摸牛的哪個部位，可以祈求健康喔。",
    tips: "停留約 10–15 分鐘，走出去就是晴空塔 Solamachi 商場。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJMYNlINuOGGAR3n-uxi-8QhQ"
  },
  {
    id: "skytree",
    moveMode: "walk",
    day: 2,
    time: "15:30",
    name: "東京晴空塔 ＆ Solamachi 購物商城",
    shortName: "晴空塔商場",
    icon: "🗼",
    category: "shop",
    photo: "assets/photos/skytree.webp",
    transit: "🚶 從牛嶋神社步行前往晴空塔城",
    summary: "拿掉水族館之後，整個下午都能在晴空塔底下的 Solamachi 悠閒掃貨完全不趕場！從寶可夢中心晴空塔店（East 4F）、Chiikawa Land（3F）、JUMP SHOP（West 3F）到橡子共和國（East 2F）、LOFT（East 3F），逛累了還能去 East 2F 的 Qu'il Fait Bon 吃片水果塔、順手在二木的菓子買免稅零食。",
    tips: "戰利品買太多也沒關係，晚上直接搭短程計程車去慶生餐廳超省力！下面附有精準店舖地圖。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ35ov0dCOGGARKvdDH7NPHX0",
    extraLinks: [
      { label: "⚡ 寶可夢中心晴空塔 (4F)", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJt6u9QtaOGGARHbxorE1IKXw" },
      { label: "🐹 Chiikawa Land 晴空塔 (3F)", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJd-3nT8iPGGARpKS8ye7VhEE" }
    ]
  },
  {
    id: "musashi-buffet",
    moveMode: "taxi",
    day: 2,
    time: "19:00",
    name: "Sky Grill Buffet 武藏（26F）",
    shortName: "Sky Grill 武藏",
    icon: "🎂",
    category: "food",
    booked: true,
    tabelogScore: "3.45",
    tabelogUrl: "https://tabelog.com/tokyo/A1311/A131102/13172454/",
    photo: "assets/photos/musashi-buffet.webp",
    transit: "🚕 18:30 戰利品多首推計程車直達淺草豪景飯店門口（約 8–10 分，¥1,000–¥1,300）；或押上搭淺草線 1 站至淺草走 10–12 分。餐後 21:10 走 7 分至田原町搭銀座線直達三越前",
    summary: "整趟旅程最有儀式感的一晚！位在淺草豪景飯店 26 樓的高空景觀餐廳，整片落地窗正對著夜裡發光的東京晴空塔與淺草街燈。現場以「武藏窯」富士熔岩炭火現烤各式海鮮、豬雞料理，加上琳瑯滿目的和洋中熟食與甜點吧，不吃牛也能吃得超澎湃！",
    tips: "【已預約 2 名】用餐 120 分鐘（19:00–21:00），平日成人約 ¥7,500，預約確認信請查看信箱。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJq2y6aZWOGGARwKbLh_ANufM"
  },

  // ==================== DAY 3: 1/22 (五) ====================
  {
    id: "kawagoe-old",
    moveMode: "train",
    day: 3,
    time: "09:25",
    name: "川越老街（藏造老街・菓子屋橫丁）",
    shortName: "小江戶川越",
    icon: "🏮",
    category: "scenic",
    photo: "assets/photos/kawagoe-old.webp",
    transit: "🚆 08:00 神田搭 JR 山手線至池袋（22–25 分 ¥253）轉東武東上線急行（32–36 分 ¥480），約 09:15 抵川越站後搭公車或計程車直達老街",
    summary: "一踏進川越一番街就像坐上時光機！兩側成排黑瓦厚牆的「藏造老屋」訴說著小江戶的百年風華，抬頭還能看見地標「時之鐘」木造鐘樓。冬日空氣裡飄著現烤地瓜與醬油仙貝的香氣，轉進懷舊的菓子屋橫丁更是滿街古早味零嘴，隨手拍都像日劇場景。",
    tips: "抵達川越站後直接轉公車或計程車進老街最省腳力；想吃小川菊鰻魚飯的話記得先去抽號碼牌！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ-2dBjGHaGGARM8QT2g6S8ic"
  },
  {
    id: "chiikawa-kawagoe",
    moveMode: "walk",
    day: 3,
    time: "09:30",
    name: "吉伊卡哇 MOGUMOGU 本舖 川越店",
    shortName: "川越吉伊卡哇",
    icon: "🍡",
    category: "shop",
    photo: "assets/photos/chiikawa-kawagoe.webp",
    photoFit: "contain",
    photoBg: "#FDF5EA",
    transit: "🚶 距離藏造老街步行約 3–5 分鐘（09:30 開店）",
    summary: "川越才逛得到的限定版吉伊卡哇專賣店！整間店把小江戶黑瓦建築跟川越名產「地瓜」玩出滿滿創意，從地瓜造型娃娃、和菓子包裝伴手禮到店內超萌布景通通都是限定款，一早 09:30 開門就先來報到最穩妥。",
    tips: "出發前記得先透過官方 LINE 確認當天是否需要搶入場整理券喔！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJKeD-01rbGGAR7kpla-8UXzg"
  },
  {
    id: "kawagoe-kumano",
    moveMode: "walk",
    day: 3,
    time: "上午",
    name: "川越熊野神社",
    shortName: "川越熊野神社",
    icon: "⛩️",
    category: "shrine",
    photo: "assets/photos/kawagoe-kumano.webp",
    transit: "🚶 位於大正浪漫夢通＆藏造老街入口旁",
    summary: "小巧卻超有梗的川越人氣能量神社！一進門就有讓人痛並快樂著的「足底健康鵝卵石步道」，走完可以去洗錢弁財天求財運、玩套圈圈運勢占卜，社務所還有印著三足神鳥「八咫烏」的超帥氣黑金御守，男生收到一定會喜歡。",
    tips: "平日 09:30–17:00，就在老街入口旁，順路玩一圈約 15–20 分鐘剛剛好。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJvajEEF7aGGARWqggaYZSmaY"
  },
  {
    id: "kawagoe-hikawa",
    moveMode: "bus",
    day: 3,
    time: "彈性時間",
    name: "川越冰川神社（釣鯛魚御神籤）",
    shortName: "川越冰川神社",
    icon: "🎣",
    category: "shrine",
    optional: true,
    photo: "assets/photos/kawagoe-hikawa.webp",
    transit: "🚶/🚌 從老街步行約 15 分或搭公車約 5 分",
    summary: "以良緣聞名的浪漫神社，最受歡迎的就是用小釣竿親手「釣」起紅色或粉色的「一年安鯛」鯛魚御神籤！互動感滿分又超上鏡，社殿旁還有古樸的繪馬隧道可以散步留影。",
    tips: "選配行程，距離老街稍遠；記得抓好時間，吃完川越午餐後 13:00 準時搭東武急行回池袋！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJMzbS6onaGGARXPCQpOZ-zn8"
  },
  {
    id: "kawagoe-lunch",
    moveMode: "walk",
    day: 3,
    time: "11:45",
    name: "川越午餐（3 間名店精選）",
    shortName: "川越午餐",
    icon: "🍽️",
    category: "meal-choice",
    photo: "assets/photos/food-ogakiku.webp",
    transit: "🚶 川越老街／本川越站周邊（吃完於 13:00 搭急行返池袋）",
    npcPrompt: "統一在川越吃飽再回池袋！這 3 間都是 Tabelog 超高分的川越必吃名店（百年鰻魚飯、元祖濃厚沾麵、百名店手打烏龍麵），想先看哪一間呢？",
    mealChoices: [
      {
        name: "鰻魚飯老店 小川菊（Ogakiku）",
        cuisine: "鰻魚飯",
        icon: "🐟",
        score: "3.63",
        photo: "assets/photos/food-ogakiku.webp",
        summary: "1807 年創立的川越百年炭烤鰻魚飯名店！秘傳醬汁配炭火現烤鬆軟蒲燒鰻魚，是小江戶最具代表性的滋味。",
        tips: "週五午餐 11:00–14:00（週四公休，週五正常營業）；建議一抵達老街就先抽號碼牌並綁定 LINE 通知再去逛街！",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E5%B0%8F%E5%B7%9D%E8%8F%8A+%E5%B7%9D%E8%B6%8A&query_place_id=ChIJ61sUvGDaGGARWcr55Cw53VQ",
        tabelogUrl: "https://tabelog.com/saitama/A1103/A110303/11000040/"
      },
      {
        name: "沾汁麵 頑者 本店（Ganja）",
        cuisine: "沾麵",
        icon: "🍜",
        score: "3.75",
        photo: "assets/photos/food-ganja.webp",
        summary: "Tabelog 高達 3.75 分的日本元祖濃厚魚介豚骨沾麵！極粗彈牙自家製麵條吸附濃郁魚介豚骨湯汁，吃過超難忘。",
        tips: "週五 11:30–16:20，從本川越站步行約 3 分（回東武川越站步行約 12 分）。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%A0%91%E8%80%85+%E6%9C%AC%E5%BA%97+%E5%B7%9D%E8%B6%8A&query_place_id=ChIJLanBrF7aGGAR3LhxtjUKXk4",
        tabelogUrl: "https://tabelog.com/saitama/A1103/A110303/11000150/"
      },
      {
        name: "手打うどん 長谷沼（Hasenuma）",
        cuisine: "手打烏龍麵",
        icon: "🍜",
        score: "3.81",
        photo: "assets/photos/food-hasenuma.webp",
        summary: "本川越站步行僅 1 分鐘的 Tabelog 3.81 烏龍麵百名店！師承正統香川讚岐名店，麵條滑順富有彈性，搭配現炸雞肉與竹輪天婦羅超對味（無牛肉）。",
        tips: "週五午餐 11:00–15:00（週二、三公休）；回東武川越站步行約 12 分。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E6%89%8B%E6%89%93%E3%81%86%E3%81%A9%E3%82%93+%E9%95%B7%E8%B0%B7%E6%B2%BC+%E5%B7%9D%E8%B6%8A",
        tabelogUrl: "https://tabelog.com/saitama/A1103/A110303/11033610/"
      }
    ]
  },
  {
    id: "sunshine-city",
    moveMode: "train",
    day: 3,
    time: "13:55",
    name: "池袋太陽城（Sunshine City）",
    shortName: "池袋太陽城",
    icon: "🏢",
    category: "shop",
    photo: "assets/photos/sunshine-city.webp",
    transit: "🚆 13:00 東武東上線急行返池袋（35–38 分 ¥480）→ 東口步行 12 分抵太陽城",
    summary: "從川越回到熱鬧的池袋，第一站直奔地標級大型複合商場「太陽城」！館內集結各式動漫角色店、扭蛋之森與咖啡廳，趁入場 Chiikawa Park 前剛好先把川越戰利品通通鎖進主館置物櫃，輕鬆空手迎接下午的萌系大作戰。",
    tips: "重要提醒：Chiikawa Park 館內沒有置物櫃，務必先在太陽城主館寄放好所有提袋！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJU9ZPE2-NGGARwiJyx0Id61E"
  },
  {
    id: "chiikawa-park",
    moveMode: "walk",
    day: 3,
    time: "15:00",
    name: "Chiikawa Park 池袋",
    shortName: "Chiikawa Park",
    icon: "✨",
    category: "experience",
    booked: true,
    photo: "assets/photos/chiikawa-park.webp",
    photoFit: "contain",
    photoBg: "#9F2329",
    transit: "🚶 Sunshine City Annex B1F（從 Nitori 旁地下道電扶梯入場，1F 為出口）",
    summary: "走進立體還原的吉伊卡哇世界！從漫畫經典名場面造景、互動小遊戲到園區獨賣限定商品，每個轉角都能讓手機拍到沒電。沉浸在吉伊、小八跟兔兔的療癒宇宙裡，完全忘記外面是寒冷的一月！",
    tips: "【已預約 15:00 · 2 成人】入場須出示「完整 PDF 憑證（不接受螢幕截圖！）」＋「有效護照」，兩人須同時入場；館內無置物櫃、全園無現金支付、禁止帶自拍棒。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJVVUVUG-NGGAR5qwJWU8SzW0"
  },
  {
    id: "pokemon-mega",
    moveMode: "walk",
    day: 3,
    time: "17:30",
    name: "Pokemon Center Mega Tokyo ＆ Pikachu Sweets",
    shortName: "寶可夢旗艦店",
    icon: "⚡",
    category: "shop",
    photo: "assets/photos/pokemon-mega.webp",
    transit: "🚶 太陽城 alpa 2F（從 Chiikawa Park 步行僅 2–3 分）",
    summary: "東京規模最大的寶可夢中心旗艦店，入口超霸氣的噴火龍與皮卡丘造景超好拍！逛完滿滿絨毛玩偶與限定周邊後，順路繞去隔壁的 Pikachu Sweets 買份造型外帶甜點，或去卡牌站朝聖一下，寶可夢迷絕對逛到捨不得離開。",
    tips: "營業至 20:00，就在太陽城 alpa 2F，接在 Chiikawa Park 後面走 2 分鐘就到。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJJWdNBG-NGGARVcT12Z5mXFw"
  },
  {
    id: "animate-ikebukuro",
    moveMode: "walk",
    day: 3,
    time: "18:30",
    name: "Animate 池袋總本店",
    shortName: "Animate 總店",
    icon: "📚",
    category: "shop",
    photo: "assets/photos/animate-ikebukuro.webp",
    transit: "🚶 從太陽城步行約 5–7 分鐘",
    summary: "動漫迷心中的全球最大級聖地！整整 9 層樓塞滿最新漫畫、輕小說、角色周邊、特展空間與整排扭蛋機，不管你是哪一部作品的粉絲幾乎都能挖到寶；體力夠的話也能順道繞一下旁邊充滿特色的乙女之路。",
    tips: "逛到 19:15 左右搭副都心線只要 8 分鐘直達新宿三丁目，先悠閒吃頓晚餐再去逛二丁目書店！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJi0VhQ2-NGGARGsbajebyPVA"
  },
  {
    id: "day3-dinner",
    moveMode: "train",
    day: 3,
    time: "19:30",
    name: "新宿三丁目晚餐（3 間精選）",
    shortName: "新宿晚餐",
    icon: "🍽️",
    category: "meal-choice",
    photo: "assets/photos/food-kaijin.webp",
    transit: "🚇 19:15 副都心線往新宿三丁目（8 分 ¥178）→ 吃完再走 3–5 分逛二丁目書店",
    npcPrompt: "週五晚上的新宿三丁目晚餐 3 選 1！幫你們精選了邪惡明太子起司烤餅、鴨雞醬油拉麵百名店，以及 3.72 分鮮魚鹽味拉麵，慢慢吃完再逛開到深夜的書店！",
    mealChoices: [
      {
        name: "Masala Dining（新宿三丁目）",
        cuisine: "印度料理",
        icon: "🍛",
        score: "3.48",
        photo: "assets/photos/food-masaladining.webp",
        summary: "位於新宿三丁目（步行至二丁目書店群超近），社群爆紅「邪惡拉絲明太子起司烤餅（Naan）」份量超大，建議兩人合點一份烤餅再搭配海鮮或奶油雞肉咖哩！",
        tips: "週五營業 11:00–23:00，吃完直接散步去 check ＆ Lumiere 書店。",
        mapUrl: "https://www.google.com/maps/place/?q=place_id:ChIJ8WXTe9uMGGAR8m0e7R1NcC0",
        tabelogUrl: "https://tabelog.com/tokyo/A1304/A130401/13020613/"
      },
      {
        name: "らぁ麺 はやし田 新宿本店",
        cuisine: "鴨雞醬油拉麵",
        icon: "🍜",
        score: "3.53",
        photo: "assets/photos/food-hayashida.webp",
        summary: "新宿三丁目站步行僅 2 分鐘的拉麵百名店傳奇！以合鴨與大山雞全雞慢熬的清澈黃金醬油湯頭香氣層次豐富，搭配舒肥豬叉燒與雞叉燒，完全無牛肉超安心！",
        tips: "全年無休 11:00–23:00，就在新宿丸井後方，吃完走 3 分鐘就到新宿二丁目書店群！",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%82%89%E3%81%81%E9%BA%BA+%E3%81%AF%E3%82%84%E3%81%97%E7%94%B0+%E6%96%B0%E5%AE%BF%E6%9C%AC%E5%BA%97",
        tabelogUrl: "https://tabelog.com/tokyo/A1304/A130401/13216496/"
      },
      {
        name: "麺屋 海神 新宿店",
        cuisine: "鮮魚鹽味拉麵",
        icon: "🍜",
        score: "3.72",
        photo: "assets/photos/food-kaijin.webp",
        summary: "Tabelog 3.72 超高分名店！新宿站東南口走 3 分（新宿三丁目走 5 分），以每日新鮮魚骨慢熬清澈鮮甜鹽味湯頭，搭配手工雞肉丸與鮮蝦丸，清爽暖胃完全無牛肉！",
        tips: "週五營業 11:00–23:30，吃完再悠閒散步去 check ＆ Lumiere！",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%BA%BA%E5%B1%8B+%E6%B5%B7%E7%A5%9E+%E6%96%B0%E5%AE%BF%E5%BA%97",
        tabelogUrl: "https://tabelog.com/tokyo/A1304/A130401/13045287/"
      }
    ]
  },
  {
    id: "shinjuku-2chome",
    moveMode: "walk",
    day: 3,
    time: "20:45",
    name: "新宿二丁目同志書店巡禮（check ＆ Lumiere）",
    shortName: "新宿二丁目",
    icon: "🏳️‍🌈",
    category: "shop",
    photo: "assets/photos/shinjuku-2chome.webp",
    transit: "🚶 吃完晚餐步行 3–5 分即達；23:00 返程搭丸之內線轉半藏門線（20 分 ¥209）或 JR 中央線快速 12 分直達神田（末班約 00:35）",
    summary: "週五夜晚的新宿二丁目燈火閃爍、氣氛最棒！吃飽飯散步過來時間超從容：20:45 先逛質感滿滿的「check」同志書店（營業至 23:00），21:45 再走 2 分鐘去日本規模最大的「Lumiere」（週五一路開到隔天清晨 05:00！），兩個人可以慢慢挑、完全不用趕關門。逛完別急著回家——散步約 8 分鐘到「TGI FRIDAYS 新宿歌舞伎町店」旁，在著名的歌舞伎町街頭 Live CCTV 鏡頭前揮手留念打卡！",
    tips: "兩間書店相距不到 2 分鐘腳程；逛完順路去歌舞伎町 TGI FRIDAYS 旁找 CCTV 鏡頭合影留念（記得先開手機看直播對位 XD）；回程從新宿搭 JR 中央線快速只要 12 分鐘就回神田，末班車約 00:35。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ08mi2tyMGGARXKXl3VmHXjs",
    extraLinks: [
      { label: "📍 check 書店地圖", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ08mi2tyMGGARXKXl3VmHXjs" },
      { label: "📍 Lumiere 書店地圖", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJq6oRttyMGGARva3xkKqAsJ8" },
      { label: "📹 歌舞伎町 CCTV 留念點（TGI FRIDAYS 旁）", url: "https://www.google.com/maps/place/TGI+FRIDAYS+%E6%96%B0%E5%AE%BF%E6%AD%8C%E8%88%9E%E4%BC%8E%E7%94%BA%E5%BA%97/@35.6925793,139.7022213,17z/data=!3m1!5s0x60188cd778d15629:0x4916ee1800d21a08!4m6!3m5!1s0x60188d6b38a317bb:0xd2717ef1bdb7d574!8m2!3d35.6941656!4d139.7009986" }
    ]
  },

  // ==================== DAY 4: 1/23 (六) ====================
  {
    id: "meiji-jingu",
    moveMode: "train",
    day: 4,
    time: "08:45",
    name: "清晨明治神宮",
    shortName: "明治神宮",
    icon: "🌲",
    category: "shrine",
    photo: "assets/photos/meiji-jingu.webp",
    transit: "🚇 08:10 三越前搭半藏門線／銀座線至表參道 → 同站轉千代田線 1 站至明治神宮前（約 22–25 分，¥209）",
    summary: "很難想像就在原宿鬧區旁邊，竟然藏著這麼一片遮天蔽日的百年常綠森林！冬日早晨的陽光穿過杉樹枝葉灑在碎石參道上，踩著沙沙作響的石子路走過巨大木造鳥居與壯觀的彩繪清酒牆，深吸一口冰涼清新的空氣，整個人都醒了過來。",
    tips: "預計停留約 1 小時，08:45 進場正好避開週六中午滿滿的觀光人潮。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ5SZMmreMGGARcz8QSTiJyo8"
  },
  {
    id: "togo-shrine",
    moveMode: "walk",
    day: 4,
    time: "09:50",
    name: "東鄉神社（三麗鷗聯名御守）",
    shortName: "東鄉神社",
    icon: "🎀",
    category: "shrine",
    photo: "assets/photos/togo-shrine.webp",
    transit: "🚶 原宿站竹下口步行 3 分鐘",
    summary: "距離喧鬧的竹下通只有幾步之遙，走進來卻是綠意環繞、帶有日式池泉庭園的寧靜小天地。這裡最有名的就是社務所獨家的「三麗鷗聯名健康御守」，還有象徵必勝好運的經典「Z 字旗」御守，設計精緻又帶點反差萌，送禮自留都很有紀念價值。",
    tips: "停留約 30 分，散步 6–8 分鐘就能銜接原宿哈利波特旗艦店。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJW40URLuMGGARgo4q_fJdYsA"
  },
  {
    id: "omotesando-main",
    moveMode: "walk",
    day: 4,
    time: "11:00",
    name: "原宿・表參道必逛巡禮",
    shortName: "表參道巡禮",
    icon: "🛍️",
    category: "shop",
    photo: "assets/photos/hp-harajuku.webp",
    photos: [
      "assets/photos/hp-harajuku.webp",
      "assets/photos/kiddy-land-harajuku.webp",
      "assets/photos/omotesando-scent.webp"
    ],
    transit: "🚶 從東鄉神社步行 6–8 分進原宿表參道商圈，午餐前後一路往東順逛到 13:55 調香工作室",
    summary: "把原宿到表參道最精華的旗艦店一次打包！上方先標出四間重點必逛（哈利波特、Kiddy Land、BYREDO、鬼塚虎），下方則是順路可逛的質感選物與香氛名店，邊逛邊往東走剛好接 14:00 調香體驗完全不繞路。",
    tips: "11:00 先快閃哈利波特店（因 Day 7 會去影城，這裡鎖定原宿限定就好），接著去吃午餐避開週六人潮，吃完再慢慢逛向表參道！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJB88UHACNGGARUkPYerZYTDU",
    candidates: [
      {
        name: "🪄 原宿哈利波特旗艦店",
        badge: "★ 重點必逛",
        highlight: true,
        desc: "11:00 開門！以「禁忌森林」為主題的兩層樓魔法店，鎖定原宿限定小物、魔杖＆拍照快閃 30–35 分。",
        mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJB88UHACNGGARUkPYerZYTDU"
      },
      {
        name: "🧸 Kiddy Land 原宿店",
        badge: "★ 重點必逛",
        highlight: true,
        desc: "表參道超好挖寶的角色玩具聖地！吉伊卡哇、拉拉熊、Snoopy、三麗鷗與限定聯名周邊通通找得到。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=KIDDY+LAND+%E5%8E%9F%E5%AE%BF%E5%BA%97"
      },
      {
        name: "🧴 BYREDO 表參道旗艦店",
        badge: "★ 重點必逛",
        highlight: true,
        desc: "瑞典極簡奢華香氛日本首間旗艦店！除了招牌中性木質調香水，還能順逛很有設計感的墨鏡與皮件小物。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=BYREDO+Tokyo+Omotesando"
      },
      {
        name: "👟 Onitsuka Tiger 鬼塚虎 表參道店",
        badge: "★ 重點必逛",
        highlight: true,
        desc: "全日本款式最齊全的旗艦店之一，經典日本製鞋款與表參道限定配色都值得進去試穿。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Onitsuka+Tiger+Omotesando"
      },
      {
        name: "🎨 GYRE 商場（MoMA Design Store ＆ HAY TOKYO）",
        badge: "順路推薦",
        desc: "3F 是紐約現代美術館官方設計選物店、B1 是丹麥北歐居家設計 HAY，創意小物超有質感。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=GYRE+Omotesando"
      },
      {
        name: "✨ LV 表參道・Aesop・SHIRO・表參道 Hills",
        badge: "順路推薦",
        desc: "表參道大道沿途必經的建築與質感香氛名店，有空檔都能輕鬆轉進去逛一圈。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Omotesando+Hills+Tokyo"
      }
    ]
  },
  {
    id: "harajuku-lunch",
    moveMode: "walk",
    day: 4,
    time: "11:35",
    name: "原宿・表參道午餐（3 間精選）",
    shortName: "原宿表參道午餐",
    icon: "🍽️",
    category: "meal-choice",
    photo: "assets/photos/food-menchirashi.webp",
    transit: "🚶 原宿～表參道周邊步行範圍內（提早吃避開週六尖峰，準時銜接 13:55 調香報到）",
    npcPrompt: "逛完原宿哈利波特提早補充體力，才不會卡到 14:00 調香課！幫你們挑了邁泉錢湯炸豬排、貓街讚岐烏龍麵「麺散」，以及表參道銘柄豚百名店「tonkatsu.jp」，想吃哪一間？",
    mealChoices: [
      {
        name: "邁泉 青山本店（とんかつ まい泉）",
        cuisine: "炸豬排",
        icon: "🥩",
        score: "3.43",
        photo: "assets/photos/food-maisen.webp",
        summary: "表參道站步行約 3 分鐘（離 ann fragrance 調香工作室超近！）由昭和時期歷史錢湯（澡堂）改建的挑高復古空間，主打入口即化的黑豚里肌與腰內肉炸豬排定食。",
        tips: "週六營業 11:00–21:00，提早前往最不容易排太久。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%81%A8%E3%82%93%E3%81%8B%E3%81%A4+%E3%81%BE%E3%81%84%E6%B3%89+%E9%9D%92%E5%B1%B1%E6%9C%AC%E5%BA%97&query_place_id=ChIJa2mnui2NGGAR7z4tvWkl7HM",
        tabelogUrl: "https://tabelog.com/tokyo/A1306/A130602/13001850/"
      },
      {
        name: "麺散（MENCHIRASHI）",
        cuisine: "讚岐烏龍麵",
        icon: "🍜",
        score: "3.57",
        photo: "assets/photos/food-menchirashi.webp",
        summary: "原宿貓街旁步行 3 分（離哈利波特店與 Kiddy Land 超近）！堅持現打現切現煮的超人氣讚岐烏龍麵，招牌奶油培根釜玉烏龍麵與現炸天婦羅完全無牛肉！",
        tips: "週六 11:30–22:30，11:30 一開門吃飽後剛好一路往東逛表參道去調香！",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%BA%BA%E6%95%A3+%E5%8E%9F%E5%AE%BF",
        tabelogUrl: "https://tabelog.com/tokyo/A1306/A130601/13225567/"
      },
      {
        name: "tonkatsu.jp 表参道",
        cuisine: "銘柄豚炸豬排",
        icon: "🥩",
        score: "3.69",
        photo: "assets/photos/food-tonkatsujp.webp",
        summary: "表參道站步行僅 2 分鐘的 Tabelog 炸豬排百名店（離 ann fragrance 只要走 5 分鐘！）每日嚴選全日本各地夢幻「銘柄豚」低溫慢炸，肉汁甜美細緻，純豬肉專賣零牛肉！",
        tips: "週六午餐 11:00–15:00（L.O. 14:30）；人氣高建議提早前往或先抽整理券。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=tonkatsu.jp+%E8%A1%A8%E5%8F%82%E9%81%93",
        tabelogUrl: "https://tabelog.com/tokyo/A1306/A130602/13264557/"
      }
    ]
  },
  {
    id: "ann-fragrance",
    moveMode: "walk",
    day: 4,
    time: "14:00",
    name: "ann fragrance 表參道：客製化調香體驗",
    shortName: "客製調香體驗",
    icon: "🧪",
    category: "experience",
    booked: true,
    photo: "assets/photos/ann-fragrance.webp",
    transit: "🚶 13:55 務必提前 5 分鐘抵達（表參道站步行約 5 分，神宮前 5-48-3 プロスパー青山 3F）",
    summary: "專屬於你們兩人的東京記憶香氣！在超有質感的 ann fragrance 表參道工作室裡，由調香師協助從數十種精選香調中自由搭配比例，親手調製出兩瓶 100ml 獨一無二的客製化香水，還能選瓶身顏色與印上專屬紀念標籤！",
    tips: "【已確認預約 2 名 · 100ml 方案】課程時間 14:00–15:00；請務必 13:55 前報到（遲到或未出席恕不退款，2027/01/22 14:00 前可免費取消）。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=ann+fragrance+%E8%A1%A8%E5%8F%82%E9%81%93+%E7%A5%9E%E5%AE%AE%E5%89%8D5-48-3"
  },
  {
    id: "aoyama-stroll",
    moveMode: "walk",
    day: 4,
    time: "15:00",
    name: "青山區質感巡禮（＆ 15:00 抽 Chiikawa Bakery）",
    shortName: "青山區巡禮",
    icon: "🎒",
    category: "shop",
    photo: "assets/photos/omotesando-scent.webp",
    photos: [
      "assets/photos/omotesando-scent.webp",
      "assets/photos/chiikawa-bakery.webp",
      "assets/photos/cat-street.webp"
    ],
    transit: "🚶 調香結束就在青山區核心！逛完 16:15 可從表參道站搭銀座線／半藏門線 1 站（2 分 ¥178）直達澀谷，或沿貓街散步 15–18 分往澀谷",
    summary: "做完香水一走出門就是質感爆棚的青山區！先逛下方 Highlight 的四間必去愛店（男友最愛 PORTER 總店、個人愛店 TAMBURINS、Le Labo 青山與 Found MUJI）；15:00 同步線上搶看看 Chiikawa Bakery 釋出整理券，有抽到就散步 10 分鐘去東急 Plaza 補貨！",
    tips: "15:00 準時開手機抽 Chiikawa Bakery 整理券！沒抽到就悠閒逛完青山愛店再搭地鐵 1 站或走貓街去澀谷。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=PORTER+FLAGSHIP+STORE+Omotesando",
    candidates: [
      {
        name: "🎒 PORTER 表參道旗艦店（吉田包總店）",
        badge: "★ 男友最愛",
        highlight: true,
        desc: "男友必逛朝聖點！整棟像精品飯店般好逛，滿滿日本限定款式、配色與聯名包，離調香工作室步行約 6 分鐘。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=PORTER+FLAGSHIP+STORE+Omotesando"
      },
      {
        name: "🖤 TAMBURINS 青山旗艦店",
        badge: "★ 個人愛店",
        highlight: true,
        desc: "私心必訪愛店！美術館等級的極簡空間，超好買護手霜、蛋形香水與空間香氛，離表參道站步行約 4 分鐘。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=TAMBURINS+Aoyama+Tokyo"
      },
      {
        name: "🧪 Le Labo 青山店（東京限定 Gaiac 10）",
        badge: "★ 重點必逛",
        highlight: true,
        desc: "表參道站 A4 出口步行 4 分！可試聞東京限定癒創木 Gaiac 10 並現場印製客製化姓名與旅行日期標籤。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=LE+LABO+Aoyama+Tokyo"
      },
      {
        name: "🏺 Found MUJI 青山",
        badge: "★ 特色必逛",
        highlight: true,
        desc: "就在 ann fragrance 隔壁走路 2 分鐘！全球少有的限定店型，專賣世界各地職人手作器皿與生活好物，超特別。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Found+MUJI+Aoyama+Tokyo"
      },
      {
        name: "🥐 15:00 線上候補：Chiikawa Bakery",
        badge: "15:00 抽整理券",
        desc: "東急 Plaza 表參道「Omokado」3F！15:00 開放線上抽零星釋出整理券，有抽到就步行 10–12 分回去買可愛角色麵包！",
        mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJjVBFKQCNGGAR-h5Nbcf108s"
      },
      {
        name: "🏛️ 順路推薦：Spiral Market・三宅一生青山・Prada 青山・Koffee Mameya",
        badge: "順路推薦",
        desc: "表參道站周邊步行 3–6 分的設計選物、名建築與職人手沖咖啡；16:15 可搭地鐵 1 站（2 分）或走貓街直達澀谷！",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Spiral+Market+Omotesando"
      }
    ]
  },
  {
    id: "shibuya-crossing",
    moveMode: "walk",
    day: 4,
    time: "16:30",
    name: "澀谷：全向十字路口・宮下公園・PARCO",
    shortName: "澀谷大路口",
    icon: "🚦",
    category: "landmark",
    photo: "assets/photos/shibuya-crossing.webp",
    transit: "🚶 沿貓街抵達 MIYASHITA PARK 與澀谷站前",
    summary: "傍晚時分點亮巨型螢幕的澀谷，正是東京能量最爆棚的時刻！先走過屋頂公園感十足的宮下公園，去跟忠犬八公打招呼、感受全向十字路口人潮交會的震撼（想拍俯瞰全景可上 MAGNET 頂樓）；接著還能逛澀谷 PARCO 6F 任天堂＆寶可夢中心、1F TAMBURINS 或 MEGA 唐吉訶德。",
    tips: "逛到約 18:30 直接在澀谷吃下一站精選晚餐，吃飽再搭銀座線直奔上野！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJK9EM68qLGGARacmu4KJj5SA"
  },
  {
    id: "shibuya-dinner",
    moveMode: "walk",
    day: 4,
    time: "18:30",
    name: "澀谷晚餐（3 間精選）",
    shortName: "澀谷晚餐",
    icon: "🍽️",
    category: "meal-choice",
    photo: "assets/photos/food-masaladiner.webp",
    transit: "🚶 澀谷站周邊步行 3–4 分內；餐後 20:00 搭銀座線直達上野（27 分 ¥252）",
    npcPrompt: "逛了一整天原宿表參道跟澀谷超充實！幫你們精選了 3 間澀谷高分非牛晚餐（南印度香料餐酒館百名店、胚芽麵魚介沾麵、人氣拉麵老牌），今晚選哪一間？",
    mealChoices: [
      {
        name: "エリックサウス マサラダイナー（Erick South Masala Diner）",
        cuisine: "南印度料理",
        icon: "🍛",
        score: "3.55",
        photo: "assets/photos/food-masaladiner.webp",
        summary: "宮下公園旁步行 3 分的南印度料理百名店＆現代香料餐酒館！招牌雞肉咖哩、印度香料燉飯 Biryani 與石窯烤雞香氣逼人，完全無牛肉！",
        tips: "週六晚餐 17:30–22:00（L.O. 21:30），就在宮下公園旁超順路。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%82%A8%E3%83%AA%E3%83%83%E3%82%AF%E3%82%B5%E3%82%A6%E3%82%B9+%E3%83%9E%E3%82%B5%E3%83%A9%E3%83%80%E3%82%A4%E3%83%8A%E3%83%BC+%E6%B8%8B%E8%B0%B7",
        tabelogUrl: "https://tabelog.com/tokyo/A1303/A130301/13220984/"
      },
      {
        name: "道玄坂 マンモス（Mammoth）",
        cuisine: "魚介豚骨沾麵",
        icon: "🍜",
        score: "3.64",
        photo: "assets/photos/food-mammoth.webp",
        summary: "澀谷道玄坂步行 4 分的超人氣沾麵名店！主打小麥香氣濃郁的胚芽極粗麵搭配濃厚魚介豚骨沾汁，飽足感滿分完全無牛肉！",
        tips: "週六全天營業 11:30–22:00。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%81%93%E7%8E%84%E5%9D%82+%E3%83%9E%E3%83%B3%E3%83%A2%E3%82%B9+%E6%B8%8B%E8%B0%B7",
        tabelogUrl: "https://tabelog.com/tokyo/A1303/A130301/13122700/"
      },
      {
        name: "中華ソバ 櫻坂",
        cuisine: "魚介豚骨・鹽拉麵",
        icon: "🍜",
        score: "3.63",
        photo: "assets/photos/food-sakurazaka.webp",
        summary: "澀谷站南側步行 4 分的人氣老牌拉麵！濃厚魚介豬骨拉麵與清爽鹽味拉麵都很出色，完全無牛肉！",
        tips: "週六營業 11:30–22:00（週日公休，週六正常營業）。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E4%B8%AD%E8%8F%AF%E3%82%BD%E3%83%90+%E6%AB%BB%E5%9D%82+%E6%B8%8B%E8%B0%B7",
        tabelogUrl: "https://tabelog.com/tokyo/A1303/A130301/13008320/"
      }
    ]
  },
  {
    id: "biggym-ueno",
    moveMode: "train",
    day: 4,
    time: "20:35",
    name: "BIGGYM 上野店",
    shortName: "BIGGYM 上野",
    icon: "📖",
    category: "shop",
    photo: "assets/photos/biggym-ueno.webp",
    transit: "🚇 20:00 澀谷站搭銀座線直達上野站（27 分 ¥252）走 6 分；21:45 上野搭銀座線 3 站免轉車直達三越前（5 分 ¥178）",
    summary: "週六晚上的彩蛋行程！專攻男同志向漫畫、同人誌與周邊收藏的 BIGGYM 上野店，架上藏書與主題選物豐富得讓人大開眼界。逛完走出巷口搭銀座線只要 5 分鐘就能直達飯店附近，動線順到不行。",
    tips: "營業至 22:00，建議抓好結帳時間；搭銀座線 3 站就能回三越前休息。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJVVWRJ5mOGGARX42JQPBqIWk"
  },

  // ==================== DAY 5: 1/24 (日) ====================
  {
    id: "kasukabe-station",
    moveMode: "train",
    day: 5,
    time: "09:05",
    name: "春日部車站小新巡禮 ＆ 情報發信館",
    shortName: "春日部小新",
    icon: "🖍️",
    category: "landmark",
    photo: "assets/photos/kasukabe-station.webp",
    transit: "🚆 08:00 三越前搭半藏門線直通東武晴空塔線（約 58–62 分，¥638；週日 08:00 準急久喜行 09:01 抵，避開押上止まり列車）",
    summary: "《蠟筆小新》粉絲一定會笑出來的聖地巡禮起點！一踏上東武春日部月台記得先打開錄音，捕捉進站發車時響起的小新經典旋律；出站後拍完可愛看板、彩繪巴士跟路上彩色人孔蓋，走 3 分鐘就能到情報發信館「ぷらっとかすかべ」，免費欣賞複製原畫、蓋限定紀念章順便拿散步地圖！",
    tips: "情報發信館 09:00 開門，先來領一份散步地圖就能按圖索驥把周邊彩繪人孔蓋一網打盡。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJlVK_IDa5GGARAAdHaZ4pBeI",
    extraLinks: [
      { label: "📍 ぷらっとかすかべ情報館", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJC7ljNUi5GGAR7d16PdRybO8" }
    ]
  },
  {
    id: "lala-garden",
    moveMode: "walk",
    day: 5,
    time: "10:00",
    name: "LaLa Garden 春日部（3F 動感攝影棚）",
    shortName: "動感攝影棚",
    icon: "🎬",
    category: "experience",
    photo: "assets/photos/lala-garden.webp",
    transit: "🚶 春日部站西口步行約 4 分鐘（10:00 開門）",
    summary: "藏在購物中心 3 樓的「蠟筆小新動感攝影棚」，把整區打造成復古感十足的電影院主題空間！不只可以跟等比例的野原一家、小白和動感超人公仔近距離合照，還展出歷代劇場版珍貴海報與模型，更有春日部才買得到的限定周邊。",
    tips: "10:00 一開門就入場，最容易拍到乾淨無人的全家福合照！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ-UPGr7S-GGARU_7lm6Yb-W8"
  },
  {
    id: "kasukabe-cityhall",
    moveMode: "walk",
    day: 5,
    time: "11:00",
    name: "春日部市役所新廳舍",
    shortName: "春日部市役所",
    icon: "🏛️",
    category: "landmark",
    photo: "assets/photos/kasukabe-cityhall.webp",
    transit: "🚶 從 LaLa Garden 悠閒散步約 8 分鐘前往新廳舍",
    summary: "全新落成的春日部市役所新廳舍明亮又現代，1 樓特別打造了免費開放的「蠟筆小新在地展示區」，從小新與春日部的歷史淵源到可愛的打卡立牌都能一次看個夠，讓人感受到整座小鎮對野原家的滿滿愛意。",
    tips: "貼心筆記：原本大家熟知的伊藤洋華堂春日部店已正式閉館，直接來新廳舍逛就好，逛完 11:30 吃春日部午餐！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJecipGgi_GGAR4mWzEAO2Obg"
  },
  {
    id: "kasukabe-lunch",
    moveMode: "walk",
    day: 5,
    time: "11:30",
    name: "春日部午餐（3 間精選）",
    shortName: "春日部午餐",
    icon: "🍽️",
    category: "meal-choice",
    photo: "assets/photos/food-tonq.webp",
    transit: "🚶 春日部站東口／西口步行 3–10 分內；餐後 12:45 搭東武線直通半藏門線返回三越前（約 58–62 分 ¥638）",
    npcPrompt: "拍完蠟筆小新巡禮準備吃午餐囉！幫你們精選了 3 間春日部站步行 10 分內的高分非牛美食（厚切炸豬排、無化調雞貝三湯拉麵、濃厚魚介沾麵），想吃哪一間？",
    mealChoices: [
      {
        name: "Ton Q 春日部店（とんかつ とんQ）",
        cuisine: "炸豬排",
        icon: "🥩",
        score: "3.39",
        photo: "assets/photos/food-tonq.webp",
        summary: "茨城起家的高人氣厚切炸豬排定食專門店！高麗菜絲與白飯香甜飽滿，現炸厚切豬排外酥內嫩超下飯。",
        tips: "週日營業 11:00–22:00，從春日部站步行約 10 分鐘。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%81%A8%E3%82%93%E3%81%8B%E3%81%A4+%E3%81%A8%E3%82%93Q+%E6%98%A5%E6%97%A5%E9%83%A8%E5%BA%97&query_place_id=ChIJwUvPsie8GGARQHUDcYr87yM",
        tabelogUrl: "https://tabelog.com/saitama/A1102/A110204/11001120/"
      },
      {
        name: "麺や 豊（めんや ゆたか）",
        cuisine: "雞貝三湯拉麵",
        icon: "🍜",
        score: "3.62",
        photo: "assets/photos/food-yutaka.webp",
        summary: "春日部站東口步行僅 3 分鐘的在地最強排隊拉麵！堅持無化調，以大山雞、煮干魚介與蛤蜊熬出清甜深邃的三重湯頭，搭配自家製麵與滑嫩雲吞超療癒（無牛肉）。",
        tips: "週日午餐 11:30–15:00（週二、第 3 週一公休）；11:30 一開門吃免排長隊！",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%BA%BA%E3%82%84+%E8%B1%8A+%E6%98%A5%E6%97%A5%E9%83%A8",
        tabelogUrl: "https://tabelog.com/saitama/A1102/A110204/11031922/"
      },
      {
        name: "金狼（きんろう）",
        cuisine: "煮干拉麵・沾麵",
        icon: "🍜",
        score: "3.54",
        photo: "assets/photos/food-kinrou.webp",
        summary: "春日部站西口步行約 4–5 分鐘（離 LaLa Garden 超近！）由埼玉名店「狼煙」體系出身，主打濃厚豚雞魚介沾麵與香氣滿點的煮干中華拉麵，完全無牛肉！",
        tips: "週日午餐 11:30–14:30（週四公休，賣完提早打烊）；逛完動感攝影棚走過去超順路！",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%87%91%E7%8B%BC+%E3%83%A9%E3%83%BC%E3%83%A1%E3%83%B3+%E6%98%A5%E6%97%A5%E9%83%A8",
        tabelogUrl: "https://tabelog.com/saitama/A1102/A110204/11039812/"
      }
    ]
  },
  {
    id: "pokemon-dx",
    moveMode: "train",
    day: 5,
    time: "14:00",
    name: "日本橋寶可夢中心 DX",
    shortName: "日本橋寶可夢",
    icon: "⚡",
    category: "shop",
    photo: "assets/photos/pokemon-dx.webp",
    transit: "🚆 12:45 春日部搭直通電車返三越前（58–62 分 ¥638）→ 步行 10–12 分抵日本橋高島屋東館 5F",
    summary: "位在日本橋高島屋東館 5 樓、氣質跟其他分店很不一樣的寶可夢中心 DX！空間融合了日本橋的江戶典雅元素，門口有超吸睛的初代御三家、夢幻與慵懶卡比獸巨型雕像，旁邊就是人氣爆棚的 Pokémon Cafe，就算沒訂到咖啡廳也能在周邊專賣店逛得很過癮。",
    tips: "停留約 45 分；若想挑戰提前一個月搶訂 Pokémon Cafe，可直接點下方官方預約連結。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJCVAO3leJGGARvCoZ_hJkye4",
    extraLinks: [
      { label: "☕ Pokémon Cafe 預約", url: "https://reserve.pokemon-cafe.jp/" }
    ]
  },
  {
    id: "koami-shrine",
    moveMode: "walk",
    day: 5,
    time: "14:50",
    name: "小網神社（強運厄除＆洗錢弁財天）",
    shortName: "小網神社",
    icon: "💰",
    category: "shrine",
    photo: "assets/photos/koami-shrine.webp",
    transit: "🚶 從日本橋高島屋往東步行約 10 分鐘",
    summary: "別看它只是一座藏在人形町巷弄裡的小巧木造神社，它可是東京數一數二的「強運厄除＆招財」傳奇能量點！社殿樑柱上保留著百年前精湛的雙龍木雕，參拜完記得把硬幣或紙鈔放進竹籃，在「東京錢洗弁天」湧泉裡輕輕沖洗後收進錢包，替新的一年招來滿滿財運！",
    tips: "開放 09:00–17:00，週日下午常有排隊人龍，預留 30 分鐘參拜洗錢剛剛好，結束後往西北走 10 分接福德神社。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJmY9L9lCJGGAR3ydy0pQ5y8A"
  },
  {
    id: "fukutoku-shrine",
    moveMode: "walk",
    day: 5,
    time: "15:30",
    name: "福德神社（芽吹稻荷）＆ 日本橋麒麟像",
    shortName: "福德神社麒麟",
    icon: "⛩️",
    category: "shrine",
    photo: "assets/photos/fukutoku-shrine.webp",
    transit: "🚶 從小網神社往西北步行約 10 分（參拜＋拍麒麟像共約 20 分至 15:50）",
    summary: "隱身在日本橋摩天玻璃帷幕之間的現代木造神社「福德神社」，古今交錯的建築美感超級迷人，更是日本粉絲口耳相傳「求演唱會抽票、彩券中獎」超靈驗的聖地！參拜完順步走上歷史悠久的日本橋，近距離欣賞橋中央展翅欲飛的青銅「麒麟像」，這裡正是日本全國國道的起點喔。",
    tips: "參拜加拍麒麟像約 20 分，15:50 搭銀座線先去銀座吃草莓蛋糕，COREDO 點燈開到 24:00 留到晚上回飯店順拍最美！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJw9uzC1WJGGARnZWYZveSJFc",
    extraLinks: [
      { label: "📍 日本橋麒麟像地圖", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJMznjyVKJGGARDuxVbf3f1NM" }
    ]
  },
  {
    id: "ginza-strawberry",
    moveMode: "train",
    day: 5,
    time: "16:00",
    name: "銀座草莓蛋糕下午茶（4 大名店）",
    shortName: "銀座草莓蛋糕",
    icon: "🍰",
    category: "meal-choice",
    photo: "assets/photos/ginza-strawberry.webp",
    transit: "🚇 15:50 三越前搭銀座線直達銀座站（約 4 分，¥178）",
    npcPrompt: "提早到 16:00 吃夢幻下午茶最剛好！銀座＆日比谷幫你們挑了 4 間草莓蛋糕／聖代名店，想點開哪一間看看？",
    mealChoices: [
      {
        name: "資生堂 Parlour 銀座本店 Salon de Café",
        cuisine: "草莓聖代",
        icon: "🍓",
        score: "3.51",
        photo: "assets/photos/food-shiseido.webp",
        summary: "1 月正值年度 Strawberry Fair 草莓季！經典草莓鮮奶油蛋糕與嚴選產地高級草莓聖代，銀座復古優雅沙龍氛圍滿分。",
        tips: "週日營業至 20:00，人氣極高建議抵達先抽號碼牌。",
        mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJu8gHW7GLGGAR_48neC0uQdg",
        tabelogUrl: "https://tabelog.com/tokyo/A1301/A130103/13004937/"
      },
      {
        name: "Qu'il Fait Bon Grand Maison 銀座",
        cuisine: "草莓水果塔",
        icon: "🥧",
        score: "3.52",
        photo: "assets/photos/food-quilfaitbon.webp",
        summary: "日本最強水果塔旗艦店！1 月草莓季一口氣推出 7–10 款產地限定草莓塔，B1 設有精緻內用 Café。",
        tips: "營業至 20:00，也可外帶回飯店當宵夜！",
        mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJaz0IaOSLGGARec_RLv1YlbI",
        tabelogUrl: "https://tabelog.com/tokyo/A1301/A130101/13125583/"
      },
      {
        name: "銀座千疋屋 銀座本店 Fruit Parlor",
        cuisine: "高級水果蛋糕",
        icon: "🍰",
        score: "3.56",
        photo: "assets/photos/food-senbikiya.webp",
        summary: "百年頂級水果專賣老店！使用最高等級完熟草莓製作的鮮奶油蛋糕與皇后草莓聖代，入口滿滿果汁香氣。",
        tips: "週日營業至 18:00，16:00 來吃時間超充裕！",
        mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ1-kBMMaLGGARpOtW79woJ7c",
        tabelogUrl: "https://tabelog.com/tokyo/A1301/A130101/13002625/"
      },
      {
        name: "果實園リーベル 日比谷シャンテ店",
        cuisine: "草莓圓頂蛋糕",
        icon: "🍓",
        score: "3.57",
        photo: "assets/photos/food-kajitsuen.webp",
        summary: "切面塞滿一整顆一整顆大草莓的浮誇系「草莓圓頂蛋糕（Zuccotto）」！草莓控看到斷面直接失守。",
        tips: "營業至 19:00，就在日比谷 Midtown 旁邊超順路！",
        mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJp25fKcyLGGARLfcK3hN8R1I",
        tabelogUrl: "https://tabelog.com/tokyo/A1301/A130102/13265586/"
      }
    ]
  },
  {
    id: "yurakucho-night",
    moveMode: "walk",
    day: 5,
    time: "17:15",
    name: "Ginza Loft・Bic Camera 有樂町・日比谷夜景",
    shortName: "有樂町逛街",
    icon: "🌃",
    category: "shop",
    photo: "assets/photos/yurakucho-night.webp",
    transit: "🚶 銀座步行至有樂町＆日比谷商圈（整整 2 小時充裕逛街！）",
    summary: "吃完草莓甜點，保留整整 2 小時不趕時間慢慢逛！從質感文具雜貨雲集的 Ginza Loft，一路逛到 6 層樓超好買的旗艦級 Bic Camera 有樂町店，電器、美容儀、藥妝免稅一次搞定；傍晚走出商場還能順賞東京中城日比谷璀璨的都會燈景，超有冬日東京的成熟浪漫感。",
    tips: "記得隨身帶護照辦理 Bic Camera 免稅與出示優惠券，19:15 接著散步吃銀座／有樂町晚餐！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ0dtyq_qLGGARUzYbCCXz1Ic",
    extraLinks: [
      { label: "📍 東京中城日比谷夜景", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJi4H1PO6LGGAReahD3PnvSyw" }
    ]
  },
  {
    id: "ginza-dinner",
    moveMode: "walk",
    day: 5,
    time: "19:15",
    name: "銀座・有樂町晚餐（4 間週日營業精選）",
    shortName: "銀座晚餐",
    icon: "🍽️",
    category: "meal-choice",
    photo: "assets/photos/food-aoki8.webp",
    transit: "🚶 銀座～有樂町高架橋下步行可達；餐後 20:50 銀座站搭銀座線 3 站返三越前（5 分 ¥178）",
    npcPrompt: "逛完 Ginza Loft 跟 Bic Camera 啦！銀座有樂町幫你們精選了 4 間週日確定營業的超強非牛晚餐（林 SPF 豚炸豬排、炭烤鰻魚三吃、兩間人氣印度料理），今晚選哪一間？",
    mealChoices: [
      {
        name: "とんかつ檍 銀座 8 丁目店",
        cuisine: "炸豬排",
        icon: "🥩",
        score: "3.70",
        photo: "assets/photos/food-aoki8.webp",
        summary: "Tabelog 3.70 高分名店！嚴選日本名牌「林 SPF 豚」厚切炸豬排，搭配多款世界進口岩鹽與熱騰騰豬肉味噌湯（豚汁），鮮甜多汁無敵。",
        tips: "週日晚餐 17:00–20:00，19:15 前抵達排隊剛剛好趕上 L.O.！",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%81%A8%E3%82%93%E3%81%8B%E3%81%A4+%E6%AA%A3+%E9%8A%80%E5%BA%A78%E4%B8%81%E7%9B%AE%E5%BA%97&query_place_id=ChIJVZkxi-iLGGART2QFR7yDqIg",
        tabelogUrl: "https://tabelog.com/tokyo/A1301/A130103/13219635/"
      },
      {
        name: "炭燒富士鰻魚 有樂町店（うな富士）",
        cuisine: "鰻魚三吃",
        icon: "🐟",
        score: "3.69",
        photo: "assets/photos/food-unafuji.webp",
        summary: "來自名古屋的 Tabelog 3.69 超高分名店！就在有樂町高架橋下美食街，直火炭烤青鰻外皮焦香酥脆、肉質厚實，招牌鰻魚三吃必點！",
        tips: "週日營業 11:00–22:00，逛完 Bic Camera 有樂町走過去超級近。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E7%82%AD%E7%84%BC%E3%81%8D%E3%81%86%E3%81%AA%E5%AF%8C%E5%A3%AB+%E6%9C%89%E6%A5%BD%E7%94%BA%E5%BA%97&query_place_id=ChIJQf-98haLGGARlRETqJZunE4",
        tabelogUrl: "https://tabelog.com/tokyo/A1301/A130103/13250032/"
      },
      {
        name: "ANNAM Indian Restaurant 銀座",
        cuisine: "印度料理",
        icon: "🍛",
        score: "3.45",
        photo: "assets/photos/food-annam.webp",
        summary: "位於銀座八丁目 B1，營業至凌晨 03:00 逛街再晚也不用趕打烊！圓形與長形烤餅都超美味，店員英文溝通無礙且對台灣旅客友善，提供多種清真與蔬食客製化選擇。",
        tips: "週日營業 11:00–03:00，深夜吃飯救星！",
        mapUrl: "https://www.google.com/maps/place/?q=place_id:ChIJscE7Q-aLGGAR_IWJkQ-r7b8",
        tabelogUrl: "https://tabelog.com/tokyo/A1301/A130101/13209943/"
      },
      {
        name: "Old Delhi（銀座五丁目）",
        cuisine: "印度料理",
        icon: "🍛",
        score: "3.54",
        photo: "assets/photos/food-olddelhi.webp",
        summary: "位於銀座五丁目 EXITMELSA 百貨 7F（離 Ginza Loft 超近），座位寬敞舒適；招牌羊肉咖哩與超大片現烤饢餅大受推崇，店員親切會說英文。",
        tips: "週日營業 11:00–21:00。",
        mapUrl: "https://www.google.com/maps/place/?q=place_id:ChIJawXVyY-LGGAR3Np3Uh4Pf7Q",
        tabelogUrl: "https://tabelog.com/tokyo/A1301/A130101/13007587/"
      }
    ]
  },
  {
    id: "coredo-night",
    moveMode: "train",
    day: 5,
    time: "21:00",
    name: "COREDO 室町仲通夜間點燈",
    shortName: "室町點燈",
    icon: "✨",
    category: "scenic",
    photo: "assets/photos/coredo-night.webp",
    transit: "🚇 20:50 銀座站搭銀座線 3 站返三越前（5 分 ¥178）→ 回飯店順路拍無人點燈",
    summary: "一天最溫柔的收尾！走進 COREDO 室町仲通，成排柔和的暖金色燈串與印著江戶家紋的傳統和風暖簾在冬夜裡微微飄動，華麗又典雅。因為點燈一路亮到午夜 24:00，晚上 9 點多吃飽回飯店順路經過時人潮幾乎散去，拍起來靜謐又浪漫，拍完走 5 分鐘就能回房躺平！",
    tips: "期間限定冬季點燈（2026/11/19–2027/02/14 每日 17:00–24:00），就在飯店回程路上完全不繞路。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJmwZ21Z-LGGARai_Qx1pvoRI"
  },

  // ==================== DAY 6: 1/25 (一) ====================
  {
    id: "fuji-ropeway",
    moveMode: "bus",
    day: 6,
    time: "07:30",
    name: "Klook 140085 ① 河口湖全景纜車 ＆ 天上山公園",
    shortName: "河口湖纜車",
    icon: "🚡",
    category: "experience",
    booked: true,
    photo: "assets/photos/fuji-ropeway.webp",
    transit: "🚶 07:00 飯店步行 15–18 分至「新丸之內大廈 BEAMS 招牌下 1F（丸之內 1-5-1，可搜 STAND T）」集合 → 07:30 中文導遊專車出發",
    summary: "富士山全景一日遊的第一個重頭戲（停留 1 小時 20 分）！直接搭乘方案贈送的河口湖全景纜車緩緩攀上天上山公園，腳下湛藍湖面逐漸展開，山頂展望台更是 360 度無死角正對白雪覆頂的雄偉富士山！1/25 完全避開 12 月檢修期，還能拍可愛的狸貓與兔子茶屋造景。",
    tips: "【已預約 2 人 · 含免費纜車來回票】前一天（1/24）18:00 會寄導遊資訊 Email（記得查垃圾信箱）；河口湖比市區冷 5–8°C，暖暖包跟防風帽必帶！",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=%E6%B2%B3%E5%8F%A3%E6%B9%96+%E5%AF%8C%E5%A3%AB%E5%B1%B1%E3%83%91%E3%83%8E%E3%83%A9%E3%83%9E%E3%83%AD%E3%83%BC%E3%83%97%E3%82%A6%E3%82%A7%E3%82%A4",
    extraLinks: [
      { label: "📍 集合點：新丸之內大廈 BEAMS (STAND T)", url: "https://www.google.com/maps/search/?api=1&query=STAND+T+Marunouchi+1-5-1+Tokyo" },
      { label: "🎟️ Klook 140085 行程頁", url: "https://www.klook.com/zh-TW/activity/140085-mount-fuji-in-depth-panoramic-day-tour-from-tokyo/" }
    ]
  },
  {
    id: "oishi-park",
    moveMode: "bus",
    day: 6,
    time: "上午",
    name: "② 河口湖大石公園 ＆ 自然生活館 2F 紅鳥居",
    shortName: "大石公園鳥居",
    icon: "🏔️",
    category: "scenic",
    photo: "assets/photos/oishi-park.webp",
    transit: "🚌 一日遊專車接送（大石公園 30 分＋自然生活館 10 分＋景區午餐 30 分）",
    summary: "位在河口湖北岸的絕佳視角，沒有任何電線與高樓遮擋，能把波光粼粼的湖水與完整的富士山稜線一次收進眼底！逛完湖畔步道別忘了走上旁邊「河口湖自然生活館」2 樓，那裡藏著能把朱紅鳥居跟雪白富士山完美疊影的隱藏打卡機位！",
    tips: "緊接著有 30 分景區午餐時間，景區內人氣店容易排隊，建議帶點超商飯糰麵包或請導遊代訂最省時。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJlSsLjKZfGWARBCllOgtTLqI"
  },
  {
    id: "arakurayama",
    moveMode: "bus",
    day: 6,
    time: "下午",
    name: "③ 新倉山淺間公園忠靈塔 ＆ 新倉富士淺間神社",
    shortName: "新倉山五重塔",
    icon: "🗻",
    category: "scenic",
    photo: "assets/photos/arakurayama.webp",
    transit: "🚌 一日遊專車接送（忠靈塔 45 分＋淺間神社＆遙拜地 15 分）",
    summary: "每個旅人心中最經典的日本明信片畫面！沿著階梯登上展望台，眼前就是朱紅色的五重塔「忠靈塔」、覆滿皚皚白雪的富士山，與腳下富士吉田城鎮同框的震撼大景。下山時別忘了順道參拜擁有 1300 年歷史的新倉富士淺間神社與中央高天原遙拜地，感受莊嚴山靈氣息。",
    tips: "1 月是全年空氣最乾爽透明、富士山露臉機率最高的季節，記得多清一點手機空間拍爆！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJu6hYHU1nGWARfaBH0X127o8"
  },
  {
    id: "oshino-hakkai",
    moveMode: "bus",
    day: 6,
    time: "下午",
    name: "④ 忍野八海（日本名水百選）",
    shortName: "忍野八海",
    icon: "💧",
    category: "scenic",
    photo: "assets/photos/oshino-hakkai.webp",
    transit: "🚌 一日遊專車接送（停留 1 小時）；結束後乘專車返抵東京車站（約 18:30–19:00 抵）",
    summary: "名列「日本名水百選」的清幽聚落！富士山的融雪經過地底熔岩層數十年自然過濾，湧出 8 座清澈見底、閃耀寶石藍光澤的湧泉池，水底悠游的魚影清晰可見。走在古樸茅草屋與小橋流水之間，順手買支炭烤鹽味川魚、熱呼呼現烤艾草麻糬或甘甜豆乳，在冷空氣裡咬下去特別幸福！",
    tips: "回程高速公路傍晚較易塞車，抵達東京車站後先衝 20:30 打烊的動漫人物街、20:00 再悠閒吃晚餐！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJK4SZn4VmGWARcZ-vsGukOhY"
  },
  {
    id: "tokyo-station",
    moveMode: "bus",
    day: 6,
    time: "18:30",
    name: "東京車站一番街・動漫人物街",
    shortName: "東京車站一番街",
    icon: "🎁",
    category: "shop",
    photo: "assets/photos/tokyo-station.webp",
    transit: "🚌 18:30 左右專車返回東京車站解散（先逛動漫街、20:00 再吃晚餐）",
    summary: "富士山巴士一回到東京車站，馬上鑽進溫暖的地下一番街展開「動漫人物街」補貨大作戰！整條街排滿吉伊卡哇 Land、蠟筆小新官方商店、寶可夢專賣店、拉拉熊、JUMP SHOP 等數十間人氣 IP 旗艦店，限定版東京車站站長造型周邊超好買！",
    tips: "動漫人物街 20:30 打烊，先逛街、20:00 再去吃開到 22:00–23:00 的八重洲晚餐，時間銜接零浪費！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJC3Cf2PuLGGAROO00ukl8JwA"
  },
  {
    id: "yaesu-dinner",
    moveMode: "walk",
    day: 6,
    time: "20:00",
    name: "東京車站八重洲晚餐（3 間精選）",
    shortName: "東京車站晚餐",
    icon: "🍽️",
    category: "meal-choice",
    photo: "assets/photos/food-ericksouth.webp",
    transit: "🚶 東京車站八重洲地下街～日本橋步行 5 分內；餐後散步回日本橋飯店（¥0）",
    npcPrompt: "富士山一日遊回來吹了一天冷風，幫你們精選了 3 間東京車站步行 5 分內、營業至 22:00–23:00 的高分非牛暖胃名店，今晚想吃哪一間？",
    mealChoices: [
      {
        name: "Erick South Yaesu（エリックサウス 八重洲店）",
        cuisine: "南印度咖哩",
        icon: "🍛",
        score: "3.66",
        photo: "assets/photos/food-ericksouth.webp",
        summary: "就在東京車站八重洲地下街內，東京車站最具代表性的南印度咖哩名店！必點招牌 Erick 雞肉咖哩、蜂蜜雞肉咖哩與印度香料燉飯（Chicken Biryani），也能點 4 種咖哩拼盤一次吃遍！",
        tips: "週一營業 11:00–22:00，富士山團解散後直接走下來免吹風超順路。",
        mapUrl: "https://www.google.com/maps/place/?q=place_id:ChIJ8efq7_yLGGARz_5dLppXkn0",
        tabelogUrl: "https://tabelog.com/tokyo/A1302/A130202/13130363/"
      },
      {
        name: "六厘舎 東京ラーメンストリート",
        cuisine: "魚介豚骨沾麵",
        icon: "🍜",
        score: "3.77",
        photo: "assets/photos/food-rokurinsha.webp",
        summary: "東京車站一番街 B1 東京拉麵街的傳奇百名店！濃厚豚骨魚介沾醬緊緊裹住極粗彈牙麵條，最後加入高湯稀釋（スープ割り）暖心又滿足，完全無牛肉！",
        tips: "全年無休營業至 23:00（L.O. 22:30）；富士山巴士下車直接走進車站地下街免吹風！",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E5%85%AD%E5%8E%98%E8%88%8E+%E6%9D%B1%E4%BA%AC%E3%83%A9%E3%83%BC%E3%83%A1%E3%83%B3%E3%82%B9%E3%83%88%E3%83%AA%E3%83%BC%E3%83%88",
        tabelogUrl: "https://tabelog.com/tokyo/A1302/A130201/13093047/"
      },
      {
        name: "日本橋海鮮丼 つじ半 日本橋本店",
        cuisine: "海鮮丼・鯛茶泡飯",
        icon: "🍣",
        score: "3.58",
        photo: "assets/photos/food-tsujihan.webp",
        summary: "東京站八重洲北口步行約 5 分鐘（剛好在散步回日本橋飯店的路上！）超澎湃海鮮珠寶盒丼，吃到最後還能請師父淋上熱騰騰「真鯛高湯」變身豪華鯛魚茶泡飯！",
        tips: "週一營業 10:00–22:30（L.O. 22:00）；冬天來一碗熱鯛魚高湯茶泡飯超暖胃，吃飽走 8 分鐘就回飯店！",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E6%97%A5%E6%9C%AC%E6%A9%8B%E6%B5%B7%E9%AE%AE%E4%B8%BC+%E3%81%A4%E3%81%98%E5%8D%8A+%E6%97%A5%E6%9C%AC%E6%A9%8B%E6%9C%AC%E5%BA%97",
        tabelogUrl: "https://tabelog.com/tokyo/A1302/A130202/13146590/"
      }
    ]
  },

  // ==================== DAY 7: 1/26 (二) ====================
  {
    id: "hp-studio-tour",
    moveMode: "train",
    day: 7,
    time: "09:00",
    name: "東京華納兄弟 哈利波特影城",
    shortName: "哈利波特影城",
    icon: "🪄",
    category: "experience",
    booked: true,
    photo: "assets/photos/hp-studio-tour.webp",
    transit: "🚆 07:35 飯店出發 → 池袋轉西武池袋線（15 分 ¥207）直達「豐島園站」→ 08:30 入大廳（最晚 08:40 抵入口！）",
    summary: "已訂妥 09:00 首場（空景王者）！整整 5 小時沉浸在 1:1 電影實景打造的魔法世界裡——霍格華茲大廳、會動的樓梯、禁忌森林、9¾ 月台特快車、東京獨家魔法部、斜角巷與巨型城堡模型，點開即看完整深藍魔法攻略！",
    tips: "【已預約 09:00 首場 · 2 成人 · 含免費 ¥1,000 購物券】最晚 08:40 抵達入口！購物券於 Main Shop 或鐵路商店結帳出示 Klook App 折抵（單筆滿 ¥1,000）。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Warner+Bros+Studio+Tour+Tokyo+The+Making+of+Harry+Potter",
    extraLinks: [
      { label: "🎟️ 哈利波特影城官網購票", url: "https://www.wbstudiotour.jp/en/tickets/" }
    ]
  },
  {
    id: "shiba-park",
    moveMode: "train",
    day: 7,
    time: "17:00",
    name: "芝公園 ＆ 增上寺（東京鐵塔藍調夜景）",
    shortName: "芝公園鐵塔",
    icon: "🗼",
    category: "scenic",
    photo: "assets/photos/shiba-park.webp",
    transit: "🚇 16:25 豐島園站搭都營大江戶線免轉車直達「赤羽橋站」（33 分 ¥325）→ 赤羽橋口出站即見巨型東京鐵塔！",
    summary: "大江戶線一車直達超順手！1 月下旬東京日落正好落在 17:00 左右，走出赤羽橋站一抬頭，就能撞見深藍夜幕與暖橘點燈東京鐵塔交織出的魔幻藍調時刻。沿著芝公園草坪散步到莊嚴的增上寺，古老朱紅寺殿背後就是閃閃發光的東京鐵塔，輕鬆空手拍出這趟旅程最浪漫的合照！",
    tips: "拍完鐵塔經典角度後，順著璀璨街燈慢慢散步約 15 分鐘就能抵達麻布台之丘。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ_8MpkL6LGGARP200oln5XGs"
  },
  {
    id: "azabudai-hills",
    moveMode: "walk",
    day: 7,
    time: "18:30",
    name: "麻布台之丘（Azabudai Hills）",
    shortName: "麻布台之丘",
    icon: "🏙️",
    category: "landmark",
    photo: "assets/photos/azabudai-hills.webp",
    transit: "🚶 18:15 從芝公園沿途欣賞東京鐵塔夜景散步約 15 分鐘",
    summary: "東京最炙手可熱的未來感建築美學地標！由英國建築大師 Heatherwick Studio 設計的波浪流線型建築群，搭配大片綠意中庭與夜間溫暖燈景，逛起來不像傳統百貨，更像走進一座都會現代藝術村，隨便一個轉角都能把東京鐵塔當作背景框進鏡頭。",
    tips: "晚餐的 Pizza 4P's 就在同一園區的 Garden Plaza D 1F，逛完走過去不用 10 分鐘。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJJSI0QC6LGGARwWmKE3MWmj8"
  },
  {
    id: "pizza-4ps",
    moveMode: "walk",
    day: 7,
    time: "19:30",
    name: "晚餐：Pizza 4P's（麻布台店）",
    shortName: "Pizza 4P's",
    icon: "🍕",
    category: "food",
    booked: true,
    tabelogScore: "3.74",
    tabelogUrl: "https://tabelog.com/tw/tokyo/A1307/A130704/13291318/",
    photo: "assets/photos/pizza-4ps.webp",
    transit: "🚇 餐後 21:15 神谷町搭日比谷線免轉車直達小傳馬町站走 7 分（16 分 ¥209），或於銀座轉銀座線回三越前",
    summary: "紅遍亞洲、Tabelog 高達 3.74 分的夢幻窯烤手工披薩！店內自製的新鮮布拉塔起司（Burrata）切開瞬間奶香四溢，搭配現烤焦香餅皮與可自由雙拼的創意口味（海鮮、生火腿、四起司都超強），替倒數第二晚畫下讓人回味無窮的完美句點。",
    tips: "【已預約 19:30 · 2 名】麻布台之丘 Garden Plaza D 1F；逾時 15 分鐘未聯繫將取消訂位，預約確認信請查看信箱。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJy1e6ILKLGGARtKaRaOGjwUk"
  },

  // ==================== DAY 8: 1/27 (三) ====================
  {
    id: "tsukiji-market",
    moveMode: "train",
    day: 8,
    time: "07:20",
    name: "築地場外市場（早場海鮮早餐）",
    shortName: "築地早場海鮮",
    icon: "🍣",
    category: "food",
    photo: "assets/photos/tsukiji-market.webp",
    transit: "🚇 07:00 輕裝出門！小傳馬町搭日比谷線免轉車 7 分直達築地（¥178）",
    summary: "最後一天早起衝 07:20 早場築地最聰明——人潮只有中午的一半、完全免拖行李！冷冽早晨走在熱氣騰騰的場外市場巷弄裡，先來碗鋪滿鮮甜海膽與中腹鮪魚的海鮮丼，再沿街接力吃燙口現煎玉子燒、噴香炙燒干貝跟當季草莓大福，吃飽搭日比谷線 7 分鐘回飯店優雅退房！",
    tips: "早場吃飽回房收行李不慌不忙，跟 13:00 上野午餐也剛好隔 5.5 小時不會太撐！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJW2cLzSGLGGARXAKXv6EkbqI"
  },
  {
    id: "keisei-ueno",
    moveMode: "taxi",
    day: 8,
    time: "10:00",
    name: "京成上野站寄放 3 卡大行李",
    shortName: "京成上野寄行李",
    icon: "🧳",
    category: "transit",
    photo: "assets/photos/keisei-ueno.webp",
    transit: "🚕 09:20 請 24H 前台代叫大車（28吋x2+24吋x1）→ 09:40 退房直奔京成上野（約 10–12 分，約 ¥1,500）",
    summary: "超省力的返台終局動線！退房後請飯店代叫大車直接把 3 卡行李載到京成上野站寄放，接下來整天就能雙手空空去龜有跟上野玩到最後一刻，傍晚 16:40 領完行李原地搭 17:00 Skyliner 69 號直奔成田機場，完全不走回頭路。",
    tips: "往「上野動物園側出口」通道有 100+ 大型置物櫃；但 10:00 容易客滿，強烈建議提前預約下方 ecbo cloak 上野人工寄物當作保底！",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ0c5jEJ6OGGARBwiwjODYrb0",
    extraLinks: [
      { label: "🧳 ecbo cloak 上野人工寄物預約", url: "https://cloak.ecbo.io/zh-TW" },
      { label: "🚆 京成電鐵官網（置物櫃查詢）", url: "https://www.keisei.co.jp/" }
    ]
  },
  {
    id: "kameari",
    moveMode: "train",
    day: 8,
    time: "10:45",
    name: "葛飾區・龜有（烏龍派出所兩津巡禮）",
    shortName: "龜有兩津巡禮",
    icon: "👮",
    category: "landmark",
    photo: "assets/photos/kameari.webp",
    transit: "🚆 10:20 上野搭 JR 常磐線快速至北千住（10 分）轉常磐線各站停車（3 分）抵龜有（1 轉乘，共約 20–25 分 ¥253）",
    summary: "童年回憶《烏龍派出所》的真實舞台！一走出龜有站北口就能看到兩津勘吉笑嘻嘻地迎接你，散步在充滿下町人情味的街頭尋找散落各處的 15 座逗趣銅像（阿兩、中川、麗子通通有），接著走進 Ario 龜有 3 樓的烏龍派出所遊樂場，逛進神還原的公園前派出所打卡拍照，童心瞬間滿血！",
    tips: "12:40 搭 JR 常磐線於北千住轉快速回上野（約 13:05 抵），時間銜接上野午餐超剛好。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJzZl5OIaPGGARurNJ2cnFkaY"
  },
  {
    id: "kameari-lunch",
    moveMode: "train",
    day: 8,
    time: "13:00",
    name: "上野・阿美橫町午餐（3 間精選）",
    shortName: "上野午餐",
    icon: "🍜",
    category: "meal-choice",
    photo: "assets/photos/food-kamotonegi.webp",
    transit: "🚆 12:40 龜有搭 JR 常磐線於北千住轉快速返上野（1 轉乘，約 20–25 分 ¥253）",
    npcPrompt: "最後一天的上野午餐 3 選 1！全是週三確定營業、上野站走 5 分內的高分非牛名店（鮮甜鴨肉拉麵、高 CP 值厚切炸豬排、260 年百年鰻魚飯），想吃哪一間為旅程收尾？",
    mealChoices: [
      {
        name: "らーめん 鴨to葱 上野御徒町本店",
        cuisine: "鴨肉拉麵",
        icon: "🍜",
        score: "3.73",
        photo: "assets/photos/food-kamotonegi.webp",
        summary: "上野站／阿美橫丁步行約 5 分鐘的超人氣名店！湯頭只用「合鴨、大蔥、水」慢火熬出清甜鮮美的極致風味，還能自選兩種旬蔥搭配，軟嫩鴨胸完全無牛肉！",
        tips: "週三全天營業（無空班），吃完順接上野公園與阿美橫丁超完美！",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%82%89%E3%83%BC%E3%82%81%E3%82%93+%E9%B4%A8to%E8%91%B1+%E4%B8%8A%E9%87%8E%E5%BE%A1%E5%BE%92%E7%94%BA%E6%9C%AC%E5%BA%97",
        tabelogUrl: "https://tabelog.com/tokyo/A1311/A131101/13210392/"
      },
      {
        name: "とんかつ 山家 上野店",
        cuisine: "高 CP 值炸豬排",
        icon: "🥩",
        score: "3.51",
        photo: "assets/photos/food-yamabe.webp",
        summary: "上野站步行約 5 分鐘的在地傳奇平價炸豬排！厚切多汁的現炸里肌與腰內豬排定食千圓出頭就能享受，附高麗菜絲與熱騰騰蜆仔味噌湯，回台前最後一餐超滿足！",
        tips: "週三午餐 11:00–15:00（無休）；就在阿美橫丁旁，吃完逛藥妝領行李搭 Skyliner 剛剛好。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%81%A8%E3%82%93%E3%81%8B%E3%81%A4+%E5%B1%B1%E5%AE%B6+%E4%B8%8A%E9%87%8E%E5%BA%97",
        tabelogUrl: "https://tabelog.com/tokyo/A1311/A131101/13162760/"
      },
      {
        name: "伊豆榮 本店（Izuei Honten）",
        cuisine: "江戶百年鰻魚飯",
        icon: "🐟",
        score: "3.48",
        photo: "assets/photos/food-izuei.webp",
        summary: "上野公園入口旁步行 5 分、江戶時代創業逾 260 年的老字號鰻魚飯名店！傳統蒲燒鰻魚鬆軟香甜，坐在優雅老舖裡享用返台前最後一頓日式大餐超有儀式感（無牛肉）！",
        tips: "年中無休，週三午餐正常營業，吃完直接走進上野公園超順路。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E4%BC%8A%E8%B1%86%E6%A0%84+%E6%9C%AC%E5%BA%97+%E4%B8%8A%E9%87%8E",
        tabelogUrl: "https://tabelog.com/tokyo/A1311/A131101/13003586/"
      }
    ]
  },
  {
    id: "ueno-park",
    moveMode: "walk",
    day: 8,
    time: "14:15",
    name: "上野恩賜公園神社散步",
    shortName: "上野東照宮",
    icon: "⛩️",
    category: "shrine",
    photo: "assets/photos/ueno-park.webp",
    transit: "🚶 吃完上野午餐悠閒散步進上野公園",
    summary: "吃飽飯散步進綠意盎然的上野恩賜公園消化一下！先走訪江戶時代流傳至今、躲過戰火奇蹟保存下來的國寶級「上野東照宮」，在冬日陽光下欣賞金碧輝煌的金色唐門與華麗雕刻；接著轉進公園角落的「花園稻荷神社」，穿過一整排幽靜的朱紅千本鳥居，為神社巡禮畫下完美句點。",
    tips: "上野東照宮開放至 16:30、花園稻荷神社至 17:00，下方附上兩座神社的精準地圖連結。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJw2qQRZuOGGARWmROEiM2y7E",
    extraLinks: [
      { label: "📍 上野東照宮地圖", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJP7lRfyiMGGARqb1QQhfm9EQ" },
      { label: "📍 花園稻荷神社地圖", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJZWwXnSeMGGAR6GqEjdQ3zZ8" }
    ]
  },
  {
    id: "ameyoko",
    moveMode: "walk",
    day: 8,
    time: "15:15",
    name: "Yamashiroya 玩具店 ＆ 阿美橫丁最後掃貨",
    shortName: "上野阿美橫丁",
    icon: "🛒",
    category: "shop",
    photo: "assets/photos/ameyoko.webp",
    transit: "🚶 從上野公園步行下階梯即達上野站前與阿美橫丁",
    summary: "返台前最後一次把行李箱塞滿的衝刺時間！先鑽進上野站對面 6 層樓高的玩具公仔殿堂「Yamashiroya」（可辦免稅，吉伊卡哇、寶可夢、動漫盒玩應有盡有），再走進充滿叫賣聲與活力氣息的阿美橫丁，在「二木的菓子」狂掃免稅日本零食、去「OS Drug」用現金補齊最後一批超划算藥妝！",
    tips: "逛到 16:40 準時散步回京成上野站領取 3 卡大行李、完成最後裝箱，準備搭 17:00 Skyliner。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJh7eDrwCPGGARCs9fpCkKS2U",
    extraLinks: [
      { label: "🤖 Yamashiroya 玩具店", url: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJP9deX56OGGAR8cyyp62_EJc" }
    ]
  },
  {
    id: "nrt-depart",
    moveMode: "train",
    day: 8,
    time: "17:42",
    name: "成田機場第 2 航廈 ＆ 星宇 JX805 返台",
    shortName: "成田返抵台灣",
    icon: "🛫",
    category: "flight",
    photo: "assets/photos/nrt-depart.webp",
    transit: "🚆 16:40 京成上野取行李 → 17:00 京成 Skyliner 69 號指定席直達成田二航（42 分 ¥2,310，17:42 抵；另有 17:20 71 號備案）",
    summary: "搭上 17:00 準點發車的 Skyliner 69 號，42 分鐘直達成田二航！在起飛前約 2 小時 25 分從容辦理星宇航空 JX805 報到託運，過海關後再去免稅店把白色戀人、東京芭娜娜等最後伴手禮補齊、悠閒吃頓晚餐。20:10 準時起飛，23:20 帶著滿滿戰利品、照片與回憶平安回到台灣！",
    tips: "貼心提醒：成田二航管制區內部分餐廳與免稅店在 19:30–20:00 會陸續打烊，掛完行李建議早點過安檢喔。",
    mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJOWLCT3bzImARSeoxn2vEu8Y"
  }
];
