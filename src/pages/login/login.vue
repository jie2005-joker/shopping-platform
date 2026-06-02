<script setup lang="ts">
// import { onLoad } from '@dcloudio/uni-app'
import { loginByPhone, loginByPhoneSimple, loginByPassword } from '@/services/login'
import { useMemberStore } from '@/stores/modules/member'
import { ref } from 'vue'
const memberStore = useMemberStore()
//获取code参数
// let code = ''
// onLoad(async () => {
//   const res = await wx.login()
//   // console.log(res)
//   code = res.code
// })
// const onGetPhone = async (e: any) => {
//   console.log(e.detail)
//   const encryptedData = e.detail.encryptedData
//   const iv = e.detail.iv
//   console.log(code, encryptedData, iv)
//   const res = await loginByPhone({ code, encryptedData, iv })
//   console.log(res)
// }

// ifdef WEB
const formData = ref({
  username: '',
  password: '',
})
const loginRef = ref()
const rules = ref({
  username: [{ required: true, message: '请输入用户名/手机号码' }],
  password: [{ required: true, message: '请输入密码' }],
})
// 密码登录
const onLoginByPassword = async () => {
  // validate 返回 false 时会抛出异常，用 try/catch 处理
  try {
    await loginRef.value.validate()
    const res = await loginByPassword({
      account: formData.value.username,
      password: formData.value.password,
    })
    memberStore.setProfile(res.result)
    uni.showToast({
      title: '登录成功',
      icon: 'success',
    })
    setTimeout(() => {
      // uni.switchTab({ url: '/pages/my/my' })
      uni.navigateBack()
    }, 1000)
  } catch (err) {
    console.log('校验失败', err)
  }
}
// endif

// 模拟快捷登录
const onLoginSimple = async () => {
  const res = await loginByPhoneSimple('16650283812')
  // console.log(res)
  memberStore.setProfile(res.result)
  uni.showToast({
    title: '登录成功',
    icon: 'success',
  })
  setTimeout(() => {
    // uni.switchTab({ url: '/pages/my/my' })
    uni.navigateBack()
  }, 1000)
}
</script>

<template>
  <view class="viewport">
    <view class="logo">
      <image
        src="https://pcapi-xiaotuxian-front-devtest.itheima.net/miniapp/images/logo_icon.png"
      ></image>
    </view>
    <view class="login">
      <!-- 网页端表单登录 -->
      <!-- #ifdef WEB -->
      <uni-forms ref="loginRef" :rules="rules" :model="formData">
        <uni-forms-item name="username">
          <input
            class="input"
            type="text"
            placeholder="请输入用户名/手机号码"
            v-model="formData.username"
          />
        </uni-forms-item>
        <uni-forms-item name="password">
          <input
            class="input"
            type="password"
            placeholder="请输入密码"
            v-model="formData.password"
          />
        </uni-forms-item>
        <button class="button phone" @tap="onLoginByPassword">登录</button>
      </uni-forms>
      <!-- #endif -->

      <!-- 小程序端授权登录 -->
      <!-- #ifdef MP-WEIXIN -->
      <button class="button phone" open-type="getPhoneNumber" @getphonenumber="onGetPhone">
        <text class="icon icon-phone"></text>
        手机号快捷登录
      </button>
      <!-- #endif -->
      <view class="extra">
        <view class="caption">
          <text>其他登录方式</text>
        </view>
        <view class="options">
          <!-- 通用模拟登录 -->
          <button @tap="onLoginSimple">
            <text class="icon icon-phone">模拟快捷登录</text>
          </button>
        </view>
      </view>
      <view class="tips">登录/注册即视为你同意《服务条款》和《小兔鲜儿隐私协议》</view>
    </view>
  </view>
</template>

<style lang="scss">
page {
  height: 100%;
}

.viewport {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 20rpx 40rpx;
}

.logo {
  flex: 1;
  text-align: center;
  image {
    width: 220rpx;
    height: 220rpx;
    margin-top: 15vh;
  }
}

.login {
  display: flex;
  flex-direction: column;
  height: 60vh;
  padding: 40rpx 20rpx 20rpx;

  .input {
    width: 100%;
    height: 80rpx;
    font-size: 28rpx;
    border-radius: 72rpx;
    border: 1px solid #ddd;
    padding-left: 30rpx;
    margin-bottom: 20rpx;
  }

  .button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 80rpx;
    font-size: 28rpx;
    border-radius: 72rpx;
    color: #fff;
    .icon {
      font-size: 40rpx;
      margin-right: 6rpx;
    }
  }

  .phone {
    background-color: #28bb9c;
  }

  .wechat {
    background-color: #06c05f;
  }

  .extra {
    flex: 1;
    padding: 70rpx 70rpx 0;
    .caption {
      width: 440rpx;
      line-height: 1;
      border-top: 1rpx solid #ddd;
      font-size: 26rpx;
      color: #999;
      position: relative;
      text {
        transform: translate(-40%);
        background-color: #fff;
        position: absolute;
        top: -12rpx;
        left: 50%;
      }
    }

    .options {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: 70rpx;
      button {
        padding: 0;
        background-color: transparent;
      }
    }

    .icon {
      font-size: 24rpx;
      color: #444;
      display: flex;
      flex-direction: column;
      align-items: center;

      &::before {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 80rpx;
        height: 80rpx;
        margin-bottom: 6rpx;
        font-size: 40rpx;
        border: 1rpx solid #444;
        border-radius: 50%;
      }
    }
    .icon-weixin::before {
      border-color: #06c05f;
      color: #06c05f;
    }
  }
}

.tips {
  position: absolute;
  bottom: 80rpx;
  left: 20rpx;
  right: 20rpx;
  font-size: 22rpx;
  color: #999;
  text-align: center;
}
</style>
