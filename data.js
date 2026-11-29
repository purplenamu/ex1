// Busan Compass Data Layer
// Complete dataset of attractions, foreigner tips, subway lines, Naver map links, and multi-language translations

const BUSAN_DATA = {
  places: [
    {
      id: "gamcheon",
      name: {
        en: "Gamcheon Culture Village",
        ko: "감천문화마을",
        ja: "甘川文化村",
        zh: "甘川文化村"
      },
      category: "culture",
      district: "Yeongdo", // West Busan area
      image: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Gamcheon_Culture_Village_1.jpg",
      description: {
        en: "Nicknamed 'Machu Picchu of Busan', a vibrant hillside village filled with colorful stepped houses, artistic murals, and the famous Little Prince photo spot overlooking the sea.",
        ko: "‘부산의 마추픽추’로 불리는 산비탈 마을로, 알록달록 계단식 주택과 벽화, 바다를 내려다보는 어린왕자 포토존으로 유명합니다.",
        ja: "「釜山のマチュピチュ」と呼ばれるカラフルな階段状の家並みと壁画、海を見下ろす星の王子さまのフォトスポットで有名な村。",
        zh: "被称为“釜山的马丘比丘”，依山而建的五彩斑斓阶梯式房屋、街头壁画和小王子眺望大海的经典打卡点。"
      },
      metro: "Line 1 Toseong Station (Exit 6) -> Transfer to Local Village Bus Saha 1-1, Seogu 2, or 2-2",
      hours: "09:00 - 18:00 (Residential area, please keep quiet)",
      admission: "Free entry (Stamp map KRW 2,000)",
      foreignerTip: {
        en: "Wear comfortable walking sneakers! The hillside stairs are steep. Respect residents by not taking photos inside private homes or shouting.",
        ko: "가파른 계단이 많으니 편한 운동화를 착용하세요! 실제 주민 거주지이므로 소음 자제 및 사유지 촬영은 주의해야 합니다.",
        ja: "急な階段が多いので歩きやすいスニーカーが必須です。住民の生活エリアなので静かに見学しましょう。",
        zh: "台阶坡度较大，建议穿着舒适的运动鞋。属于居民生活区，请保持安静勿打扰住户。"
      },
      taxiCard: "감천문화마을 입구로 가주세요. (Please take me to Gamcheon Culture Village entrance)",
      naverMapUrl: "https://map.naver.com/p/search/%EA%B0%90%EC%B2%9C%EB%AC%B8%ED%99%94%EB%A7%88%EC%9D%84"
    },
    {
      id: "haedong",
      name: {
        en: "Haedong Yonggungsa Temple",
        ko: "해동용궁사",
        ja: "海東龍宮寺",
        zh: "海东龙宫寺"
      },
      category: "culture",
      district: "Haeundae",
      image: "https://upload.wikimedia.org/wikipedia/commons/3/39/Haedong_Yonggungsa%2C_Busan.jpg",
      description: {
        en: "A rare and breathtaking Buddhist temple founded in 1376 built directly along the coastal granite cliffs against crashing ocean waves.",
        ko: "1376년 창건된 사찰로, 대부분 산속에 있는 다른 절과 달리 푸른 동해 바다 암벽 위에 지어진 경이로운 해안 사찰입니다.",
        ja: "1376年に創建された珍しい海岸沿いの寺院で、荒波が打ち寄せる岩壁の上に建つ絶景スポットです。",
        zh: "建于1376年的罕见海边佛寺，坐落在波涛汹涌的海岸岩石绝壁之上，风景极为壮丽。"
      },
      metro: "Donghae Line Osiria Station (Exit 1) -> Taxi 5 mins or Bus 139 / 1001",
      hours: "04:30 - 19:20 (Year-round open)",
      admission: "Free entry",
      foreignerTip: {
        en: "Visit around sunrise or morning (before 10:00 AM) to avoid tour bus crowds and enjoy the majestic ocean view peacefully.",
        ko: "일출 시간이나 오전 10시 전에 방문하시면 관광버스 인파를 피해 한적하고 웅장한 바다 풍경을 감상할 수 있습니다.",
        ja: "日の出や午前10時前の訪問がおすすめ。観光客の混雑を避け、静かに波の音を楽しめます。",
        zh: "建议日出时分或上午10点前前往，既可避开旅行团人流，又能静享绝美海景。"
      },
      taxiCard: "기장 해동용궁사로 가주세요. (Please take me to Haedong Yonggungsa in Gijang)",
      naverMapUrl: "https://map.naver.com/p/search/%ED%95%B4%EB%8F%99%EC%95%84%EA%B5%89%EC%82%AC"
    },
    {
      id: "haeundae-beach",
      name: {
        en: "Haeundae Beach & Blueline Park",
        ko: "해운대 해수욕장 & 블루라인파크",
        ja: "海雲台ビーチ＆ブルーラインパーク",
        zh: "海云台海滩与蓝线公园"
      },
      category: "beach",
      district: "Haeundae",
      image: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Haeundae_Beach_in_Busan.jpg",
      description: {
        en: "Korea's most renowned urban sand beach flanked by modern luxury towers, oceanfront walking trails (Dongbaekseom Island), and scenic Sky Capsule coastal trains.",
        ko: "한국 대표 해변으로, 화려한 스카이라인, 동백섬 해안 산책로, 그리고 바다 위를 달리는 스카이캡슐 열차가 함께합니다.",
        ja: "韓国を代表するビーチ。近代的な高層ビル群、冬柏島の散策路、海辺を走るスカイカプセル列車が大人気。",
        zh: "韩国最负盛名的海滨沙滩，摩天大厦环绕，紧邻冬柏岛步道以及沿海岸线行驶的天空胶囊列车。"
      },
      metro: "Line 2 Haeundae Station (Exit 3 or 5) -> Walk 5 minutes straight to the beach",
      hours: "Beach open 24/7 (Blueline Park: 09:30 - 18:30)",
      admission: "Beach is free (Sky Capsule requires advance booking)",
      foreignerTip: {
        en: "The Blueline Sky Capsule sells out quickly on weekends! Book tickets online at least 3 days in advance or take the Beach Train walk-up tickets.",
        ko: "스카이캡슐은 주말에 매진이 빠르므로 공식 웹사이트 사전 예약 필수입니다. 자리가 없다면 해변열차나 데크 산책로를 이용해보세요.",
        ja: "スカイカプセルは週末売り切れ必至。事前ネット予約するか、海辺列車（ビーチトレイン）を利用しましょう。",
        zh: "天空胶囊小火车周末极易售罄，建议提前在线预约，也可选择海岸列车或沿海木栈道步行。"
      },
      taxiCard: "해운대 해수욕장 이벤트광장으로 가주세요. (Please take me to Haeundae Beach Event Square)",
      naverMapUrl: "https://map.naver.com/p/search/%ED%95%B4%EC%9A%B4%EB%8C%80%ED%95%B4%EC%88%98%EC%9A%95%EC%9E%A5"
    },
    {
      id: "gwangalli",
      name: {
        en: "Gwangalli Beach & Gwangandaegyo",
        ko: "광안리 해수욕장 & 광안대교",
        ja: "広安里ビーチ＆広安大橋",
        zh: "广安里海滩与广安大桥"
      },
      category: "night",
      district: "Gwangalli",
      image: "https://upload.wikimedia.org/wikipedia/commons/d/da/Busan_Gwangalli_Night.jpg",
      description: {
        en: "Famous for the spectacular Diamond Suspension Bridge lit with millions of LEDs, trendy oceanfront cafes, craft beer pubs, and Saturday night Drone Shows.",
        ko: "다이아몬드 브릿지 광안대교의 야경, 바다 전망 카페거리, 펍, 그리고 매주 토요일 밤 펼쳐지는 드론 라이트쇼로 유명합니다.",
        ja: "きらめく広安大橋のライトアップ、海辺のカフェストリート、クラフトビール、毎週土曜のドローンショーが名物。",
        zh: "以广安大桥绚烂夜景、海边咖啡街、精酿啤酒吧以及每周六晚震撼的无人机光影秀闻名。"
      },
      metro: "Line 2 Gwangan Station (Exit 3 or 5) or Geumnyeonsan Station (Exit 1 or 3) -> Walk 10 mins",
      hours: "Open 24/7 (Drone show: Saturday 20:00 & 22:00 in Summer, 19:00 & 21:00 in Winter)",
      admission: "Free",
      foreignerTip: {
        en: "Don't miss the Gwangalli M Drone Light Show every Saturday evening! Grab takeout fried chicken (Chimaek) and sit on the sand with locals.",
        ko: "매주 토요일 밤 드론 라이트쇼를 놓치지 마세요! 모래사장에서 치맥(치킨+맥주)을 즐기는 로컬 문화를 체험해보세요.",
        ja: "毎週土曜夜の無料ドローンショーは必見！ビーチでチキンとビール（チメク）を楽しむのが地元流です。",
        zh: "不可错过每周六晚的无人机秀！买一份韩式炸鸡在沙滩上边吃边看，体验原汁原味釜山夜生活。"
      },
      taxiCard: "광안리 해수욕장 만남의 광장으로 가주세요. (Please take me to Gwangalli Beach Meeting Square)",
      naverMapUrl: "https://map.naver.com/p/search/%EA%B0%92%EC%95%88%EB%A6%AC%ED%95%B4%EC%88%98%EC%9A%95%EC%9E%A5"
    },
    {
      id: "jagalchi",
      name: {
        en: "Jagalchi Fish Market",
        ko: "자갈치시장",
        ja: "チャガルチ市場",
        zh: "札嘎其海鲜市场"
      },
      category: "food",
      district: "Nampo",
      image: "https://upload.wikimedia.org/wikipedia/commons/7/72/Jagalchi_Market%2C_Busan%2C_South_Korea.jpg",
      description: {
        en: "Korea's largest seafood market operated by hearty Busan 'Jagalchi Ajummas'. Choose live King Crab, abalone, or flounder on the 1st floor and eat on the 2nd floor.",
        ko: "한국 최대 수산시장으로 활기찬 자갈치 아지매들의 에너지가 넘치며, 1층에서 활어/킹크랩을 골라 2층 초장집에서 바로 맛볼 수 있습니다.",
        ja: "韓国最大の水産市場。「チャガルチアジモニ」の活気があふれ、1階で選んだ魚介を2階の食堂で調理して味わえます。",
        zh: "韩国最大的海鲜水产市场，1楼选购活帝王蟹、鲍鱼、比目鱼等，2楼餐厅即刻现场烹饪享用。"
      },
      metro: "Line 1 Jagalchi Station (Exit 10) -> Walk 3 minutes towards the port",
      hours: "05:00 - 22:00 (Closed on 1st & 3rd Tuesday of each month)",
      admission: "Free entry (Pay for seafood & table setting fee approx. KRW 5,000/person)",
      foreignerTip: {
        en: "If raw fish isn't your favorite, ask for grilled seafood (Saengseon-gui) or Maeuntang (spicy fish soup). The rooftop offers a great panoramic port view!",
        ko: "회(날생선)가 부담스럽다면 생선구이 백반이나 얼큰한 매운탕을 추천합니다. 건물 옥상 전망대에서 영도대교 전경도 감상해보세요.",
        ja: "生魚が苦手な方は焼き魚定食（センソングイ）や鍋がおすすめ。屋上展望台からの港の景色も絶景です。",
        zh: "若不习惯生鱼片，可选择烤鱼定食或辣鱼汤。市场大楼顶层观景台还可眺望影岛大桥和港口全景。"
      },
      taxiCard: "자갈치시장 신관 정문으로 가주세요. (Please take me to Jagalchi Market New Building main entrance)",
      naverMapUrl: "https://map.naver.com/p/search/%EC%9E%90%EA%B0%88%EC%B9%98%EC%8B%9C%EC%9E%A5"
    },
    {
      id: "biff-gukje",
      name: {
        en: "BIFF Square & Gukje Market",
        ko: "BIFF 광장 & 국제시장",
        ja: "BIFF広場＆国際市場",
        zh: "BIFF广场与国际市场"
      },
      category: "food",
      district: "Nampo",
      image: "https://upload.wikimedia.org/wikipedia/commons/c/ca/BIFF_Square_in_Busan.jpg",
      description: {
        en: "The historic cinema district and traditional market labyrinth famous for Ssiat Hotteok (sweet seed pancakes), spicy rice cakes, and world movie director handprints.",
        ko: "부산국제영화제(BIFF)의 태동지로 유명 영화인 손도장과 바삭한 씨앗호떡, 비빔당면, 깡통시장 야시장이 모여있는 미식의 거리입니다.",
        ja: "釜山国際映画祭ゆかりの広場。名物のシアホットク（種入りホットク）やビビンタンミョン、カントン夜市が近接。",
        zh: "釜山国际电影节的发源地，布满著名导演明星手印，汇集了必尝的坚果糖饼、拌粉丝与富平罐头夜市小吃。"
      },
      metro: "Line 1 Jagalchi Station (Exit 7) or Nampo Station (Exit 1)",
      hours: "Stalls open 11:00 - 22:00 (Bupyeong Night Market 19:30 - 23:30)",
      admission: "Free entry",
      foreignerTip: {
        en: "Prepare cash (KRW 2,000 ~ 5,000 bills) or 계좌이체 (bank transfer) for small street snack carts as most do not take foreign credit cards.",
        ko: "노점 간식(씨앗호떡, 떡볶이 등)은 카드 결제가 안 될 수 있으니 1,000원~5,000원권 현금을 소액 준비하세요.",
        ja: "屋台グルメ（ホットク等）はクレジットカードが使えないことが多いので、少額の現金（千ウォン札）を用意しましょう。",
        zh: "街边小吃摊一般不支持外国信用卡，建议备好数千韩元零钱现金。"
      },
      taxiCard: "남포동 BIFF광장 입구로 가주세요. (Please take me to Nampo-dong BIFF Square)",
      naverMapUrl: "https://map.naver.com/p/search/BIFF%EA%B4%91%EC%9E%A5"
    },
    {
      id: "x-the-sky",
      name: {
        en: "BUSAN X the SKY Observatory",
        ko: "부산 엑스더스카이 전망대",
        ja: "釜山エックスザスカイ展望台",
        zh: "釜山X the SKY观景台"
      },
      category: "view",
      district: "Haeundae",
      image: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Haeundae_Beach_20200522_005.jpg",
      description: {
        en: "Korea's second highest landmark (LCT Landmark Tower, 100th floor, 411.6m) offering a dizzying glass bridge and the world's highest Starbucks.",
        ko: "해운대 엘시티 랜드마크 타워 100층(411.6m)에 위치한 한국 두 번째 높이의 전망대로, 아찔한 투명 유리바닥과 세계 최고층 스타벅스가 있습니다.",
        ja: "韓国で2番目に高いLCTタワー100階（411m）にある展望台。透明ガラス床のショッキングブリッジや世界最高所のスタバがあります。",
        zh: "位于海云台LCT地标大楼100层（411.6米），韩国第二高建筑，拥有惊险的透明玻璃栈桥和全球最高的星巴克。"
      },
      metro: "Line 2 Jung-dong Station (Exit 7) or Haeundae Station (Exit 3) -> Walk 10 mins",
      hours: "10:00 - 21:00 (Last entry 20:30)",
      admission: "Adults KRW 27,000 / Children KRW 24,000 (Look for Klook/Trip.com discounts)",
      foreignerTip: {
        en: "Visit around 1 hour before sunset to see both daylight ocean panoramas and nighttime cityscape illuminated below.",
        ko: "일몰 1시간 전에 입장하시면 푸른 낮 바다와 석양, 그리고 황홀한 야경을 한 번에 모두 담을 수 있습니다.",
        ja: "日没の1時間前に入場すると、昼の海、夕焼け、そして夜景のすべてを満喫できます。",
        zh: "建议在日落前1小时登塔，可以同时欣赏到蔚蓝日景、晚霞以及繁华夜景。"
      },
      taxiCard: "해운대 엘시티 엑스더스카이 입구로 가주세요. (Please take me to Haeundae LCT X the SKY)",
      naverMapUrl: "https://map.naver.com/p/search/%EB%B6%80%EC%82%B0%EC%97%91%EC%8A%A4%EB%8D%94%EC%8A%A4%EC%B9%B4%EC%9D%B4"
    },
    {
      id: "songdo-cable",
      name: {
        en: "Songdo Marine Cable Car",
        ko: "송도해상케이블카",
        ja: "松島海上ケーブルカー",
        zh: "松岛海上缆车"
      },
      category: "view",
      district: "Yeongdo",
      image: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Songdo_Cloud_Trails_Skywalk_Songdo_Beach_Busan_%2845749115681%29.jpg",
      description: {
        en: "Glides 86 meters above ocean waves across Songdo Beach to Amnam Park. Choose the Crystal Cruise cabin for a see-through transparent glass floor.",
        ko: "송도해수욕장에서 암남공원까지 최고 86m 상공 바다 위를 가로지르며, 바닥이 투명한 크리스탈 크루즈로 짜릿함을 만끽할 수 있습니다.",
        ja: "松島ビーチから岩南公園まで海の上86mを横断。底が透明なクリスタルキャビンから足元の海を見下ろせます。",
        zh: "在松岛海滩至岩南公园之间横跨海面，最高达86米。透明玻璃底水晶车厢更添惊险刺激。"
      },
      metro: "Line 1 Nampo Station (Exit 8) -> Bus 71, 30, or 26 to Songdo Beach",
      hours: "09:00 - 21:00 (Ticket closes 20:30)",
      admission: "Roundtrip: Standard KRW 17,000 / Crystal (Glass Floor) KRW 22,000",
      foreignerTip: {
        en: "After getting off at the Sky Park top station, walk along the Songdo Yonggung Suspension Bridge (KRW 1,000) for epic wave views.",
        ko: "상부 정류장에 내리면 바로 연결되는 '송도용궁구름다리(입장료 1,000원)'를 걸어보세요. 파도 바로 위를 걷는 기분입니다.",
        ja: "到着駅の松島竜宮雲の橋（入場料1,000ウォン）もおすすめ。足元すぐの波の迫力を体感できます。",
        zh: "抵达对岸顶站后，推荐前往连通无人岛的松岛龙宫云桥（门票1,000韩元），近距离感受脚下海浪。"
      },
      taxiCard: "송도해상케이블카 송도베이스테이션으로 가주세요. (Please take me to Songdo Cable Car Bay Station)",
      naverMapUrl: "https://map.naver.com/p/search/%EC%86%A1%EB%8F%84%ED%95%B4%EC%83%81%EC%BC%80%EC%9D%B4%EB%B8%94%EC%B9%B4"
    },
    {
      id: "huinnyeoul",
      name: {
        en: "Huinnyeoul Culture Village",
        ko: "흰여울문화마을",
        ja: "ヒンヨウル文化村",
        zh: "白浅滩文化村"
      },
      category: "culture",
      district: "Yeongdo",
      image: "https://upload.wikimedia.org/wikipedia/commons/1/13/%ED%9D%B0%EC%97%AC%EC%9A%B8%EB%A7%88%EC%9D%84.jpg",
      description: {
        en: "Often called 'Busan's Santorini', a serene cliffside village on Yeongdo Island overlooking vast South Sea shipping lanes, lined with pastel cafes and coastal tunnels.",
        ko: "‘부산의 산토리니’로 불리는 영도 해안 절벽 마을로, 탁 트인 바다와 선박들, 아기자기한 오션뷰 카페와 해안터널 포토존이 매력적입니다.",
        ja: "「釜山のエーゲ海」と呼ばれる影島の断崖絶壁の村。青い海と停泊する船、かわいいカフェや海岸トンネルが人気。",
        zh: "被誉为“釜山圣托里尼”，位于影岛悬崖之上的文艺小村，面朝碧海与货轮，分布着众多海景咖啡馆与海滨隧道打卡点。"
      },
      metro: "Line 1 Nampo Station (Exit 6) -> Bus 6, 9, 82, or 85 (approx 12 mins)",
      hours: "09:00 - 18:00 (Cafes open until 20:00 - 21:00)",
      admission: "Free entry",
      foreignerTip: {
        en: "Take a stroll down to the coastal walking path below to find the famous Huinnyeoul Coastal Tunnel photo spot framed by the blue ocean.",
        ko: "마을 아래 해안산책로로 내려가면 바다를 배경으로 멋진 실루엣 사진을 남길 수 있는 '흰여울 해안터널'이 있습니다.",
        ja: "海沿いの遊歩道にある「海岸トンネル」はシルエット写真が綺麗に撮れる超人気フォトスポットです。",
        zh: "沿着阶梯下到海岸木栈道，可以看到著名的白浅滩海岸隧道，能拍出以碧海蓝天为背景的唯美剪影。"
      },
      taxiCard: "영도 흰여울문화마을 입구로 가주세요. (Please take me to Yeongdo Huinnyeoul Village)",
      naverMapUrl: "https://map.naver.com/p/search/%ED%9D%B0%EC%97%AC%EC%9A%B8%EB%AC%B8%ED%99%94%EB%A7%88%EC%9D%84"
    },
    {
      id: "seomyeon",
      name: {
        en: "Seomyeon & Jeonpo Cafe Street",
        ko: "서면 & 전포카페거리",
        ja: "西面＆田浦カフェ通り",
        zh: "西面与田浦咖啡街"
      },
      category: "food",
      district: "Seomyeon",
      image: "https://upload.wikimedia.org/wikipedia/commons/c/cf/Seomyeon_Street.jpg",
      description: {
        en: "The beating downtown heart of young Busan. Features bustling subterranean shopping arcades, trendy specialty roasteries in former industrial tool shops, and nightlife.",
        ko: "부산 최대의 도심이자 청춘의 거리. 방대한 지하상가 쇼핑몰과 철물점 골목이 힙한 디저트 카페로 탈바꿈한 전포사잇길이 공존합니다.",
        ja: "釜山最大の繁華街。巨大地下商店街でのショッピングや、古い工具街がお洒落に生まれ変わった田浦カフェ通りが話題。",
        zh: "釜山最繁华的中心商业区与年轻潮流聚集地，坐拥庞大的地下购物街，以及由老厂房五金街蜕变而成的田浦特色咖啡小巷。"
      },
      metro: "Line 1 & Line 2 Seomyeon Station (Interchange hub) or Line 2 Jeonpo Station (Exit 7)",
      hours: "Shops & Cafes usually 11:30 - 22:00, Bars open late",
      admission: "Free entry",
      foreignerTip: {
        en: "Try Busan's staple comfort food here: 'Dwaeji Gukbap' (Pork Soup with Rice) on Seomyeon Dwaeji Gukbap Alley near Exit 1.",
        ko: "서면역 1번 출구 인근 돼지국밥 골목에서 부산의 소울푸드인 든든하고 진한 돼지국밥을 꼭 맛보세요.",
        ja: "西面駅1番出口近くの「デジクッパ通り」で、釜山のソウルフードである豚骨スープご飯をぜひご賞味ください。",
        zh: "推荐前往西面站1号出口附近的猪肉汤饭街，品尝釜山最具代表性的灵魂美食——浓郁鲜香的猪肉汤饭。"
      },
      taxiCard: "서면역 1번 출구로 가주세요. (Please take me to Seomyeon Station Exit 1)",
      naverMapUrl: "https://map.naver.com/p/search/%EC%A0%84%ED%8F%AC%EC%B9%B4%ED%8E%98%EA%B1%B0%EB%A6%AC"
    },
    {
      id: "the-bay-101",
      name: {
        en: "The Bay 101 Marine City Nightview",
        ko: "더베이101 마린시티 야경",
        ja: "ザ・ベイ101＆マリンシティ夜景",
        zh: "The Bay 101与海滨城夜景"
      },
      category: "night",
      district: "Haeundae",
      image: "https://upload.wikimedia.org/wikipedia/commons/9/97/Marine_City%2C_Busan.jpg",
      description: {
        en: "The iconic yacht clubhouse offering glowing reflections of Marine City's ultra-luxury skyscraper skyline across the calm marina waters. Great for fish & chips and cold draft beer.",
        ko: "마린시티의 화려한 초고층 빌딩 숲이 물에 반사되는 반영 사진 성지로, 요트 투어와 야외 테라스에서 맥주와 피시앤칩스를 즐기기 좋습니다.",
        ja: "超高層ビル群が海面に反射するインスタ映えの聖地。ヨットツアーやテラスでのビール＆フィッシュ＆チップスが最高。",
        zh: "著名游艇俱乐部，平静海面完美倒映着海滨城摩天大楼的璀璨霓虹，适合在露天平台点一份炸鱼薯条享受海风微醺。"
      },
      metro: "Line 2 Dongbaek Station (Exit 1) -> Walk 10 mins towards Westin Chosun Hotel",
      hours: "09:00 - 24:00 (Restaurants open until 23:00)",
      admission: "Free entry to complex",
      foreignerTip: {
        en: "To capture the mirror puddle reflection photo, look for wet spots or bring a splash of water onto the boat ramp area next to the parking lot.",
        ko: "유명한 바닥 반영 사진(인생샷)은 주차장 옆 공터 바닥에 물을 살짝 붓고 스마트폰 카메라 렌즈를 바닥에 밀착시켜 촬영해보세요.",
        ja: "地面に水たまりを作ってスマホを地面すれすれに構えると、ビル群が綺麗に反射した奇跡の1枚が撮れます。",
        zh: "想要拍出火遍全网的镜面倒影大片，可在停车场旁的水泥地上洒少量水，将手机镜头贴近地面仰拍。"
      },
      taxiCard: "해운대 더베이101로 가주세요. (Please take me to Haeundae The Bay 101)",
      naverMapUrl: "https://map.naver.com/p/search/%EB%8D%94%EB%B2%A0%EC%9D%B4101"
    },
    {
      id: "hwangnyeongsan",
      name: {
        en: "Hwangnyeongsan Mountain Observatory",
        ko: "황령산 봉수대 전망대",
        ja: "荒嶺山（ファンリョンサン）烽火台展望台",
        zh: "荒岭山烽燧台观景台"
      },
      category: "view",
      district: "Gwangalli",
      image: "https://upload.wikimedia.org/wikipedia/commons/9/92/Landscape_of_Busan_from_Hwangryeongsan.jpg",
      description: {
        en: "The highest vantage point right in the heart of Busan (427m). Offers a breathtaking 360-degree panorama of Gwangandaegyo Bridge, Seomyeon, and Busan Harbor.",
        ko: "부산 도심 한가운데 해발 427m에 위치해 광안대교, 서면, 부산항까지 부산 전체가 360도 파노라마로 한눈에 내려다보이는 최고의 전망대입니다.",
        ja: "釜山中心部の標高427mに位置し、広安大橋から西面、釜山港まで360度見渡せる絶景スポット。",
        zh: "位于釜山市中心海拔427米处，可360度全景观赏广安大桥、西面繁华都会区以及釜山港全景。"
      },
      metro: "Subway does not go to the top. Take a taxi from Geumnyeonsan Station (Line 2, ~KRW 7,000)",
      hours: "Open 24 hours (Observatory Cafe 10:00 - 23:00)",
      admission: "Free entry",
      foreignerTip: {
        en: "Because return taxis are difficult to hail from the peak at night, ask your Kakao T taxi driver or hire a round-trip taxi with a 30-minute waiting agreement.",
        ko: "야간에는 정상에서 내려오는 택시를 잡기 어려우므로, 카카오 T 호출이나 택시 기사님께 30분 대기 후 왕복 요금을 협의하는 것을 권장합니다.",
        ja: "夜間は山頂から帰りのタクシーが捕まりにくいため、往復タクシーを利用するかKakao Tアプリを常備しましょう。",
        zh: "夜晚山顶回程出租车很难随手打到，建议使用Kakao T叫车或提前跟司机师傅协商好往返及等待时间。"
      },
      taxiCard: "황령산 봉수대 주차장까지 가주세요. (Please take me to Hwangnyeongsan Bongsu-dae parking lot)",
      naverMapUrl: "https://map.naver.com/p/search/%ED%99%A9%EB%A0%B9%EC%82%B0%EB%B4%89%EC%88%98%EB%8C%80"
    }
  ],

  // Essential Korean Phrases for Foreigners
  phrases: [
    {
      category: "ordering",
      korean: "이거 주세요",
      phonetic: "I-geo ju-se-yo",
      english: "Please give me this (Point at menu)",
      ja: "これをください",
      zh: "请给我这个（指菜单）"
    },
    {
      category: "ordering",
      korean: "물 좀 주세요",
      phonetic: "Mul jom ju-se-yo",
      english: "Water please",
      ja: "お水をください",
      zh: "请给我水"
    },
    {
      category: "ordering",
      korean: "덜 맵게 해주세요",
      phonetic: "Deol maep-ge hae-ju-se-yo",
      english: "Make it less spicy please",
      ja: "辛さ控えめにしてください",
      zh: "请做得微辣/少辣一点"
    },
    {
      category: "ordering",
      korean: "화장실 어디예요?",
      phonetic: "Hwa-jang-sil eo-di-ye-yo?",
      english: "Where is the restroom?",
      ja: "トイレはどこですか？",
      zh: "请问洗手间在哪里？"
    },
    {
      category: "shopping",
      korean: "얼마예요?",
      phonetic: "Eol-ma-ye-yo?",
      english: "How much is it?",
      ja: "いくらですか？",
      zh: "多少钱？"
    },
    {
      category: "shopping",
      korean: "카드 돼요?",
      phonetic: "Ka-deu dwae-yo?",
      english: "Can I pay by credit card?",
      ja: "カード使えますか？",
      zh: "可以刷卡吗？"
    },
    {
      category: "shopping",
      korean: "영수증 주세요",
      phonetic: "Yeong-su-jeung ju-se-yo",
      english: "Receipt please",
      ja: "レシートをください",
      zh: "请给我发票/收据"
    },
    {
      category: "transit",
      korean: "여기 가주세요",
      phonetic: "Yeo-gi ga-ju-se-yo",
      english: "Please take me here (Show phone screen)",
      ja: "ここへ行ってください",
      zh: "请带我去这里（展示屏幕）"
    },
    {
      category: "transit",
      korean: "여기서 내려주세요",
      phonetic: "Yeo-gi-seo nae-ryeo-ju-se-yo",
      english: "Please let me drop off here",
      ja: "ここで降ろしてください",
      zh: "请让我在前面下车"
    },
    {
      category: "busan",
      korean: "와 이리 좋노!",
      phonetic: "Wa i-ri jo-no!",
      english: "[Busan Satoori] Wow, this place is awesome!",
      ja: "[釜山方言] めっちゃええやん！",
      zh: "[釜山方言] 哇，这也太赞了吧！"
    },
    {
      category: "busan",
      korean: "이모, 마이 주이소!",
      phonetic: "I-mo, ma-i ju-i-so!",
      english: "[Busan Satoori] Auntie, please give me plenty!",
      ja: "[釜山方言] おばちゃん、大盛りで頼むで！",
      zh: "[釜山方言] 阿姨，麻烦多给点量哦！"
    },
    {
      category: "busan",
      korean: "맛있게 묵었습니다!",
      phonetic: "Ma-sit-ge mu-geot-seum-ni-da!",
      english: "[Busan Satoori] Thank you for the delicious meal!",
      ja: "[釜山方言] ごちそうさまでした！（美味しかったです）",
      zh: "[釜山方言] 真的太好吃了，多谢招待！"
    }
  ],

  // UI Multi-language strings
  i18n: {
    en: {
      hero_badge: "🌊 The Ocean Capital of Korea",
      hero_title: "Experience the Magic of Busan",
      hero_desc: "Discover oceanfront temples, golden beaches, vibrant night markets, and local cuisine tailored for international travelers.",
      search_placeholder: "Search attractions, food, subway stations, or districts...",
      tab_all: "All Highlights",
      tab_beach: "Beaches & Coast",
      tab_culture: "Heritage & Culture",
      tab_food: "Food & Markets",
      tab_view: "Scenic & Skyline",
      tab_night: "Nightlife & Lights",
      filter_district: "Area:",
      must_visit: "Must-Visit Spots",
      no_results_title: "No spots match your search",
      no_results_desc: "Try searching for keywords like 'beach', 'market', 'Haeundae', or 'temple'.",
      view_details: "View Details & Tips",
      open_map: "Naver Map",
      saved_places_title: "My Saved Busan Places",
      no_saved_places: "No places bookmarked yet. Click the heart icon on any spot card to save it for quick reference!",
      metro_station: "Subway / Transit",
      hours_title: "Hours",
      admission_title: "Admission",
      foreigner_tips_title: "Foreigner Insider Tip",
      taxi_card_title: "Show This to Your Taxi Driver (Korean Flashcard)",
      full_phrase_title: "Traveler's Korean & Busan Dialect"
    },
    ko: {
      hero_badge: "🌊 대한민국 해양의 수도 부산",
      hero_title: "낭만과 활기가 넘치는 부산을 만나보세요",
      hero_desc: "푸른 바다 사찰, 금빛 백사장, 활기찬 야시장과 골목 맛집까지 외국인 여행자 맞춤형 정보로 안내합니다.",
      search_placeholder: "명소, 음식, 지하철역, 지역명으로 검색해보세요...",
      tab_all: "전체 명소",
      tab_beach: "해변 & 바다",
      tab_culture: "역사 & 문화",
      tab_food: "미식 & 시장",
      tab_view: "전망 & 스카이라인",
      tab_night: "야경 & 나이트라이프",
      filter_district: "지역별:",
      must_visit: "추천 필수 명소",
      no_results_title: "검색 결과가 없습니다",
      no_results_desc: "'해운대', '시장', '사찰', '야경' 등의 키워드로 다시 검색해보세요.",
      view_details: "상세 정보 & 꿀팁",
      open_map: "네이버지도 길찾기",
      saved_places_title: "내가 찜한 부산 명소",
      no_saved_places: "아직 저장한 명소가 없습니다. 카드 우측 상단의 하트 아이콘을 눌러 저장해보세요!",
      metro_station: "대중교통 / 오시는 길",
      hours_title: "운영 시간",
      admission_title: "입장료 / 요금",
      foreigner_tips_title: "외국인 여행자를 위한 핵심 꿀팁",
      taxi_card_title: "택시 기사님께 보여주는 카드 (한국어)",
      full_phrase_title: "여행 필수 한국어 & 정겨운 부산 사투리"
    },
    ja: {
      hero_badge: "🌊 韓国の海洋首都・釜山へようこそ",
      hero_title: "釜山の魅力と絶景を体感しよう",
      hero_desc: "海岸の古寺、広大なビーチ、活気あふれる夜市やグルメまで、外国人旅行者に役立つガイドをお届けします。",
      search_placeholder: "観光地、グルメ、駅名、エリア名で検索...",
      tab_all: "すべての名所",
      tab_beach: "海＆ビーチ",
      tab_culture: "歴史＆文化",
      tab_food: "グルメ＆市場",
      tab_view: "絶景＆展望台",
      tab_night: "夜景＆ナイトライフ",
      filter_district: "エリア別:",
      must_visit: "おすすめスポット",
      no_results_title: "一致するスポットが見つかりません",
      no_results_desc: "「海雲台」「市場」「寺」「夜景」などのキーワードでお試しください。",
      view_details: "詳細情報・ヒント",
      open_map: "NAVERマップ",
      saved_places_title: "保存したスポット",
      no_saved_places: "保存されたスポットがまだありません。ハートアイコンをタップして追加してみましょう！",
      metro_station: "地下鉄・交通アクセス",
      hours_title: "営業時間",
      admission_title: "入場料・料金",
      foreigner_tips_title: "外国人旅行者向けお役立ちヒント",
      taxi_card_title: "タクシー運転手に見せるカード（韓国語）",
      full_phrase_title: "旅行者必須の韓国語＆楽しい釜山方言"
    },
    zh: {
      hero_badge: "🌊 韩国海洋之都·釜山欢迎您",
      hero_title: "探索充满魅力的海滨都市釜山",
      hero_desc: "绝美海滨佛寺、金色沙滩、繁华夜市与地道美食，为国际旅行者量身打造的超实用旅行向导。",
      search_placeholder: "搜索景点、美食、地铁站名或区域...",
      tab_all: "全部精彩",
      tab_beach: "海滩与海岸",
      tab_culture: "历史与文化",
      tab_food: "美食与市场",
      tab_view: "天际与观景",
      tab_night: "夜景与夜生活",
      filter_district: "分区:",
      must_visit: "精选必游景点",
      no_results_title: "未找到相关景点",
      no_results_desc: "请尝试搜索“海云台”、“市场”、“寺庙”或“夜景”等关键词。",
      view_details: "查看详情与贴士",
      open_map: "Naver地图导航",
      saved_places_title: "我的收藏景点",
      no_saved_places: "暂无收藏。点击卡片右上角的爱心图标，即可保存您的心仪景点！",
      metro_station: "交通/地铁出行",
      hours_title: "开放时间",
      admission_title: "门票/费用",
      foreigner_tips_title: "国际游客专属贴士",
      taxi_card_title: "出示给出租车司机的韩语小卡片",
      full_phrase_title: "旅行实用韩语与釜山地道方言"
    }
  }
};
