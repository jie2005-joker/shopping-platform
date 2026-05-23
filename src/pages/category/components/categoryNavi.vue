<script setup lang="ts">
// 自定义导航条组件
const { statusBarHeight } = uni.getSystemInfoSync()
// console.log(statusBarHeight)
</script>

<template>
  <view class="navbar" :style="{ paddingTop: statusBarHeight + 'px' }">
    <view class="title">分类</view>
    <!-- <view class="title">商品分类</view> -->
  </view>
</template>

<style lang="scss">
/* 自定义导航条 */
.navbar {
  background-image: url(@/static/images/navigator_bg.png);
  background-size: cover;
  position: relative;
  display: flex;
  flex-direction: column;

  // padding-top: 20px;
  .title {
    font-size: 32rpx;
    color: #fff;
    text-align: center;
    line-height: 64rpx;
    padding-top: 20rpx;
  }
}
</style>
