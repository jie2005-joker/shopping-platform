<template name="skeleton">
  <view class="sk-container">
    <view class="index index">
      <scroll-view refresher-enabled="true" scroll-y="true" class="scroll-view scroll-view">
        <view is="components/Xtx-banner">
          <view class="carousel banner--carousel">
            <swiper
              circular="true"
              indicator-dots="true"
              autoplay="false"
              indicator-active-color="#00bb99"
              interval="3000"
              current="0"
            ></swiper>
          </view>
        </view>
        <view is="pages/index/components/categoryPanel">
          <view class="category categoryPanel--category">
            <navigator class="category-item categoryPanel--category-item" hover-class="none">
              <image class="icon categoryPanel--icon sk-image"></image>
              <text class="text categoryPanel--text sk-transparent sk-text-14-2857-768 sk-text"
                >居家</text
              >
            </navigator>
            <navigator class="category-item categoryPanel--category-item" hover-class="none">
              <image class="icon categoryPanel--icon sk-image"></image>
              <text class="text categoryPanel--text sk-transparent sk-text-14-2857-240 sk-text"
                >锦鲤</text
              >
            </navigator>
            <navigator class="category-item categoryPanel--category-item" hover-class="none">
              <image class="icon categoryPanel--icon sk-image"></image>
              <text class="text categoryPanel--text sk-transparent sk-text-14-2857-428 sk-text"
                >服饰</text
              >
            </navigator>
            <navigator class="category-item categoryPanel--category-item" hover-class="none">
              <image class="icon categoryPanel--icon sk-image"></image>
              <text class="text categoryPanel--text sk-transparent sk-text-14-2857-802 sk-text"
                >母婴</text
              >
            </navigator>
            <navigator class="category-item categoryPanel--category-item" hover-class="none">
              <image class="icon categoryPanel--icon sk-image"></image>
              <text class="text categoryPanel--text sk-transparent sk-text-14-2857-307 sk-text"
                >个护</text
              >
            </navigator>
            <navigator class="category-item categoryPanel--category-item" hover-class="none">
              <image class="icon categoryPanel--icon sk-image"></image>
              <text class="text categoryPanel--text sk-transparent sk-text-14-2857-609 sk-text"
                >严选</text
              >
            </navigator>
            <navigator class="category-item categoryPanel--category-item" hover-class="none">
              <image class="icon categoryPanel--icon sk-image"></image>
              <text class="text categoryPanel--text sk-transparent sk-text-14-2857-525 sk-text"
                >数码</text
              >
            </navigator>
            <navigator class="category-item categoryPanel--category-item" hover-class="none">
              <image class="icon categoryPanel--icon sk-image"></image>
              <text class="text categoryPanel--text sk-transparent sk-text-14-2857-982 sk-text"
                >运动</text
              >
            </navigator>
            <navigator class="category-item categoryPanel--category-item" hover-class="none">
              <image class="icon categoryPanel--icon sk-image"></image>
              <text class="text categoryPanel--text sk-transparent sk-text-14-2857-116 sk-text"
                >杂项</text
              >
            </navigator>
            <navigator class="category-item categoryPanel--category-item" hover-class="none">
              <image class="icon categoryPanel--icon sk-image"></image>
              <text class="text categoryPanel--text sk-transparent sk-text-14-2857-220 sk-text"
                >品牌</text
              >
            </navigator>
          </view>
        </view>
        <view is="pages/index/components/hotRecommend">
          <view class="panel hotRecommend--panel hot hotRecommend--hot">
            <view class="item hotRecommend--item">
              <view class="title hotRecommend--title">
                <text
                  class="title-text hotRecommend--title-text sk-transparent sk-text-14-2857-517 sk-text"
                  >特惠推荐</text
                >
                <text
                  class="title-desc hotRecommend--title-desc sk-transparent sk-text-14-2857-405 sk-text"
                  >精选全攻略</text
                >
              </view>
              <navigator class="cards hotRecommend--cards" hover-class="none">
                <image class="image hotRecommend--image sk-image" mode="aspectFit"></image>
                <image class="image hotRecommend--image sk-image" mode="aspectFit"></image>
              </navigator>
            </view>
            <view class="item hotRecommend--item">
              <view class="title hotRecommend--title">
                <text
                  class="title-text hotRecommend--title-text sk-transparent sk-text-14-2857-618 sk-text"
                  >爆款推荐</text
                >
                <text
                  class="title-desc hotRecommend--title-desc sk-transparent sk-text-14-2857-844 sk-text"
                  >最受欢迎</text
                >
              </view>
              <navigator class="cards hotRecommend--cards" hover-class="none">
                <image class="image hotRecommend--image sk-image" mode="aspectFit"></image>
                <image class="image hotRecommend--image sk-image" mode="aspectFit"></image>
              </navigator>
            </view>
            <view class="item hotRecommend--item">
              <view class="title hotRecommend--title">
                <text
                  class="title-text hotRecommend--title-text sk-transparent sk-text-14-2857-892 sk-text"
                  >一站买全</text
                >
                <text
                  class="title-desc hotRecommend--title-desc sk-transparent sk-text-14-2857-881 sk-text"
                  >精心优选</text
                >
              </view>
              <navigator class="cards hotRecommend--cards" hover-class="none">
                <image class="image hotRecommend--image sk-image" mode="aspectFit"></image>
                <image class="image hotRecommend--image sk-image" mode="aspectFit"></image>
              </navigator>
            </view>
            <view class="item hotRecommend--item">
              <view class="title hotRecommend--title">
                <text
                  class="title-text hotRecommend--title-text sk-transparent sk-text-14-2857-670 sk-text"
                  >新鲜好物</text
                >
                <text
                  class="title-desc hotRecommend--title-desc sk-transparent sk-text-14-2857-68 sk-text"
                  >生活加分项</text
                >
              </view>
              <navigator class="cards hotRecommend--cards" hover-class="none">
                <image class="image hotRecommend--image sk-image" mode="aspectFit"></image>
                <image class="image hotRecommend--image sk-image" mode="aspectFit"></image>
              </navigator>
            </view>
          </view>
        </view>
        <view is="components/Xtx-like" class="r r">
          <view class="caption like--caption">
            <text
              class="text like--text sk-transparent sk-text-0-0000-275 sk-text sk-pseudo sk-pseudo-circle"
              >猜你喜欢</text
            >
          </view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>
<style>
.sk-transparent {
  color: transparent !important;
}
.sk-text-3-5714-560 {
  background-image: linear-gradient(
    transparent 3.5714%,
    #eeeeee 0%,
    #eeeeee 96.4286%,
    transparent 0%
  ) !important;
  background-size: 100% 28rpx;
  position: relative !important;
}
.sk-text {
  background-origin: content-box !important;
  background-clip: content-box !important;
  background-color: transparent !important;
  color: transparent !important;
  background-repeat: repeat-y !important;
}
.sk-text-14-2857-306 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 39.2rpx;
  position: relative !important;
}
.sk-text-14-2857-768 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.4rpx;
  position: relative !important;
}
.sk-text-14-2857-240 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.4rpx;
  position: relative !important;
}
.sk-text-14-2857-428 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.4rpx;
  position: relative !important;
}
.sk-text-14-2857-802 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.4rpx;
  position: relative !important;
}
.sk-text-14-2857-307 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.4rpx;
  position: relative !important;
}
.sk-text-14-2857-609 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.4rpx;
  position: relative !important;
}
.sk-text-14-2857-525 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.4rpx;
  position: relative !important;
}
.sk-text-14-2857-982 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.4rpx;
  position: relative !important;
}
.sk-text-14-2857-116 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.4rpx;
  position: relative !important;
}
.sk-text-14-2857-220 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 36.4rpx;
  position: relative !important;
}
.sk-text-14-2857-517 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 44.8rpx;
  position: relative !important;
}
.sk-text-14-2857-405 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 33.6rpx;
  position: relative !important;
}
.sk-text-14-2857-618 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 44.8rpx;
  position: relative !important;
}
.sk-text-14-2857-844 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 33.6rpx;
  position: relative !important;
}
.sk-text-14-2857-892 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 44.8rpx;
  position: relative !important;
}
.sk-text-14-2857-881 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 33.6rpx;
  position: relative !important;
}
.sk-text-14-2857-670 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 44.8rpx;
  position: relative !important;
}
.sk-text-14-2857-68 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 33.6rpx;
  position: relative !important;
}
.sk-text-0-0000-275 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 32rpx;
  position: relative !important;
}
.sk-image {
  background: #efefef !important;
}
.sk-pseudo::before,
.sk-pseudo::after {
  background: #efefef !important;
  background-image: none !important;
  color: transparent !important;
  border-color: transparent !important;
}
.sk-pseudo-rect::before,
.sk-pseudo-rect::after {
  border-radius: 0 !important;
}
.sk-pseudo-circle::before,
.sk-pseudo-circle::after {
  border-radius: 50% !important;
}
.sk-container {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: transparent;
}
</style>
