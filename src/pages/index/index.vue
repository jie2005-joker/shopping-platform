<script setup lang="ts">
import customNavbar from './components/customNavbar.vue'
import { getBannerList, getCategoryList, getHotList } from '@/services/home'
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import categoryPanel from './components/categoryPanel.vue'
import hotRecommend from './components/hotRecommend.vue'
import homeSkeleton from './components/homeSkeleton.vue'
const bannerList = ref([])
const likeRef = ref(null)

const getBanner = async () => {
  const res = await getBannerList()
  bannerList.value = res.result || []
}

const categoryList = ref([])

const getCategory = async () => {
  const res = await getCategoryList()
  // console.log(res)
  categoryList.value = res.result || []
}

const hotList = ref([])
const getHot = async () => {
  const res = await getHotList()
  // console.log(res)
  hotList.value = res.result || []
}

const isLoading = ref(false)
onLoad(async () => {
  isLoading.value = true
  await getBanner()
  await getCategory()
  await getHot()
  isLoading.value = false
})

const page = ref(1)

const loadMore = () => {
  likeRef.value?.getLikeList()
}

const isTrigger = ref(false)
const refresh = async () => {
  isTrigger.value = true
  await Promise.all([getBanner(), getCategory(), getHot(), likeRef.value?.resetData()])
  isTrigger.value = false
}
</script>

<template>
  <view class="index">
    <!-- 导航栏 -->
    <custom-navbar />
    <scroll-view
      scroll-y
      class="scroll-view"
      @scrolltolower="loadMore"
      refresher-enabled
      @refresherrefresh="refresh"
      :refresher-triggered="isTrigger"
    >
      <!-- 骨架屏 -->
      <home-skeleton v-if="isLoading" />
      <template v-else>
        <!-- 轮播图 -->
        <Xtx-banner :bannerList="bannerList" />
        <!-- 分类面板 -->
        <category-panel :categoryList="categoryList" />
        <!-- 热门推荐 -->
        <hot-recommend :hotList="hotList" />
        <!-- 猜你喜欢 -->
        <Xtx-like ref="likeRef" />
      </template>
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
