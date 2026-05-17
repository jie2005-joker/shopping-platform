<script setup lang="ts">
import { responseInterceptor } from '@/utils/http'
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import customNavbar from './components/customNavbar.vue'

const bannerList = ref([])

onLoad(async () => {
  const res = await responseInterceptor({
    url: '/home/banner',
    method: 'GET',
  })
  console.log(res)
  bannerList.value = res.result || []
})
</script>

<template>
  <view class="index">
    <custom-navbar />
    <swiper
      class="swiper-container"
      :autoplay="true"
      :interval="3000"
      :duration="500"
      circular
      indicator-dots
    >
      <swiper-item v-for="item in bannerList" :key="item.id">
        <image :src="item.imgUrl" :height="200" :width="750" />
      </swiper-item>
    </swiper>
  </view>
</template>

<style lang="scss">
.swiper-container {
  height: 400rpx;
  width: 750rpx;
}
</style>
