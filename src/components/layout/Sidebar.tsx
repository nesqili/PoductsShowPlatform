import React, { useState } from "react"
import {
  Building2, Package, Cpu, Link2, Settings2, Plus, X,
  ChevronLeft, ChevronRight, LayoutGrid, Layers, Users, LogOut
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  isCustom?: boolean
}

const defaultNavItems: NavItem[] = [
  { id: "industry", label: "行业信息", icon: <Building2 className="h-4 w-4" /> },
  { id: "products", label: "产品信息", icon: <Package className="h-4 w-4" /> },
  { id: "soc", label: "主控芯片", icon: <Cpu className="h-4 w-4" /> },
  { id: "supply-chain", label: "供应链", icon: <Link2 className="h-4 w-4" /> },
  { id: "interfaces", label: "接口需求", icon: <Settings2 className="h-4 w-4" /> },
]

interface SidebarProps {
  activePageId: string
  onNavigate: (id: string) => void
  customPages: NavItem[]
  onAddPage: (name: string) => void
  onRemovePage: (id: string) => void
  currentUser?: { username: string; role: "admin" | "user" } | null
  onLogout?: () => void
  readOnly?: boolean
}

export function Sidebar({ activePageId, onNavigate, customPages, onAddPage, onRemovePage, currentUser, onLogout, readOnly }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [showAddInput, setShowAddInput] = useState(false)
  const [newPageName, setNewPageName] = useState("")

  const handleAddPage = () => {
    if (newPageName.trim()) {
      onAddPage(newPageName.trim())
      setNewPageName("")
      setShowAddInput(false)
    }
  }

  const isAdmin = currentUser?.role === "admin"

  return (
    <aside className={cn(
      "flex flex-col h-screen sidebar-gradient border-r border-sidebar-muted transition-all duration-300",
      collapsed ? "w-16" : "w-56"
    )}>
      {/* Logo area */}
      <div className="flex items-center gap-3 px-4 h-14 border-b border-sidebar-muted">
        <div className="flex items-center justify-center h-8 w-8 rounded-lg shrink-0"
          style={{ background: "var(--gradient-primary)" }}>
          <Layers className="h-4 w-4 text-primary-foreground" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <h1 className="text-sm font-semibold text-sidebar-foreground truncate">扫地机产品中心</h1>
            <p className="text-2xs text-sidebar-foreground/50">Product Hub</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
        <div className={cn("px-2 py-1.5 text-2xs font-medium uppercase tracking-wider text-sidebar-foreground/40", collapsed && "hidden")}>
          主要模块
        </div>
        {defaultNavItems.map(item => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "flex items-center gap-3 w-full rounded-md px-2.5 py-2 text-sm transition-colors",
              activePageId === item.id
                ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-muted"
            )}
          >
            <span className="shrink-0">{item.icon}</span>
            {!collapsed && <span className="truncate">{item.label}</span>}
          </button>
        ))}

        {/* Admin: user management */}
        {isAdmin && (
          <>
            <div className={cn("px-2 pt-4 pb-1.5 text-2xs font-medium uppercase tracking-wider text-sidebar-foreground/40", collapsed && "hidden")}>
              系统管理
            </div>
            <button
              onClick={() => onNavigate("user-management")}
              className={cn(
                "flex items-center gap-3 w-full rounded-md px-2.5 py-2 text-sm transition-colors",
                activePageId === "user-management"
                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                  : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-muted"
              )}
            >
              <span className="shrink-0"><Users className="h-4 w-4" /></span>
              {!collapsed && <span className="truncate">用户管理</span>}
            </button>
          </>
        )}

        {/* Custom pages */}
        {customPages.length > 0 && (
          <>
            <div className={cn("px-2 pt-4 pb-1.5 text-2xs font-medium uppercase tracking-wider text-sidebar-foreground/40", collapsed && "hidden")}>
              自定义页面
            </div>
            {customPages.map(item => (
              <div key={item.id} className="group flex items-center">
                <button
                  onClick={() => onNavigate(item.id)}
                  className={cn(
                    "flex items-center gap-3 flex-1 rounded-md px-2.5 py-2 text-sm transition-colors",
                    activePageId === item.id
                      ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                      : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-muted"
                  )}
                >
                  <span className="shrink-0">{item.icon}</span>
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </button>
                {!collapsed && !readOnly && (
                  <button
                    onClick={(e) => { e.stopPropagation(); onRemovePage(item.id) }}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded text-sidebar-foreground/40 hover:text-destructive transition-all"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            ))}
          </>
        )}
      </nav>

      {/* Add page button - only for logged-in users */}
      {!collapsed && !readOnly && (
        <div className="px-2 pb-2">
          {showAddInput ? (
            <div className="flex gap-1.5 px-1">
              <input
                autoFocus
                value={newPageName}
                onChange={e => setNewPageName(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter") handleAddPage(); if (e.key === "Escape") setShowAddInput(false) }}
                placeholder="页面名称"
                className="flex-1 rounded border border-sidebar-muted bg-sidebar-muted px-2 py-1.5 text-xs text-sidebar-foreground outline-none focus:border-primary/50"
              />
              <Button size="icon-sm" variant="ghost" onClick={handleAddPage} className="text-sidebar-foreground/70 hover:text-sidebar-foreground">
                <Plus className="h-3.5 w-3.5" />
              </Button>
            </div>
          ) : (
            <button
              onClick={() => setShowAddInput(true)}
              className="flex items-center gap-2 w-full rounded-md px-2.5 py-2 text-xs text-sidebar-foreground/50 hover:text-sidebar-foreground/70 hover:bg-sidebar-muted transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>新增页面</span>
            </button>
          )}
        </div>
      )}

      {/* User info & collapse */}
      <div className="border-t border-sidebar-muted p-2 space-y-1">
        {currentUser && !collapsed && (
          <div className="flex items-center justify-between px-2 py-1.5">
            <div className="flex items-center gap-2 min-w-0">
              <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <span className="text-2xs font-semibold text-primary">{currentUser.username[0].toUpperCase()}</span>
              </div>
              <div className="min-w-0">
                <div className="text-xs font-medium text-sidebar-foreground truncate">{currentUser.username}</div>
                <div className="text-2xs text-sidebar-foreground/50">{currentUser.role === "admin" ? "管理员" : "普通用户"}</div>
              </div>
            </div>
            {onLogout && (
              <button
                onClick={onLogout}
                className="p-1 rounded text-sidebar-foreground/40 hover:text-sidebar-foreground transition-colors"
                title="退出登录"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
        {currentUser && collapsed && onLogout && (
          <button
            onClick={onLogout}
            className="flex items-center justify-center w-full rounded-md py-1.5 text-sidebar-foreground/50 hover:text-sidebar-foreground hover:bg-sidebar-muted transition-colors"
            title="退出登录"
          >
            <LogOut className="h-4 w-4" />
          </button>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center w-full rounded-md py-1.5 text-sidebar-foreground/50 hover:text-sidebar-foreground hover:bg-sidebar-muted transition-colors"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>
    </aside>
  )
}
