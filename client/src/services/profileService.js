import api from './api'

export const profileService = {
  getProfile:     ()        => api.get('/profile'),
  updateProfile:  (payload) => api.put('/profile', payload),
  changePassword: (payload) => api.put('/profile/change-password', payload),
}
