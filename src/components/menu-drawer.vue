<template>
  <view v-if="visible" class="menu-mask" @tap="handleClose">
    <view class="menu-panel" @tap.stop>
      <view class="menu-head">
        <text class="menu-title">目录</text>
        <view class="menu-close" @tap="handleClose"></view>
      </view>
      <view class="menu-item" @tap="handleNavigate('/pages/index/index')">
        <text class="menu-text">首页</text>
        <text class="menu-plus">+</text>
      </view>
      <view class="menu-item" @tap="handleNavigate('/pages/intention-list/index')">
        <text class="menu-text">意向单列表</text>
        <text class="menu-plus">+</text>
      </view>
      <view class="menu-item" @tap="handleNavigate('/pages/product/list')">
        <text class="menu-text">商品列表</text>
        <text class="menu-plus">+</text>
      </view>
      <view v-if="isLoggedIn" class="menu-line"></view>
      <view v-if="isLoggedIn" class="menu-item" @tap="handleLogout">
        <text class="menu-text">退出</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: "MenuDrawer",
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    isLoggedIn: {
      type: Boolean,
      default: false,
    },
  },
  methods: {
    handleClose() {
      this.$emit("close");
    },
    handleNavigate(url) {
      this.$emit("navigate", url);
    },
    handleLogout() {
      this.$emit("logout");
    },
  },
};
</script>

<style scoped>
.menu-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  z-index: 9999;
}

.menu-panel {
  width: 750rpx;
  min-height: 100vh;
  background: #ffffff;
  padding: 31rpx 31rpx 0;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 0;
}

.menu-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 52rpx;
  margin-bottom: 77rpx;
}

.menu-title {
  font-size: 42rpx;
  line-height: 42rpx;
  font-family: "Noto Serif SC", serif;
}

.menu-close {
  width: 32rpx;
  height: 32rpx;
  position: relative;
}

.menu-close::before,
.menu-close::after {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  width: 100%;
  height: 2rpx;
  background: #1a1a1a;
}

.menu-close::before {
  transform: translateY(-50%) rotate(45deg);
}

.menu-close::after {
  transform: translateY(-50%) rotate(-45deg);
}

.menu-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 37rpx;
  margin-bottom: 66rpx;
}

.menu-text {
  font-size: 31rpx;
  line-height: 31rpx;
  font-family: "Noto Serif SC", serif;
}

.menu-plus {
  font-size: 31rpx;
  line-height: 31rpx;
}

.menu-line {
  width: 100%;
  height: 2rpx;
  background: rgba(26, 26, 26, 0.4);
  margin: 0 0 88rpx;
}
</style>
