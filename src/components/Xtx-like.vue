<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getGuessLikeList } from '@/services/home'

const pageParams = ref({
  page: 1,
  pageSize: 10,
})
const disableLoading = ref(false)
const isLoading = ref(false)
const guessLikeList = ref([])
const getLikeList = async () => {
  if (disableLoading.value) return
  if (isLoading.value) return
  // ✅ 加锁防止重复请求
  disableLoading.value = true
  const res = await getGuessLikeList(pageParams.value)
  guessLikeList.value.push(...res.result.items)
  if (pageParams.value.page < res.result.pages) {
    pageParams.value.page++
    disableLoading.value = false // ✅ 还有更多，解锁
  } else {
    uni.showToast({
      title: '没有更多了',
      icon: 'none',
    })
    isLoading.value = true // ✅ 最后一页，保持锁定状态
    // 最后一页保持 true，不再请求
  }
}

const resetData = () => {
  pageParams.value.page = 1
  disableLoading.value = false
  guessLikeList.value = []
}

onMounted(async () => {
  getLikeList()
})

defineExpose({
  getLikeList,
  resetData,
})
</script>

<template>
  <!-- 猜你喜欢 -->
  <view class="caption">
    <text class="text">猜你喜欢</text>
  </view>
  <view class="guess">
    <navigator
      class="guess-item"
      v-for="item in guessLikeList"
      :key="item.id"
      :url="`/pages/detail/detail?id=${item.id}`"
    >
      <image class="image" mode="aspectFill" :src="item.picture"></image>
      <view class="name"> {{ item.name }}</view>
      <view class="price">
        <text class="small">¥</text>
        <text>{{ item.price }}</text>
      </view>
    </navigator>
  </view>
  <view class="loading-text"> {{ isLoading ? '没有更多了' : '加载中...' }} </view>
</template>

<style lang="scss">
:host {
  display: block;
}
/* 分类标题 */
.caption {
  display: flex;
  justify-content: center;
  line-height: 1;
  padding: 36rpx 0 40rpx;
  font-size: 32rpx;
  color: #262626;
  .text {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0 28rpx 0 30rpx;

    &::before,
    &::after {
      content: '';
      width: 20rpx;
      height: 20rpx;
      background-image: url(@/static/images/bubble.png);
      background-size: contain;
      margin: 0 10rpx;
    }
  }
}

/* 猜你喜欢 */
.guess {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 0 20rpx;
  .guess-item {
    width: 345rpx;
    padding: 24rpx 20rpx 20rpx;
    margin-bottom: 20rpx;
    border-radius: 10rpx;
    overflow: hidden;
    background-color: #fff;
  }
  .image {
    width: 304rpx;
    height: 304rpx;
  }
  .name {
    height: 75rpx;
    margin: 10rpx 0;
    font-size: 26rpx;
    color: #262626;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .price {
    line-height: 1;
    padding-top: 4rpx;
    color: #cf4444;
    font-size: 26rpx;
  }
  .small {
    font-size: 80%;
  }
}
// 加载提示文字
.loading-text {
  text-align: center;
  font-size: 28rpx;
  color: #666;
  padding: 20rpx 0;
}
</style>
