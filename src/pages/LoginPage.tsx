import React, { useState } from "react"
import { Layers, LogIn, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Props {
  onLogin: (username: string, password: string) => Promise<boolean>
}

export function LoginPage({ onLogin }: Props) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!username.trim() || !password) {
      setError("请输入用户名和密码")
      return
    }
    setLoading(true)
    setError("")
    const success = await onLogin(username.trim(), password)
    setLoading(false)
    if (!success) {
      setError("用户名或密码错误")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--gradient-sidebar)" }}>
      <div className="w-full max-w-sm mx-4">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl mb-4"
            style={{ background: "var(--gradient-primary)" }}>
            <Layers className="h-7 w-7 text-primary-foreground" />
          </div>
          <h1 className="text-xl font-bold text-primary-foreground">扫地机产品信息管理平台</h1>
          <p className="text-sm text-primary-foreground/50 mt-1">请登录以继续</p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-xl border bg-card p-6 space-y-4" style={{ boxShadow: "var(--shadow-lg)" }}>
          {error && (
            <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-destructive">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">用户名</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="请输入用户名"
              className="w-full rounded-lg border bg-card px-3 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
              autoFocus
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">密码</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="请输入密码"
              className="w-full rounded-lg border bg-card px-3 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "登录中..." : <><LogIn className="h-4 w-4 mr-1.5" /> 登录</>}
          </Button>
        </form>
      </div>
    </div>
  )
}
