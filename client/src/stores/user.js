import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login as apiLogin, register as apiRegister, getUserInfo as apiGetUserInfo } from '@/api'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref(null)
  const token = ref('')

  const isLogin = computed(() => !!token.value)

  function setUserInfo(info) {
    userInfo.value = info
    if (info) {
      localStorage.setItem('userInfo', JSON.stringify(info))
    } else {
      localStorage.removeItem('userInfo')
    }
  }

  function setToken(t) {
    token.value = t
    if (t) {
      localStorage.setItem('token', t)
    } else {
      localStorage.removeItem('token')
    }
  }

  function logout() {
    userInfo.value = null
    token.value = ''
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
  }

  function updateUserFromLocal() {
    const savedToken = localStorage.getItem('token')
    const savedUserInfo = localStorage.getItem('userInfo')
    if (savedToken) {
      token.value = savedToken
    }
    if (savedUserInfo) {
      try {
        userInfo.value = JSON.parse(savedUserInfo)
      } catch (e) {
        userInfo.value = null
      }
    }
  }

  async function login(username, password) {
    const res = await apiLogin({ username, password })
    if (res.status) {
      setToken(res.body.access_token)
      setUserInfo(res.body.userInfo)
      return true
    }
    return false
  }

  async function register(username, password, email) {
    const res = await apiRegister({ username, password, email })
    return res.status
  }

  async function fetchUserInfo() {
    const res = await apiGetUserInfo()
    if (res.status) {
      setUserInfo(res.body)
    }
    return res.body
  }

  return {
    userInfo,
    token,
    isLogin,
    setUserInfo,
    setToken,
    logout,
    updateUserFromLocal,
    login,
    register,
    fetchUserInfo
  }
})
