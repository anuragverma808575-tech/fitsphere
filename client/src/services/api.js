import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
})

// Attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('melodix_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('melodix_token')
      localStorage.removeItem('melodix_user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// Auth
export const authService = {
  register: (data) => api.post('/auth/register', data),
  login:    (data) => api.post('/auth/login', data),
  getMe:    ()     => api.get('/auth/me'),
}

// Songs
export const songService = {
  getAll:      (params) => api.get('/songs', { params }),
  getOne:      (id)     => api.get(`/songs/${id}`),
  addSong:     (data)   => api.post('/songs', data),
  deleteSong:  (id)     => api.delete(`/songs/${id}`),
  recordPlay:  (id)     => api.post(`/songs/${id}/play`),
  toggleLike:  (id)     => api.post(`/songs/${id}/like`),
}

// User
export const userService = {
  getProfile:  ()     => api.get('/user/profile'),
  updateProfile:(data)=> api.put('/user/profile', data),
  getRecent:   ()     => api.get('/user/recent'),
  getLiked:    ()     => api.get('/user/liked'),
}

export default api
