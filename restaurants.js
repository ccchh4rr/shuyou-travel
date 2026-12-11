/* 门店编辑推荐。price 对应行程的三档预算，guide 用于跳转核对榜单。 */
const RESTAURANTS = {
  成都: [
    { name: "陈麻婆豆腐", branch: "青华路店", type: "中华老字号", price: 2, dishes: ["麻婆豆腐", "回锅肉"], reason: "豆腐软嫩，豆瓣的咸鲜和花椒的麻香层次分明。适合点一份配米饭，再加一道家常川菜。" },
    { name: "龙抄手", branch: "春熙路总店", type: "中华老字号", price: 1, dishes: ["原汤抄手", "红油抄手"], reason: "皮薄、汤鲜，清汤和红油两种口味都能尝到。逛春熙路时可以顺路吃一顿。" },
    { name: "玉芝兰", type: "米其林指南", price: 3, dishes: ["金丝面", "当季川菜套餐"], reason: "用细致的汤底和刀工呈现川菜的清鲜一面。适合留出一顿完整晚餐，提前询问当季菜单。", guide: "https://guide.michelin.com/en/sichuan-province/chengdu/restaurant/yu-zhi-lan" },
    { name: "洞子口张老二凉粉", type: "本地小吃", price: 1, dishes: ["甜水面", "黄凉粉"], reason: "手工粗面有嚼劲，拌上带回甜的酱油和辣油。在文殊院附近适合小份尝鲜。" }
  ],
  重庆: [
    { name: "十八梯邓凳面", branch: "较场口店", type: "本地面馆", price: 1, dishes: ["豌杂面", "重庆小面"], reason: "软糯豌豆裹住干拌面，杂酱带肉香。安排在十八梯步行前后很方便。" },
    { name: "珮姐重庆火锅", branch: "较场口店", type: "本地火锅", price: 2, dishes: ["牛油红锅", "鲜毛肚", "鸭肠"], reason: "牛油底料厚重，适合几个人分尝脆嫩的下锅菜。怕辣可以先问有没有鸳鸯锅。" },
    { name: "九园包子", type: "重庆老字号", price: 1, dishes: ["鲜肉包", "酱肉包"], reason: "热包子适合当早餐或加餐，鲜肉馅和酱肉馅可以各点一个比较。" }
  ],
  乐山: [
    { name: "冯四孃跷脚牛肉", type: "本地风味", price: 2, dishes: ["跷脚牛肉", "粉蒸牛肉"], reason: "清汤牛肉配干辣椒蘸碟，能同时尝到清鲜汤底和乐山本地蘸料。" },
    { name: "叶婆婆钵钵鸡", type: "本地小吃", price: 1, dishes: ["红油钵钵鸡", "藤椒钵钵鸡"], reason: "冷串按签取用，方便少量多尝。红油香浓，藤椒偏清麻。" }
  ],
  都江堰: [
    { name: "文革葱葱卷", type: "本地小吃", price: 1, dishes: ["葱葱卷"], reason: "薄皮卷入爽脆萝卜丝，蘸酸甜或辣味调料，游览灌县古城时适合少量尝鲜。" },
    { name: "钟鸭子", type: "本地熟食", price: 1, dishes: ["甜皮鸭"], reason: "鸭皮带甜香，适合买半只和同行人分着吃。" }
  ],
  北京: [
    { name: "全聚德", branch: "前门店", type: "中华老字号", price: 3, dishes: ["挂炉烤鸭", "荷叶饼"], reason: "果木挂炉烤出薄脆鸭皮，配葱丝、甜面酱和薄饼，适合几个人分享。" },
    { name: "护国寺小吃", branch: "护国寺总店", type: "北京老字号", price: 1, dishes: ["豆汁焦圈", "豌豆黄", "驴打滚"], reason: "可一次点几种老北京点心，兼顾想试豆汁和偏爱甜口的同行人。" },
    { name: "东来顺", branch: "王府井店", type: "中华老字号", price: 2, dishes: ["手切羊肉", "铜锅清汤"], reason: "清汤铜锅能吃出羊肉本味，麻酱蘸料是北京涮肉的特色。" }
  ],
  上海: [
    { name: "南翔馒头店", branch: "豫园店", type: "中华老字号", price: 2, dishes: ["鲜肉小笼", "蟹粉小笼"], reason: "现蒸小笼皮薄汤足，可先点鲜肉尝原味。适合与豫园安排在一起。" },
    { name: "大壶春", branch: "四川中路店", type: "中华老字号", price: 1, dishes: ["鲜肉生煎", "咖喱牛肉汤"], reason: "偏传统的清水生煎做法，底部焦脆、面皮更蓬松。" },
    { name: "福和慧", type: "米其林指南", price: 3, dishes: ["当季蔬食套餐", "时令菌菇料理"], reason: "以蔬菜、菌菇和豆类做精细的时令套餐，适合想认真吃一顿蔬食的游客。", guide: "https://guide.michelin.com/en/shanghai-municipality/shanghai/restaurant/fu-he-hui" }
  ],
  广州: [
    { name: "陶陶居", branch: "第十甫路总店", type: "中华老字号", price: 2, dishes: ["虾饺", "叉烧包", "奶黄流沙包"], reason: "位于西关老街，几个人点几笼分着吃，很适合体验广式早茶。" },
    { name: "银记肠粉", branch: "文昌北路店", type: "广州老字号", price: 1, dishes: ["鲜虾肠粉", "艇仔粥"], reason: "肠粉皮滑、豉油鲜甜，配粥就能组成一顿简单的早餐。" },
    { name: "炳胜公馆", type: "米其林指南", price: 3, dishes: ["脆皮叉烧", "黑叉烧"], reason: "适合以烧腊为主角安排一顿粤菜正餐，可询问当日烧味和时令菜。", guide: "https://guide.michelin.com/en/guangdong-province/guangzhou/restaurant/bingsheng-mansion" }
  ],
  杭州: [
    { name: "楼外楼", branch: "孤山路店", type: "中华老字号", price: 3, dishes: ["龙井虾仁", "西湖醋鱼"], reason: "老店在孤山一带，逛完西湖可就近用餐，适合几个人分着尝杭帮菜。" },
    { name: "知味观", branch: "仁和路总店", type: "中华老字号", price: 1, dishes: ["猫耳朵", "片儿川"], reason: "小吃和汤面都能单点，方便少量尝试不同的杭州老味道。" },
    { name: "金沙厅", branch: "杭州西子湖四季酒店", type: "米其林指南", price: 3, dishes: ["脆皮鸡", "时令江南菜"], reason: "适合预订一顿江南风味正餐，出发前可向餐厅询问每日供应和招牌菜。", guide: "https://guide.michelin.com/en/zhejiang-province/hangzhou/restaurant/jin-sha" }
  ],
  南京: [
    { name: "韩复兴", branch: "山西路店", type: "中华老字号", price: 1, dishes: ["盐水鸭", "南京板鸭"], reason: "熟食适合外带。想吃鲜嫩清香可以选盐水鸭，想买回去分享可问板鸭包装。" },
    { name: "马祥兴菜馆", type: "中华老字号", price: 2, dishes: ["美人肝", "凤尾虾"], reason: "南京老牌清真菜馆，适合想了解金陵菜另一种传统的食客。" }
  ],
  苏州: [
    { name: "松鹤楼", branch: "观前街店", type: "中华老字号", price: 3, dishes: ["松鼠鳜鱼", "响油鳝糊"], reason: "可和同行人分吃造型讲究的松鼠鳜鱼，再点一道现浇热油的苏帮菜。" },
    { name: "朱鸿兴面馆", branch: "宫巷店", type: "中华老字号", price: 1, dishes: ["焖肉面", "爆鱼面"], reason: "可根据口味选择浇头，适合把一碗苏式汤面安排在早午餐。" }
  ],
  天津: [
    { name: "狗不理", branch: "和平路总店", type: "中华老字号", price: 2, dishes: ["传统猪肉包", "三鲜包"], reason: "可以对照尝试不同馅料，感受天津包子面皮和褶子的讲究。" }
  ],
  西安: [
    { name: "同盛祥", branch: "钟鼓楼店", type: "中华老字号", price: 2, dishes: ["羊肉泡馍", "糖蒜"], reason: "可以自己把饼掰成小粒再交给后厨。羊汤与馍相互吸收，配糖蒜更清爽。" }
  ],
  武汉: [
    { name: "蔡林记", branch: "户部巷店", type: "武汉老字号", price: 1, dishes: ["热干面", "蛋酒"], reason: "趁热拌匀后能尝到芝麻酱的浓香，配蛋酒是常见的武汉过早搭配。" }
  ],
  长沙: [
    { name: "火宫殿", branch: "坡子街总店", type: "中华老字号", price: 2, dishes: ["臭豆腐", "糖油粑粑"], reason: "一处就能点到几种长沙小吃，麻辣和甜糯适合交替尝。" }
  ],
  福州: [
    { name: "聚春园", type: "中华老字号", price: 3, dishes: ["佛跳墙", "荔枝肉"], reason: "适合专门留一餐吃传统闽菜。佛跳墙炖制费时，可先向门店确认当天供应。" },
    { name: "同利肉燕老铺", branch: "澳门路店", type: "中华老字号", price: 1, dishes: ["太平燕", "肉燕汤"], reason: "燕皮用肉和淀粉制成，薄而有韧性。三坊七巷步行途中可以顺路尝一碗。" }
  ],
  厦门: [
    { name: "四里沙茶面", branch: "湖滨四里店", type: "本地面馆", price: 1, dishes: ["沙茶面", "豆腐和猪肝配料"], reason: "沙茶汤有花生和香料的香气，配料自选，可以按胃口搭配。" }
  ],
  泉州: [
    { name: "后城面线糊", type: "本地早餐", price: 1, dishes: ["面线糊", "醋肉", "油条"], reason: "细面线熬得柔软，醋肉提香，油条可分段泡进汤里。" }
  ],
  扬州: [
    { name: "富春茶社", branch: "得胜桥店", type: "中华老字号", price: 2, dishes: ["三丁包", "魁龙珠茶", "大煮干丝"], reason: "传统茶社适合喝茶配几样淮扬点心，可以体验扬州早茶的节奏。" }
  ],
  哈尔滨: [
    { name: "马迭尔冷饮厅", branch: "中央大街", type: "中华老字号", price: 1, dishes: ["原味冰棍", "俄式酸奶"], reason: "适合逛中央大街时顺路停一下，原味冰棍突出朴素的奶香。" }
  ],
  昆明: [
    { name: "建新园", type: "中华老字号", price: 1, dishes: ["过桥米线", "小锅米线"], reason: "两种米线各有吃法，过桥米线适合体验下料顺序，小锅米线适合简餐。" }
  ],
  兰州: [
    { name: "马子禄牛肉面", branch: "大众巷店", type: "中华老字号", price: 1, dishes: ["兰州牛肉面", "切片牛肉"], reason: "清汤、白萝卜和辣油层次清楚，点单时可以按喜好选面的粗细。" }
  ],
  香港: [
    { name: "一乐烧鹅", branch: "中环士丹利街", type: "米其林指南", price: 2, dishes: ["烧鹅濑粉", "烧鹅饭"], reason: "鹅皮带炭香和脆感，一个人也能点一碗烧鹅濑粉配汤吃。", guide: "https://guide.michelin.com/en/hong-kong-region/hong-kong/restaurant/yat-lok" }
  ],
  澳门: [
    { name: "誉珑轩", branch: "新濠天地", type: "米其林指南", price: 3, dishes: ["乳猪", "粤式烧味与时令海鲜"], reason: "适合专程预约的精细粤菜，提前浏览菜单可按同行人数挑选。", guide: "https://guide.michelin.com/en/macau-region/macau/restaurant/jade-dragon" }
  ]
};
