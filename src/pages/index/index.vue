<script setup lang="ts">
import customNavbar from './components/customNavbar.vue'
import { getBannerList } from '@/services/home'

import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import categoryPanel from './components/categoryPanel.vue'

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
    <!-- 轮播图 -->
    <Xtx-banner :bannerList="bannerList" />
    <!-- 分类面板 -->
    <category-panel />
  </view>
</template>

<style lang="scss">
page {
  background-color: #f7f7f7;
}
</style>
