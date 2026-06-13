import api from './api'

export const incomeService = {
  getAll:  ()            => api.get('/income'),
  create:  (payload)     => api.post('/income', payload),
  update:  (id, payload) => api.put(`/income/${id}`, payload),
  remove:  (id)          => api.delete(`/income/${id}`),
}
