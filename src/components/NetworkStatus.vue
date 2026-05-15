<template>
  <transition name="slide-down">
    <div v-if="!isOnline" class="network-status offline">
      <el-icon><Warning /></el-icon>
      <span>网络连接已断开，请检查网络设置</span>
      <el-button size="small" @click="retry">重试</el-button>
    </div>
  </transition>
</template>

<script setup>
import { useNetworkStatus } from '@/utils/network'
import { Warning } from '@element-plus/icons-vue'

const { isOnline } = useNetworkStatus()

const retry = () => {
  window.location.reload()
}
</script>

<style scoped lang="scss">
.network-status {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  padding: 10px 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  z-index: 10000;
  color: #fff;
  font-size: 14px;
  
  &.offline {
    background: $warnColor;
  }
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from {
  transform: translateY(-100%);
  opacity: 0;
}

.slide-down-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}
</style>
