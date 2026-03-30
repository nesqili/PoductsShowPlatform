export interface InterfaceRequirement {
  id: string
  category: string
  function: string
  index: string
  device: string
  description: string
  interfaceType: string
  priority: string
  notes: string
}

export const defaultInterfaces: InterfaceRequirement[] = [
  { id: "i1", category: "外围接口-I2C", function: "6*I2C Master", index: "1", device: "I2C IMU", description: "惯性导航 (陀螺仪 + 加速度计)", interfaceType: "CPU", priority: "必要", notes: "核心导航传感器，需高稳定性" },
  { id: "i2", category: "外围接口-I2C", function: "6*I2C Master", index: "2", device: "2*RGB Sensor", description: "摄像头 Sensor 寄存器配置", interfaceType: "CPU", priority: "必要", notes: "摄像头数据走 MIPI，I2C 仅做控制" },
  { id: "i3", category: "外围接口-I2C", function: "6*I2C Master", index: "3", device: "线激光/TOF*3", description: "距离传感器配置与数据读取", interfaceType: "CPU", priority: "必要", notes: "需支持 Fast Mode (400kHz) 或更高" },
  { id: "i4", category: "外围接口-I2C", function: "6*I2C Master", index: "4", device: "预留", description: "电量计/环境光/NFC 等扩展", interfaceType: "", priority: "必要", notes: "预留一个用于未来扩展" },
  { id: "i5", category: "音频-I2S", function: "I2S*2", index: "1", device: "MiC输入", description: "语音交互输入 (唤醒/指令)", interfaceType: "CPU", priority: "可选项", notes: "支持 2~4 路 MIC 输入" },
  { id: "i6", category: "音频-I2S", function: "I2S*2", index: "2", device: "Speaker输出", description: "语音交互输出", interfaceType: "CPU", priority: "必要", notes: "" },
  { id: "i7", category: "音频-I2S", function: "PDM*3", index: "1", device: "数字麦克风阵列", description: "主流扫地机接6路数字麦", interfaceType: "CPU", priority: "必要", notes: "支持 I2S/PDM 输出，顺造确认6路足够" },
  { id: "i8", category: "外围接口-SPI", function: "4*SPI Master", index: "1", device: "SPI NAND Flash", description: "存储系统/地图/日志 (若不用 eMMC)", interfaceType: "CPU", priority: "必要", notes: "存储类需 High Speed 模式" },
  { id: "i9", category: "外围接口-SPI", function: "4*SPI Master", index: "2", device: "SPI IMU", description: "高性能 IMU (常用 SPI 以提高采样率)", interfaceType: "CPU", priority: "必要", notes: "比 I2C 版本 IMU 采样率更高" },
  { id: "i10", category: "外围接口-SPI", function: "4*SPI Master", index: "3", device: "LCD/OLED 显示屏", description: "若机身带屏，需高速 SPI 驱动", interfaceType: "CPU", priority: "可选", notes: "屏幕刷新率要求高时需多线 SPI" },
  { id: "i11", category: "外围接口-SPI", function: "4*SPI Master", index: "4", device: "Wi-Fi/BT 模组", description: "部分模组采用 SPI 接口而非 SDIO", interfaceType: "CPU/MCU", priority: "可选", notes: "若用 SDIO 则此路可省" },
  { id: "i12", category: "外围接口-USB", function: "1*USB 2.0", index: "1", device: "USB Type-C", description: "研发过程中的烧录，开发人员的体验问题", interfaceType: "CPU", priority: "必要", notes: "通常作为 Device 模式；消费端产品通常隐藏此接口" },
  { id: "i13", category: "外围接口-SDIO", function: "1*SDIO", index: "1", device: "WIFI/BT 模组", description: "Wi-Fi + BT 二合一无线通信模组", interfaceType: "CPU/MCU", priority: "必要", notes: "4-bit SDIO 模式；主流高速通信方案" },
  { id: "i14", category: "外围接口-UART", function: "8*UART", index: "1", device: "LDS 激光雷达", description: "LDS 激光雷达数据通信 (高速通信，通常需 2Mbps+)", interfaceType: "CPU", priority: "必要", notes: "LDS 对波特率要求高" },
  { id: "i15", category: "外围接口-UART", function: "8*UART", index: "2", device: "MCU 协处理器", description: "与电机控制板心跳包通信", interfaceType: "CPU", priority: "可选", notes: "对于单板设计可节省" },
  { id: "i16", category: "外围接口-UART", function: "8*UART", index: "3", device: "前置线激光/结构光 * 3", description: "主要用于避障 (结构光深度数据)", interfaceType: "CPU", priority: "必要", notes: "最多 3 路，科沃斯等品牌采用" },
  { id: "i17", category: "外围接口-UART", function: "8*UART", index: "4", device: "沿墙传感器", description: "红外/超声波数据回传 (沿墙清扫导航)", interfaceType: "CPU", priority: "必要", notes: "低延迟要求" },
  { id: "i18", category: "外围接口-UART", function: "8*UART", index: "5", device: "超声波收发模块", description: "超声波传感器配置与数据读取", interfaceType: "MCU/CPU", priority: "必要", notes: "部分独立模块需串口配置" },
  { id: "i19", category: "外围接口-UART", function: "8*UART", index: "6", device: "AI 摄像头模组", description: "部分视觉方案(RGBD)用 UART 做控制链路", interfaceType: "CPU", priority: "必要", notes: "数据走 MIPI，控制走 UART" },
  { id: "i20", category: "外围接口-UART", function: "8*UART", index: "7", device: "语音模组", description: "离线语音指令交互", interfaceType: "CPU", priority: "可选", notes: "与语音 ASR 模组通信" },
  { id: "i21", category: "外围接口-UART", function: "8*UART", index: "8", device: "Debug/Console", description: "生产烧录 + 开发调试", interfaceType: "CPU", priority: "必要", notes: "Debug 口通常复用，需支持 UART 下载" },
  { id: "i22", category: "外围接口-ADC", function: "12*ADC 12bit", index: "1", device: "电池总电压", description: "过充/过放保护", interfaceType: "MCU", priority: "必要", notes: "电源管理类高优先级，实时性要求高" },
  { id: "i23", category: "外围接口-ADC", function: "12*ADC 12bit", index: "2", device: "充电电流", description: "CC/CV 充电控制", interfaceType: "MCU", priority: "必要", notes: "电流采样需快速响应以防短路" },
  { id: "i24", category: "外围接口-ADC", function: "12*ADC 12bit", index: "3", device: "工作电流", description: "主驱或主驱+风机", interfaceType: "MCU", priority: "可选", notes: "用于判断电机是否堵转" },
  { id: "i25", category: "外围接口-ADC", function: "12*ADC 12bit", index: "4", device: "电池温度", description: "NTC 热敏电阻读取", interfaceType: "MCU", priority: "必要", notes: "温度保护，防止过热" },
  { id: "i26", category: "外围接口-ADC", function: "12*ADC 12bit", index: "5", device: "充电桩接触片电压", description: "判断是否回充到位", interfaceType: "MCU", priority: "必要", notes: "回充导航关键信号" },
  { id: "i27", category: "外围接口-ADC", function: "12*ADC 12bit", index: "6", device: "悬崖传感器 * 4", description: "模拟量判断地面反光强度", interfaceType: "MCU", priority: "必要", notes: "防跌落检测，实时性要求高" },
  { id: "i28", category: "外围接口-ADC", function: "12*ADC 12bit", index: "7", device: "尘盒满溢检测", description: "气压/光电模拟量", interfaceType: "MCU", priority: "必要", notes: "提醒用户清理尘盒" },
  { id: "i29", category: "外围接口-ADC", function: "12*ADC 12bit", index: "8", device: "水箱水位检测", description: "电阻式/电容式水位传感器", interfaceType: "MCU", priority: "必要", notes: "缺水提醒/保护水泵" },
  { id: "i30", category: "外围接口-ADC", function: "12*ADC 12bit", index: "9", device: "拖布压力*2", description: "压力传感器，调整拖布下压力", interfaceType: "CPU", priority: "必要", notes: "" },
]
