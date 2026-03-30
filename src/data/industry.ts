export interface CompanyField {
  id: string
  label: string
}

export const defaultCompanyFields: CompanyField[] = [
  { id: "type", label: "类型" },
  { id: "name", label: "企业名称" },
  { id: "fullName", label: "公司全称" },
  { id: "coreBusiness", label: "核心业务" },
  { id: "website", label: "官网" },
  { id: "region", label: "地区" },
  { id: "investmentRound", label: "最近投资轮次" },
  { id: "investmentTime", label: "投资时间" },
  { id: "investmentAmount", label: "投资金额" },
  { id: "investors", label: "投资方" },
  { id: "registeredCapital", label: "注册资金" },
  { id: "isHighTech", label: "高新企业" },
  { id: "employees", label: "参保人数" },
  { id: "patents", label: "专利数" },
  { id: "phone", label: "联系电话" },
  { id: "rbIndex", label: "万榜RB指数" },
  { id: "description", label: "详细描述" },
]

export interface Company {
  id: string
  [key: string]: string
}

export const companyTypes = ["品牌商", "ODM", "方案商", "芯片商", "传感器/模组", "其他"]

export const defaultIndustryData: Company[] = [
  { id: "1", type: "品牌商", name: "科沃斯", coreBusiness: "清洁机器人制造商", website: "", region: "江苏省-苏州市", investmentRound: "IPO", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "57254万人民币", isHighTech: "是", fullName: "科沃斯机器人股份有限公司", employees: "2430", patents: "1410", phone: "", rbIndex: "920.9", description: "科沃斯机器人成立于1998年，是全球领先的家用服务机器人品牌" },
  { id: "2", type: "品牌商", name: "石头科技", coreBusiness: "家用智能清洁机器人及清洁电器研发生产商", website: "", region: "北京市", investmentRound: "IPO", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "1000万人民币", isHighTech: "是", fullName: "北京石头世纪科技有限公司", employees: "262", patents: "460", phone: "", rbIndex: "816.1", description: "石头科技成立于2014年，专注于智能清洁领域" },
  { id: "3", type: "品牌商", name: "追觅", coreBusiness: "智能家电行业新锐品牌，以智能清洁为核心", website: "", region: "", investmentRound: "", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "", isHighTech: "", fullName: "追觅科技", employees: "", patents: "", phone: "", rbIndex: "", description: "追觅科技聚焦智能家电行业，以智能清洁为核心业务，拥有无线吸尘器、扫地机器人、洗地机、高速吹风机四大产品线" },
  { id: "4", type: "品牌商", name: "云鲸智能", coreBusiness: "家庭服务机器人研发商", website: "", region: "广东省-东莞市", investmentRound: "C轮", investmentTime: "2020.6.22", investmentAmount: "亿元级人民币", investors: "红杉资本中国,源码资本,高瓴创投,字节跳动战略投资部", registeredCapital: "230万人民币", isHighTech: "否", fullName: "云鲸智能科技（东莞）有限公司", employees: "135", patents: "85", phone: "18621666904", rbIndex: "734.1", description: "" },
  { id: "5", type: "品牌商", name: "iRobot", coreBusiness: "全球顶尖的消费类机器人公司", website: "", region: "", investmentRound: "", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "", isHighTech: "", fullName: "", employees: "", patents: "", phone: "", rbIndex: "", description: "iRobot在地图绘制和导航、人机交互以及物理解决方案等领域的技术开发上走在最前端" },
  { id: "6", type: "品牌商", name: "小米", coreBusiness: "智能家居生态链", website: "", region: "", investmentRound: "", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "", isHighTech: "", fullName: "", employees: "", patents: "", phone: "", rbIndex: "", description: "" },
  { id: "7", type: "品牌商", name: "大疆", coreBusiness: "无人机及智能硬件", website: "", region: "广东省-深圳市", investmentRound: "", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "", isHighTech: "是", fullName: "", employees: "", patents: "", phone: "", rbIndex: "", description: "大疆创新于2024年进入扫地机器人市场" },
  { id: "8", type: "品牌商", name: "美的", coreBusiness: "集消费电器、暖通空调、机器人与自动化系统的科技集团", website: "", region: "广东省-顺德", investmentRound: "", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "", isHighTech: "", fullName: "", employees: "", patents: "", phone: "", rbIndex: "", description: "" },
  { id: "9", type: "品牌商", name: "海尔", coreBusiness: "全球领先的美好生活解决方案服务商", website: "", region: "", investmentRound: "", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "", isHighTech: "", fullName: "", employees: "", patents: "", phone: "", rbIndex: "", description: "" },
  { id: "10", type: "品牌商", name: "飞利浦中国", coreBusiness: "日用与医疗设备生产商", website: "", region: "上海市", investmentRound: "-", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "5620万美元", isHighTech: "否", fullName: "飞利浦（中国）投资有限公司", employees: "1359", patents: "527", phone: "021-24115888", rbIndex: "698.3", description: "" },
  { id: "11", type: "品牌商", name: "由利", coreBusiness: "扫地机器人品牌商（日本品牌，已倒闭）", website: "https://www.uoni.com.cn/", region: "广东省-深圳市", investmentRound: "股权融资", investmentTime: "2021.4.20", investmentAmount: "数千万人民币", investors: "硅港资本", registeredCapital: "", isHighTech: "否", fullName: "由利（深圳）科技有限公司", employees: "0", patents: "12", phone: "", rbIndex: "366.7", description: "" },
  { id: "12", type: "品牌商", name: "Trifo", coreBusiness: "美国扫地机企业，成立于2016年，总部美国硅谷", website: "", region: "美国", investmentRound: "", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "", isHighTech: "", fullName: "", employees: "", patents: "", phone: "", rbIndex: "", description: "" },
  { id: "13", type: "品牌商", name: "ILIFE智意", coreBusiness: "扫地机器人研发商，从ODM起家", website: "", region: "广东省-深圳市", investmentRound: "-", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "2000万人民币", isHighTech: "否", fullName: "爱乐福（深圳）科技有限公司", employees: "49", patents: "0", phone: "", rbIndex: "266.5", description: "" },
  { id: "14", type: "品牌商", name: "岚豹", coreBusiness: "成立于2017年，优势技术是激光雷达相关", website: "https://www.lambot.ai/", region: "上海", investmentRound: "", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "", isHighTech: "", fullName: "", employees: "", patents: "", phone: "", rbIndex: "", description: "" },
  { id: "15", type: "品牌商", name: "安克", coreBusiness: "智能硬件品牌", website: "", region: "", investmentRound: "", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "", isHighTech: "", fullName: "", employees: "", patents: "", phone: "", rbIndex: "", description: "Eufy品牌下推出扫地机器人产品" },
  { id: "16", type: "ODM", name: "银星智能", coreBusiness: "家庭服务机器人整机方案设计服务、制造服务", website: "http://www.silverstar-robot.com/cn/", region: "广东省-深圳市", investmentRound: "B轮", investmentTime: "2020.12.15", investmentAmount: "近亿元人民币", investors: "美的资本,傲基科技,统达投资", registeredCapital: "6828万人民币", isHighTech: "是", fullName: "深圳市银星智能科技股份有限公司", employees: "594", patents: "757", phone: "0755-36615600", rbIndex: "833.6", description: "" },
  { id: "17", type: "ODM", name: "宝乐机器人", coreBusiness: "智能清洁服务机器人研发商", website: "", region: "广东省-广州市", investmentRound: "C轮", investmentTime: "2019.12.1", investmentAmount: "未披露", investors: "海月资本,萃英投资", registeredCapital: "2800万人民币", isHighTech: "是", fullName: "广东宝乐机器人股份有限公司", employees: "345", patents: "305", phone: "17620389875", rbIndex: "735.9", description: "" },
  { id: "18", type: "ODM", name: "智意科技", coreBusiness: "智能家电及智能家居产品提供商", website: "", region: "广东省-广州市", investmentRound: "-", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "12500万人民币", isHighTech: "是", fullName: "深圳市智意科技有限公司", employees: "766", patents: "97", phone: "0755-28951801", rbIndex: "660.5", description: "" },
  { id: "19", type: "方案商", name: "一微半导体", coreBusiness: "扫地机器人芯片方案商", website: "", region: "", investmentRound: "", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "", isHighTech: "", fullName: "", employees: "", patents: "", phone: "", rbIndex: "", description: "提供AM系列扫地机专用芯片" },
  { id: "20", type: "芯片商", name: "全志科技", coreBusiness: "智能应用处理器SoC芯片设计商", website: "", region: "", investmentRound: "IPO", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "", isHighTech: "是", fullName: "", employees: "", patents: "", phone: "", rbIndex: "", description: "提供MR系列扫地机SoC" },
  { id: "21", type: "芯片商", name: "瑞芯微", coreBusiness: "智能应用处理器芯片", website: "", region: "", investmentRound: "IPO", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "", isHighTech: "是", fullName: "", employees: "", patents: "", phone: "", rbIndex: "", description: "提供RK系列/RV系列芯片" },
  { id: "22", type: "芯片商", name: "地平线", coreBusiness: "AI芯片设计公司", website: "", region: "", investmentRound: "", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "", isHighTech: "", fullName: "", employees: "", patents: "", phone: "", rbIndex: "", description: "X3M等芯片用于扫地机AI视觉" },
  { id: "23", type: "芯片商", name: "酷芯微", coreBusiness: "AI视觉芯片", website: "", region: "", investmentRound: "", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "", isHighTech: "", fullName: "", employees: "", patents: "", phone: "", rbIndex: "", description: "AR9系列大算力AI芯片" },
  { id: "24", type: "芯片商", name: "展锐", coreBusiness: "通信芯片设计", website: "", region: "", investmentRound: "", investmentTime: "", investmentAmount: "", investors: "", registeredCapital: "", isHighTech: "", fullName: "", employees: "", patents: "", phone: "", rbIndex: "", description: "T710等芯片可用于扫地机" },
]
