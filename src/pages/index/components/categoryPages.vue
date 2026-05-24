<template>
  <categoryskelenon v-if="isLoading" />
  <view class="container" v-else>
    <view class="box" v-for="item in categoryList.children" :key="item.id">
      <view class="sub-title">
        {{ item.name }}
      </view>
      <view class="content">
        <navigator
          v-for="subItem in item.goods"
          :key="subItem.id"
          class="item"
          :url="`/pages/detail/detail?id=${subItem.id}`"
        >
          <image :src="subItem.picture" mode="aspectFit" />
          <text class="name">{{ subItem.name }}</text>
          <text class="price"> <text class="unit">¥</text>{{ subItem.price }} </text>
        </navigator>
      </view>
    </view>
  </view>
</template>

<script setup>
import { onLoad } from '@dcloudio/uni-app'
import { getCategoryList } from '@/services/category'
import { ref } from 'vue'
import categoryskelenon from './categoryskelenon.vue'
const categoryList = ref({})
const isLoading = ref(false)
onLoad(async (options) => {
  isLoading.value = true
  const id = options.id
  const res = await getCategoryList()
  categoryList.value = res.result.find((item) => item.id === id)
  uni.setNavigationBarTitle({
    title: categoryList.value.name,
  })
  isLoading.value = false
})
</script>

<style scoped lang="scss">
.container {
  background-color: #f5f5f5;
}
.box {
  width: 100%;
  padding: 10rpx 20rpx;
  .sub-title {
    text-align: center;
    font-size: 32rpx;
    color: #00bc9a;
    margin-bottom: 20rpx;
    margin-top: 30rpx;
    font-weight: bold;
  }
  .content {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    column-gap: 20rpx;
    row-gap: 10rpx;
    .item {
      width: 48%;
      min-height: 350rpx;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      // gap: 10rpx;
      border: 2px solid transparent;
      border-radius: 10rpx;
      background-color: #fff;
      padding: 20rpx;
      image {
        width: 300rpx;
        height: 300rpx;
      }
      .name {
        // 单行文本超出部分省略号
        width: 90%;
        height: 50rpx;
        text-align: center;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 26rpx;
        margin-top: 20rpx;
      }
      .price {
        color: #cf4444;
        font-size: 30rpx;
        .unit {
          font-size: 25rpx;
          // color: #cf4444;
        }
      }
    }
  }
}
</style>
