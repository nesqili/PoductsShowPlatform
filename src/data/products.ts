export interface ProductColumn {
  id: string
  label: string
  width?: number
}

export const defaultProductColumns: ProductColumn[] = [
  { id: "company", label: "公司", width: 80 },
  { id: "model", label: "型号", width: 120 },
  { id: "price", label: "到手价", width: 90 },
  { id: "soc", label: "主控", width: 90 },
  { id: "slam", label: "SLAM/导航", width: 130 },
  { id: "rgb", label: "RGB", width: 60 },
  { id: "obstacle", label: "避障方案", width: 130 },
  { id: "suction", label: "吸力", width: 80 },
  { id: "battery", label: "电池容量", width: 90 },
  { id: "height", label: "机身高度", width: 80 },
  { id: "noise", label: "噪音", width: 70 },
  { id: "cleanMode", label: "清扫模式", width: 100 },
  { id: "mopFunction", label: "拖地功能", width: 120 },
]

export interface ProductRow {
  id: string
  [key: string]: string
}

export const defaultProducts: ProductRow[] = [
  { id: "1", company: "石头", model: "G30", price: "5499", soc: "T527", slam: "LDS导航", rgb: "√", obstacle: "双目+面TOF", suction: "35000pa", battery: "", height: "7.98", noise: "52", cleanMode: "扫拖一体", mopFunction: "热水" },
  { id: "2", company: "石头", model: "P20 Ultra", price: "3899", soc: "", slam: "LDS导航", rgb: "√", obstacle: "RGB+结构光+沿墙结构光", suction: "25000pa", battery: "", height: "7.98", noise: "52", cleanMode: "扫拖一体", mopFunction: "热水" },
  { id: "3", company: "石头", model: "G10S Pro", price: "5799", soc: "MR813", slam: "LDS导航 + 结构光避障", rgb: "√", obstacle: "结构光", suction: "5100pa", battery: "5200mAh", height: "9.65", noise: "67", cleanMode: "扫拖一体", mopFunction: "声波擦地 3000次/分钟" },
  { id: "4", company: "石头", model: "T7S plus", price: "4499", soc: "MR813", slam: "LDS导航 + AI结构光避障", rgb: "", obstacle: "AI结构光", suction: "2500pa", battery: "5200mAh", height: "9.5", noise: "67", cleanMode: "扫拖一体", mopFunction: "" },
  { id: "5", company: "石头", model: "T7 Pro", price: "2999", soc: "MR813", slam: "LDS导航 + AI双目避障", rgb: "", obstacle: "AI双目避障", suction: "2500AW", battery: "5200mAh", height: "9.65", noise: "67", cleanMode: "", mopFunction: "" },
  { id: "6", company: "科沃斯", model: "X1 OMNI", price: "5999", soc: "X3M", slam: "dTOF激光导航+AI结构光避障", rgb: "√", obstacle: "AI+双线结构光+碰撞", suction: "5000Pa", battery: "5200mAh", height: "10.4cm", noise: "64-75dB", cleanMode: "双边刷/滚刷/双盘抹布", mopFunction: "180转/分高速对旋拖地" },
  { id: "7", company: "科沃斯", model: "T9 AIVI", price: "3699", soc: "X3M", slam: "dToF激光导航+AIVI 2.0", rgb: "√", obstacle: "RGB+碰撞", suction: "", battery: "", height: "", noise: "", cleanMode: "", mopFunction: "" },
  { id: "8", company: "科沃斯", model: "T8 AIVI", price: "2999", soc: "RK3566", slam: "dToF激光+单目AIVI避障", rgb: "√", obstacle: "单目AIVI", suction: "", battery: "", height: "", noise: "", cleanMode: "", mopFunction: "" },
  { id: "9", company: "科沃斯", model: "N9+", price: "3599", soc: "", slam: "视觉导航 smart eye 4.0", rgb: "", obstacle: "", suction: "", battery: "", height: "", noise: "", cleanMode: "扫拖一体+洗拖把", mopFunction: "" },
  { id: "10", company: "科沃斯", model: "N8pro", price: "1899", soc: "", slam: "DtoF 激光导航", rgb: "", obstacle: "", suction: "", battery: "", height: "", noise: "", cleanMode: "扫拖一体+洗拖把", mopFunction: "除菌/免洗湿拖布" },
  { id: "11", company: "云鲸", model: "J6", price: "3399", soc: "", slam: "dToF导航", rgb: "√", obstacle: "单目避障+线结构光", suction: "", battery: "", height: "", noise: "", cleanMode: "", mopFunction: "" },
  { id: "12", company: "云鲸", model: "J5", price: "1999", soc: "", slam: "LDS激光导航", rgb: "", obstacle: "", suction: "", battery: "", height: "", noise: "", cleanMode: "", mopFunction: "" },
  { id: "13", company: "追觅", model: "X20", price: "3299", soc: "MR813", slam: "LDS + RGB", rgb: "RGB", obstacle: "LDS&视觉", suction: "", battery: "", height: "9.7cm", noise: "", cleanMode: "", mopFunction: "" },
  { id: "14", company: "追觅", model: "X10", price: "4399", soc: "X3M", slam: "激光导航+双线激光", rgb: "RGB", obstacle: "AI+双线结构光", suction: "5300pa", battery: "6400mAh", height: "10.05", noise: "28-72", cleanMode: "扫拖+自动洗拖布+烘干+除菌", mopFunction: "自动洗/烘拖布" },
  { id: "15", company: "追觅", model: "S10", price: "4999", soc: "X3M", slam: "激光导航+iToF避障", rgb: "", obstacle: "iToF避障", suction: "", battery: "", height: "", noise: "", cleanMode: "扫拖+自动洗拖布+烘干", mopFunction: "自动洗拖布" },
  { id: "16", company: "追觅", model: "L10 Pro", price: "3199", soc: "MR813", slam: "激光导航+线结构光避障", rgb: "", obstacle: "线结构光", suction: "", battery: "", height: "", noise: "", cleanMode: "", mopFunction: "" },
  { id: "17", company: "大疆", model: "RemoP", price: "4895", soc: "", slam: "VSLAM+ToF避障", rgb: "", obstacle: "双目鱼眼+广视角固态雷达", suction: "", battery: "", height: "8.4", noise: "", cleanMode: "扫拖一体", mopFunction: "" },
  { id: "18", company: "小米", model: "米家扫拖机器人2 Pro", price: "2919", soc: "", slam: "激光导航+3DToF避障", rgb: "", obstacle: "3DToF", suction: "3300pa", battery: "5200mAh", height: "8.5cm", noise: "", cleanMode: "扫拖一体", mopFunction: "" },
  { id: "19", company: "安克", model: "Eufy X9 Pro", price: "2399", soc: "", slam: "dToF导航 RGB+dToF", rgb: "", obstacle: "RGB+dToF", suction: "", battery: "", height: "", noise: "59dB", cleanMode: "扫拖一体", mopFunction: "" },
  { id: "20", company: "iRobot", model: "Roomba i7", price: "3299", soc: "", slam: "vslam + iAdapt 3.0", rgb: "", obstacle: "", suction: "", battery: "6200mAh", height: "", noise: "", cleanMode: "扫/吸地", mopFunction: "" },
  { id: "21", company: "领贝", model: "M20/Pro", price: "2599/2999", soc: "MR813", slam: "dToF雷达导航", rgb: "NO", obstacle: "水平线激光避障", suction: "5000pa", battery: "", height: "8.6", noise: "", cleanMode: "扫拖一体", mopFunction: "增压，自动洗拖布" },
  { id: "22", company: "华为", model: "360扫地机器人X90", price: "1999", soc: "", slam: "激光导航", rgb: "", obstacle: "", suction: "", battery: "", height: "", noise: "", cleanMode: "扫拖一体", mopFunction: "" },
]
