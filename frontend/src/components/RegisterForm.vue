<template>
  <div class="form-container">
    <h2 class="title">สมัครสมาชิก</h2>
    
    <form @submit.prevent="handleRegister">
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
      
      <div class="form-group">
        <label for="confirmPassword">ยืนยันรหัสผ่าน:</label>
        <input
          type="password"
          id="confirmPassword"
          v-model="form.confirmPassword"
          required
        />
      </div>
      
      <button type="submit" class="btn btn-primary" :disabled="loading">
        {{ loading ? 'กำลังสมัครสมาชิก...' : 'สมัครสมาชิก' }}
      </button>
      
      <button 
        type="button" 
        class="btn btn-secondary" 
        @click="$router.push('/login')"
      >
        กลับไปหน้าเข้าสู่ระบบ
      </button>
      
      <div v-if="error" class="error">{{ error }}</div>
      <div v-if="success" class="success">{{ success }}</div>
    </form>
  </div>
</template>

<script>
import { authAPI } from '../services/api'

export default {
  name: 'RegisterForm',
  data() {
    return {
      form: {
        username: '',
        password: '',
        confirmPassword: ''
      },
      loading: false,
      error: '',
      success: ''
    }
  },
  methods: {
    async handleRegister() {
      this.loading = true
      this.error = ''
      this.success = ''
      
      // Client-side validation
      if (this.form.password !== this.form.confirmPassword) {
        this.error = 'รหัสผ่านไม่ตรงกัน'
        this.loading = false
        return
      }
      
      if (this.form.password.length < 6) {
        this.error = 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร'
        this.loading = false
        return
      }
      
      try {
        const response = await authAPI.register({
          username: this.form.username,
          password: this.form.password,
          confirm_password: this.form.confirmPassword
        })
        
        this.success = 'สมัครสมาชิกสำเร็จ! กำลังพาไปหน้าเข้าสู่ระบบ...'
        
        setTimeout(() => {
          this.$router.push('/login')
        }, 2000)
        
      } catch (error) {
        this.error = error.response?.data?.error || 'เกิดข้อผิดพลาดในการสมัครสมาชิก'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>