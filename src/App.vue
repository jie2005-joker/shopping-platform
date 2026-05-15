<script setup>
</script>

<template>
  <div id="app">
    <!-- 路由加载进度条 -->
    <LoadingBar />
    
    <!-- 网络状态提示 -->
    <NetworkStatus />
    
    <!-- 主内容区 -->
    <RouterView />
  </div>
</template>

<style scoped lang="scss">
#app {
  width: 100%;
  min-height: 100vh;
}
</style>
