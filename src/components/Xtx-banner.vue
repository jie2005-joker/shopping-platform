<script setup lang="ts">
const props = defineProps({
  bannerList: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <view class="carousel">
    <swiper
      :autoplay="true"
      :interval="3000"
      circular
      indicator-dots
      indicator-active-color="#00bb99"
    >
      <swiper-item v-for="item in bannerList" :key="item.id">
        <navigator url="/pages/index/index" hover-class="none" class="navigator">
          <image mode="aspectFill" class="image" :src="item.imgUrl"></image>
        </navigator>
      </swiper-item>
    </swiper>
  </view>
</template>

<style lang="scss">
/* 轮播图 */
.carousel {
  height: 280rpx;
  position: relative;
  overflow: hidden;
  transform: translateY(0);
  background-color: #efefef;
  .navigator,
  .image {
    width: 100%;
    height: 100%;
  }
}
</style>
