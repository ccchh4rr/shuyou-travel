/* 12306 city and station telecodes for direct transfer searches. */
const TRAIN_STATIONS = Object.freeze({
  "北京": {
    "name": "北京",
    "code": "BJP"
  },
  "天津": {
    "name": "天津",
    "code": "TJP"
  },
  "石家庄": {
    "name": "石家庄",
    "code": "SJP"
  },
  "承德": {
    "name": "承德",
    "code": "CDP"
  },
  "太原": {
    "name": "太原",
    "code": "TYV"
  },
  "大同": {
    "name": "大同",
    "code": "DTV"
  },
  "平遥": {
    "name": "平遥古城",
    "code": "PDV"
  },
  "呼和浩特": {
    "name": "呼和浩特",
    "code": "HHC"
  },
  "沈阳": {
    "name": "沈阳",
    "code": "SYT"
  },
  "大连": {
    "name": "大连",
    "code": "DLT"
  },
  "长春": {
    "name": "长春",
    "code": "CCT"
  },
  "哈尔滨": {
    "name": "哈尔滨",
    "code": "HBB"
  },
  "上海": {
    "name": "上海",
    "code": "SHH"
  },
  "南京": {
    "name": "南京",
    "code": "NJH"
  },
  "苏州": {
    "name": "苏州",
    "code": "SZH"
  },
  "无锡": {
    "name": "无锡",
    "code": "WXH"
  },
  "杭州": {
    "name": "杭州",
    "code": "HZH"
  },
  "宁波": {
    "name": "宁波",
    "code": "NGH"
  },
  "温州": {
    "name": "温州",
    "code": "RZH"
  },
  "合肥": {
    "name": "合肥",
    "code": "HFH"
  },
  "黄山": {
    "name": "黄山",
    "code": "HKH"
  },
  "福州": {
    "name": "福州",
    "code": "FZS"
  },
  "厦门": {
    "name": "厦门",
    "code": "XMS"
  },
  "泉州": {
    "name": "泉州",
    "code": "QYS"
  },
  "南昌": {
    "name": "南昌",
    "code": "NCG"
  },
  "景德镇": {
    "name": "景德镇",
    "code": "JCG"
  },
  "庐山": {
    "name": "庐山",
    "code": "LSG"
  },
  "济南": {
    "name": "济南",
    "code": "JNK"
  },
  "青岛": {
    "name": "青岛",
    "code": "QDK"
  },
  "曲阜": {
    "name": "曲阜东",
    "code": "QAK"
  },
  "武汉": {
    "name": "武汉",
    "code": "WHN"
  },
  "长沙": {
    "name": "长沙",
    "code": "CSQ"
  },
  "张家界": {
    "name": "张家界",
    "code": "DIQ"
  },
  "郑州": {
    "name": "郑州",
    "code": "ZZF"
  },
  "洛阳": {
    "name": "洛阳",
    "code": "LYF"
  },
  "广州": {
    "name": "广州",
    "code": "GZQ"
  },
  "深圳": {
    "name": "深圳",
    "code": "SZQ"
  },
  "佛山": {
    "name": "佛山",
    "code": "FSQ"
  },
  "桂林": {
    "name": "桂林",
    "code": "GLZ"
  },
  "南宁": {
    "name": "南宁",
    "code": "NNZ"
  },
  "海口": {
    "name": "海口",
    "code": "VUQ"
  },
  "三亚": {
    "name": "三亚",
    "code": "SEQ"
  },
  "成都": {
    "name": "成都",
    "code": "CDW"
  },
  "重庆": {
    "name": "重庆",
    "code": "CQW"
  },
  "九寨沟": {
    "name": "黄龙九寨",
    "code": "HIE"
  },
  "昆明": {
    "name": "昆明",
    "code": "KMM"
  },
  "大理": {
    "name": "大理",
    "code": "DKM"
  },
  "丽江": {
    "name": "丽江",
    "code": "LHM"
  },
  "西双版纳": {
    "name": "西双版纳",
    "code": "ENM"
  },
  "贵阳": {
    "name": "贵阳",
    "code": "GIW"
  },
  "遵义": {
    "name": "遵义",
    "code": "ZYE"
  },
  "拉萨": {
    "name": "拉萨",
    "code": "LSO"
  },
  "西安": {
    "name": "西安",
    "code": "XAY"
  },
  "兰州": {
    "name": "兰州",
    "code": "LZJ"
  },
  "敦煌": {
    "name": "敦煌",
    "code": "DHJ"
  },
  "西宁": {
    "name": "西宁",
    "code": "XNO"
  },
  "银川": {
    "name": "银川",
    "code": "YIJ"
  },
  "乌鲁木齐": {
    "name": "乌鲁木齐",
    "code": "WAR"
  },
  "喀什": {
    "name": "喀什",
    "code": "KSR"
  },
  "秦皇岛": {
    "name": "秦皇岛",
    "code": "QTP"
  },
  "唐山": {
    "name": "唐山",
    "code": "TSP"
  },
  "保定": {
    "name": "保定",
    "code": "BDP"
  },
  "开封": {
    "name": "开封",
    "code": "KFF"
  },
  "安阳": {
    "name": "安阳",
    "code": "AYF"
  },
  "襄阳": {
    "name": "襄阳",
    "code": "XFN"
  },
  "宜昌": {
    "name": "宜昌",
    "code": "YCN"
  },
  "岳阳": {
    "name": "岳阳",
    "code": "YYQ"
  },
  "凤凰": {
    "name": "凤凰古城",
    "code": "FCA"
  },
  "九江": {
    "name": "九江",
    "code": "JJG"
  },
  "芜湖": {
    "name": "芜湖",
    "code": "WHH"
  },
  "扬州": {
    "name": "扬州",
    "code": "YLH"
  },
  "镇江": {
    "name": "镇江",
    "code": "ZJH"
  },
  "绍兴": {
    "name": "绍兴",
    "code": "SOH"
  },
  "嘉兴": {
    "name": "嘉兴",
    "code": "JXH"
  },
  "台州": {
    "name": "台州",
    "code": "TEU"
  },
  "武夷山": {
    "name": "武夷山北",
    "code": "WBS"
  },
  "赣州": {
    "name": "赣州",
    "code": "GZG"
  },
  "烟台": {
    "name": "烟台",
    "code": "YAK"
  },
  "威海": {
    "name": "威海",
    "code": "WKK"
  },
  "淄博": {
    "name": "淄博",
    "code": "ZBK"
  },
  "徐州": {
    "name": "徐州",
    "code": "XCH"
  },
  "常州": {
    "name": "常州",
    "code": "CZH"
  },
  "南通": {
    "name": "南通",
    "code": "NUH"
  },
  "连云港": {
    "name": "连云港",
    "code": "UIH"
  },
  "金华": {
    "name": "金华",
    "code": "JBH"
  },
  "湖州": {
    "name": "湖州",
    "code": "VZH"
  },
  "舟山": {
    "name": "宁波",
    "code": "NGH"
  },
  "蚌埠": {
    "name": "蚌埠",
    "code": "BBH"
  },
  "安庆": {
    "name": "安庆",
    "code": "AQH"
  },
  "莆田": {
    "name": "莆田",
    "code": "PTS"
  },
  "漳州": {
    "name": "漳州",
    "code": "ZUS"
  },
  "三明": {
    "name": "三明",
    "code": "SVS"
  },
  "衡阳": {
    "name": "衡阳",
    "code": "HYQ"
  },
  "郴州": {
    "name": "郴州",
    "code": "CZQ"
  },
  "怀化": {
    "name": "怀化",
    "code": "HHQ"
  },
  "北海": {
    "name": "北海",
    "code": "BHZ"
  },
  "文昌": {
    "name": "文昌",
    "code": "WEQ"
  },
  "都江堰": {
    "name": "离堆公园",
    "code": "INW"
  },
  "乐山": {
    "name": "乐山",
    "code": "IVW"
  },
  "香格里拉": {
    "name": "香格里拉",
    "code": "EUM"
  },
  "荔波": {
    "name": "荔波",
    "code": "UBE"
  },
  "西江千户苗寨": {
    "name": "凯里南",
    "code": "QKW"
  },
  "林芝": {
    "name": "林芝",
    "code": "LZO"
  },
  "日喀则": {
    "name": "日喀则",
    "code": "RKO"
  },
  "吐鲁番": {
    "name": "吐鲁番",
    "code": "TFR"
  },
  "伊犁": {
    "name": "伊宁",
    "code": "YMR"
  },
  "阿勒泰": {
    "name": "阿勒泰",
    "code": "AUR"
  },
  "满洲里": {
    "name": "满洲里",
    "code": "MLX"
  },
  "延吉": {
    "name": "延吉西",
    "code": "YXL"
  },
  "漠河": {
    "name": "漠河",
    "code": "MVX"
  },
  "香港": {
    "name": "香港西九龙",
    "code": "XJA"
  },
  "鄂尔多斯": {
    "name": "鄂尔多斯",
    "code": "EEC"
  },
  "巴彦淖尔": {
    "name": "巴彦淖尔",
    "code": "FMC"
  },
  "霍林郭勒": {
    "name": "霍林郭勒",
    "code": "HWD"
  },
  "梅州": {
    "name": "梅州",
    "code": "MOQ"
  },
  "图木舒克": {
    "name": "图木舒克",
    "code": "TMR"
  },
  "齐齐哈尔": {
    "name": "齐齐哈尔",
    "code": "QHX"
  },
  "牡丹江": {
    "name": "牡丹江",
    "code": "MDB"
  },
  "乌兰察布": {
    "name": "乌兰察布",
    "code": "WPC"
  },
  "阿尔山": {
    "name": "阿尔山",
    "code": "ART"
  },
  "攀枝花": {
    "name": "攀枝花",
    "code": "PRW"
  },
  "揭阳": {
    "name": "揭阳",
    "code": "JYA"
  },
  "阿克苏": {
    "name": "阿克苏",
    "code": "ASR"
  },
  "富蕴": {
    "name": "富蕴",
    "code": "FYR"
  },
  "阿拉尔": {
    "name": "阿拉尔",
    "code": "AOR"
  },
  "淮安": {
    "name": "淮安",
    "code": "AUH"
  },
  "盐城": {
    "name": "盐城",
    "code": "AFH"
  },
  "泰州": {
    "name": "泰州",
    "code": "UTH"
  },
  "五大连池": {
    "name": "五大连池",
    "code": "WRB"
  },
  "通化": {
    "name": "通化",
    "code": "THL"
  },
  "松原": {
    "name": "松原",
    "code": "VYT"
  },
  "宜宾": {
    "name": "宜宾",
    "code": "YKE"
  },
  "固原": {
    "name": "固原",
    "code": "GUJ"
  },
  "中卫": {
    "name": "中卫",
    "code": "ZWJ"
  },
  "池州": {
    "name": "池州",
    "code": "IYH"
  },
  "日照": {
    "name": "日照",
    "code": "RZK"
  },
  "忻州": {
    "name": "忻州",
    "code": "XXV"
  },
  "库尔勒": {
    "name": "库尔勒",
    "code": "KLR"
  },
  "石河子": {
    "name": "石河子",
    "code": "SZR"
  },
  "宜春": {
    "name": "宜春",
    "code": "YEG"
  },
  "上饶": {
    "name": "上饶",
    "code": "SRG"
  },
  "张家口": {
    "name": "张家口",
    "code": "ZMP"
  },
  "恩施": {
    "name": "恩施",
    "code": "ESN"
  },
  "神农架": {
    "name": "神农架",
    "code": "SMN"
  },
  "常德": {
    "name": "常德",
    "code": "VGQ"
  },
  "天水": {
    "name": "天水",
    "code": "TSJ"
  },
  "龙岩": {
    "name": "龙岩",
    "code": "LYS"
  },
  "六盘水": {
    "name": "六盘水",
    "code": "UMW"
  },
  "安顺": {
    "name": "安顺",
    "code": "ASW"
  },
  "兴义": {
    "name": "兴义",
    "code": "XRZ"
  },
  "延安": {
    "name": "延安",
    "code": "YWY"
  },
  "鸡西": {
    "name": "鸡西",
    "code": "JXB"
  },
  "大庆": {
    "name": "大庆",
    "code": "DZX"
  },
  "佳木斯": {
    "name": "佳木斯",
    "code": "JMB"
  },
  "保山": {
    "name": "保山",
    "code": "BAM"
  },
  "普洱": {
    "name": "普洱",
    "code": "PEM"
  },
  "临沧": {
    "name": "临沧",
    "code": "LXM"
  },
  "包头": {
    "name": "包头",
    "code": "BTC"
  },
  "赤峰": {
    "name": "赤峰",
    "code": "CID"
  },
  "白城": {
    "name": "白城",
    "code": "BCT"
  },
  "泸州": {
    "name": "泸州",
    "code": "LUE"
  },
  "绵阳": {
    "name": "绵阳",
    "code": "MYW"
  },
  "广元": {
    "name": "广元",
    "code": "GYW"
  },
  "南充": {
    "name": "南充",
    "code": "NCW"
  },
  "达州": {
    "name": "达州",
    "code": "RXW"
  },
  "巴中": {
    "name": "巴中",
    "code": "IEW"
  },
  "西昌": {
    "name": "西昌",
    "code": "ECW"
  },
  "阜阳": {
    "name": "阜阳",
    "code": "FYH"
  },
  "宣城": {
    "name": "宣城",
    "code": "ECH"
  },
  "东营": {
    "name": "东营",
    "code": "DPK"
  },
  "潍坊": {
    "name": "潍坊",
    "code": "WFK"
  },
  "济宁": {
    "name": "济宁",
    "code": "JIK"
  },
  "临沂": {
    "name": "临沂",
    "code": "LVK"
  },
  "菏泽": {
    "name": "菏泽",
    "code": "HIK"
  },
  "长治": {
    "name": "长治",
    "code": "CZF"
  },
  "运城": {
    "name": "运城",
    "code": "YNV"
  },
  "临汾": {
    "name": "临汾",
    "code": "LFV"
  },
  "吕梁": {
    "name": "吕梁",
    "code": "LHV"
  },
  "韶关": {
    "name": "韶关",
    "code": "SNQ"
  },
  "珠海": {
    "name": "珠海",
    "code": "ZHQ"
  },
  "汕头": {
    "name": "汕头",
    "code": "OTQ"
  },
  "湛江": {
    "name": "湛江",
    "code": "ZJZ"
  },
  "惠州": {
    "name": "惠州",
    "code": "HCQ"
  },
  "柳州": {
    "name": "柳州",
    "code": "LZZ"
  },
  "梧州": {
    "name": "梧州",
    "code": "WZZ"
  },
  "玉林": {
    "name": "玉林",
    "code": "YLZ"
  },
  "百色": {
    "name": "百色",
    "code": "BIZ"
  },
  "克拉玛依": {
    "name": "克拉玛依",
    "code": "KHR"
  },
  "和田": {
    "name": "和田",
    "code": "VTR"
  },
  "塔城": {
    "name": "塔城",
    "code": "TZR"
  },
  "库车": {
    "name": "库车",
    "code": "KCR"
  },
  "且末": {
    "name": "且末",
    "code": "QMR"
  },
  "若羌": {
    "name": "若羌",
    "code": "RQR"
  },
  "邯郸": {
    "name": "邯郸",
    "code": "HDP"
  },
  "邢台": {
    "name": "邢台",
    "code": "XTP"
  },
  "南阳": {
    "name": "南阳",
    "code": "NFF"
  },
  "信阳": {
    "name": "信阳",
    "code": "XUN"
  },
  "琼海": {
    "name": "琼海",
    "code": "QYQ"
  },
  "鄂州": {
    "name": "鄂州",
    "code": "ECN"
  },
  "荆州": {
    "name": "荆州",
    "code": "JBN"
  },
  "邵阳": {
    "name": "邵阳",
    "code": "SYQ"
  },
  "永州": {
    "name": "永州",
    "code": "AOQ"
  },
  "金昌": {
    "name": "金昌",
    "code": "JCJ"
  },
  "张掖": {
    "name": "张掖",
    "code": "ZYJ"
  },
  "庆阳": {
    "name": "庆阳",
    "code": "QOJ"
  },
  "毕节": {
    "name": "毕节",
    "code": "BOE"
  },
  "铜仁": {
    "name": "铜仁",
    "code": "RDQ"
  },
  "凯里": {
    "name": "凯里",
    "code": "KLW"
  },
  "鞍山": {
    "name": "鞍山",
    "code": "AST"
  },
  "丹东": {
    "name": "丹东",
    "code": "DUT"
  },
  "营口": {
    "name": "营口",
    "code": "YKT"
  },
  "汉中": {
    "name": "汉中",
    "code": "HOY"
  },
  "榆林": {
    "name": "榆林",
    "code": "ALY"
  },
  "安康": {
    "name": "安康",
    "code": "AKY"
  },
  "伊春": {
    "name": "伊春",
    "code": "YCB"
  },
  "黑河": {
    "name": "黑河",
    "code": "HJB"
  },
  "抚远": {
    "name": "抚远",
    "code": "FYB"
  },
  "吉安": {
    "name": "吉安",
    "code": "VAG"
  },
  "十堰": {
    "name": "十堰",
    "code": "SNN"
  },
  "嘉峪关": {
    "name": "嘉峪关",
    "code": "JGJ"
  },
  "锦州": {
    "name": "锦州",
    "code": "JZD"
  },
  "德令哈": {
    "name": "德令哈",
    "code": "DHO"
  },
  "格尔木": {
    "name": "格尔木",
    "code": "GRO"
  },
  "昭通": {
    "name": "昭通",
    "code": "ZDW"
  },
  "乌海": {
    "name": "乌海",
    "code": "IAC"
  },
  "通辽": {
    "name": "通辽",
    "code": "TLD"
  },
  "哈密": {
    "name": "哈密",
    "code": "HMR"
  },
  "伊宁": {
    "name": "伊宁",
    "code": "YMR"
  },
  "义乌": {
    "name": "义乌",
    "code": "YWH"
  },
  "衢州": {
    "name": "衢州",
    "code": "QEH"
  },
  "曲靖": {
    "name": "曲靖",
    "code": "QJM"
  },
  "玉溪": {
    "name": "玉溪",
    "code": "AXM"
  },
  "楚雄": {
    "name": "楚雄",
    "code": "CUM"
  },
  "红河": {
    "name": "红河",
    "code": "HHM"
  },
  "吉林": {
    "name": "吉林",
    "code": "JLL"
  },
  "四平": {
    "name": "四平",
    "code": "SPT"
  },
  "辽源": {
    "name": "辽源",
    "code": "LYL"
  },
  "自贡": {
    "name": "自贡",
    "code": "ZGE"
  },
  "德阳": {
    "name": "德阳",
    "code": "DYW"
  },
  "遂宁": {
    "name": "遂宁",
    "code": "NIW"
  },
  "内江": {
    "name": "内江",
    "code": "NJW"
  },
  "眉山": {
    "name": "眉山",
    "code": "MSW"
  },
  "广安": {
    "name": "广安",
    "code": "VJW"
  },
  "雅安": {
    "name": "雅安",
    "code": "YAE"
  },
  "石嘴山": {
    "name": "石嘴山",
    "code": "OZJ"
  },
  "吴忠": {
    "name": "吴忠",
    "code": "WVJ"
  },
  "淮南": {
    "name": "淮南",
    "code": "HAH"
  },
  "马鞍山": {
    "name": "马鞍山",
    "code": "MAH"
  },
  "铜陵": {
    "name": "铜陵",
    "code": "TJH"
  },
  "滁州": {
    "name": "滁州",
    "code": "CXH"
  },
  "宿州": {
    "name": "宿州",
    "code": "OXH"
  },
  "六安": {
    "name": "六安",
    "code": "UAH"
  },
  "亳州": {
    "name": "亳州",
    "code": "BZH"
  },
  "枣庄": {
    "name": "枣庄",
    "code": "ZEK"
  },
  "泰安": {
    "name": "泰安",
    "code": "TMK"
  },
  "德州": {
    "name": "德州",
    "code": "DZP"
  },
  "聊城": {
    "name": "聊城",
    "code": "UCK"
  },
  "滨州": {
    "name": "滨州",
    "code": "BIK"
  },
  "阳泉": {
    "name": "阳泉",
    "code": "AQP"
  },
  "晋城": {
    "name": "晋城",
    "code": "JCF"
  },
  "朔州": {
    "name": "朔州",
    "code": "SUV"
  },
  "晋中": {
    "name": "晋中",
    "code": "JZV"
  },
  "汕尾": {
    "name": "汕尾",
    "code": "OGQ"
  },
  "河源": {
    "name": "河源",
    "code": "VIQ"
  },
  "阳江": {
    "name": "阳江",
    "code": "WRQ"
  },
  "清远": {
    "name": "清远",
    "code": "QBQ"
  },
  "东莞": {
    "name": "东莞",
    "code": "RTQ"
  },
  "中山": {
    "name": "中山",
    "code": "ZSQ"
  },
  "潮州": {
    "name": "潮州",
    "code": "CKQ"
  },
  "钦州": {
    "name": "钦州",
    "code": "QRZ"
  },
  "贵港": {
    "name": "贵港",
    "code": "GGZ"
  },
  "贺州": {
    "name": "贺州",
    "code": "HXZ"
  },
  "来宾": {
    "name": "来宾",
    "code": "UBZ"
  },
  "崇左": {
    "name": "崇左",
    "code": "CZZ"
  },
  "宿迁": {
    "name": "宿迁",
    "code": "SQU"
  },
  "萍乡": {
    "name": "萍乡",
    "code": "PXG"
  },
  "新余": {
    "name": "新余",
    "code": "XUG"
  },
  "鹰潭": {
    "name": "鹰潭",
    "code": "YTG"
  },
  "抚州": {
    "name": "抚州",
    "code": "FZG"
  },
  "沧州": {
    "name": "沧州",
    "code": "COP"
  },
  "廊坊": {
    "name": "廊坊",
    "code": "LJP"
  },
  "衡水": {
    "name": "衡水",
    "code": "HSP"
  },
  "平顶山": {
    "name": "平顶山",
    "code": "PEN"
  },
  "鹤壁": {
    "name": "鹤壁",
    "code": "HAF"
  },
  "新乡": {
    "name": "新乡",
    "code": "XXF"
  },
  "焦作": {
    "name": "焦作",
    "code": "JOF"
  },
  "濮阳": {
    "name": "濮阳",
    "code": "PYF"
  },
  "许昌": {
    "name": "许昌",
    "code": "XCF"
  },
  "漯河": {
    "name": "漯河",
    "code": "LON"
  },
  "三门峡": {
    "name": "三门峡",
    "code": "SMF"
  },
  "商丘": {
    "name": "商丘",
    "code": "SQF"
  },
  "周口": {
    "name": "周口",
    "code": "ZKN"
  },
  "驻马店": {
    "name": "驻马店",
    "code": "ZDN"
  },
  "丽水": {
    "name": "丽水",
    "code": "USH"
  },
  "万宁": {
    "name": "万宁",
    "code": "WNQ"
  },
  "陵水": {
    "name": "陵水",
    "code": "LIQ"
  },
  "黄石": {
    "name": "黄石",
    "code": "HSN"
  },
  "荆门": {
    "name": "荆门",
    "code": "JMN"
  },
  "孝感": {
    "name": "孝感",
    "code": "XGN"
  },
  "黄冈": {
    "name": "黄冈",
    "code": "KGN"
  },
  "咸宁": {
    "name": "咸宁",
    "code": "XNN"
  },
  "随州": {
    "name": "随州",
    "code": "SZN"
  },
  "株洲": {
    "name": "株洲",
    "code": "ZZQ"
  },
  "湘潭": {
    "name": "湘潭",
    "code": "XTQ"
  },
  "益阳": {
    "name": "益阳",
    "code": "AEQ"
  },
  "娄底": {
    "name": "娄底",
    "code": "LDQ"
  },
  "武威": {
    "name": "武威",
    "code": "WUJ"
  },
  "平凉": {
    "name": "平凉",
    "code": "PIJ"
  },
  "酒泉": {
    "name": "酒泉",
    "code": "JQJ"
  },
  "定西": {
    "name": "定西",
    "code": "DSJ"
  },
  "陇南": {
    "name": "陇南",
    "code": "INJ"
  },
  "宁德": {
    "name": "宁德",
    "code": "NES"
  },
  "山南": {
    "name": "山南",
    "code": "SAO"
  },
  "那曲": {
    "name": "那曲",
    "code": "NQO"
  },
  "抚顺": {
    "name": "抚顺",
    "code": "FET"
  },
  "本溪": {
    "name": "本溪",
    "code": "BXT"
  },
  "阜新": {
    "name": "阜新",
    "code": "FOT"
  },
  "辽阳": {
    "name": "辽阳",
    "code": "LYT"
  },
  "盘锦": {
    "name": "盘锦",
    "code": "PVD"
  },
  "铁岭": {
    "name": "铁岭",
    "code": "TLT"
  },
  "葫芦岛": {
    "name": "葫芦岛",
    "code": "HLD"
  },
  "铜川": {
    "name": "铜川",
    "code": "TBY"
  },
  "宝鸡": {
    "name": "宝鸡",
    "code": "BJY"
  },
  "咸阳": {
    "name": "咸阳",
    "code": "XYY"
  },
  "渭南": {
    "name": "渭南",
    "code": "WNY"
  },
  "商洛": {
    "name": "商洛",
    "code": "OLY"
  },
  "海东": {
    "name": "海东",
    "code": "LVO"
  },
  "海北": {
    "name": "海北",
    "code": "HEB"
  },
  "鹤岗": {
    "name": "鹤岗",
    "code": "HGB"
  },
  "双鸭山": {
    "name": "双鸭山",
    "code": "SSB"
  },
  "七台河": {
    "name": "七台河",
    "code": "QTB"
  },
  "绥化": {
    "name": "绥化",
    "code": "SHB"
  }
});
function buildTrainSearch(from, to, date, mode) {
  const a = TRAIN_STATIONS[from], b = TRAIN_STATIONS[to];
  const home = "https://www.12306.cn/index/";
  if (!a || !b || a.code === b.code || !/^\d{4}-\d{2}-\d{2}$/.test(date || "")) {
    const reason = !a || !b ? "missing-station" : a.code === b.code ? "same-station" : "invalid-date";
    return { href: home, direct: false, from: a || null, to: b || null, reason };
  }
  const q = encodeURIComponent;
  const path = mode === "transfer" ? "lcQuery/init?linktypeid=lx" : "leftTicket/init?linktypeid=dc";
  return { href: "https://kyfw.12306.cn/otn/" + path + "&fs=" + q(a.name) + "," + a.code + "&ts=" + q(b.name) + "," + b.code + "&date=" + date + "&flag=N,N,Y", direct: true, from: a, to: b };
}
function buildTrainDirectSearch(from, to, date) { return buildTrainSearch(from, to, date, "direct"); }
function buildTrainTransferSearch(from, to, date) { return buildTrainSearch(from, to, date, "transfer"); }
