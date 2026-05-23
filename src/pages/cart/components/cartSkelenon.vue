<template name="skeleton">
  <view class="sk-container">
    <view is="pages/cart/components/cart2">
      <scroll-view scroll-y="true" class="scroll-view cart2--scroll-view" enable-back-to-top="true">
        <view class="cart-list cart2--cart-list">
          <view class="nav cart2--nav">
            <view class="tips cart2--tips">
              <text class="label cart2--label sk-transparent sk-text-0-0000-934 sk-text">满减</text>
              <text class="desc cart2--desc sk-transparent sk-text-0-0000-52 sk-text"
                >满1件, 即可享受9折优惠</text
              >
            </view>
            <view class="manage cart2--manage">
              <text class="text cart2--text sk-transparent sk-text-14-2857-718 sk-text">管理</text>
            </view>
          </view>
          <view is="node-modules/@dcloudio/uni-ui/lib/uni-swipe-action/uni-swipe-action">
            <view>
              <view
                is="node-modules/@dcloudio/uni-ui/lib/uni-swipe-action-item/uni-swipe-action-item"
                class="cart-swipe cart2--cart-swipe"
              >
                <view class="uni-swipe item--uni-swipe">
                  <view
                    class="uni-swipe_box item--uni-swipe_box"
                    data-disabled="false"
                    data-threshold="20"
                  >
                    <view
                      class="uni-swipe_button-group item--uni-swipe_button-group button-group--left item--button-group--left"
                    ></view>
                    <view class="uni-swipe_text--center item--uni-swipe_text--center">
                      <view class="goods cart2--goods">
                        <text
                          class="checkbox cart2--checkbox checked cart2--checked sk-pseudo sk-pseudo-circle"
                        ></text>
                        <navigator class="navigator cart2--navigator" hover-class="none">
                          <image class="picture cart2--picture sk-image" mode="aspectFill"></image>
                          <view class="meta cart2--meta">
                            <view
                              class="name cart2--name ellipsis cart2--ellipsis sk-transparent sk-text-14-2857-345 sk-text"
                              >极光限定 珠光蓝珐琅锅</view
                            >
                            <view
                              class="attrsText cart2--attrsText ellipsis cart2--ellipsis sk-transparent sk-text-22-2222-634 sk-text"
                              >蓝色 日本 30cm</view
                            >
                            <view
                              class="price cart2--price sk-transparent sk-text-0-0000-517 sk-text sk-pseudo sk-pseudo-circle"
                              >166.00</view
                            >
                          </view>
                        </navigator>
                        <view class="count cart2--count">
                          <view is="components/vk-data-input-number-box/vk-data-input-number-box">
                            <view
                              class="vk-data-input-number-box box--vk-data-input-number-box data-v-3517706a box--data-v-3517706a"
                            >
                              <view
                                class="u-icon-minus box--u-icon-minus data-v-3517706a box--data-v-3517706a"
                                style="
                                  background: #ffffff;
                                  height: 27px;
                                  color: #323233;
                                  font-size: 14px;
                                  min-height: 1.4em;
                                "
                              >
                                <view
                                  class="num-btn box--num-btn data-v-3517706a box--data-v-3517706a sk-transparent sk-text-14-8148-595 sk-text"
                                  style="font-size: 19px"
                                  >－</view
                                >
                              </view>
                              <view
                                class="u-number-input box--u-number-input data-v-3517706a box--data-v-3517706a sk-image"
                                style="
                                  color: #323233;
                                  font-size: 14px;
                                  background: #ffffff;
                                  height: 27px;
                                  width: 44px;
                                "
                                type="number"
                                value="2"
                              ></view>
                              <view
                                class="u-icon-plus box--u-icon-plus data-v-3517706a box--data-v-3517706a"
                                style="
                                  background: #ffffff;
                                  height: 27px;
                                  color: #323233;
                                  font-size: 14px;
                                  min-height: 1.4em;
                                "
                              >
                                <view
                                  class="num-btn box--num-btn data-v-3517706a box--data-v-3517706a sk-transparent sk-text-14-8148-462 sk-text"
                                  style="font-size: 19px"
                                  >＋</view
                                >
                              </view>
                            </view>
                          </view>
                        </view>
                      </view>
                    </view>
                    <view
                      class="uni-swipe_button-group item--uni-swipe_button-group button-group--right item--button-group--right"
                    >
                      <view class="cart-swipe-right cart2--cart-swipe-right">
                        <button
                          class="button cart2--button delete-button cart2--delete-button sk-transparent sk-button sk-pseudo sk-pseudo-circle"
                        >
                          删除
                        </button>
                      </view>
                    </view>
                  </view>
                </view>
              </view>
              <view
                is="node-modules/@dcloudio/uni-ui/lib/uni-swipe-action-item/uni-swipe-action-item"
                class="cart-swipe cart2--cart-swipe"
              >
                <view class="uni-swipe item--uni-swipe">
                  <view
                    class="uni-swipe_box item--uni-swipe_box"
                    data-disabled="false"
                    data-threshold="20"
                  >
                    <view
                      class="uni-swipe_button-group item--uni-swipe_button-group button-group--left item--button-group--left"
                    ></view>
                    <view class="uni-swipe_text--center item--uni-swipe_text--center">
                      <view class="goods cart2--goods">
                        <text
                          class="checkbox cart2--checkbox checked cart2--checked sk-pseudo sk-pseudo-circle"
                        ></text>
                        <navigator class="navigator cart2--navigator" hover-class="none">
                          <image class="picture cart2--picture sk-image" mode="aspectFill"></image>
                          <view class="meta cart2--meta">
                            <view
                              class="name cart2--name ellipsis cart2--ellipsis sk-transparent sk-text-14-2857-773 sk-text"
                              >可水洗的布艺收纳盒</view
                            >
                            <view
                              class="attrsText cart2--attrsText ellipsis cart2--ellipsis sk-transparent sk-text-22-2222-902 sk-text"
                              >大号单个装</view
                            >
                            <view
                              class="price cart2--price sk-transparent sk-text-0-0000-385 sk-text sk-pseudo sk-pseudo-circle"
                              >39.00</view
                            >
                          </view>
                        </navigator>
                        <view class="count cart2--count">
                          <view is="components/vk-data-input-number-box/vk-data-input-number-box">
                            <view
                              class="vk-data-input-number-box box--vk-data-input-number-box data-v-3517706a box--data-v-3517706a"
                            >
                              <view
                                class="u-icon-minus box--u-icon-minus data-v-3517706a box--data-v-3517706a"
                                style="
                                  background: #ffffff;
                                  height: 27px;
                                  color: #323233;
                                  font-size: 14px;
                                  min-height: 1.4em;
                                "
                              >
                                <view
                                  class="num-btn box--num-btn data-v-3517706a box--data-v-3517706a sk-transparent sk-text-14-8148-939 sk-text"
                                  style="font-size: 19px"
                                  >－</view
                                >
                              </view>
                              <view
                                class="u-number-input box--u-number-input data-v-3517706a box--data-v-3517706a sk-image"
                                style="
                                  color: #323233;
                                  font-size: 14px;
                                  background: #ffffff;
                                  height: 27px;
                                  width: 44px;
                                "
                                type="number"
                                value="5"
                              ></view>
                              <view
                                class="u-icon-plus box--u-icon-plus data-v-3517706a box--data-v-3517706a"
                                style="
                                  background: #ffffff;
                                  height: 27px;
                                  color: #323233;
                                  font-size: 14px;
                                  min-height: 1.4em;
                                "
                              >
                                <view
                                  class="num-btn box--num-btn data-v-3517706a box--data-v-3517706a sk-transparent sk-text-14-8148-409 sk-text"
                                  style="font-size: 19px"
                                  >＋</view
                                >
                              </view>
                            </view>
                          </view>
                        </view>
                      </view>
                    </view>
                    <view
                      class="uni-swipe_button-group item--uni-swipe_button-group button-group--right item--button-group--right"
                    >
                      <view class="cart-swipe-right cart2--cart-swipe-right">
                        <button
                          class="button cart2--button delete-button cart2--delete-button sk-transparent sk-button sk-pseudo sk-pseudo-circle"
                        >
                          删除
                        </button>
                      </view>
                    </view>
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
        <view class="toolbar cart2--toolbar">
          <text class="all cart2--all checked cart2--checked sk-pseudo sk-pseudo-circle"></text>
          <text class="text cart2--text sk-transparent sk-text-14-2857-34 sk-text">合计:</text>
          <text
            class="amount cart2--amount sk-transparent sk-text-14-2857-148 sk-text sk-pseudo sk-pseudo-circle"
            >527</text
          >
          <view class="button-grounp cart2--button-grounp">
            <view
              class="button cart2--button payment-button cart2--payment-button sk-transparent sk-text-33-3333-387 sk-text"
              style="background-position-x: 50%"
              >去结算(2)
            </view>
          </view>
        </view>
        <view is="components/Xtx-like" class="r cart2--r">
          <view class="caption like--caption">
            <text
              class="text like--text sk-transparent sk-text-0-0000-982 sk-text sk-pseudo sk-pseudo-circle"
              >猜你喜欢</text
            >
          </view>
          <view class="guess like--guess">
            <navigator class="guess-item like--guess-item">
              <image class="image like--image sk-image" mode="aspectFill"></image>
              <view class="name like--name sk-transparent sk-text-14-2857-1000 sk-text"
                >办公居家必备，3A3U智能插线板</view
              >
              <view class="price like--price">
                <text class="small like--small sk-transparent sk-opacity">¥</text>
                <text class="sk-transparent sk-text-0-0000-360 sk-text">59.00</text>
              </view>
            </navigator>
            <navigator class="guess-item like--guess-item">
              <image class="image like--image sk-image" mode="aspectFill"></image>
              <view class="name like--name sk-transparent sk-text-14-2857-293 sk-text"
                >祛味除腥神器，不锈钢除味皂</view
              >
              <view class="price like--price">
                <text class="small like--small sk-transparent sk-opacity">¥</text>
                <text class="sk-transparent sk-text-0-0000-903 sk-text">9.90</text>
              </view>
            </navigator>
          </view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<style lang="scss" scoped>
.sk-transparent {
  color: transparent !important;
}
.sk-text-0-0000-934 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 23.5507rpx;
  position: relative !important;
}
.sk-text {
  background-origin: content-box !important;
  background-clip: content-box !important;
  background-color: transparent !important;
  color: transparent !important;
  background-repeat: repeat-y !important;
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
.sk-text-14-2857-718 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35.5072rpx;
  position: relative !important;
}
.sk-text-14-2857-345 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35.5072rpx;
  position: relative !important;
}
.sk-text-22-2222-634 {
  background-image: linear-gradient(
    transparent 22.2222%,
    #eeeeee 0%,
    #eeeeee 77.7778%,
    transparent 0%
  ) !important;
  background-size: 100% 42.3913rpx;
  position: relative !important;
}
.sk-text-0-0000-517 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 25.3623rpx;
  position: relative !important;
}
.sk-text-14-8148-595 {
  background-image: linear-gradient(
    transparent 14.8148%,
    #eeeeee 0%,
    #eeeeee 85.1852%,
    transparent 0%
  ) !important;
  background-size: 100% 48.913rpx;
  position: relative !important;
}
.sk-text-14-8148-462 {
  background-image: linear-gradient(
    transparent 14.8148%,
    #eeeeee 0%,
    #eeeeee 85.1852%,
    transparent 0%
  ) !important;
  background-size: 100% 48.913rpx;
  position: relative !important;
}
.sk-text-14-2857-773 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35.5072rpx;
  position: relative !important;
}
.sk-text-22-2222-902 {
  background-image: linear-gradient(
    transparent 22.2222%,
    #eeeeee 0%,
    #eeeeee 77.7778%,
    transparent 0%
  ) !important;
  background-size: 100% 42.3913rpx;
  position: relative !important;
}
.sk-text-0-0000-385 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 25.3623rpx;
  position: relative !important;
}
.sk-text-14-8148-939 {
  background-image: linear-gradient(
    transparent 14.8148%,
    #eeeeee 0%,
    #eeeeee 85.1852%,
    transparent 0%
  ) !important;
  background-size: 100% 48.913rpx;
  position: relative !important;
}
.sk-text-14-8148-409 {
  background-image: linear-gradient(
    transparent 14.8148%,
    #eeeeee 0%,
    #eeeeee 85.1852%,
    transparent 0%
  ) !important;
  background-size: 100% 48.913rpx;
  position: relative !important;
}
.sk-text-14-2857-34 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35.5072rpx;
  position: relative !important;
}
.sk-text-14-2857-148 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 50.7246rpx;
  position: relative !important;
}
.sk-text-33-3333-387 {
  background-image: linear-gradient(
    transparent 33.3333%,
    #eeeeee 0%,
    #eeeeee 66.6667%,
    transparent 0%
  ) !important;
  background-size: 100% 70.6522rpx;
  position: relative !important;
}
.sk-text-0-0000-982 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 30.7971rpx;
  position: relative !important;
}
.sk-text-14-2857-1000 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35.5072rpx;
  position: relative !important;
}
.sk-opacity {
  opacity: 0 !important;
}
.sk-text-0-0000-360 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 25.3623rpx;
  position: relative !important;
}
.sk-text-14-2857-293 {
  background-image: linear-gradient(
    transparent 14.2857%,
    #eeeeee 0%,
    #eeeeee 85.7143%,
    transparent 0%
  ) !important;
  background-size: 100% 35.5072rpx;
  position: relative !important;
}
.sk-text-0-0000-903 {
  background-image: linear-gradient(
    transparent 0%,
    #eeeeee 0%,
    #eeeeee 100%,
    transparent 0%
  ) !important;
  background-size: 100% 25.3623rpx;
  position: relative !important;
}
.sk-button {
  color: #efefef !important;
  background: #efefef !important;
  border: none !important;
  box-shadow: none !important;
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
