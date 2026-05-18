<script setup lang="ts">
import customNavbar from './components/customNavbar.vue'
import { getBannerList } from '@/services/home'

import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import categoryPanel from './components/categoryPanel.vue'
import hotRecommend from './components/hotRecommend.vue'
const bannerList = ref([])

onLoad(async () => {
  const res = await getBannerList()
  // console.log(res)
  bannerList.value = res.result || []
})
</script>

<template>
  <view class="index">
    <!-- 导航栏 -->
    <custom-navbar />
    <scroll-view scroll-y class="scroll-view">
      <!-- 轮播图 -->
      <Xtx-banner :bannerList="bannerList" />
      <!-- 分类面板 -->
      <category-panel />
      <!-- 热门推荐 -->
      <hot-recommend />
      <!-- 猜你喜欢 -->
      <Xtx-like />
    </scroll-view>
  </view>
</template>

<style lang="scss">
page {
  background-color: #f7f7f7;
  height: 100%;
  display: flex;
  flex-direction: column;
}
.index {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.scroll-view {
  flex: 1;
  height: 0;
}
</style>
