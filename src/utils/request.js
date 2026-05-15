import axios from 'axios'
import { ElMessage } from 'element-plus'
import router from '@/router'

const server = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout: 10000, // 缩短超时时间
  // 重试配置
  maxRetries: 3,
  retryDelay: 1000
})

// 请求重试机制
const retryRequest = async (config, retries = 0) => {
  try {
    return await server(config)
  } catch (error) {
    if (retries < config.maxRetries || server.defaults.maxRetries) {
      await new Promise(resolve => 
        setTimeout(resolve, config.retryDelay || server.defaults.retryDelay)
      )
      return retryRequest(config, retries + 1)
    }
    throw error
  }
}

// 请求拦截器
server.interceptors.request.use(
  config => {
    const user = localStorage.getItem('user')
    const token = user ? JSON.parse(user)?.token : null
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    // 添加请求时间戳，防止缓存
    if (config.method === 'get') {
      config.params = {
        ...config.params,
        _t: Date.now()
      }
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
server.interceptors.response.use(
  response => {
    return response.data
  },
  error => {
    // 网络错误
    if (!navigator.onLine) {
      ElMessage.warning('网络连接已断开，请检查网络设置')
      return Promise.reject(error)
    }
    
    // 401 未授权
    if (error.response?.status === 401) {
      localStorage.removeItem('user')
      ElMessage.error('登录过期，请重新登录')
      router.push('/login')
    } 
    // 404 资源不存在
    else if (error.response?.status === 404) {
      ElMessage.error('请求的资源不存在')
    }
    // 500 服务器错误
    else if (error.response?.status === 500) {
      ElMessage.error('服务器错误，请稍后重试')
    }
    // 超时
    else if (error.code === 'ECONNABORTED') {
      ElMessage.error('请求超时，请重试')
    }
    // 其他错误
    else {
      ElMessage.error(error.response?.data?.message || '请求失败，请稍后重试')
    }
    return Promise.reject(error)
  }
)

export default server
