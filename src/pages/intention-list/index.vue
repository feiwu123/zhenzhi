<template>
  <view class="page flex-col">
    <view class="group_7 flex-col">
      <view class="group_8 flex-row">
        <view class="nav-left" @tap="toggleMenu">
          <view class="nav-line"></view>
          <view class="nav-line nav-line-small"></view>
        </view>
        <text class="text_1">ye store</text>
        <view v-if="!isLoggedIn" class="nav-profile" @tap="goPage('/pages/profile/index')"></view>
        <view v-else>
        </view>
      </view>
      <view class="header">
        <text class="text_3">意向单列表</text>
      </view>
      <view class="product-grid">
        <view
          class="product-card"
          v-for="(item, index) in products"
          :key="item.id || item.productId || index"
          @tap="goDetail(item)"
        >
          <view class="product-image-wrap">
            <image class="product-image" :src="resolveImage(item)" mode="aspectFill" />
          </view>
          <text class="product-brand">ye store</text>
          <text class="product-name">{{ resolveName(item) }}</text>
          <text class="product-price">¥ {{ formatPrice(resolvePrice(item)) }}</text>
        </view>
      </view>
      <view class="footer-status" v-if="noMore">没有数据了</view>
      <view class="footer-status" v-else-if="loadingMore">加载中...</view>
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
import { fetchProductFavorites } from "../../common/api.js";
import { getToken, clearToken } from "../../common/auth.js";

export default {
  data() {
    return {
      products: [],
      pageNum: 1,
      pageSize: 10,
      loadingMore: false,
      noMore: false,
      showMenu: false,
      isLoggedIn: false,
    };
  },
  onLoad() {
    this.loadFavorites(true);
  },
  onShow() {
    this.isLoggedIn = Boolean(getToken());
  },
  onReachBottom() {
    this.loadFavorites(false);
  },
  components: {
    MenuDrawer,
  },
  methods: {
    async loadFavorites(reset = false) {
      if (this.loadingMore || (this.noMore && !reset)) {
        return;
      }
      const token = getToken();
      if (!token) {
        this.noMore = true;
        return;
      }
      if (reset) {
        this.pageNum = 1;
        this.noMore = false;
        this.products = [];
      }
      this.loadingMore = true;
      try {
        const res = await fetchProductFavorites({
          pageNum: this.pageNum,
          pageSize: this.pageSize,
          token,
        });
        const payload = res && res.data ? res.data : {};
        const list = this.normalizeList(payload);
        if (list.length === 0 && this.pageNum === 1) {
          this.noMore = true;
          return;
        }
        this.products = this.products.concat(list);
        const total = this.resolveTotal(payload);
        if (typeof total === "number") {
          this.noMore = this.products.length >= total;
        } else {
          this.noMore = list.length < this.pageSize;
        }
        if (!this.noMore) {
          this.pageNum += 1;
        }
      } catch (error) {
        uni.showToast({
          title: "加载失败",
          icon: "none",
        });
      } finally {
        this.loadingMore = false;
      }
    },
    normalizeList(payload) {
      if (Array.isArray(payload)) {
        return payload;
      }
      if (payload && Array.isArray(payload.list)) {
        return payload.list;
      }
      if (payload && Array.isArray(payload.rows)) {
        return payload.rows;
      }
      if (payload && Array.isArray(payload.data)) {
        return payload.data;
      }
      if (payload && payload.data && Array.isArray(payload.data.list)) {
        return payload.data.list;
      }
      if (payload && payload.data && Array.isArray(payload.data.rows)) {
        return payload.data.rows;
      }
      return [];
    },
    resolveTotal(payload) {
      if (payload && typeof payload.total === "number") {
        return payload.total;
      }
      if (payload && payload.data && typeof payload.data.total === "number") {
        return payload.data.total;
      }
      if (payload && typeof payload.count === "number") {
        return payload.count;
      }
      return null;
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
        return "";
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
    goDetail(item) {
      const id = item.id || item.productId || "";
      if (!id) {
        return;
      }
      uni.navigateTo({
        url: `/pages/product/detail?id=${id}`,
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
  min-height: 100vh;
  background: #ffffff;
}

.flex-col {
  display: flex;
  flex-direction: column;
}

.flex-row {
  display: flex;
  flex-direction: row;
  align-items: center;
}

.group_7 {
  padding: 28rpx 24rpx 40rpx;
  gap: 18rpx;
}

.group_8 {
  height: 88rpx;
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

.text_1 {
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
  flex-direction: column;
  gap: 8rpx;
}

.text_3 {
  font-size: 36rpx;
  font-weight: 600;
  color: #1a1a1a;
}

.text_sub {
  font-size: 24rpx;
  color: #9b948b;
}

.product-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 28rpx 20rpx;
}

.product-card {
  width: calc(50% - 10rpx);
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.product-image-wrap {
  width: 100%;
  position: relative;
  border-radius: 6rpx;
  overflow: hidden;
  background: #f4f2ef;
}

.product-image-wrap::before {
  content: "";
  display: block;
  padding-top: 133%;
}

.product-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.product-brand {
  font-size: 18rpx;
  letter-spacing: 2rpx;
  text-transform: uppercase;
  color: #b7b1a9;
}

.product-name {
  font-size: 24rpx;
  font-weight: 500;
  color: #2b231c;
  line-height: 1.4;
}

.product-price {
  font-size: 22rpx;
  font-weight: 500;
  color: #2b231c;
}

.footer-status {
  padding: 20rpx 0 10rpx;
  text-align: center;
  font-size: 22rpx;
  color: #b7b1a9;
}
</style>
