<script setup lang="ts">
import { useMemberStore } from '@/stores'

const memberStore = useMemberStore()

import { responseInterceptor } from '@/utils/http'

const test = async () => {
  const res = await responseInterceptor({
    url: '/member/profile',
    method: 'GET',
  })
  console.log(res)
}
</script>

<template>
  <view class="my">
    <view>会员信息：{{ memberStore.profile }}</view>
    <button
      @tap="
        memberStore.setProfile({
          nickname: '黑马先锋',
        })
      "
      size="mini"
      plain
      type="primary"
    >
      保存用户信息
    </button>
    <button @tap="memberStore.clearProfile()" size="mini" plain type="warn">清理用户信息</button>
    <button @click="test">测试请求</button>
  </view>
</template>

<style lang="scss">
//
</style>
