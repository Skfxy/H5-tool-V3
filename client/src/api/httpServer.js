import axios from 'axios'
import { ElMessage } from 'element-plus'
import config from '@/config'
import router from '@/router'

const service = axios.create({
  baseURL: config.baseURL,
  timeout: 300000,
  headers: {
    'Content-Type': 'application/json;charset=UTF-8'
  }
})

service.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

service.interceptors.response.use(
  (response) => {
    const res = response.data
    if (res.status || res.code === 200) {
      return res
    } else {
      ElMessage.error(res.message || res.msg || '请求失败')
      return Promise.reject(new Error(res.message || 'Error'))
    }
  },
  (error) => {
    if (error.response) {
      switch (error.response.status) {
        case 401:
          ElMessage.error('未授权，请重新登录')
          localStorage.removeItem('token')
          localStorage.removeItem('userInfo')
          router.push('/login')
          break
        case 403:
          ElMessage.error('没有访问权限，拒绝访问')
          break
        case 404:
          ElMessage.error('请求错误,未找到该资源')
          break
        case 500:
          ElMessage.error(error.response.data?.message || '服务器内部错误')
          break
        default:
          ElMessage.error(error.response.data?.message || `连接错误${error.response.status}`)
      }
    } else {
      ElMessage.error('连接到服务器失败')
    }
    return Promise.reject(error)
  }
)

export default service
