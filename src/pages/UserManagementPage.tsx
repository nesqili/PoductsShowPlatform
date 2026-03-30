import React, { useState } from "react"
import { Plus, Trash2, Shield, User as UserIcon, KeyRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import { useToast } from "@/components/ui/toast"
import type { User } from "@/hooks/useAuth"
import { cn } from "@/lib/utils"

interface Props {
  users: User[]
  currentUsername: string
  onAddUser: (username: string, password: string, role: "admin" | "user") => Promise<boolean>
  onRemoveUser: (username: string) => boolean
  onResetPassword: (username: string, newPassword: string) => Promise<boolean>
}

export function UserManagementPage({ users, currentUsername, onAddUser, onRemoveUser, onResetPassword }: Props) {
  const [showAddUser, setShowAddUser] = useState(false)
  const [showResetPw, setShowResetPw] = useState<string | null>(null)
  const [newUsername, setNewUsername] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [newRole, setNewRole] = useState<"admin" | "user">("user")
  const [resetPw, setResetPw] = useState("")
  const { toast } = useToast()

  const handleAddUser = async () => {
    if (!newUsername.trim() || !newPassword) {
      toast("请填写完整信息", "error")
      return
    }
    const ok = await onAddUser(newUsername.trim(), newPassword, newRole)
    if (ok) {
      toast("已添加用户: " + newUsername.trim())
      setNewUsername("")
      setNewPassword("")
      setNewRole("user")
      setShowAddUser(false)
    } else {
      toast("用户名已存在", "error")
    }
  }

  const handleRemove = (username: string) => {
    if (username === "root") {
      toast("无法删除管理员账户", "error")
      return
    }
    const ok = onRemoveUser(username)
    if (ok) toast("已删除用户: " + username, "info")
  }

  const handleResetPw = async () => {
    if (!showResetPw || !resetPw) return
    await onResetPassword(showResetPw, resetPw)
    toast("已重置密码: " + showResetPw)
    setResetPw("")
    setShowResetPw(null)
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">用户管理</h1>
        <p className="text-sm text-muted-foreground mt-1">管理系统用户账户，仅管理员可操作</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-6 max-w-sm">
        <div className="stat-card">
          <div className="text-xs text-muted-foreground">总用户数</div>
          <div className="text-xl font-bold text-foreground mt-1">{users.length}</div>
        </div>
        <div className="stat-card">
          <div className="text-xs text-muted-foreground">管理员</div>
          <div className="text-xl font-bold text-primary mt-1">{users.filter(u => u.role === "admin").length}</div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 mb-4">
        <Button size="sm" onClick={() => setShowAddUser(true)}>
          <Plus className="h-3.5 w-3.5 mr-1.5" /> 添加用户
        </Button>
      </div>

      {/* User list */}
      <div className="rounded-lg border bg-card overflow-hidden" style={{ boxShadow: "var(--shadow-sm)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr className="table-header-bg border-b">
              <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground">用户名</th>
              <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground">角色</th>
              <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground">操作</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.username} className="border-b last:border-b-0 table-row-hover transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className={cn(
                      "h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold",
                      user.role === "admin"
                        ? "bg-primary/10 text-primary"
                        : "bg-secondary text-muted-foreground"
                    )}>
                      {user.role === "admin" ? <Shield className="h-3.5 w-3.5" /> : <UserIcon className="h-3.5 w-3.5" />}
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      {user.username}
                      {user.username === currentUsername && (
                        <span className="ml-1.5 text-2xs text-muted-foreground">(当前)</span>
                      )}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={cn(
                    "inline-block px-2 py-0.5 rounded text-xs font-medium",
                    user.role === "admin" ? "badge-brand" : "badge-suggested"
                  )}>
                    {user.role === "admin" ? "管理员" : "普通用户"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => { setShowResetPw(user.username); setResetPw("") }}
                      className="p-1.5 rounded text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
                      title="重置密码"
                    >
                      <KeyRound className="h-3.5 w-3.5" />
                    </button>
                    {user.username !== "root" && (
                      <button
                        onClick={() => handleRemove(user.username)}
                        className="p-1.5 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/5 transition-colors"
                        title="删除用户"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add user modal */}
      <Modal open={showAddUser} onClose={() => setShowAddUser(false)} title="添加用户" size="sm">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">用户名</label>
            <input
              value={newUsername}
              onChange={e => setNewUsername(e.target.value)}
              placeholder="请输入用户名"
              className="w-full rounded-lg border bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20"
              autoFocus
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">密码</label>
            <input
              type="password"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              placeholder="请输入密码"
              className="w-full rounded-lg border bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">角色</label>
            <div className="flex gap-2">
              {(["user", "admin"] as const).map(role => (
                <button
                  key={role}
                  onClick={() => setNewRole(role)}
                  className={cn(
                    "flex-1 rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
                    newRole === role
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  )}
                >
                  {role === "admin" ? "管理员" : "普通用户"}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" size="sm" onClick={() => setShowAddUser(false)}>取消</Button>
            <Button size="sm" onClick={handleAddUser}>创建用户</Button>
          </div>
        </div>
      </Modal>

      {/* Reset password modal */}
      <Modal open={!!showResetPw} onClose={() => setShowResetPw(null)} title={`重置密码 - ${showResetPw}`} size="sm">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">新密码</label>
            <input
              type="password"
              value={resetPw}
              onChange={e => setResetPw(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") handleResetPw() }}
              placeholder="请输入新密码"
              className="w-full rounded-lg border bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20"
              autoFocus
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" size="sm" onClick={() => setShowResetPw(null)}>取消</Button>
            <Button size="sm" onClick={handleResetPw}>确认重置</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
