<template name="skeleton">
  <view class="sk-container">
    <view class="navbar navbar" style="padding-top: 20px">
      <!-- #ifdef MP-WEIXIN -->
      <view class="wrap wrap">
        <navigator
          class="back icon-left sk-pseudo sk-pseudo-circle"
          open-type="navigateBack"
        ></navigator>
        <view class="title sk-transparent sk-text-14-2857-715 sk-text">订单详情</view>
      </view>
      <!-- #endif -->
    </view>
    <scroll-view scroll-y="true" class="viewport viewport" id="scroller" enable-back-to-top="true">
      <view class="overview sk-image" style="padding-top: 40px">
        <view
          class="status icon-clock sk-transparent sk-text-0-0000-272 sk-text sk-pseudo sk-pseudo-circle"
          >待付款</view
        >
        <view class="tips tips">
          <text class="money sk-transparent sk-text-0-0000-195 sk-text">应付金额: ¥ 284</text>
          <text class="time sk-transparent sk-text-0-0000-783 sk-text">支付剩余</text>
          <view is="node-modules/@dcloudio/uni-ui/lib/uni-countdown/uni-countdown">
            <view
              class="uni-countdown countdown--uni-countdown data-v-342c352a countdown--data-v-342c352a"
            >
              <text
                class="uni-countdown__number countdown--uni-countdown__number data-v-342c352a countdown--data-v-342c352a sk-transparent sk-text-15-0000-945 sk-text"
                style="
                  color: rgb(255, 255, 255);
                  font-size: 14px;
                  width: 22px;
                  line-height: 20px;
                  border-radius: 3px;
                  background-position-x: 50%;
                "
                >00</text
              >
              <text
                class="uni-countdown__splitor countdown--uni-countdown__splitor data-v-342c352a countdown--data-v-342c352a sk-transparent sk-opacity"
                style="color: #fff; font-size: 12px; margin: "
                >:</text
              >
              <text
                class="uni-countdown__number countdown--uni-countdown__number data-v-342c352a countdown--data-v-342c352a sk-transparent sk-text-15-0000-622 sk-text"
                style="
                  color: rgb(255, 255, 255);
                  font-size: 14px;
                  width: 22px;
                  line-height: 20px;
                  border-radius: 3px;
                  background-position-x: 50%;
                "
                >29</text
              >
              <text
                class="uni-countdown__splitor countdown--uni-countdown__splitor data-v-342c352a countdown--data-v-342c352a sk-transparent sk-opacity"
                style="color: #fff; font-size: 12px; margin: "
                >:</text
              >
              <text
                class="uni-countdown__number countdown--uni-countdown__number data-v-342c352a countdown--data-v-342c352a sk-transparent sk-text-15-0000-825 sk-text"
                style="
                  color: rgb(255, 255, 255);
                  font-size: 14px;
                  width: 22px;
                  line-height: 20px;
                  border-radius: 3px;
                  background-position-x: 50%;
                "
                >49</text
              >
            </view>
          </view>
        </view>
        <view
          class="button sk-transparent sk-text-28-5714-737 sk-text"
          style="background-position-x: 50%"
          >去支付</view
        >
      </view>
      <view class="shipment shipment">
        <view class="item sk-image">
          <view class="message sk-transparent sk-text-14-2857-824 sk-text">
            您已在广州市天河区黑马程序员完成取件，感谢使用菜鸟驿站，期待再次为您服务。
          </view>
          <view class="date sk-transparent sk-text-14-2857-714 sk-text"> 2023-04-14 13:14:20 </view>
        </view>
        <view class="locate sk-image">
          <view class="user sk-transparent sk-text-14-2857-822 sk-text">杰崽 16650283812</view>
          <view class="address sk-transparent sk-text-14-2857-670 sk-text"
            >河南省 新乡市 辉县市冀祥新区</view
          >
        </view>
      </view>
      <view class="goods goods">
        <view class="item item">
          <navigator class="navigator navigator" hover-class="none">
            <image class="cover sk-image"></image>
            <view class="meta meta">
              <view class="name ellipsis sk-transparent sk-text-14-2857-796 sk-text"
                >偏爱低枕选它泰国93%含量天然乳胶面包枕</view
              >
              <view class="type sk-transparent sk-text-22-2222-234 sk-text"
                >SleepEase低枕怡眠1只装（单枕套）</view
              >
              <view class="price price">
                <view class="actual actual">
                  <text class="symbol sk-transparent sk-opacity">¥</text>
                  <text class="sk-transparent sk-text-14-2857-533 sk-text">139</text>
                </view>
              </view>
              <view class="quantity sk-transparent sk-text-14-2857-475 sk-text">x2</view>
            </view>
          </navigator>
          <view class="action action">
            <view
              class="button primary sk-transparent sk-text-28-7879-201 sk-text"
              style="background-position-x: 50%"
              >申请售后</view
            >
            <navigator
              class="button sk-transparent sk-text-28-7879-967 sk-text"
              style="background-position-x: 50%"
            >
              去评价
            </navigator>
          </view>
        </view>
        <view class="total total">
          <view class="row row">
            <view class="text sk-transparent sk-text-0-0000-294 sk-text">商品总价: </view>
            <view
              class="symbol sk-transparent sk-text-0-0000-836 sk-text sk-pseudo sk-pseudo-circle"
              >278</view
            >
          </view>
          <view class="row row">
            <view class="text sk-transparent sk-text-0-0000-237 sk-text">运费: </view>
            <view class="symbol sk-transparent sk-text-0-0000-11 sk-text sk-pseudo sk-pseudo-circle"
              >6</view
            >
          </view>
          <view class="row row">
            <view class="text sk-transparent sk-text-0-0000-581 sk-text">应付金额: </view>
            <view
              class="symbol primary sk-transparent sk-text-0-0000-235 sk-text sk-pseudo sk-pseudo-circle"
              >284</view
            >
          </view>
        </view>
      </view>
      <view class="detail detail">
        <view class="title sk-transparent sk-text-0-0000-459 sk-text">订单信息</view>
        <view class="row row">
          <view class="item sk-transparent">
            订单编号: 2058801143672213506
            <text class="copy sk-transparent sk-text-0-0000-225 sk-text">复制</text>
          </view>
          <view class="item sk-transparent sk-text-0-0000-52 sk-text"
            >下单时间: 2026-05-25 14:43:38</view
          >
        </view>
      </view>
      <view class="toolbar toolbar" style="padding-bottom: 0px">
        <view class="button primary sk-transparent sk-text-14-2857-209 sk-text"> 去支付 </view>
        <view class="button sk-transparent sk-text-14-2857-526 sk-text"> 取消订单 </view>
      </view>
    </scroll-view>
  </view>
</template>

<style>
.sk-transparent {
  color: transparent !important;
}
.sk-text-14-2857-715 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 43.1159rpx;
  position: relative !important;
}
.sk-text {
  background-origin: content-box !important;
  background-clip: content-box !important;
  background-color: transparent !important;
  color: transparent !important;
  background-repeat: repeat-y !important;
}
.sk-text-0-0000-272 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 34.4203rpx;
  position: relative !important;
}
.sk-text-0-0000-195 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 25.3623rpx;
  position: relative !important;
}
.sk-text-0-0000-783 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 25.3623rpx;
  position: relative !important;
}
.sk-text-15-0000-945 {
  background-image: linear-gradient(
    transparent 15%,
    #eeeeee 0%,
    #eeeeee 85%,
    transparent 0%
  ) !important;
  background-size: 100% 36.2319rpx;
  position: relative !important;
}
.sk-opacity {
  opacity: 0 !important;
}
.sk-text-15-0000-622 {
  background-image: linear-gradient(
    transparent 15%,
    #eeeeee 0%,
    #eeeeee 85%,
    transparent 0%
  ) !important;
  background-size: 100% 36.2319rpx;
  position: relative !important;
}
.sk-text-15-0000-825 {
  background-image: linear-gradient(
    transparent 15%,
    #eeeeee 0%,
    #eeeeee 85%,
    transparent 0%
  ) !important;
  background-size: 100% 36.2319rpx;
  position: relative !important;
}
.sk-text-28-5714-737 {
  background-image: linear-gradient(
    transparent 28.5714%,
    #eeeeee 0%,
    #eeeeee 71.4286%,
    transparent 0%
  ) !important;
  background-size: 100% 63.4058rpx;
  position: relative !important;
}
.sk-text-14-2857-824 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35.5072rpx;
  position: relative !important;
}
.sk-text-14-2857-714 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 32.971rpx;
  position: relative !important;
}
.sk-text-14-2857-822 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35.5072rpx;
  position: relative !important;
}
.sk-text-14-2857-670 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 32.971rpx;
  position: relative !important;
}
.sk-text-14-2857-796 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35.5072rpx;
  position: relative !important;
}
.sk-text-22-2222-234 {
  background-image: linear-gradient(
    transparent 22.2222%,
    #eeeeee 0%,
    #eeeeee 77.7778%,
    transparent 0%
  ) !important;
  background-size: 100% 42.3913rpx;
  position: relative !important;
}
.sk-text-14-2857-533 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 32.971rpx;
  position: relative !important;
}
.sk-text-14-2857-475 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 32.971rpx;
  position: absolute !important;
}
.sk-text-28-7879-201 {
  background-image: linear-gradient(
    transparent 28.7879%,
    #eeeeee 0%,
    #eeeeee 71.2121%,
    transparent 0%
  ) !important;
  background-size: 100% 59.7826rpx;
  position: relative !important;
}
.sk-text-28-7879-967 {
  background-image: linear-gradient(
    transparent 28.7879%,
    #eeeeee 0%,
    #eeeeee 71.2121%,
    transparent 0%
  ) !important;
  background-size: 100% 59.7826rpx;
  position: relative !important;
}
.sk-text-0-0000-294 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 25.3623rpx;
  position: relative !important;
}
.sk-text-0-0000-836 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 25.3623rpx;
  position: relative !important;
}
.sk-text-0-0000-237 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 25.3623rpx;
  position: relative !important;
}
.sk-text-0-0000-11 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 25.3623rpx;
  position: relative !important;
}
.sk-text-0-0000-581 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 25.3623rpx;
  position: relative !important;
}
.sk-text-0-0000-235 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 34.4203rpx;
  position: relative !important;
}
.sk-text-0-0000-459 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 28.9855rpx;
  position: relative !important;
}
.sk-text-0-0000-225 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 19.9275rpx;
  position: relative !important;
}
.sk-text-0-0000-52 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 25.3623rpx;
  position: relative !important;
}
.sk-text-14-2857-209 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35.5072rpx;
  position: relative !important;
}
.sk-text-14-2857-526 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35.5072rpx;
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
