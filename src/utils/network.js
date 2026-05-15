// 网络状态检测工具
import { ref, onMounted, onUnmounted } from 'vue'

// 网络状态
export const useNetworkStatus = () => {
  const isOnline = ref(navigator.onLine)
  const isOffline = ref(!navigator.onLine)

  const handleOnline = () => {
    isOnline.value = true
    isOffline.value = false
  }

  const handleOffline = () => {
    isOnline.value = false
    isOffline.value = true
  }

  onMounted(() => {
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
  })

  onUnmounted(() => {
    window.removeEventListener('online', handleOnline)
    window.removeEventListener('offline', handleOffline)
  })

  return {
    isOnline,
    isOffline
  }
}

// 检查 API 可访问性
export const checkApiStatus = async (baseUrl) => {
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 5000)
    
    const response = await fetch(baseUrl, {
      method: 'HEAD',
      signal: controller.signal
    })
    
    clearTimeout(timeoutId)
    return response.ok
  } catch (error) {
    return false
  }
}
