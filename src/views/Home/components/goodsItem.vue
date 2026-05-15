<template>
  <RouterLink :to="'/details/' + goods.id" class="goods-item">
    <div class="image-wrapper">
      <img 
        v-if="goods.picture" 
        v-img-lazy="formatImageUrl(goods.picture)" 
        :alt="goods.name"
        @load="imageLoaded = true"
      />
      <Skeleton v-else type="image" width="160" height="160" />
    </div>
    <p class="name ellipsis">{{ goods.name || '加载中...' }}</p>
    <p class="desc ellipsis">{{ goods.desc || '' }}</p>
    <p class="price">&yen;{{ goods.price || '0' }}</p>
  </RouterLink>
</template>

<script setup>
import Skeleton from '@/components/Skeleton.vue'
import { formatImageUrl } from '@/utils/image'
import { ref } from 'vue'

defineProps({
  goods: {
    type: Object,
    default: () => ({})
  }
})

const imageLoaded = ref(false)
</script>

<style scoped lang="scss">
.goods-item {
  display: block;
  width: 100%;
  height: 100%;
  padding: 14.5px 26px 10px;
  box-sizing: border-box;
  border: 2px solid #fff;
  text-align: center;
  transition: all .5s;

  &:hover {
    border: 2px solid $xtxColor;
  }

  .image-wrapper {
    width: 160px;
    height: 160px;
    margin: 0 auto;
    position: relative;
  }

  img {
    width: 160px;
    height: 160px;
    object-fit: cover;
  }

  p {
    padding-top: 10px;
  }

  .name {
    font-size: 16px;
    width: 180px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .desc {
    color: #999;
    height: 29px;
    width: 150px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .price {
    color: $priceColor;
    font-size: 20px;
  }
}
</style>
