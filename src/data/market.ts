// Market data extracted from 扫地机梳理.docx

export interface MarketYearRow {
  year: string
  chinaVolume: number
  globalVolume: number
  chinaRevenue: number
  globalRevenue: number
}

export interface BrandShareRow {
  name: string
  share: number
  volume: number
  color: string
}

export interface PriceDistRow {
  segment: string
  label: string
  pct: number
  trend: string
  color: string
}

export interface RegionDistRow {
  region: string
  share: number
  growth: string
  color: string
}

export interface TechSolutionRow {
  name: string
  share: number
  color: string
}

export interface MarketData {
  yearlyData: MarketYearRow[]
  globalBrandShare: BrandShareRow[]
  chinaBrandShare: BrandShareRow[]
  priceDistribution: PriceDistRow[]
  regionDistribution: RegionDistRow[]
  techSolutionShare: TechSolutionRow[]
}

export const defaultMarketData: MarketData = {
  yearlyData: [
    { year: "2020", chinaVolume: 654, globalVolume: 1550, chinaRevenue: 52, globalRevenue: 65 },
    { year: "2021", chinaVolume: 578, globalVolume: 1680, chinaRevenue: 52, globalRevenue: 70 },
    { year: "2022", chinaVolume: 441, globalVolume: 1750, chinaRevenue: 58, globalRevenue: 72 },
    { year: "2023", chinaVolume: 458, globalVolume: 1852, chinaRevenue: 137, globalRevenue: 78 },
    { year: "2024", chinaVolume: 539, globalVolume: 2060, chinaRevenue: 148, globalRevenue: 93 },
    { year: "2025", chinaVolume: 546, globalVolume: 2412, chinaRevenue: 175, globalRevenue: 112 },
  ],
  globalBrandShare: [
    { name: "石头", share: 21.7, volume: 520, color: "hsl(224, 78%, 37%)" },
    { name: "科沃斯", share: 14.1, volume: 350, color: "hsl(187, 85%, 43%)" },
    { name: "追觅", share: 12.4, volume: 300, color: "hsl(142, 71%, 45%)" },
    { name: "小米", share: 10.0, volume: 240, color: "hsl(38, 92%, 50%)" },
    { name: "云鲸", share: 7.5, volume: 180, color: "hsl(280, 65%, 55%)" },
    { name: "iRobot", share: 5.0, volume: 120, color: "hsl(0, 72%, 51%)" },
    { name: "其他", share: 29.3, volume: 702, color: "hsl(220, 14%, 70%)" },
  ],
  chinaBrandShare: [
    { name: "科沃斯", share: 30.4, volume: 166, color: "hsl(187, 85%, 43%)" },
    { name: "石头", share: 25.0, volume: 137, color: "hsl(224, 78%, 37%)" },
    { name: "云鲸", share: 13.4, volume: 73, color: "hsl(280, 65%, 55%)" },
    { name: "米家", share: 12.6, volume: 69, color: "hsl(38, 92%, 50%)" },
    { name: "追觅", share: 8.0, volume: 44, color: "hsl(142, 71%, 45%)" },
    { name: "其他", share: 10.6, volume: 57, color: "hsl(220, 14%, 70%)" },
  ],
  priceDistribution: [
    { segment: "<3000", label: "3000以下", pct: 17.6, trend: "萎缩", color: "hsl(220, 14%, 70%)" },
    { segment: "3000-3500", label: "3000-3500", pct: 20.0, trend: "稳定", color: "hsl(187, 85%, 43%)" },
    { segment: "3500-4000", label: "3500-4000", pct: 25.0, trend: "高增长", color: "hsl(224, 78%, 37%)" },
    { segment: "4000-5000", label: "4000-5000", pct: 22.0, trend: "快增长", color: "hsl(142, 71%, 45%)" },
    { segment: ">5000", label: "5000以上", pct: 15.0, trend: "高增长", color: "hsl(38, 92%, 50%)" },
  ],
  regionDistribution: [
    { region: "中国", share: 35, growth: "5-10%", color: "hsl(0, 72%, 51%)" },
    { region: "美国", share: 25, growth: "15%", color: "hsl(224, 78%, 37%)" },
    { region: "欧洲", share: 20, growth: "20%", color: "hsl(187, 85%, 43%)" },
    { region: "中东非", share: 8, growth: "96%", color: "hsl(38, 92%, 50%)" },
    { region: "中东欧", share: 7, growth: "40%", color: "hsl(142, 71%, 45%)" },
    { region: "亚太其他", share: 5, growth: "25%", color: "hsl(280, 65%, 55%)" },
  ],
  techSolutionShare: [
    { name: "LDS+RGB避障", share: 50, color: "hsl(224, 78%, 37%)" },
    { name: "LDS+双目避障", share: 30, color: "hsl(187, 85%, 43%)" },
    { name: "双目导航避障一体", share: 10, color: "hsl(142, 71%, 45%)" },
    { name: "其他", share: 10, color: "hsl(220, 14%, 70%)" },
  ],
}
