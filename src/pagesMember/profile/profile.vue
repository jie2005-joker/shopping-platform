<script setup lang="ts">
import { getProfile, updateProfile } from '@/services/user'
import { useMemberStore } from '@/stores/modules/member'
import { onLoad } from '@dcloudio/uni-app'
import { ref, onMounted } from 'vue'
const memberStore = useMemberStore()
// 获取屏幕边界到安全区域距离
const { safeAreaInsets } = uni.getSystemInfoSync()
const person = ref({})
onLoad(async () => {
  const profile = await getProfile()
  // memberStore.setProfile(profile)
  // console.log(profile)
  person.value = profile.result
})

// 更新头像
const updateAvatar = () => {
  uni.chooseMedia({
    count: 1,
    mediaType: ['image'],
    success: (res) => {
      // console.log(res)
      const { tempFilePath } = res.tempFiles[0]
      uni.uploadFile({
        url: '/member/profile/avatar',
        name: 'file',
        filePath: tempFilePath,
        success: (success) => {
          // console.log(success)
          if (success.statusCode === 200) {
            const avatar = JSON.parse(success.data).result.avatar
            person.value.avatar = avatar
            memberStore.profile.avatar = avatar
            uni.showToast({
              title: '更换成功',
              icon: 'success',
            })
          } else {
            uni.showToast({
              title: '更换失败',
              icon: 'error',
            })
          }
        },
      })
    },
  })
}

// 性别修改
const handleGenderChange = (e) => {
  person.value.gender = e.detail.value
  // console.log(person.value)
}

// 生日修改
const today = ref('')

onMounted(() => {
  today.value = new Date().toISOString().slice(0, 10)
})
const handleBirthdayChange = (e) => {
  person.value.birthday = e.detail.value
  // console.log(person.value)
}

// 城市修改
const code = ref([])
const handleRegionChange = (e) => {
  person.value.fullLocation = e.detail.value.join(' ')
  // console.log(person.value)
  // console.log(e.detail)
  code.value = e.detail.code
}
// 提交表单
const submitForm = async () => {
  const { nickname, gender, birthday, profession } = person.value
  const res = await updateProfile({
    nickname,
    gender,
    birthday,
    provinceCode: code.value[0],
    cityCode: code.value[1],
    countyCode: code.value[2],
    profession,
  })
  // console.log(res)
  memberStore.profile.nickname = res.result.nickname
  uni.showToast({
    title: '保存成功',
    icon: 'success',
  })
  setTimeout(() => {
    uni.navigateBack()
  }, 1000)
}
</script>

<template>
  <view class="viewport">
    <!-- 导航栏 -->
    <view class="navbar" :style="{ paddingTop: safeAreaInsets?.top + 'px' }">
      <!-- #ifdef MP-WEIXIN -->
      <navigator
        open-type="switchTab"
        url="/pages/my/my"
        class="back icon-left"
        hover-class="none"
      ></navigator>
      <!-- #endif -->
      <view class="title">个人信息</view>
    </view>
    <!-- 头像 -->
    <view class="avatar">
      <view class="avatar-content" @tap="updateAvatar">
        <image class="image" :src="person.avatar || ''" mode="aspectFill" />
        <text class="text">点击修改头像</text>
      </view>
    </view>
    <!-- 表单 -->
    <view class="form">
      <!-- 表单内容 -->
      <view class="form-content">
        <view class="form-item">
          <text class="label">账号</text>
          <text class="account">{{ person.account || '' }}</text>
        </view>
        <view class="form-item">
          <text class="label">昵称</text>
          <input class="input" type="text" placeholder="请填写昵称" v-model="person.nickname" />
        </view>
        <view class="form-item">
          <text class="label">性别</text>
          <radio-group @change="handleGenderChange">
            <label class="radio">
              <radio value="男" color="#27ba9b" :checked="person.gender === '男'" />
              男
            </label>
            <label class="radio">
              <radio value="女" color="#27ba9b" :checked="person.gender === '女'" />
              女
            </label>
          </radio-group>
        </view>
        <view class="form-item">
          <text class="label">生日</text>
          <picker
            @change="handleBirthdayChange"
            class="picker"
            mode="date"
            start="1900-01-01"
            :end="today"
            :value="person.birthday || ''"
          >
            <view v-if="person.birthday">{{ person.birthday }}</view>
            <view class="placeholder" v-else>请选择日期</view>
          </picker>
        </view>
        <view class="form-item">
          <text class="label">城市</text>
          <picker
            class="picker"
            mode="region"
            :value="person.fullLocation"
            @change="handleRegionChange"
          >
            <view v-if="person.fullLocation">{{ person.fullLocation }}</view>
            <view class="placeholder" v-else>请选择城市</view>
          </picker>
        </view>
        <view class="form-item">
          <text class="label">职业</text>
          <input class="input" type="text" placeholder="请填写职业" v-model="person.profession" />
        </view>
      </view>
      <!-- 提交按钮 -->
      <button class="form-button" @tap="submitForm">保 存</button>
    </view>
  </view>
</template>

<style lang="scss">
page {
  background-color: #f4f4f4;
}

.viewport {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-image: url(https://pcapi-xiaotuxian-front-devtest.itheima.net/miniapp/images/order_bg.png);
  background-size: auto 420rpx;
  background-repeat: no-repeat;
}

// 导航栏
.navbar {
  position: relative;

  .title {
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 16px;
    font-weight: 500;
    color: #fff;
  }

  .back {
    position: absolute;
    height: 40px;
    width: 40px;
    left: 0;
    font-size: 20px;
    color: #fff;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}

// 头像
.avatar {
  text-align: center;
  width: 100%;
  height: 260rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  .image {
    width: 160rpx;
    height: 160rpx;
    border-radius: 50%;
    background-color: #eee;
  }

  .text {
    display: block;
    padding-top: 20rpx;
    line-height: 1;
    font-size: 26rpx;
    color: #fff;
  }
}

// 表单
.form {
  background-color: #f4f4f4;

  &-content {
    margin: 20rpx 20rpx 0;
    padding: 0 20rpx;
    border-radius: 10rpx;
    background-color: #fff;
  }

  &-item {
    display: flex;
    height: 96rpx;
    line-height: 46rpx;
    padding: 25rpx 10rpx;
    background-color: #fff;
    font-size: 28rpx;
    border-bottom: 1rpx solid #ddd;

    &:last-child {
      border: none;
    }

    .label {
      width: 180rpx;
      color: #333;
    }

    .account {
      color: #666;
    }

    .input {
      flex: 1;
      display: block;
      height: 46rpx;
    }

    .radio {
      margin-right: 20rpx;
    }

    .picker {
      flex: 1;
    }
    .placeholder {
      color: #808080;
    }
  }

  &-button {
    height: 80rpx;
    text-align: center;
    line-height: 80rpx;
    margin: 30rpx 20rpx;
    color: #fff;
    border-radius: 80rpx;
    font-size: 30rpx;
    background-color: #27ba9b;
  }
}
</style>
