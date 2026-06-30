<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-left">
        <h1>Quark H5</h1>
        <p class="subtitle">可视化 H5 页面编辑器</p>
      </div>
      <div class="login-right">
        <el-form ref="loginForm" :model="form" :rules="rules" label-position="top" class="login-form">
          <h2 class="form-title">{{ isLogin ? '登录' : '注册' }}</h2>
          <el-form-item label="用户名" prop="username">
            <el-input v-model="form.username" placeholder="请输入用户名" />
          </el-form-item>
          <el-form-item v-if="!isLogin" label="邮箱" prop="email">
            <el-input v-model="form.email" placeholder="请输入邮箱" />
          </el-form-item>
          <el-form-item label="密码" prop="password">
            <el-input v-model="form.password" type="password" placeholder="请输入密码" show-password />
          </el-form-item>
          <el-form-item v-if="!isLogin" label="确认密码" prop="confirmPassword">
            <el-input v-model="form.confirmPassword" type="password" placeholder="请再次输入密码" show-password />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" class="submit-btn" :loading="loading" @click="handleSubmit">
              {{ isLogin ? '登录' : '注册' }}
            </el-button>
          </el-form-item>
          <div class="switch-text">
            <span @click="isLogin = !isLogin">
              {{ isLogin ? '还没有账号？去注册' : '已有账号？去登录' }}
            </span>
          </div>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()

const isLogin = ref(true)
const loading = ref(false)
const loginForm = ref(null)

const form = reactive({
  username: '',
  password: '',
  email: '',
  confirmPassword: ''
})

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 16, message: '长度在 6 到 16 个字符', trigger: 'blur' }
  ]
}

async function handleSubmit() {
  if (!loginForm.value) return
  try {
    await loginForm.value.validate()
  } catch {
    return
  }

  if (!isLogin.value && form.password !== form.confirmPassword) {
    ElMessage.error('两次密码输入不一致')
    return
  }

  loading.value = true
  try {
    if (isLogin.value) {
      const res = await userStore.login(form.username, form.password)
      if (res) {
        ElMessage.success('登录成功')
        router.push('/')
      }
    } else {
      const res = await userStore.register(form.username, form.password, form.email)
      if (res) {
        ElMessage.success('注册成功')
        isLogin.value = true
      }
    }
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.login-page {
  width: 100%;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-container {
  width: 900px;
  height: 500px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  display: flex;
  overflow: hidden;
}

.login-left {
  width: 45%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff;

  h1 {
    font-size: 42px;
    margin: 0;
  }

  .subtitle {
    font-size: 16px;
    opacity: 0.9;
    margin-top: 16px;
  }
}

.login-right {
  flex: 1;
  padding: 60px 50px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-form {
  width: 100%;
  max-width: 320px;
}

.form-title {
  text-align: center;
  margin-bottom: 32px;
  color: #303133;
}

.submit-btn {
  width: 100%;
}

.switch-text {
  text-align: center;
  color: #606266;
  font-size: 14px;
  cursor: pointer;

  &:hover {
    color: #409eff;
  }
}
</style>
