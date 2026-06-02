<template>
  <view class="page">
    <!-- 搜索栏 -->
    <view class="search-bar">
      <view class="search-input-wrap">
        <uni-icons type="search" size="16" color="#888" />
        <input
          class="search-input"
          v-model="keyword"
          placeholder="搜索商品名称..."
          confirm-type="search"
          @confirm="doSearch"
          @input="onInput"
        />
        <uni-icons v-if="keyword" type="clear" size="16" color="#888" @click="clearKeyword" />
      </view>
      <button class="search-btn" @tap="doSearch">搜索</button>
    </view>

    <!-- 分类标签 -->
    <scroll-view class="tags-scroll" scroll-x>
      <view class="tags">
        <view
          v-for="cat in categories"
          :key="cat"
          class="tag"
          :class="{ active: activeCat === cat }"
          @tap="selectCat(cat)"
        >
          {{ cat }}
        </view>
      </view>
    </scroll-view>

    <!-- 工具栏：数量 + 排序 -->
    <view class="toolbar">
      <text class="count">共 {{ total }} 件商品</text>
      <view class="sort-wrap">
        <view
          v-for="(s, index) in sortOptions"
          :key="index"
          class="sort-btn"
          :class="{ active: activeSortIndex === index }"
          @tap="selectSort(index)"
        >
          {{ s.label }}
        </view>
      </view>
    </view>

    <!-- 商品列表 -->
    <view v-if="!loading && goodsList.length" class="grid">
      <view v-for="item in goodsList" :key="item.id" class="card" @tap="goDetail(item)">
        <view class="card-img-wrap">
          <image class="card-img" :src="item.image" mode="aspectFill" />
          <view v-if="item.badge" class="badge" :class="'badge-' + item.badge">
            {{ badgeText[item.badge] }}
          </view>
        </view>
        <view class="card-body">
          <text class="card-name">{{ item.name }}</text>
          <view class="card-meta">
            <text class="stars">{{ renderStars(item.rating) }}</text>
            <text class="review-cnt">({{ item.reviews }})</text>
          </view>
          <view class="card-price">
            <text class="price-cur">¥{{ item.price }}</text>
            <text v-if="item.oriPrice" class="price-ori">¥{{ item.oriPrice }}</text>
          </view>
        </view>
        <button class="add-btn" @tap.stop="addToCart(item)">加入购物车</button>
      </view>
    </view>

    <!-- 加载中 -->
    <view v-if="loading" class="state-box">
      <uni-load-more status="loading" />
    </view>

    <!-- 空状态 -->
    <view v-if="!loading && !goodsList.length" class="state-box">
      <uni-icons type="search" size="48" color="#ccc" />
      <text class="empty-text">没有找到相关商品</text>
    </view>

    <!-- 上拉加载更多 -->
    <uni-load-more v-if="!loading && goodsList.length" :status="loadMoreStatus" />
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { searchGoods } from '@/services/home'

// ===================== 类型 =====================
// ===================== 常量 =====================
const categories = ['全部', '手机数码', '服装鞋帽', '家居生活', '美食零食', '运动户外', '图书文具']

// sortField 取值: publishTime | orderNum | price | evaluateNum
// sortMethod: asc | desc
const sortOptions = [
  { label: '综合', sortField: 'publishTime', sortMethod: 'desc' },
  { label: '价格↑', sortField: 'price', sortMethod: 'asc' },
  { label: '价格↓', sortField: 'price', sortMethod: 'desc' },
  { label: '销量', sortField: 'orderNum', sortMethod: 'desc' },
  { label: '评价', sortField: 'evaluateNum', sortMethod: 'desc' },
]

const badgeText: Record<string, string> = {
  hot: '热销',
  new: '新品',
  sale: '优惠',
}

// ===================== 状态 =====================
const keyword = ref('')
const activeCat = ref('全部')
const activeCatId = ref('') // 对应接口的 categoryId
const activeSortIndex = ref(0) // sortOptions 下标
const onlyDiscount = ref(false) // 只显示特惠
const goodsList = ref([])
const loading = ref(false)
const total = ref(0)
const page = ref(1)
const pageSize = 10
const loadMoreStatus = ref<'more' | 'loading' | 'noMore'>('more')

async function fetchGoods(reset = false) {
  if (loading.value) return
  if (loadMoreStatus.value === 'noMore' && !reset) return

  loading.value = true

  if (reset) {
    page.value = 1
    goodsList.value = []
    loadMoreStatus.value = 'more'
  }

  const sort = sortOptions[activeSortIndex.value]

  try {
    const res = await searchGoods({
      data: {
        page: page.value,
        pageSize,
        keyword: keyword.value || undefined,
        categoryId: activeCatId.value || undefined,
        sortField: sort.sortField,
        sortMethod: sort.sortMethod,
        onlyDiscount: onlyDiscount.value || undefined,
      },
    })
    console.log('搜索结果', res)
    // TODO: 根据接口实际返回结构调整以下字段
    const data = res.data
    const list = data.list ?? []
    total.value = data.total ?? 0

    goodsList.value = reset ? list : [...goodsList.value, ...list]

    if (goodsList.value.length >= total.value) {
      loadMoreStatus.value = 'noMore'
    } else {
      page.value++
      loadMoreStatus.value = 'more'
    }
  } catch (e) {
    uni.showToast({ title: '请求失败，请重试', icon: 'none' })
  } finally {
    loading.value = false
  }
}

// ===================== 操作 =====================
function doSearch() {
  uni.hideKeyboard()
  fetchGoods(true)
}

function clearKeyword() {
  keyword.value = ''
  fetchGoods(true)
}

function selectCat(cat: string, catId = '') {
  activeCat.value = cat
  activeCatId.value = catId // TODO: 传入真实 categoryId
  fetchGoods(true)
}

function selectSort(index: number) {
  activeSortIndex.value = index
  fetchGoods(true)
}

function toggleDiscount() {
  onlyDiscount.value = !onlyDiscount.value
  fetchGoods(true)
}

function goDetail(item: GoodsItem) {
  uni.navigateTo({ url: `/pages/goods/detail?id=${item.id}` }) // TODO: 替换详情页路径
}

function addToCart(item: GoodsItem) {
  // TODO: 对接购物车接口或 store
  uni.showToast({ title: '已加入购物车', icon: 'success' })
}

// ===================== 工具 =====================
function renderStars(rating: number) {
  const full = Math.floor(rating)
  let s = ''
  for (let i = 0; i < 5; i++) s += i < full ? '★' : '☆'
  return s
}

// ===================== 上拉加载 =====================
onMounted(() => {
  fetchGoods(true)
})

// 页面上拉触底（需在 pages.json 对应页面开启 onReachBottom）
// 如果用的是组件内部写法，改用 scroll-view 的 @scrolltolower
defineExpose({
  onReachBottom() {
    if (loadMoreStatus.value === 'more') fetchGoods()
  },
})
</script>

<style scoped lang="scss">
.page {
  background: #f5f5f5;
  min-height: 100vh;
  padding-bottom: 40rpx;
}

/* 搜索栏 */
.search-bar {
  display: flex;
  align-items: center;
  gap: 16rpx;
  padding: 20rpx 24rpx;
  background: #fff;
}
.search-input-wrap {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12rpx;
  background: #f5f5f5;
  border-radius: 40rpx;
  padding: 0 20rpx;
  height: 72rpx;
}
.search-input {
  flex: 1;
  font-size: 28rpx;
  color: #333;
  background: transparent;
}
.search-btn {
  flex-shrink: 0;
  height: 72rpx;
  line-height: 72rpx;
  padding: 0 32rpx;
  background: #1677ff;
  color: #fff;
  border-radius: 40rpx;
  font-size: 28rpx;
  border: none;
}

/* 分类标签 */
.tags-scroll {
  background: #fff;
  white-space: nowrap;
  padding: 0 24rpx 20rpx;
}
.tags {
  display: inline-flex;
  gap: 16rpx;
  padding-top: 16rpx;
}
.tag {
  display: inline-block;
  padding: 10rpx 28rpx;
  border-radius: 999rpx;
  font-size: 26rpx;
  color: #666;
  background: #f5f5f5;
  white-space: nowrap;
  &.active {
    background: #e6f0ff;
    color: #1677ff;
  }
}

/* 工具栏 */
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16rpx 24rpx;
  background: #fff;
  margin-top: 16rpx;
}
.count {
  font-size: 24rpx;
  color: #999;
}
.sort-wrap {
  display: flex;
  gap: 12rpx;
}
.sort-btn {
  padding: 8rpx 20rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
  color: #666;
  background: #f5f5f5;
  &.active {
    color: #1677ff;
    background: #e6f0ff;
  }
}

/* 商品网格 */
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16rpx;
  padding: 16rpx 24rpx;
}
.card {
  background: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.card-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
}
.card-img {
  width: 100%;
  height: 100%;
}
.badge {
  position: absolute;
  top: 12rpx;
  left: 12rpx;
  padding: 4rpx 14rpx;
  border-radius: 8rpx;
  font-size: 20rpx;
  &.badge-hot {
    background: #fff7e6;
    color: #d46b08;
  }
  &.badge-new {
    background: #f6ffed;
    color: #389e0d;
  }
  &.badge-sale {
    background: #fff1f0;
    color: #cf1322;
  }
}
.card-body {
  padding: 16rpx 20rpx 12rpx;
  flex: 1;
}
.card-name {
  font-size: 26rpx;
  color: #333;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.card-meta {
  display: flex;
  align-items: center;
  gap: 6rpx;
  margin-top: 8rpx;
}
.stars {
  font-size: 22rpx;
  color: #fa8c16;
}
.review-cnt {
  font-size: 22rpx;
  color: #999;
}
.card-price {
  display: flex;
  align-items: baseline;
  gap: 10rpx;
  margin-top: 10rpx;
}
.price-cur {
  font-size: 32rpx;
  font-weight: 600;
  color: #e4393c;
}
.price-ori {
  font-size: 22rpx;
  color: #bbb;
  text-decoration: line-through;
}
.add-btn {
  margin: 0 20rpx 20rpx;
  height: 64rpx;
  line-height: 64rpx;
  font-size: 26rpx;
  background: #fff7e6;
  color: #fa8c16;
  border-radius: 40rpx;
  border: none;
  text-align: center;
}

/* 空状态 / 加载 */
.state-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 120rpx 0;
  gap: 24rpx;
}
.empty-text {
  font-size: 28rpx;
  color: #bbb;
}
</style>
