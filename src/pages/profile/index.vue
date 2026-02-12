<template>
  <view class="page">
    <view class="topbar">
      <view class="nav-left" @tap="toggleMenu">
        <view class="nav-line"></view>
        <view class="nav-line nav-line-small"></view>
      </view>
      <text class="nav-brand">ye store</text>
      <view class="nav-profile" @tap="goPage('/pages/profile/index')"></view>
    </view>

    <view class="header">
      <text class="title">账户中心</text>
      <view class="logout" @tap="logout">退出登录</view>
    </view>

    <view class="panel">
      <view class="panel-head">
        <text class="panel-title">修改密码</text>
        <text class="panel-sub">保持账户安全</text>
      </view>

      <view class="field">
        <text class="label">电子邮箱</text>
        <input class="input" v-model.trim="email" placeholder="请输入邮箱" />
      </view>
      <view class="field">
        <view class="row">
          <text class="label">验证码</text>
          <text class="link" @tap="sendCode">发送验证码</text>
        </view>
        <input class="input" v-model.trim="code" placeholder="请输入验证码" />
      </view>
      <view class="field">
        <text class="label">新密码</text>
        <input class="input" type="password" v-model.trim="password" placeholder="请输入新密码" />
      </view>
      <view class="field">
        <text class="label">重复密码</text>
        <input
          class="input"
          type="password"
          v-model.trim="confirm"
          placeholder="请再次输入"
        />
      </view>
      <button class="save" @tap="save">保存</button>
    </view>

    <view class="footer">
      <text class="footer-title">ye store</text>
      <text class="footer-sub">针织匠心 · 柔暖相伴</text>
    </view>

    <menu-drawer
      :visible="showMenu"
      :is-logged-in="isLoggedIn"
      @close="closeMenu"
      @navigate="goMenu"
      @logout="handleLogout"
    />
  </view>
</template>

<script>
import MenuDrawer from "../../components/menu-drawer.vue";
import { getToken, clearToken } from "../../common/auth.js";

export default {
  data() {
    return {
      email: "",
      code: "",
      password: "",
      confirm: "",
      showMenu: false,
      isLoggedIn: false,
    };
  },
  onShow() {
    this.isLoggedIn = Boolean(getToken());
  },
  components: {
    MenuDrawer,
  },
  methods: {
    sendCode() {
      uni.showToast({
        title: "验证码已发送",
        icon: "success",
      });
    },
    save() {
      if (!this.password || this.password !== this.confirm) {
        uni.showToast({
          title: "请确认新密码",
          icon: "none",
        });
        return;
      }
      uni.showToast({
        title: "已保存",
        icon: "success",
      });
    },
    logout() {
      clearToken();
      uni.reLaunch({
        url: "/pages/login/index",
      });
    },
    goPage(url) {
      uni.navigateTo({
        url,
      });
    },
    toggleMenu() {
      this.showMenu = !this.showMenu;
    },
    closeMenu() {
      this.showMenu = false;
    },
    goMenu(url) {
      this.showMenu = false;
      if (url) {
        uni.navigateTo({
          url,
        });
      }
    },
    handleLogout() {
      this.showMenu = false;
      clearToken();
      uni.reLaunch({
        url: "/pages/login/index",
      });
    },
  },
};
</script>

<style>
.page {
  padding: 24rpx;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.topbar {
  height: 88rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 6rpx;
}

.nav-left {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.nav-line {
  width: 28rpx;
  height: 3rpx;
  background: #1a1a1a;
}

.nav-line-small {
  width: 18rpx;
}

.nav-brand {
  font-size: 22rpx;
  letter-spacing: 6rpx;
  text-transform: uppercase;
  font-family: "Cinzel", serif;
}

.nav-profile {
  width: 30rpx;
  height: 30rpx;
  border: 2rpx solid #1a1a1a;
  border-radius: 50%;
  position: relative;
}

.nav-profile::before {
  content: "";
  position: absolute;
  top: 6rpx;
  left: 50%;
  width: 10rpx;
  height: 10rpx;
  border: 2rpx solid #1a1a1a;
  border-radius: 50%;
  transform: translateX(-50%);
}

.nav-profile::after {
  content: "";
  position: absolute;
  left: 6rpx;
  right: 6rpx;
  bottom: 4rpx;
  height: 10rpx;
  border: 2rpx solid #1a1a1a;
  border-top-left-radius: 12rpx;
  border-top-right-radius: 12rpx;
  border-bottom: 0;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.title {
  font-size: 36rpx;
  font-weight: 700;
}

.logout {
  font-size: 24rpx;
  color: var(--color-rose);
  text-decoration: underline;
}

.panel {
  background: #ffffff;
  border-radius: 28rpx;
  padding: 24rpx;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  box-shadow: 0 18rpx 40rpx var(--color-shadow);
}

.panel-head {
  display: flex;
  flex-direction: column;
  gap: 6rpx;
}

.panel-title {
  font-size: 28rpx;
  font-weight: 600;
}

.panel-sub {
  font-size: 22rpx;
  color: var(--color-soft);
}

.field {
  display: flex;
  flex-direction: column;
  gap: 10rpx;
}

.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.label {
  font-size: 24rpx;
  color: var(--color-soft);
}

.link {
  font-size: 22rpx;
  color: var(--color-gold);
}

.input {
  background: #fdf9f2;
  border-radius: 16rpx;
  padding: 18rpx 22rpx;
  border: 1rpx solid rgba(43, 35, 28, 0.1);
}

.save {
  margin-top: 8rpx;
  background: #2b231c;
  color: #ffffff;
  border-radius: 999rpx;
  font-size: 26rpx;
  padding: 14rpx 0;
}

.footer {
  padding: 12rpx 8rpx;
  display: flex;
  flex-direction: column;
  gap: 6rpx;
  color: var(--color-soft);
}

.footer-title {
  font-size: 24rpx;
  text-transform: uppercase;
  letter-spacing: 2rpx;
}

.footer-sub {
  font-size: 22rpx;
}
</style>
