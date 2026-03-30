import { useState, useCallback, useEffect } from "react"

export interface User {
  username: string
  passwordHash: string
  role: "admin" | "user"
}

async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(password + "_cr_salt_2024")
  const hashBuffer = await crypto.subtle.digest("SHA-256", data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("")
}

// Pre-computed hash for "1q2w3e" with salt
const ROOT_HASH = "" // will be computed on init

function loadUsers(): User[] {
  try {
    const stored = localStorage.getItem("cr_users")
    if (stored) return JSON.parse(stored)
  } catch {}
  return []
}

function saveUsers(users: User[]) {
  localStorage.setItem("cr_users", JSON.stringify(users))
}

export function useAuth() {
  const [currentUser, setCurrentUser] = useState<{ username: string; role: "admin" | "user" } | null>(() => {
    try {
      const session = localStorage.getItem("cr_session")
      if (session) return JSON.parse(session)
    } catch {}
    return null
  })
  const [users, setUsers] = useState<User[]>(loadUsers)
  const [initialized, setInitialized] = useState(false)

  // Ensure root user exists on init
  useEffect(() => {
    async function initRoot() {
      const rootHash = await hashPassword("1q2w3e")
      setUsers(prev => {
        const hasRoot = prev.some(u => u.username === "root")
        if (!hasRoot) {
          const updated = [...prev, { username: "root", passwordHash: rootHash, role: "admin" as const }]
          saveUsers(updated)
          return updated
        }
        return prev
      })
      setInitialized(true)
    }
    initRoot()
  }, [])

  useEffect(() => {
    if (initialized) saveUsers(users)
  }, [users, initialized])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("cr_session", JSON.stringify(currentUser))
    } else {
      localStorage.removeItem("cr_session")
    }
  }, [currentUser])

  const login = useCallback(async (username: string, password: string): Promise<boolean> => {
    const pwHash = await hashPassword(password)
    const user = users.find(u => u.username === username && u.passwordHash === pwHash)
    if (user) {
      setCurrentUser({ username: user.username, role: user.role })
      return true
    }
    return false
  }, [users])

  const logout = useCallback(() => {
    setCurrentUser(null)
  }, [])

  const addUser = useCallback(async (username: string, password: string, role: "admin" | "user" = "user") => {
    if (users.some(u => u.username === username)) return false
    const pwHash = await hashPassword(password)
    setUsers(prev => [...prev, { username, passwordHash: pwHash, role }])
    return true
  }, [users])

  const removeUser = useCallback((username: string) => {
    if (username === "root") return false
    setUsers(prev => prev.filter(u => u.username !== username))
    return true
  }, [])

  const resetPassword = useCallback(async (username: string, newPassword: string) => {
    const pwHash = await hashPassword(newPassword)
    setUsers(prev => prev.map(u => u.username === username ? { ...u, passwordHash: pwHash } : u))
    return true
  }, [])

  const isAdmin = currentUser?.role === "admin"
  const isLoggedIn = !!currentUser

  return {
    currentUser, isAdmin, isLoggedIn, initialized,
    login, logout,
    users, addUser, removeUser, resetPassword,
  }
}
