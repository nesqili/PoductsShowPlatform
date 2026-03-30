export interface SocChip {
  id: string
  company: string
  chipName: string
  process: string
  package: string
  price: string
  temperature: string
  machineType: string
  powerConsumption: string
  cpu: string
  gpu: string
  dsp: string
  npu: string
  onChipDdr: string
  externalDdr: string
  externalEmmc: string
  externalNand: string
  externalSpiFlash: string
  isp: string
  encoder: string
  decoder: string
  videoInput: string
  videoOutput: string
  audioAdc: string
  audioDac: string
  audioDmic: string
  uart: string
  pwm: string
  i2c: string
  spi: string
  gpio: string
  adc: string
  usb: string
  i2s: string
  pcie: string
}

export const socFields: { key: keyof SocChip; label: string; group: string }[] = [
  { key: "company", label: "厂商", group: "基本信息" },
  { key: "chipName", label: "芯片型号", group: "基本信息" },
  { key: "process", label: "制程", group: "基本信息" },
  { key: "package", label: "封装", group: "基本信息" },
  { key: "price", label: "价格", group: "基本信息" },
  { key: "temperature", label: "工作温度", group: "基本信息" },
  { key: "machineType", label: "适用机型", group: "基本信息" },
  { key: "powerConsumption", label: "功耗", group: "基本信息" },
  { key: "cpu", label: "CPU", group: "处理器" },
  { key: "gpu", label: "GPU", group: "处理器" },
  { key: "dsp", label: "DSP/MCU", group: "处理器" },
  { key: "npu", label: "NPU", group: "处理器" },
  { key: "onChipDdr", label: "片内DDR", group: "存储" },
  { key: "externalDdr", label: "外部DDR", group: "存储" },
  { key: "externalEmmc", label: "eMMC", group: "存储" },
  { key: "externalNand", label: "Nand Flash", group: "存储" },
  { key: "externalSpiFlash", label: "SPI Flash", group: "存储" },
  { key: "isp", label: "ISP", group: "视频" },
  { key: "encoder", label: "编码", group: "视频" },
  { key: "decoder", label: "解码", group: "视频" },
  { key: "videoInput", label: "视频输入", group: "视频" },
  { key: "videoOutput", label: "视频输出", group: "视频" },
  { key: "audioAdc", label: "Audio ADC", group: "音频" },
  { key: "audioDac", label: "Audio DAC", group: "音频" },
  { key: "audioDmic", label: "DMIC", group: "音频" },
  { key: "uart", label: "UART", group: "接口" },
  { key: "pwm", label: "PWM", group: "接口" },
  { key: "i2c", label: "I2C", group: "接口" },
  { key: "spi", label: "SPI", group: "接口" },
  { key: "gpio", label: "GPIO", group: "接口" },
  { key: "adc", label: "ADC", group: "接口" },
  { key: "usb", label: "USB", group: "接口" },
  { key: "i2s", label: "I2S/PDM", group: "接口" },
  { key: "pcie", label: "PCIe", group: "接口" },
]

export const defaultSocChips: SocChip[] = [
  {
    id: "1", company: "全志", chipName: "MR813", process: "22nm", package: "LFBGA346", price: "", temperature: "-20~85",
    machineType: "LDS+CV+线激光", powerConsumption: "",
    cpu: "4*A53@1.5GHz", gpu: "IMG GE8300", dsp: "——", npu: "——",
    onChipDdr: "——", externalDdr: "DDR3/DDR4/LPDDR3/LPDDR4 4GB", externalEmmc: "eMMC 5.1",
    externalNand: "8-bit MLC/SLC/EF Nand Flash", externalSpiFlash: "Nand Flash",
    isp: "Y G2D", encoder: "H.264 BP/MP/HP 1080P@60fps", decoder: "8M@30fps/5M@25fps+2M@25fps",
    videoInput: "2*MIPI CSI (4lane and 2lane)", videoOutput: "1*DVS",
    audioAdc: "2", audioDac: "2", audioDmic: "8",
    uart: "6", pwm: "Y", i2c: "6", spi: "3", gpio: "Y", adc: "Y", usb: "", i2s: "", pcie: ""
  },
  {
    id: "2", company: "全志", chipName: "MR527", process: "", package: "", price: "", temperature: "",
    machineType: "", powerConsumption: "",
    cpu: "8*A55@1.8GHz", gpu: "Mali G57", dsp: "E906@200MHz", npu: "2T",
    onChipDdr: "", externalDdr: "", externalEmmc: "", externalNand: "", externalSpiFlash: "",
    isp: "", encoder: "", decoder: "", videoInput: "", videoOutput: "",
    audioAdc: "", audioDac: "", audioDmic: "",
    uart: "10", pwm: "30", i2c: "9", spi: "4", gpio: "203", adc: "GPADC:24, LRADC:2", usb: "", i2s: "", pcie: "PCIe 2.1/USB 3.1"
  },
  {
    id: "3", company: "全志", chipName: "MR536", process: "", package: "", price: "", temperature: "",
    machineType: "", powerConsumption: "",
    cpu: "4*A55@1.8GHz", gpu: "——", dsp: "E907@600MHz", npu: "3T",
    onChipDdr: "", externalDdr: "", externalEmmc: "", externalNand: "", externalSpiFlash: "",
    isp: "", encoder: "", decoder: "", videoInput: "", videoOutput: "",
    audioAdc: "", audioDac: "", audioDmic: "",
    uart: "17", pwm: "34", i2c: "9", spi: "6", gpio: "215", adc: "GPADC:31, TPADC:4, LRADC:1", usb: "", i2s: "8-ch DMIC, I2S*3", pcie: "PCIe 2.1/USB 3.1"
  },
  {
    id: "4", company: "全志", chipName: "MR153", process: "", package: "", price: "", temperature: "",
    machineType: "", powerConsumption: "",
    cpu: "4*A7@1.8GHz", gpu: "2D", dsp: "E907@600MHz", npu: "——",
    onChipDdr: "", externalDdr: "", externalEmmc: "", externalNand: "", externalSpiFlash: "",
    isp: "", encoder: "", decoder: "", videoInput: "", videoOutput: "",
    audioAdc: "", audioDac: "", audioDmic: "",
    uart: "10", pwm: "30", i2c: "3", spi: "——", gpio: "141", adc: "GPADC:24, TPADC:4", usb: "", i2s: "8-ch DMIC, I2S*3", pcie: "——"
  },
  {
    id: "5", company: "全志", chipName: "V853", process: "22nm", package: "LFBGA318-12x12mm", price: "", temperature: "",
    machineType: "", powerConsumption: "",
    cpu: "A7@1.0GHz", gpu: "——", dsp: "——", npu: "——",
    onChipDdr: "——", externalDdr: "16bit DDR3/3L, up to 2Gbit", externalEmmc: "1x8bit eMMC5.0",
    externalNand: "", externalSpiFlash: "1xQSPI NOR/NAND",
    isp: "5M (3072x1772)@25fps", encoder: "4K@15fps/5M@25fps/1080P@60fps", decoder: "5M@25fps/1080P@60fps",
    videoInput: "1x16-bit BT601/BT656/BT1120 1x4-Lane or 2x2-Lane MIPI-CSI-2", videoOutput: "1xMIPI-DSI 1xParallel RGB 1080p@60fps",
    audioAdc: "2-Channel Mic/Line In", audioDac: "1-Channel Line Out", audioDmic: "1",
    uart: "", pwm: "", i2c: "", spi: "", gpio: "", adc: "", usb: "", i2s: "", pcie: ""
  },
  {
    id: "6", company: "瑞芯微", chipName: "RK3566", process: "", package: "", price: "45", temperature: "",
    machineType: "", powerConsumption: "",
    cpu: "4*A55@1.8G", gpu: "G57MP2", dsp: "——", npu: "0.2T",
    onChipDdr: "——", externalDdr: "", externalEmmc: "", externalNand: "", externalSpiFlash: "",
    isp: "8M ISP", encoder: "——", decoder: "", videoInput: "6*mipi", videoOutput: "",
    audioAdc: "", audioDac: "", audioDmic: "",
    uart: "8", pwm: "8", i2c: "8", spi: "4", gpio: "128", adc: "2x 12-bit SAR ADC", usb: "", i2s: "", pcie: ""
  },
  {
    id: "7", company: "瑞芯微", chipName: "RK3562", process: "", package: "", price: "", temperature: "",
    machineType: "", powerConsumption: "",
    cpu: "4*Cortex-A53", gpu: "Mali-G52 2EE", dsp: "Cortex-M0", npu: "0.5 TOPS",
    onChipDdr: "", externalDdr: "", externalEmmc: "", externalNand: "", externalSpiFlash: "",
    isp: "", encoder: "", decoder: "", videoInput: "", videoOutput: "",
    audioAdc: "", audioDac: "", audioDmic: "",
    uart: "8", pwm: "8", i2c: "8", spi: "4", gpio: "128", adc: "2x 12-bit SAR ADC", usb: "", i2s: "", pcie: "PCIe 2.0 x1"
  },
  {
    id: "8", company: "瑞芯微", chipName: "RV1126", process: "14nm", package: "FCCSP409-14x14mm", price: "￥40-50", temperature: "-20℃~85℃",
    machineType: "", powerConsumption: "",
    cpu: "4*A7@1.2GHz", gpu: "——", dsp: "32bit RISC-V@200MHz", npu: "2.0Tops",
    onChipDdr: "——", externalDdr: "32bit DDR3/3L/4/LPDDR3/4 up to 4Gbit", externalEmmc: "1x8bit eMMC4.51",
    externalNand: "1x8bit Nand Flash", externalSpiFlash: "1xQSPI NOR/NAND",
    isp: "14M (4416x3312)", encoder: "4K (4096x2304)@30fps", decoder: "4K (4096x2304)@30fps",
    videoInput: "1x16-bit DVP, BT601/BT656/BT1120 2x4-Lane MIPI-CSI/LVDS/SubL", videoOutput: "1x4-Lane MIPI-DSI 1080p@60fps 1x24-bit Parallel RGB 1080p",
    audioAdc: "——", audioDac: "——", audioDmic: "——",
    uart: "", pwm: "", i2c: "", spi: "", gpio: "", adc: "", usb: "", i2s: "", pcie: ""
  },
  {
    id: "9", company: "瑞芯微", chipName: "RV1126B", process: "", package: "", price: "", temperature: "",
    machineType: "", powerConsumption: "",
    cpu: "4*Cortex-A53", gpu: "2D-RGA", dsp: "2", npu: "3 TOPS",
    onChipDdr: "", externalDdr: "", externalEmmc: "", externalNand: "", externalSpiFlash: "",
    isp: "", encoder: "", decoder: "", videoInput: "", videoOutput: "",
    audioAdc: "", audioDac: "", audioDmic: "",
    uart: "8", pwm: "28", i2c: "6", spi: "2", gpio: "", adc: "SAR-ADC*24 13bit, TS-ADC*2", usb: "2", i2s: "", pcie: ""
  },
  {
    id: "10", company: "地平线", chipName: "X3M", process: "16nm", package: "FCBGA483", price: "10", temperature: "-25~85℃",
    machineType: "科沃斯X1", powerConsumption: "2.5W/核心板5.5W",
    cpu: "4*A53@1.2GHz", gpu: "——", dsp: "R5", npu: "5Tops",
    onChipDdr: "支持x32 DDR4/LPDDR4/LPDDR4X", externalDdr: "", externalEmmc: "8bit eMMC5.0", externalNand: "", externalSpiFlash: "",
    isp: "8M@60fps", encoder: "3840x2160p@60fps编码/解码+1280x720p@30fps", decoder: "",
    videoInput: "3 MIPI CSI Rx端口", videoOutput: "BT1120/BT656 MIPI CSI TX MIPI DSI TX",
    audioAdc: "", audioDac: "", audioDmic: "",
    uart: "", pwm: "", i2c: "", spi: "", gpio: "", adc: "", usb: "", i2s: "", pcie: ""
  },
  {
    id: "11", company: "一微", chipName: "AM580", process: "", package: "", price: "", temperature: "",
    machineType: "陀螺仪/激光", powerConsumption: "",
    cpu: "32bit RISC CPU", gpu: "——", dsp: "DSP", npu: "——",
    onChipDdr: "128MB DDR", externalDdr: "", externalEmmc: "", externalNand: "", externalSpiFlash: "",
    isp: "", encoder: "", decoder: "", videoInput: "", videoOutput: "",
    audioAdc: "", audioDac: "", audioDmic: "",
    uart: "", pwm: "", i2c: "", spi: "", gpio: "", adc: "", usb: "", i2s: "", pcie: ""
  },
  {
    id: "12", company: "展锐", chipName: "T710", process: "12nm", package: "", price: "", temperature: "",
    machineType: "", powerConsumption: "",
    cpu: "2*A75@1.8GHz+6*A55", gpu: "Imagination 9446@800Mhz", dsp: "", npu: "3.2Tops",
    onChipDdr: "", externalDdr: "LPDDR4/4x/4y@1866MHz", externalEmmc: "", externalNand: "", externalSpiFlash: "",
    isp: "24M@30fps", encoder: "4K@30fps", decoder: "4K@30fps",
    videoInput: "", videoOutput: "",
    audioAdc: "", audioDac: "", audioDmic: "",
    uart: "", pwm: "", i2c: "", spi: "", gpio: "", adc: "", usb: "", i2s: "", pcie: ""
  },
]
