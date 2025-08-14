import axios from 'axios'

const httpClient = axios.create({
  baseURL: '/api',
  timeout: 15000,
})

httpClient.interceptors.request.use((config) => {
  // 预留：从本地存储读取token
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

httpClient.interceptors.response.use(
  (resp) => resp.data,
  (error) => Promise.reject(error),
)

export default httpClient

