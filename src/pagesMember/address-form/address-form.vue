<script setup lang="ts">
import { ref, watch } from 'vue'
import { addAddress, getAddressDetail, updateAddress } from '@/services/user'

// 表单数据
const form = ref({
  receiver: '', // 收货人
  contact: '', // 联系方式
  fullLocation: '', // 省市区(前端展示)
  provinceCode: '', // 省份编码(后端参数)
  cityCode: '', // 城市编码(后端参数)
  countyCode: '', // 区/县编码(后端参数)
  address: '', // 详细地址
  isDefault: 0, // 默认地址，1为是，0为否
})

const query = defineProps({
  id: {
    type: String,
    default: '',
  },
})

uni.setNavigationBarTitle({
  title: query.id ? '编辑地址' : '新增地址',
})

const loadAddressDetail = async (newId) => {
  const res = await getAddressDetail(newId)
  // console.log(res)
  const data = res.result
  form.value = {
    receiver: data.receiver,
    contact: data.contact,
    fullLocation: data.fullLocation,
    address: data.address,
    isDefault: data.isDefault,
  }
}

// 监听id变化，加载地址详情
watch(
  () => query.id,
  (newId) => {
    if (newId) {
      loadAddressDetail(newId)
      // console.log(newId)
    }
  },
  { immediate: true },
)

// 处理地区选择
const handleRegionChange = (e: any) => {
  // console.log(e.detail)
  form.value.fullLocation = e.detail.value.join(' ')
  const [provinceCode, cityCode, countyCode] = e.detail.code
  Object.assign(form.value, { provinceCode, cityCode, countyCode })
}

// 处理默认地址切换
const handleDefaultChange = (e: any) => {
  // console.log(e.detail)
  form.value.isDefault = e.detail.value ? 1 : 0
}

const formRef = ref()
const rules = {
  receiver: {
    rules: [{ required: true, errorMessage: '请填写收货人姓名' }],
  },
  contact: {
    rules: [
      { required: true, errorMessage: '请填写手机号码' },
      { pattern: /^1[3-9]\d{9}$/, errorMessage: '手机号码格式不正确' },
    ],
  },
  fullLocation: {
    rules: [{ required: true, errorMessage: '请选择所在地区' }],
  },
  address: {
    rules: [{ required: true, errorMessage: '请填写详细地址' }],
  },
}

// 处理表单提交
const handleSubmit = async (e: any) => {
  // console.log(e.detail.value)
  try {
    await formRef.value.validate()
    const { receiver, contact, provinceCode, cityCode, countyCode, address, isDefault } = form.value

    // 更新地址
    if (query.id) {
      await updateAddress(query.id, {
        receiver,
        contact,
        provinceCode,
        cityCode,
        countyCode,
        address,
        isDefault,
      })
      uni.showToast({
        title: '更新地址成功',
        icon: 'success',
      })
    }
    // 新增地址
    else {
      await addAddress({
        receiver,
        contact,
        provinceCode,
        cityCode,
        countyCode,
        address,
        isDefault,
      })
      uni.showToast({
        title: '新增地址成功',
        icon: 'success',
      })
    }
    // 1s后返回地址列表
    setTimeout(() => {
      uni.navigateTo({
        url: '/pagesMember/address/address',
      })
    }, 1000)
  } catch (error: any) {
    // console.log(error)
    uni.showToast({
      title: `请完善个人信息`,
      icon: 'error',
    })
  }
}
</script>

<template>
  <view class="page">
    <uni-forms ref="formRef" :rules="rules" :model="form" validate-trigger="blur">
      <view class="section">
        <!-- 收货人 -->
        <uni-forms-item name="receiver" class="field-item">
          <view class="field">
            <view class="field-icon icon-green">
              <uni-icons type="person" size="18" color="#0F6E56" />
            </view>
            <view class="field-body">
              <text class="field-label">收货人</text>
              <input
                class="field-input"
                v-model="form.receiver"
                placeholder="请填写收货人姓名"
                placeholder-class="field-placeholder"
              />
            </view>
          </view>
        </uni-forms-item>

        <!-- 手机号码 -->
        <uni-forms-item name="contact" class="field-item">
          <view class="field">
            <view class="field-icon icon-blue">
              <uni-icons type="phone" size="18" color="#185FA5" />
            </view>
            <view class="field-body">
              <text class="field-label">手机号码</text>
              <input
                class="field-input"
                v-model="form.contact"
                type="tel"
                placeholder="请填写收货人手机号码"
                placeholder-class="field-placeholder"
              />
            </view>
          </view>
        </uni-forms-item>

        <!-- 所在地区 -->
        <uni-forms-item name="fullLocation" class="field-item">
          <picker mode="region" :value="form.fullLocation.split(' ')" @change="handleRegionChange">
            <view class="field">
              <view class="field-icon icon-amber">
                <uni-icons type="location" size="18" color="#854F0B" />
              </view>
              <view class="field-body">
                <text class="field-label">所在地区</text>
                <text v-if="form.fullLocation" class="field-value">{{ form.fullLocation }}</text>
                <text v-else class="field-placeholder">请选择省 / 市 / 区(县)</text>
              </view>
              <uni-icons type="right" size="16" color="#ccc" />
            </view>
          </picker>
        </uni-forms-item>

        <!-- 详细地址 -->
        <uni-forms-item name="address" class="field-item field-item--last">
          <view class="field">
            <view class="field-icon icon-purple">
              <uni-icons type="home" size="18" color="#534AB7" />
            </view>
            <view class="field-body">
              <text class="field-label">详细地址</text>
              <input
                class="field-input"
                v-model="form.address"
                placeholder="街道、楼牌号等信息"
                placeholder-class="field-placeholder"
              />
            </view>
          </view>
        </uni-forms-item>
      </view>

      <!-- 默认地址 -->
      <view class="section section--switch">
        <view class="field-icon icon-green">
          <uni-icons type="flag" size="18" color="#0F6E56" />
        </view>
        <view class="switch-body">
          <text class="switch-label">设为默认地址</text>
          <text class="switch-sub">下次购物将优先使用此地址</text>
        </view>
        <switch
          color="#1D9E75"
          :checked="form.isDefault === 1"
          @change="handleDefaultChange"
          style="transform: scale(0.85)"
        />
      </view>

      <!-- 提交按钮 -->
      <view class="btn-wrap">
        <button class="save-btn" @click="handleSubmit">保存并使用</button>
        <text class="save-tip">地址信息将安全保存</text>
      </view>
    </uni-forms>
  </view>
</template>

<style lang="scss">
page {
  background-color: #f5f5f5;
}

.page {
  padding-bottom: 80rpx;
}

.section {
  background: #fff;
  border-radius: 24rpx;
  margin: 24rpx 24rpx 0;
  overflow: hidden;

  &--switch {
    display: flex;
    align-items: center;
    padding: 28rpx 32rpx;
    gap: 24rpx;
  }
}

// 每个表单项容器（覆盖 uni-forms-item 默认边距）
.field-item {
  margin-bottom: 0 !important;
  border-bottom: 1rpx solid #f0f0f0;

  &--last {
    border-bottom: none;
  }

  // 隐藏 uni-forms-item 自带 label
  .uni-forms-item__label {
    display: none;
  }

  .uni-forms-item__error {
    padding-left: 88rpx; // 与图标对齐
  }
}

.field {
  display: flex;
  align-items: center;
  padding: 28rpx 32rpx;
  gap: 24rpx;
}

.field-icon {
  width: 64rpx;
  height: 64rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &.icon-green {
    background: #e1f5ee;
  }
  &.icon-blue {
    background: #e6f1fb;
  }
  &.icon-amber {
    background: #faeeda;
  }
  &.icon-purple {
    background: #eeedfe;
  }
}

.field-body {
  flex: 1;
  min-width: 0;
}

.field-label {
  display: block;
  font-size: 22rpx;
  color: #999;
  margin-bottom: 6rpx;
}

.field-input,
.field-value {
  display: block;
  width: 100%;
  font-size: 28rpx;
  color: #333;
  line-height: 1.4;
}

.field-placeholder {
  font-size: 28rpx;
  color: #ccc;
}

.switch-body {
  flex: 1;
}

.switch-label {
  display: block;
  font-size: 28rpx;
  color: #333;
}

.switch-sub {
  display: block;
  font-size: 22rpx;
  color: #999;
  margin-top: 6rpx;
}

.btn-wrap {
  padding: 48rpx 24rpx 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.save-btn {
  width: 100%;
  height: 96rpx;
  line-height: 96rpx;
  background-color: #27ba9b !important;
  color: #fff !important;
  border-radius: 20rpx !important;
  font-size: 30rpx;
  font-weight: 500;
  border: none;
  letter-spacing: 2rpx;
}

.save-tip {
  font-size: 22rpx;
  color: #bbb;
  margin-top: 20rpx;
}
</style>
