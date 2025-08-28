<template>
  <div class="form-container">
    <h2 class="title">เข้าสู่ระบบ</h2>
    
    <form @submit.prevent="handleLogin">
      <div class="form-group">
        <label for="username">ชื่อผู้ใช้:</label>
        <input
          type="text"
          id="username"
          v-model="form.username"
          required
        />
      </div>
      
      <div class="form-group">
        <label for="password">รหัสผ่าน:</label>
        <input
          type="password"
          id="password"
          v-model="form.password"
          required
        />
      </div>
      
      <button type="submit" class="btn btn-primary" :disabled="loading">
        {{ loading ? 'กำลังเข้าสู่ระบบ...' : 'ลงชื่อเข้าใช้งาน' }}
      </button>
      
      <button 
        type="button" 
        class="btn btn-secondary" 
        @click="$router.push('/register')"
      >
        สมัครสมาชิก
      </button>
      
      <div v-if="error" class="error">{{ error }}</div>
      <div v-if="success" class="success">{{ success }}</div>
    </form>
  </div>
</template>

<script>
import { authAPI } from '../services/api'
import { useAuthStore } from '../store'

export default {
  name: 'LoginForm',
  data() {
    return {
      form: {
        username: '',
        password: ''
      },
      loading: false,
      error: '',
      success: ''
    }
  },
  methods: {
    async handleLogin() {
      this.loading = true
      this.error = ''
      this.success = ''
      
      try {
        const response = await authAPI.login(this.form)
        const { token, username } = response.data
        
        const authStore = useAuthStore()
        authStore.login(token, username)
        
        this.success = 'เข้าสู่ระบบสำเร็จ!'
        
        setTimeout(() => {
          this.$router.push('/dashboard')
        }, 1000)
        
      } catch (error) {
        this.error = error.response?.data?.error || 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>