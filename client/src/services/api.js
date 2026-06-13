import axios from 'axios'

/**
 * Axios instance shared across all service modules.
 *
 * - baseURL pulled from Vite env variable (VITE_API_BASE_URL)
 * - JWT token automatically attached to every request
 * - 401 responses clear the token and redirect to /login
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
})

// ── Request interceptor — attach JWT ──────────────────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// ── Response interceptor — handle 401 ────────────────────────────────────────
api.interceptors.response.use(
  // Pass successful responses straight through
  (response) => response.data,

  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid — clear storage and send to login
      localStorage.removeItem('token')
      window.location.href = '/login'
    }

    // Normalise error message for callers
    const message =
      error.response?.data?.message || error.message || 'Something went wrong'
    return Promise.reject(new Error(message))
  }
)

export default api
