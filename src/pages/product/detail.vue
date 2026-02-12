<template>
  <view class="page">
    <view class="topbar">
      <view class="nav-left" @tap="toggleMenu">
        <view class="nav-line"></view>
        <view class="nav-line nav-line-small"></view>
      </view>
      <text class="nav-brand">ye store</text>
      <view v-if="!isLoggedIn" class="nav-profile" @tap="goPage('/pages/profile/index')"></view>
	  <view v-else>
	  </view>	
    </view>

    <view v-if="product" class="content">
      <image class="hero-image" :src="resolveImage(product)" mode="aspectFill" />

      <view class="info">
        <text class="brand">ye store</text>
        <text class="name">{{ resolveName(product) }}</text>
        <text class="subtitle">- 卡其色 -</text>
        <text class="price">CNY {{ formatPrice(resolvePrice(product)) }}</text>
      </view>

      <view class="swatches">
        <view class="swatch swatch-dark" />
        <view class="swatch swatch-warm" />
        <view class="swatch swatch-outline" />
      </view>

      <view class="accordion">
        <view class="accordion-item">
          <view class="accordion-head" @tap="toggle('desc')">
            <text class="accordion-title">产品描述</text>
            <text class="accordion-icon">{{ open.desc ? '-' : '+' }}</text>
          </view>
          <view v-if="open.desc" class="accordion-body">
            <text class="accordion-text">{{ product.detail }}</text>
          </view>
        </view>
        <view class="accordion-item" @tap="toggle('spec')">
          <view class="accordion-head">
            <text class="accordion-title">产品规格</text>
            <text class="accordion-icon">{{ open.spec ? '-' : '+' }}</text>
          </view>
        </view>
        <view class="accordion-item" @tap="toggle('care')">
          <view class="accordion-head">
            <text class="accordion-title">保养建议</text>
            <text class="accordion-icon">{{ open.care ? '-' : '+' }}</text>
          </view>
        </view>
      </view>

      <view class="craft">
        <text class="craft-title">工艺细节</text>
        <image class="craft-image" src="/static/product/detail.png" mode="aspectFill" />
        <view class="craft-footer">
          <button class="cta" @tap="addToWish">加入意向单</button>
        </view>
      </view>
    </view>

    <view v-else class="empty">
      <text>未找到商品</text>
      <button class="ghost" @tap="goBack">返回</button>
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
import { addProductFavorite, fetchProductDetail } from "../../common/api.js";
import { getToken, clearToken } from "../../common/auth.js";

export default {
  data() {
    return {
      product: null,
      productId: "",
      open: {
        desc: true,
        spec: false,
        care: false,
      },
      showMenu: false,
      isLoggedIn: false,
    };
  },
  onLoad(query) {
    const rawId = query && query.id ? String(query.id) : "";
    this.productId = rawId;
    if (!rawId) {
      this.product = null;
      return;
    }
    this.loadDetail(rawId);
  },
  onShow() {
    this.isLoggedIn = Boolean(getToken());
  },
  components: {
    MenuDrawer,
  },
  methods: {
    async loadDetail(productId) {
      try {
        const res = await fetchProductDetail(productId);
        const payload = res && res.data ? res.data : {};
        this.product = payload.data || payload;
      } catch (error) {
        this.product = null;
        uni.showToast({
          title: "商品加载失败",
          icon: "none",
        });
      }
    },
    resolveImage(item) {
      const raw =
        item.pic ||
        item.image ||
        item.cover ||
        item.coverUrl ||
        item.productPic ||
        "";
      if (!raw) {
        return "/static/product/Frame.png";
      }
      if (raw.startsWith("http://") || raw.startsWith("https://")) {
        return raw;
      }
      const base =
        (import.meta && import.meta.env && import.meta.env.VITE_OBS_URL) || "";
      if (!base) {
        return raw;
      }
      const normalizedBase = base.endsWith("/") ? base.slice(0, -1) : base;
      const normalizedPath = raw.startsWith("/") ? raw : `/${raw}`;
      return `${normalizedBase}${normalizedPath}`;
    },
    resolveName(item) {
      return item.productName || item.name || item.title || "--";
    },
    resolvePrice(item) {
      return item.price || item.salePrice || item.marketPrice || item.amount || "--";
    },
    formatPrice(value) {
      if (typeof value !== "number") {
        return value || "--";
      }
      return value.toLocaleString("zh-CN");
    },
    toggle(key) {
      this.open[key] = !this.open[key];
    },
    addToWish() {
      if (!this.isLoggedIn) {
        uni.showModal({
          title: "请登录",
          content: "登录后才可以加入意向单",
          cancelText: "继续浏览",
          confirmText: "去登录",
          success: (res) => {
            if (res.confirm) {
              uni.navigateTo({
                url: "/pages/login/index",
              });
            }
          },
        });
        return;
      }
      const productId =
        (this.product && (this.product.id || this.product.productId)) ||
        this.productId;
      if (!productId) {
        uni.showToast({
          title: "商品信息异常",
          icon: "none",
        });
        return;
      }
      const token = getToken();
      if (!token) {
        uni.showModal({
          title: "请登录",
          content: "登录后才可以加入意向单",
          cancelText: "继续浏览",
          confirmText: "去登录",
          success: (res) => {
            if (res.confirm) {
              uni.navigateTo({
                url: "/pages/login/index",
              });
            }
          },
        });
        return;
      }
      addProductFavorite(productId, token)
        .then(() => {
          uni.showToast({
            title: "已加入意向单",
            icon: "success",
          });
        })
        .catch(() => {
          uni.showToast({
            title: "加入失败",
            icon: "none",
          });
        });
    },
    goBack() {
      uni.navigateBack({
        delta: 1,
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
  background-color: #ffffff;
  min-height: 100vh;
}

.topbar {
  height: 104rpx;
  padding: 0 26rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-left {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.nav-line {
  width: 31rpx;
  height: 3rpx;
  background: #1a1a1a;
}

.nav-line-small {
  width: 21rpx;
}

.nav-brand {
  font-size: 26rpx;
  letter-spacing: 5rpx;
  text-transform: uppercase;
  font-family: "Cinzel", serif;
}

.nav-profile {
  width: 38rpx;
  height: 38rpx;
  border: 2rpx solid #1a1a1a;
  border-radius: 50%;
  position: relative;
}

.nav-profile::before {
  content: "";
  position: absolute;
  top: 8rpx;
  left: 50%;
  width: 12rpx;
  height: 12rpx;
  border: 2rpx solid #1a1a1a;
  border-radius: 50%;
  transform: translateX(-50%);
}

.nav-profile::after {
  content: "";
  position: absolute;
  left: 6rpx;
  right: 6rpx;
  bottom: 6rpx;
  height: 12rpx;
  border: 2rpx solid #1a1a1a;
  border-top-left-radius: 12rpx;
  border-top-right-radius: 12rpx;
  border-bottom: 0;
}

.content {
  display: flex;
  flex-direction: column;
}

.hero-image {
  width: 750rpx;
  height: 630rpx;
}

.info {
  padding: 48rpx 24rpx 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12rpx;
}

.brand {
  font-size: 13rpx;
  color: #9ca3af;
  letter-spacing: 5rpx;
  text-transform: uppercase;
  font-family: "Noto Serif SC", serif;
}

.name {
  font-size: 38rpx;
  color: #1a1a1a;
  font-family: "Noto Serif SC", serif;
}

.subtitle {
  font-size: 23rpx;
  color: #4b5563;
  font-family: "Noto Serif SC", serif;
}

.price {
  margin-top: 8rpx;
  font-size: 23rpx;
  letter-spacing: 1rpx;
  font-family: "Noto Serif SC", serif;
}

.swatches {
  margin: 32rpx auto 0;
  width: 154rpx;
  display: flex;
  justify-content: space-between;
}

.swatch {
  width: 31rpx;
  height: 31rpx;
  border-radius: 50%;
}

.swatch-dark {
  background: #8d6f5a;
}

.swatch-warm {
  background: #3d3d3d;
}

.swatch-outline {
  border: 2rpx solid #9ca3af;
  background: transparent;
}

.accordion {
  margin-top: 54rpx;
  border-top: 1rpx solid rgba(156, 163, 175, 0.2);
}

.accordion-item {
  padding: 20rpx 24rpx;
  border-bottom: 1rpx solid rgba(156, 163, 175, 0.2);
}

.accordion-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.accordion-title {
  font-size: 26rpx;
  letter-spacing: 1rpx;
  font-family: "Noto Serif SC", serif;
}

.accordion-icon {
  font-size: 26rpx;
  letter-spacing: 1rpx;
  font-family: "Noto Serif SC", serif;
}

.accordion-text {
  margin-top: 20rpx;
  font-size: 20rpx;
  color: #6b7280;
  line-height: 1.6;
}

.craft {
  background: #f9fafb;
  margin-top: -1rpx;
  padding-bottom: 140rpx;
  position: relative;
}

.craft-title {
  display:block;
  padding: 60rpx 0 32rpx;
  text-align: center;
  font-size: 34rpx;
  font-family: "Noto Serif SC", serif;
}

.craft-image {
  width: 750rpx;
  height: 760rpx;
}

.craft-footer {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 120rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  box-shadow: 0 -10rpx 30rpx rgba(0, 0, 0, 0.05);
}

.cta {
  width: 690rpx;
  height: 72rpx;
  background: #1a1a1a;
  color: #ffffff;
  font-size: 22rpx;
  letter-spacing: 3rpx;
  font-family: "Noto Serif SC", serif;
  border-radius: 0;
}

.empty {
  padding: 120rpx 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24rpx;
  color: #6b7280;
}

.ghost {
  border: 1rpx solid rgba(26, 26, 26, 0.2);
  background: transparent;
  color: #1a1a1a;
  border-radius: 999rpx;
  padding: 12rpx 40rpx;
}
</style>
