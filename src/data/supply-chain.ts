export interface SupplyItem {
  id: string
  [key: string]: string
}

export interface SupplyCategory {
  id: string
  name: string
  columns: { id: string; label: string }[]
  items: SupplyItem[]
}

export const defaultSupplyChain: SupplyCategory[] = [
  {
    id: "lidar",
    name: "激光雷达",
    columns: [
      { id: "brand", label: "品牌" },
      { id: "model", label: "型号" },
      { id: "type", label: "类型" },
      { id: "range", label: "测距半径" },
      { id: "scanFreq", label: "扫描频率" },
      { id: "points", label: "点数" },
      { id: "price", label: "价位" },
      { id: "other", label: "其他" },
      { id: "website", label: "官网" },
    ],
    items: [
      { id: "l1", brand: "乐动", model: "STP-23", type: "单点测距DTOF", range: "0.02-8m", scanFreq: "", points: "", price: "", other: "采用DTOF测量技术，每秒4500次测距", website: "https://www.ldrobot.com/" },
      { id: "l2", brand: "乐动", model: "LD06", type: "DTOF激光雷达", range: "0.02-12m (精度45mm)", scanFreq: "5-13Hz", points: "4500hz", price: "890", other: "DTOF技术，每秒4500次测距", website: "" },
      { id: "l3", brand: "乐动", model: "LD08", type: "三角激光雷达", range: "0.16-8M", scanFreq: "2-10Hz", points: "", price: "500", other: "每秒2300次测距", website: "" },
      { id: "l4", brand: "乐动", model: "LD07", type: "固态线激光", range: "最小5mm", scanFreq: "28Hz", points: "", price: "", other: "90度FOV的激光测距，用于沿墙和微小障碍物避障", website: "" },
      { id: "l5", brand: "EAI (玩智商)", model: "YDLIDAR G4", type: "三角测距", range: "16M", scanFreq: "12Hz", points: "9000次/S", price: "1699", other: "41mm高", website: "http://www.ydlidar.cn/" },
      { id: "l6", brand: "EAI (玩智商)", model: "YDLIDAR X2", type: "", range: "8M", scanFreq: "7Hz", points: "", price: "379", other: "云鲸使用EAI雷达，量大价位100以下", website: "" },
      { id: "l7", brand: "Camsense 欢创科技", model: "Camsense X1", type: "", range: "0.08-8M", scanFreq: "", points: "2080Hz", price: "", other: "定位精度<2%，360扫地机器人使用过", website: "http://www.camsense.cn/" },
      { id: "l8", brand: "思岚科技", model: "RPlidar A3", type: "激光三角测距", range: "25M", scanFreq: "", points: "16000次/秒", price: "", other: "", website: "https://www.slamtec.com/" },
      { id: "l9", brand: "思岚科技", model: "RPlidar A2", type: "激光三角测距", range: "16M", scanFreq: "10hz", points: "8000次/秒", price: "", other: "", website: "" },
      { id: "l10", brand: "力策科技", model: "单线激光", type: "单线/固态", range: "", scanFreq: "", points: "", price: "", other: "偏向机器人场景", website: "http://www.litratech.com/" },
    ]
  },
  {
    id: "camera",
    name: "摄像头/RGBD",
    columns: [
      { id: "type", label: "类型" },
      { id: "company", label: "公司" },
      { id: "model", label: "型号" },
      { id: "sensorType", label: "传感类型" },
      { id: "resolution", label: "分辨率" },
      { id: "fps", label: "帧率" },
      { id: "fov", label: "FOV" },
      { id: "distance", label: "距离范围" },
      { id: "interface", label: "接口" },
      { id: "power", label: "功耗" },
      { id: "price", label: "价格" },
    ],
    items: [
      { id: "c1", type: "模组厂", company: "欧菲光", model: "长距离TOF模组", sensorType: "ToF", resolution: "640*320", fps: "30fps", fov: "120度", distance: "0.5-20米", interface: "USB2.0/3.0 千兆网口", power: "", price: "" },
      { id: "c2", type: "模组厂", company: "舜宇", model: "cleaner 01A", sensorType: "线性ToF", resolution: "", fps: "30fps", fov: "120度", distance: "0.2-4m@5FPS", interface: "", power: "典型功耗：2W", price: "" },
      { id: "c3", type: "模组厂", company: "舜宇", model: "Gemini02A", sensorType: "双目", resolution: "", fps: "30fps", fov: "", distance: "", interface: "", power: "", price: "" },
      { id: "c4", type: "", company: "奥比中光", model: "Femto W", sensorType: "iToF", resolution: "4K", fps: "", fov: "", distance: "0.2-5m", interface: "", power: "", price: "" },
      { id: "c5", type: "", company: "奥比中光", model: "Astra pro s", sensorType: "结构光", resolution: "", fps: "", fov: "", distance: "", interface: "", power: "", price: "850" },
      { id: "c6", type: "", company: "奥比中光", model: "DaBai", sensorType: "双目结构光", resolution: "", fps: "", fov: "", distance: "0.3-3m", interface: "", power: "", price: "1000" },
      { id: "c7", type: "", company: "奥比中光", model: "Astra X", sensorType: "结构光", resolution: "", fps: "", fov: "", distance: "", interface: "", power: "", price: "101" },
    ]
  },
  {
    id: "motor",
    name: "电机",
    columns: [
      { id: "brand", label: "品牌" },
      { id: "model", label: "型号" },
      { id: "usage", label: "用途" },
      { id: "speed", label: "转速" },
      { id: "type", label: "电机类型" },
      { id: "life", label: "寿命" },
      { id: "price", label: "均价" },
      { id: "note", label: "备注" },
    ],
    items: [
      { id: "m1", brand: "德昌电机", model: "PC510", usage: "边扫/吸风", speed: "5000rpm", type: "", life: "", price: "", note: "" },
      { id: "m2", brand: "德昌电机", model: "HC385", usage: "动轮/滚刷", speed: "5000rpm", type: "", life: "", price: "", note: "" },
      { id: "m3", brand: "通用", model: "520系列", usage: "动轮", speed: "6500rpm", type: "碳刷电机", life: "2-5年", price: "23", note: "常见型号" },
      { id: "m4", brand: "通用", model: "边扫马达", usage: "边扫", speed: "5400rpm", type: "边扫马达", life: "500h/3年", price: "", note: "" },
      { id: "m5", brand: "通用", model: "380/390", usage: "滚刷", speed: "9000rpm", type: "微电机", life: "", price: "", note: "" },
      { id: "m6", brand: "通用", model: "无刷电机", usage: "吸风", speed: "20000-30000rpm", type: "无刷电机", life: "", price: "", note: "大吸力要求" },
      { id: "m7", brand: "通用", model: "有刷/无刷", usage: "雷达", speed: "", type: "有刷/无刷直流电机", life: "", price: "", note: "" },
    ]
  },
  {
    id: "ultrasonic",
    name: "超声波",
    columns: [
      { id: "brand", label: "品牌" },
      { id: "model", label: "型号" },
      { id: "function", label: "功能" },
      { id: "price", label: "价格" },
      { id: "website", label: "链接" },
    ],
    items: [
      { id: "u1", brand: "乐动", model: "", function: "识别地毯/地面", price: "5", website: "https://www.ldrobot.com/product/109" },
    ]
  },
  {
    id: "tof",
    name: "ToF",
    columns: [
      { id: "component", label: "组成部分" },
      { id: "company", label: "公司" },
      { id: "model", label: "型号" },
      { id: "spec", label: "规格" },
      { id: "note", label: "备注" },
    ],
    items: [
      { id: "t1", component: "激光接收芯片", company: "索尼", model: "", spec: "", note: "" },
      { id: "t2", component: "激光接收芯片", company: "PMD", model: "", spec: "", note: "" },
      { id: "t3", component: "激光接收芯片", company: "新唐", model: "", spec: "", note: "" },
      { id: "t4", component: "激光接收芯片", company: "炬佑", model: "", spec: "", note: "" },
      { id: "t5", component: "AD芯片", company: "ADI", model: "", spec: "", note: "https://www.analog.com/cn/applications/technology/3d-time-of-flight.html" },
    ]
  },
  {
    id: "other",
    name: "其他",
    columns: [
      { id: "name", label: "名称" },
      { id: "description", label: "说明" },
      { id: "product", label: "产品" },
      { id: "website", label: "官网" },
    ],
    items: [
      { id: "o1", name: "银牛微电子", description: "做3D芯片，集成片上SLAM，3D视觉，也做模组方案。芯片配置A5@1.2G，CEVA XM4 DSP", product: "", website: "https://www.inuitive-tech.com/" },
      { id: "o2", name: "INDEMIND盈迪曼德", description: "机器人AI技术供应商，提供通用、可靠、低成本的机器人AI技术", product: "", website: "http://www.indemind.cn/" },
      { id: "o3", name: "锐思智芯ALPIX", description: "事件相机传感器，核心技术是事件相机和普通RGB的融合技术", product: "", website: "https://www.alpsentek.com/" },
    ]
  },
]
