
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('civicbridge_token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export const authAPI = {
  register: (data: {
    name: string
    email: string
    password: string
    phone?: string
  }) => api.post('/auth/register', data),

  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),

  getMe: () => api.get('/auth/me'),
}

export const complaintAPI = {
  getAll: (params?: Record<string, string>) =>
    api.get('/complaints', { params }),

  getMine: () => api.get('/complaints/my'),

  getOne: (id: string) => api.get(`/complaints/${id}`),

  create: (data: FormData) =>
    api.post('/complaints', data),

  support: (id: string) =>
    api.post(`/complaints/${id}/support`),

  updateStatus: (id: string, status: string, message: string) =>
    api.patch(`/complaints/${id}/status`, { status, message }),
}

export default api
