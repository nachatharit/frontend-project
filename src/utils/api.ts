import axios from "axios"

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND,
})

api.interceptors.request.use((config) => {
  const skipAuth = config.headers?.["X-Skip-Auth"]

  if (skipAuth) {
    delete config.headers["X-Skip-Auth"]
    return config
  }

  const token = localStorage.getItem("token")

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export default api
