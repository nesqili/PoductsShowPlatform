import React, { useState } from "react"
import { LayoutGrid } from "lucide-react"
import { Sidebar, type NavItem } from "@/components/layout/Sidebar"
import { ToastProvider } from "@/components/ui/toast"
import { useStore } from "@/hooks/useStore"
import { useAuth } from "@/hooks/useAuth"
import { IndustryPage } from "@/pages/IndustryPage"
import { ProductsPage } from "@/pages/ProductsPage"
import { SocChipsPage } from "@/pages/SocChipsPage"
import { SupplyChainPage } from "@/pages/SupplyChainPage"
import { InterfacesPage } from "@/pages/InterfacesPage"
import { CustomPage } from "@/pages/CustomPage"
import { LoginPage } from "@/pages/LoginPage"
import { UserManagementPage } from "@/pages/UserManagementPage"

function AppContent() {
  const store = useStore()
  const auth = useAuth()
  const [activePageId, setActivePageId] = useState("industry")

  // Not logged in: show login page
  if (!auth.isLoggedIn) {
    if (!auth.initialized) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-muted-foreground text-sm">加载中...</div>
        </div>
      )
    }
    return <LoginPage onLogin={auth.login} />
  }

  // readOnly for non-admin users
  const readOnly = !auth.isAdmin

  const customNavItems: NavItem[] = store.customPages.map(p => ({
    ...p,
    icon: <LayoutGrid className="h-4 w-4" />,
  }))

  const handleAddPage = (name: string) => {
    const id = store.addCustomPage(name)
    setActivePageId(id)
  }

  const handleRemovePage = (id: string) => {
    store.removeCustomPage(id)
    if (activePageId === id) setActivePageId("industry")
  }

  const renderPage = () => {
    switch (activePageId) {
      case "industry":
        return (
          <IndustryPage
            data={store.industry}
            fields={store.companyFields}
            onUpdate={store.updateCompany}
            onAdd={store.addCompany}
            onRemove={store.removeCompany}
            onAddField={store.addCompanyField}
            onRemoveField={store.removeCompanyField}
            onImport={store.importCompanies}
            marketData={store.marketData}
            onUpdateMarketData={store.updateMarketData}
            readOnly={readOnly}
          />
        )
      case "products":
        return (
          <ProductsPage
            data={store.products}
            columns={store.productColumns}
            onUpdate={store.updateProduct}
            onAdd={store.addProduct}
            onRemove={store.removeProduct}
            onAddColumn={store.addProductColumn}
            onRemoveColumn={store.removeProductColumn}
            onImport={store.importProducts}
            readOnly={readOnly}
          />
        )
      case "soc":
        return (
          <SocChipsPage
            data={store.socChips}
            onUpdate={store.updateSocChip}
            onAdd={store.addSocChip}
            onRemove={store.removeSocChip}
            onImport={store.importSocChips}
            readOnly={readOnly}
          />
        )
      case "supply-chain":
        return (
          <SupplyChainPage
            data={store.supplyChain}
            onUpdateItem={store.updateSupplyItem}
            onAddItem={store.addSupplyItem}
            onRemoveItem={store.removeSupplyItem}
            onAddColumn={store.addSupplyColumn}
            onRemoveColumn={store.removeSupplyColumn}
            onImportItems={store.importSupplyItems}
            readOnly={readOnly}
          />
        )
      case "interfaces":
        return (
          <InterfacesPage
            data={store.interfaces}
            columns={store.interfaceColumns}
            onUpdate={store.updateInterface}
            onAdd={store.addInterface}
            onRemove={store.removeInterface}
            onAddColumn={store.addInterfaceColumn}
            onRemoveColumn={store.removeInterfaceColumn}
            onImport={store.importInterfaces}
            readOnly={readOnly}
          />
        )
      case "user-management":
        if (auth.isAdmin) {
          return (
            <UserManagementPage
              users={auth.users}
              currentUsername={auth.currentUser!.username}
              onAddUser={auth.addUser}
              onRemoveUser={auth.removeUser}
              onResetPassword={auth.resetPassword}
            />
          )
        }
        return (
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            无权限访问
          </div>
        )
      default:
        // Custom page
        if (activePageId.startsWith("custom_")) {
          const page = store.customPages.find(p => p.id === activePageId)
          const pageData = store.customPageData[activePageId]
          if (page && pageData) {
            return (
              <CustomPage
                pageId={activePageId}
                pageName={page.label}
                data={pageData}
                onUpdate={store.updateCustomPageData}
                readOnly={readOnly}
              />
            )
          }
        }
        return (
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            页面未找到
          </div>
        )
    }
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        activePageId={activePageId}
        onNavigate={setActivePageId}
        customPages={customNavItems}
        onAddPage={handleAddPage}
        onRemovePage={handleRemovePage}
        currentUser={auth.currentUser}
        onLogout={auth.logout}
        readOnly={readOnly}
      />
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-[1400px] mx-auto px-6 py-6">
          {renderPage()}
        </div>
      </main>
    </div>
  )
}

function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  )
}

export default App
