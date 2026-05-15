<template>
  <transition name="fade">
    <div v-if="visible" class="loading-bar" :style="{ width: progress + '%' }"></div>
  </transition>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const visible = ref(false)
const progress = ref(0)
let timer = null

// 模拟进度条
const startProgress = () => {
  visible.value = true
  progress.value = 0
  
  const tick = () => {
    progress.value += Math.random() * 10
    if (progress.value < 80) {
      timer = setTimeout(tick, 200)
    }
  }
  tick()
}

const finishProgress = () => {
  progress.value = 100
  setTimeout(() => {
    visible.value = false
    progress.value = 0
  }, 200)
}

// 监听路由变化
watch(
  () => route.path,
  () => {
    startProgress()
    // 页面加载完成后结束
    window.addEventListener('load', () => {
      finishProgress()
    }, { once: true })
  },
  { immediate: true }
)
</script>

<style scoped lang="scss">
.loading-bar {
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  background: linear-gradient(90deg, $xtxColor, $helpColor);
  z-index: 9999;
  transition: width 0.2s ease;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
