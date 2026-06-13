import React, { createContext, useState, useEffect, useCallback } from 'react'
import api from '../services/api'

export const AuthContext = createContext(null)

/**
 * AuthProvider — wraps the whole app.
 *
 * Exposes:
 *   user        — decoded user object (or null)
 *   token       — raw JWT string (or null)
 *   loading     — true while verifying token on mount
 *   login()     — call with { email, password }, stores token, sets user
 *   signup()    — call with { name, email, password }, same result
 *   logout()    — clears token and user from state + localStorage
 *   updateUser() — merge partial user fields (used after profile update)
 */
export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null)
  const [token,   setToken]   = useState(() => localStorage.getItem('token'))
  const [loading, setLoading] = useState(true)

  // ── On mount: if a token exists verify it against /profile ───────────────
  useEffect(() => {
    if (!token) {
      setLoading(false)
      return
    }

    api
      .get('/profile')
      .then((data) => setUser(data.user))
      .catch(() => {
        // Token invalid / expired — clear everything
        localStorage.removeItem('token')
        setToken(null)
        setUser(null)
      })
      .finally(() => setLoading(false))
  }, []) // run once on mount only

  // ── login ─────────────────────────────────────────────────────────────────
  const login = useCallback(async (credentials) => {
    const data = await api.post('/auth/login', credentials)
    localStorage.setItem('token', data.token)
    setToken(data.token)
    setUser(data.user)
    return data
  }, [])

  // ── signup ────────────────────────────────────────────────────────────────
  const signup = useCallback(async (payload) => {
    const data = await api.post('/auth/signup', payload)
    localStorage.setItem('token', data.token)
    setToken(data.token)
    setUser(data.user)
    return data
  }, [])

  // ── logout ────────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    api.post('/auth/logout').catch(() => {}) // fire and forget
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
  }, [])

  // ── updateUser — used after profile edits ─────────────────────────────────
  const updateUser = useCallback((partial) => {
    setUser((prev) => ({ ...prev, ...partial }))
  }, [])

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, signup, logout, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  )
}
