import { useState, useEffect, useCallback } from "react"
import { defaultIndustryData, defaultCompanyFields, type Company, type CompanyField } from "@/data/industry"
import { defaultProducts, defaultProductColumns, type ProductRow, type ProductColumn } from "@/data/products"
import { defaultSocChips, type SocChip } from "@/data/soc-chips"
import { defaultSupplyChain, type SupplyCategory } from "@/data/supply-chain"
import { defaultInterfaces, type InterfaceRequirement } from "@/data/interfaces"
import { defaultMarketData, type MarketData } from "@/data/market"
import { generateId } from "@/lib/utils"
import type { NavItem } from "@/components/layout/Sidebar"

function loadState<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key)
    if (stored) return JSON.parse(stored)
  } catch {}
  return fallback
}

function saveState<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value))
}

export interface InterfaceColumn {
  id: string
  label: string
}

export const defaultInterfaceColumns: InterfaceColumn[] = [
  { id: "category", label: "需求大类" },
  { id: "function", label: "需求功能项" },
  { id: "index", label: "序号" },
  { id: "device", label: "外接设备" },
  { id: "description", label: "功能说明" },
  { id: "interfaceType", label: "接口接入" },
  { id: "priority", label: "优先级" },
  { id: "notes", label: "备注" },
]

export function useStore() {
  const [industry, setIndustry] = useState<Company[]>(() => loadState("cr_industry", defaultIndustryData))
  const [companyFields, setCompanyFields] = useState<CompanyField[]>(() => loadState("cr_companyFields", defaultCompanyFields))
  const [products, setProducts] = useState<ProductRow[]>(() => loadState("cr_products", defaultProducts))
  const [productColumns, setProductColumns] = useState<ProductColumn[]>(() => loadState("cr_productColumns", defaultProductColumns))
  const [socChips, setSocChips] = useState<SocChip[]>(() => loadState("cr_socChips", defaultSocChips))
  const [supplyChain, setSupplyChain] = useState<SupplyCategory[]>(() => loadState("cr_supplyChain", defaultSupplyChain))
  const [interfaces, setInterfaces] = useState<InterfaceRequirement[]>(() => loadState("cr_interfaces", defaultInterfaces))
  const [interfaceColumns, setInterfaceColumns] = useState<InterfaceColumn[]>(() => loadState("cr_interfaceColumns", defaultInterfaceColumns))
  const [customPages, setCustomPages] = useState<NavItem[]>(() => loadState("cr_customPages", []))
  const [customPageData, setCustomPageData] = useState<Record<string, { columns: { id: string; label: string }[]; rows: Record<string, string>[] }>>(() => loadState("cr_customPageData", {}))
  const [marketData, setMarketData] = useState<MarketData>(() => loadState("cr_marketData", defaultMarketData))

  // Persist on change
  useEffect(() => { saveState("cr_industry", industry) }, [industry])
  useEffect(() => { saveState("cr_companyFields", companyFields) }, [companyFields])
  useEffect(() => { saveState("cr_products", products) }, [products])
  useEffect(() => { saveState("cr_productColumns", productColumns) }, [productColumns])
  useEffect(() => { saveState("cr_socChips", socChips) }, [socChips])
  useEffect(() => { saveState("cr_supplyChain", supplyChain) }, [supplyChain])
  useEffect(() => { saveState("cr_interfaces", interfaces) }, [interfaces])
  useEffect(() => { saveState("cr_interfaceColumns", interfaceColumns) }, [interfaceColumns])
  useEffect(() => { saveState("cr_customPages", customPages) }, [customPages])
  useEffect(() => { saveState("cr_customPageData", customPageData) }, [customPageData])
  useEffect(() => { saveState("cr_marketData", marketData) }, [marketData])

  // Market data update
  const updateMarketData = useCallback((updater: (prev: MarketData) => MarketData) => {
    setMarketData(updater)
  }, [])

  // Industry CRUD
  const updateCompany = useCallback((id: string, field: string, value: string) => {
    setIndustry(prev => prev.map(c => c.id === id ? { ...c, [field]: value } : c))
  }, [])
  const addCompany = useCallback((type: string) => {
    const newCompany: Company = { id: generateId(), type, name: "新企业" }
    companyFields.forEach(f => {
      if (!(f.id in newCompany)) newCompany[f.id] = ""
    })
    newCompany.type = type
    setIndustry(prev => [...prev, newCompany])
    return newCompany
  }, [companyFields])
  const removeCompany = useCallback((id: string) => {
    setIndustry(prev => prev.filter(c => c.id !== id))
  }, [])
  const importCompanies = useCallback((rows: Record<string, string>[]) => {
    const newCompanies = rows.map(row => ({ id: generateId(), ...row } as Company))
    setIndustry(prev => [...prev, ...newCompanies])
  }, [])

  // Company field management
  const addCompanyField = useCallback((label: string) => {
    const fieldId = "cf_" + generateId()
    setCompanyFields(prev => [...prev, { id: fieldId, label }])
    return fieldId
  }, [])
  const removeCompanyField = useCallback((fieldId: string) => {
    setCompanyFields(prev => prev.filter(f => f.id !== fieldId))
  }, [])

  // Product CRUD
  const updateProduct = useCallback((id: string, field: string, value: string) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, [field]: value } : p))
  }, [])
  const addProduct = useCallback((prefill?: Record<string, string>) => {
    const newRow: ProductRow = { id: generateId(), ...prefill }
    productColumns.forEach(c => { if (!(c.id in newRow)) newRow[c.id] = "" })
    setProducts(prev => [...prev, newRow])
    return newRow
  }, [productColumns])
  const removeProduct = useCallback((id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id))
  }, [])
  const importProducts = useCallback((rows: Record<string, string>[]) => {
    const newRows = rows.map(row => ({ id: generateId(), ...row } as ProductRow))
    setProducts(prev => [...prev, ...newRows])
  }, [])
  const addProductColumn = useCallback((label: string) => {
    const colId = "col_" + generateId()
    setProductColumns(prev => [...prev, { id: colId, label }])
    return colId
  }, [])
  const removeProductColumn = useCallback((colId: string) => {
    setProductColumns(prev => prev.filter(c => c.id !== colId))
  }, [])

  // SoC CRUD
  const updateSocChip = useCallback((id: string, field: keyof SocChip, value: string) => {
    setSocChips(prev => prev.map(c => c.id === id ? { ...c, [field]: value } : c))
  }, [])
  const addSocChip = useCallback(() => {
    const newChip: SocChip = {
      id: generateId(), company: "", chipName: "新芯片", process: "", package: "", price: "",
      temperature: "", machineType: "", powerConsumption: "",
      cpu: "", gpu: "", dsp: "", npu: "",
      onChipDdr: "", externalDdr: "", externalEmmc: "", externalNand: "", externalSpiFlash: "",
      isp: "", encoder: "", decoder: "", videoInput: "", videoOutput: "",
      audioAdc: "", audioDac: "", audioDmic: "",
      uart: "", pwm: "", i2c: "", spi: "", gpio: "", adc: "", usb: "", i2s: "", pcie: ""
    }
    setSocChips(prev => [...prev, newChip])
    return newChip
  }, [])
  const removeSocChip = useCallback((id: string) => {
    setSocChips(prev => prev.filter(c => c.id !== id))
  }, [])
  const importSocChips = useCallback((rows: Record<string, string>[]) => {
    const base: SocChip = { id: "", company: "", chipName: "", process: "", package: "", price: "", temperature: "", machineType: "", powerConsumption: "", cpu: "", gpu: "", dsp: "", npu: "", onChipDdr: "", externalDdr: "", externalEmmc: "", externalNand: "", externalSpiFlash: "", isp: "", encoder: "", decoder: "", videoInput: "", videoOutput: "", audioAdc: "", audioDac: "", audioDmic: "", uart: "", pwm: "", i2c: "", spi: "", gpio: "", adc: "", usb: "", i2s: "", pcie: "" }
    const newChips = rows.map(row => ({ ...base, ...row, id: generateId() } as SocChip))
    setSocChips(prev => [...prev, ...newChips])
  }, [])

  // Supply chain CRUD
  const updateSupplyItem = useCallback((categoryId: string, itemId: string, field: string, value: string) => {
    setSupplyChain(prev => prev.map(cat =>
      cat.id === categoryId
        ? { ...cat, items: cat.items.map(item => item.id === itemId ? { ...item, [field]: value } : item) }
        : cat
    ))
  }, [])
  const addSupplyItem = useCallback((categoryId: string) => {
    const newItem: Record<string, string> = { id: generateId() }
    setSupplyChain(prev => prev.map(cat => {
      if (cat.id === categoryId) {
        cat.columns.forEach(c => { newItem[c.id] = "" })
        return { ...cat, items: [...cat.items, newItem as any] }
      }
      return cat
    }))
  }, [])
  const removeSupplyItem = useCallback((categoryId: string, itemId: string) => {
    setSupplyChain(prev => prev.map(cat =>
      cat.id === categoryId ? { ...cat, items: cat.items.filter(i => i.id !== itemId) } : cat
    ))
  }, [])
  const importSupplyItems = useCallback((categoryId: string, rows: Record<string, string>[]) => {
    setSupplyChain(prev => prev.map(cat => {
      if (cat.id !== categoryId) return cat
      const newItems = rows.map(row => ({ id: generateId(), ...row }))
      return { ...cat, items: [...cat.items, ...newItems] as any }
    }))
  }, [])
  const addSupplyColumn = useCallback((categoryId: string, label: string) => {
    const colId = "col_" + generateId()
    setSupplyChain(prev => prev.map(cat =>
      cat.id === categoryId ? { ...cat, columns: [...cat.columns, { id: colId, label }] } : cat
    ))
  }, [])
  const removeSupplyColumn = useCallback((categoryId: string, colId: string) => {
    setSupplyChain(prev => prev.map(cat =>
      cat.id === categoryId ? { ...cat, columns: cat.columns.filter(c => c.id !== colId) } : cat
    ))
  }, [])

  // Interface CRUD
  const updateInterface = useCallback((id: string, field: string, value: string) => {
    setInterfaces(prev => prev.map(i => i.id === id ? { ...i, [field]: value } : i))
  }, [])
  const addInterface = useCallback((category: string) => {
    const newReq: InterfaceRequirement = {
      id: generateId(), category, function: "", index: "", device: "",
      description: "", interfaceType: "", priority: "必要", notes: ""
    }
    setInterfaces(prev => [...prev, newReq])
    return newReq
  }, [])
  const removeInterface = useCallback((id: string) => {
    setInterfaces(prev => prev.filter(i => i.id !== id))
  }, [])
  const importInterfaces = useCallback((rows: Record<string, string>[]) => {
    const newReqs = rows.map(row => ({ id: generateId(), category: "", function: "", index: "", device: "", description: "", interfaceType: "", priority: "必要", notes: "", ...row } as InterfaceRequirement))
    setInterfaces(prev => [...prev, ...newReqs])
  }, [])
  const addInterfaceColumn = useCallback((label: string) => {
    const colId = "icol_" + generateId()
    setInterfaceColumns(prev => [...prev, { id: colId, label }])
    return colId
  }, [])
  const removeInterfaceColumn = useCallback((colId: string) => {
    setInterfaceColumns(prev => prev.filter(c => c.id !== colId))
  }, [])

  // Custom page CRUD
  const addCustomPage = useCallback((name: string) => {
    const id = "custom_" + generateId()
    const newPage: NavItem = { id, label: name, icon: null, isCustom: true }
    setCustomPages(prev => [...prev, newPage])
    setCustomPageData(prev => ({
      ...prev,
      [id]: { columns: [{ id: "col1", label: "名称" }, { id: "col2", label: "说明" }], rows: [] }
    }))
    return id
  }, [])
  const removeCustomPage = useCallback((id: string) => {
    setCustomPages(prev => prev.filter(p => p.id !== id))
    setCustomPageData(prev => {
      const next = { ...prev }
      delete next[id]
      return next
    })
  }, [])
  const updateCustomPageData = useCallback((pageId: string, data: { columns: { id: string; label: string }[]; rows: Record<string, string>[] }) => {
    setCustomPageData(prev => ({ ...prev, [pageId]: data }))
  }, [])

  return {
    industry, updateCompany, addCompany, removeCompany, importCompanies,
    companyFields, addCompanyField, removeCompanyField,
    products, updateProduct, addProduct, removeProduct, importProducts,
    productColumns, addProductColumn, removeProductColumn,
    socChips, updateSocChip, addSocChip, removeSocChip, importSocChips,
    supplyChain, updateSupplyItem, addSupplyItem, removeSupplyItem, importSupplyItems, addSupplyColumn, removeSupplyColumn,
    interfaces, updateInterface, addInterface, removeInterface, importInterfaces,
    interfaceColumns, addInterfaceColumn, removeInterfaceColumn,
    customPages, addCustomPage, removeCustomPage,
    customPageData, updateCustomPageData,
    marketData, updateMarketData,
  }
}
