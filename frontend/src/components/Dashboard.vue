<template>
  <div class="form-container dashboard">
    <h2 class="title">ยินดีต้อนรับ</h2>
    
    <div class="welcome-message">
      สวัสดี, {{ username }}!
    </div>
    
    <div class="user-info">
      <h3>ข้อมูลผู้ใช้</h3>
      <p><strong>ชื่อผู้ใช้:</strong> {{ userProfile.username }}</p>
      <p><strong>ID:</strong> {{ userProfile.id }}</p>
      <p><strong>สมัครเมื่อ:</strong> {{ formatDate(userProfile.created_at) }}</p>
    </div>
    
    <div class="token-info">
      <h3>Token JWT</h3>
      <p style="word-break: break-all; font-size: 0.8rem; color: #666;">
        {{ token.substring(0, 50) }}...
      </p>
      <p><small>Token จะหมดอายุใน 24 ชั่วโมง</small></p>
    </div>
    
    <button class="btn btn-secondary" @click="handleLogout">
      ออกจากระบบ
    </button>
    
    <div v-if="error" class="error">{{ error }}</div>
  </div>
</template>

<script>
import { useAuthStore } from '../store'
import { authAPI } from '../services/api'

export default {
  name: 'Dashboard',
  data() {
    return {
      userProfile: {
        username: '',
        id: '',
        created_at: ''
      },
      error: ''
    }
  },
  computed: {
    username() {
      const authStore = useAuthStore()
      return authStore.username
    },
    token() {
      const authStore = useAuthStore()
      return authStore.token
    }
  },
  async mounted() {
    await this.fetchProfile()
  },
  methods: {
    async fetchProfile() {
      try {
        const response = await authAPI.getProfile()
        this.userProfile = response.data
      } catch (error) {
        this.error = 'ไม่สามารถโหลดข้อมูลผู้ใช้ได้'
        console.error('Profile fetch error:', error)
      }
    },
    handleLogout() {
      const authStore = useAuthStore()
      authStore.logout()
      this.$router.push('/login')
    },
    formatDate(dateString) {
      if (!dateString) return ''
      const date = new Date(dateString)
      return date.toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  }
}
</script>

<style scoped>
.token-info {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 5px;
  margin: 1rem 0;
}

.token-info h3 {
  margin-bottom: 0.5rem;
  color: #333;
}
</style>