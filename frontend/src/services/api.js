import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth endpoints
export const authAPI = {
  register: async (userData) => {
    const response = await api.post('/api/auth/register', userData)
    return response.data
  },

  login: async (credentials) => {
    const formData = new FormData()
    formData.append('username', credentials.username)
    formData.append('password', credentials.password)

    const response = await api.post('/api/auth/login', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    return response.data
  }
}

// User endpoints
export const userAPI = {
  getProfile: async () => {
    const response = await api.get('/api/user/me')
    return response.data
  },

  getResults: async () => {
    const response = await api.get('/api/user/me/results')
    return response.data
  },

  getStats: async () => {
    const response = await api.get('/api/user/me/stats')
    return response.data
  }
}

// Test endpoints
export const testAPI = {
  submitResult: async (result) => {
    const response = await api.post('/api/test/submit-anonymous', result)
    return response.data
  },

  submitAuthenticatedResult: async (result) => {
    const response = await api.post('/api/test/submit', result)
    return response.data
  }
}

export default api
