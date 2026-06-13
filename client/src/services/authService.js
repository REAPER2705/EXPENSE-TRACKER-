import api from './api'

/**
 * All auth-related API calls.
 * api.js interceptor already unwraps response.data, so callers get
 * the inner object directly (e.g. { status, token, user }).
 */
export const authService = {
  signup:         (payload) => api.post('/auth/signup', payload),
  login:          (payload) => api.post('/auth/login', payload),
  logout:         ()        => api.post('/auth/logout'),
  forgotPassword: (payload) => api.post('/auth/forgot-password', payload),
  getMe:          ()        => api.get('/profile'),
}
