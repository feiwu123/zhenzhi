<template>
  <view class="page">
    <view class="top-bar">
      <view class="brand-row">
        <view class="brand-mark"></view>
        <text class="brand">ye store</text>
        <view class="brand-icon"></view>
      </view>
    </view>

    <view class="content">
      <view class="title-group">
        <text class="title">创建账户</text>
        <text class="subtitle">Create yestore Account</text>
      </view>

      <view class="form">
        <view class="field">
          <text class="field-label">电子邮箱</text>
          <input class="field-input" v-model.trim="email" placeholder="请输入邮箱" />
        </view>
        <view class="divider"></view>

        <view class="field">
          <view class="row">
            <text class="field-label">验证码</text>
            <text class="inline-link" :class="{ disabled: isCounting }" @tap="sendCode">
              {{ isCounting ? `${secondsLeft}s后重试` : "发送验证码" }}
            </text>
          </view>
          <input class="field-input" v-model.trim="code" placeholder="请输入验证码" />
        </view>
        <view class="divider"></view>

        <view class="field">
          <text class="field-label">密码</text>
          <input
            class="field-input"
            type="password"
            v-model.trim="password"
            placeholder="请输入密码"
          />
        </view>
        <view class="divider"></view>

        <view class="field">
          <text class="field-label">重复密码</text>
          <input
            class="field-input"
            type="password"
            v-model.trim="confirm"
            placeholder="请再次输入"
          />
        </view>
        <view class="divider"></view>

        <button class="submit" :loading="loading" @tap="submit">创建账户</button>

        <view class="links">
          <text class="link" @tap="goLogin">返回登录</text>
          <text class="link" @tap="goForgot">忘记密码？</text>
        </view>
      </view>
    </view>

    <view class="footer">
      <view class="footer-card">
        <text class="footer-title">私人顾问服务</text>
        <text class="footer-desc">
          创建账户后可享受专属的预购记录、私人购物顾问及优先获取限量系列资讯。
        </text>
        <text class="footer-copy">© 2026 Ye Store, Tecnología de Shopify</text>
      </view>
    </view>
  </view>
</template>

<script>
import { register, sendRegisterCode } from "../../common/api.js";
import { setMember, setToken } from "../../common/auth.js";

export default {
  data() {
    return {
      email: "",
      code: "",
      password: "",
      confirm: "",
      loading: false,
      secondsLeft: 0,
      timerId: null,
    };
  },
  computed: {
    isCounting() {
      return this.secondsLeft > 0;
    },
  },
  onUnload() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  },
  methods: {
    async sendCode() {
      if (this.isCounting) {
        return;
      }
      if (!this.email) {
        uni.showToast({
          title: "请输入邮箱",
          icon: "none",
        });
        return;
      }
      try {
        const response = await sendRegisterCode(this.email);
        const payload = response?.data || {};
        if (response.statusCode >= 200 && response.statusCode < 300) {
          uni.showToast({
            title: "验证码已发送",
            icon: "success",
          });
          this.startCountdown();
        } else {
          uni.showToast({
            title: payload.message || "发送失败",
            icon: "none",
          });
        }
      } catch (error) {
        uni.showToast({
          title: "网络异常，请稍后重试",
          icon: "none",
        });
      }
    },
    async submit() {
      if (!this.email || !this.code || !this.password) {
        uni.showToast({
          title: "请填写完整信息",
          icon: "none",
        });
        return;
      }
      if (this.password !== this.confirm) {
        uni.showToast({
          title: "两次密码不一致",
          icon: "none",
        });
        return;
      }
      this.loading = true;
      try {
        const response = await register(this.email, this.code, this.password);
        const payload = response?.data || {};
        const token = payload.data?.token || payload.token;
        const member = payload.data?.member || payload.member;
        if (response.statusCode >= 200 && response.statusCode < 300) {
          if (token) {
            setToken(token);
          }
          if (member) {
            setMember(member);
          }
          uni.showToast({
            title: "创建成功",
            icon: "success",
          });
          uni.reLaunch({
            url: "/pages/index/index",
          });
        } else {
          uni.showToast({
            title: payload.message || "创建失败",
            icon: "none",
          });
        }
      } catch (error) {
        uni.showToast({
          title: "网络异常，请稍后重试",
          icon: "none",
        });
      } finally {
        this.loading = false;
      }
    },
    goLogin() {
      uni.reLaunch({
        url: "/pages/login/index",
      });
    },
    goForgot() {
      uni.navigateTo({
        url: "/pages/forgot-password/index",
      });
    },
  },
};
</script>

<style>
.page {
  min-height: 100vh;
  background: #ffffff;
  display: flex;
  flex-direction: column;
}

.top-bar {
  height: 120rpx;
  padding: 32rpx 32rpx 0;
}

.brand-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  font-size: 28rpx;
  letter-spacing: 6rpx;
  text-transform: uppercase;
}

.brand-mark {
  position: relative;
  width: 36rpx;
  height: 24rpx;
  border-top: 2rpx solid #1a1a1a;
  border-bottom: 2rpx solid #1a1a1a;
}

.brand-icon {
  position: relative;
  width: 36rpx;
  height: 36rpx;
  border: 2rpx solid #1a1a1a;
  border-radius: 50%;
  overflow: hidden;
}

.brand-mark::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 10rpx;
  height: 2rpx;
  background: #1a1a1a;
}

.brand-icon::before {
  content: "";
  position: absolute;
  top: 6rpx;
  left: 50%;
  width: 12rpx;
  height: 12rpx;
  border: 2rpx solid #1a1a1a;
  border-radius: 50%;
  transform: translateX(-50%);
}

.brand-icon::after {
  content: "";
  position: absolute;
  left: 6rpx;
  right: 6rpx;
  bottom: 4rpx;
  height: 14rpx;
  border: 2rpx solid #1a1a1a;
  border-top-left-radius: 14rpx;
  border-top-right-radius: 14rpx;
  border-bottom: 0;
}

.content {
  flex: 1;
  padding: 0 40rpx;
  display: flex;
  flex-direction: column;
  gap: 48rpx;
}

.title-group {
  display: flex;
  flex-direction: column;
  gap: 18rpx;
}

.title {
  font-size: 48rpx;
  font-weight: 600;
  color: #1a1a1a;
}

.subtitle {
  font-size: 22rpx;
  letter-spacing: 3rpx;
  color: #9ca3af;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.field-label {
  font-size: 26rpx;
  color: #b2b2b2;
}

.inline-link {
  font-size: 22rpx;
  color: #9ca3af;
  letter-spacing: 1rpx;
}

.inline-link.disabled {
  color: #cbd5e1;
}

.field-input {
  font-size: 28rpx;
  padding: 8rpx 0 12rpx;
}

.divider {
  height: 2rpx;
  background: #9e9e9e;
  width: 100%;
}

.submit {
  margin-top: 24rpx;
  height: 88rpx;
  width: 100%;
  border-radius: 0;
  background: #1a1a1a;
  color: #ffffff;
  font-size: 28rpx;
  letter-spacing: 6rpx;
}

.links {
  margin-top: 16rpx;
  display: flex;
  justify-content: space-between;
  color: #9ca3af;
  font-size: 24rpx;
  letter-spacing: 2rpx;
}

.link {
  text-decoration: underline;
}

.footer {
  padding: 32rpx 0 0;
}

.footer-card {
  padding: 48rpx 40rpx 56rpx;
  background: #f5f5f5;
}

.footer-title {
  font-size: 26rpx;
  color: #1a1a1a;
}

.footer-desc {
  margin-top: 16rpx;
  font-size: 22rpx;
  color: #9ca3af;
  line-height: 1.6;
}

.footer-copy {
  margin-top: 36rpx;
  font-size: 20rpx;
  letter-spacing: 2rpx;
  color: #d1d5db;
}
</style>
    startCountdown() {
      this.secondsLeft = 60;
      if (this.timerId) {
        clearInterval(this.timerId);
      }
      this.timerId = setInterval(() => {
        if (this.secondsLeft <= 1) {
          clearInterval(this.timerId);
          this.timerId = null;
          this.secondsLeft = 0;
        } else {
          this.secondsLeft -= 1;
        }
      }, 1000);
    },
