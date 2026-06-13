import api from './api'

export const expenseService = {
  getAll:  ()            => api.get('/expenses'),
  create:  (payload)     => api.post('/expenses', payload),
  update:  (id, payload) => api.put(`/expenses/${id}`, payload),
  remove:  (id)          => api.delete(`/expenses/${id}`),
}
