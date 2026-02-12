<template>
  <view class="page">
    <view class="header-bar">
      <image class="header-bg" src="/static/images/Frame(4).png" mode="aspectFill" />
      <view class="header-nav">
        <view class="nav-left" @tap="toggleMenu">
          <view class="nav-line"></view>
          <view class="nav-line nav-line-small"></view>
        </view>
        <text class="nav-brand">ye store</text>
        <view
          v-if="!isLoggedIn"
          class="nav-profile"
          @tap="goPage('/pages/login/index')"
        ></view>
		<view v-else>
		</view>	
      </view>
    </view>

    <view class="hero-block">
      <view class="hero-text">
        <text class="hero-kicker">Timeless Knit</text>
        <text class="hero-title">针织匠心 · 柔暖相伴</text>
        <text class="hero-quote">“匠心织就，衣袜凝汇高阶针织美学”</text>
      </view>
    </view>

    <view class="category-block">
      <view
        class="category-card"
        v-for="(item, index) in categoryItems"
        :key="item.id || item.pic || index"
        @tap="goPage('/pages/product/list')"
      >
        <image class="category-image" :src="item.pic" mode="aspectFill" />
      </view>
    </view>

    <view class="promo-block">
      <view class="promo-head">
        <text class="promo-title">独家优惠</text>
        <text class="promo-sub">季末限定礼遇</text>
      </view>
      <text class="promo-link">查看活动细则</text>
      <view class="promo-grid">
        <view
          class="promo-card"
          v-for="(item, index) in promoItems"
          :key="item.id || item.pic || index"
          @tap="goDetail(item)"
        >
          <view class="promo-image-wrap">
            <image class="promo-image" :src="item.pic" mode="aspectFill" />
          </view>
          <view class="promo-info">
            <text class="promo-name">{{ item.productName }}</text>
            <text class="promo-old">¥ {{ formatPrice(item.marketPrice) }}</text>
            <text class="promo-price">¥ {{ formatPrice(item.price) }}</text>
          </view>
        </view>
      </view>
    </view>

    <view class="arrival-block">
      <text class="arrival-label">autumn winter 2026</text>
      <text class="arrival-title">新品上架</text>
      <swiper
        class="arrival-swiper"
        :autoplay="true"
        :interval="3000"
        :duration="500"
        circular
      >
        <swiper-item v-for="(item, index) in newItems" :key="item.id || item.pic || index">
          <image class="arrival-image" :src="item.pic" mode="aspectFill" />
		  <view class="arrival-info">
		    <text class="arrival-name">{{ item.productName }}</text>
		    <text class="arrival-sub">新季登场</text>
		  </view>
        </swiper-item>
      </swiper>
    </view>

    <view class="recommend-block">
      <view class="recommend-head">
        <text class="recommend-title">产品推荐</text>
        <text class="recommend-link" @tap="goPage('/pages/product/list')">查看全部</text>
      </view>
      <view class="recommend-grid">
        <view
          class="recommend-card"
          v-for="(item, index) in recommendItems"
          :key="item.id || item.pic || index"
          @tap="goDetail(item)"
        >
          <view class="recommend-image-wrap">
            <image class="recommend-image" :src="item.pic" mode="aspectFill" />
          </view>
          <text class="recommend-brand">ye store</text>
          <text class="recommend-name">{{ item.productName || item.name }}</text>
          <text class="recommend-price">¥ {{ formatPrice(item.price) }}</text>
        </view>
      </view>
    </view>

    <view class="footer-block">
      <view class="footer-brand">
        <text class="footer-title">ye store</text>
        <text class="footer-sub">针织匠心 · 柔暖相伴</text>
      </view>
      <view class="footer-link">商店</view>
      <view class="footer-link">关于我们</view>
      <view class="footer-link">联系我们</view>
      <text class="footer-copy">© 2026 Ye Store, Tecnología de Shopify</text>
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
import { fetchHome } from "../../common/api.js";
import { getToken, clearToken } from "../../common/auth.js";

const OBS_URL = import.meta.env.VITE_OBS_URL || "";

const promoFallback = [
  {
    productName: "美利奴羊毛女袜",
    marketPrice: 7600,
    price: 5320,
    pic: "/static/images/Frame(6).png",
  },
  {
    productName: "100%山羊绒卷边堆堆帽",
    marketPrice: 38200,
    price: 26740,
    pic: "/static/images/Frame(5).png",
  },
];

const recommendFallback = [
  {
    productName: "羊驼毛混纺粉色毛衣",
    price: 24500,
    pic: "/static/images/Frame(1).png",
  },
  {
    productName: "法式V领长袖毛衣开衫",
    price: 38200,
    pic: "/static/images/Frame.png",
  },
];

const arrivalFallback = [
  {
    name: "松弛感慵懒风毛针织衫",
    pic: "/static/images/Frame(7).png",
  },
];

const categoryFallback = [
  {
    name: "女士毛衣",
    pic: "/static/images/Frame(3).png",
  },
  {
    name: "女士袜子",
    pic: "/static/images/Frame(2).png",
  },
];

export default {
  data() {
    return {
      categoryList: [],
      exclusiveProductList: [],
      newProductList: [],
      recommendProductList: [],
      showMenu: false,
      isLoggedIn: false,
    };
  },
  computed: {
    promoItems() {
      const list = Array.isArray(this.exclusiveProductList)
        ? this.exclusiveProductList
        : [];
      if (list.length) {
        return list.map((item) => this.withObsPic(item));
      }
      return promoFallback.map((item) => this.withObsPic(item));
    },
    recommendItems() {
      const list = Array.isArray(this.recommendProductList)
        ? this.recommendProductList
        : [];
      if (list.length) {
        return list.map((item) => this.withObsPic(item));
      }
      return recommendFallback.map((item) => this.withObsPic(item));
    },
    newItems() {
      const list = Array.isArray(this.newProductList)
        ? this.newProductList
        : [];
      if (list.length) {
        return list.map((item) => this.withObsPic(item));
      }
      return arrivalFallback.map((item) => this.withObsPic(item));
    },
    currentArrival() {
      return this.newItems[0] || {};
    },
    categoryItems() {
      const list = Array.isArray(this.categoryList) ? this.categoryList : [];
      if (list.length) {
        return list.map((item) => this.withObsPic(item));
      }
      return categoryFallback.map((item) => this.withObsPic(item));
    },
  },
  onLoad() {
    this.loadHome();
  },
  onShow() {
    this.isLoggedIn = Boolean(getToken());
  },
  components: {
    MenuDrawer,
  },
  methods: {
    async loadHome() {
      try {
        const res = await fetchHome();
        const payload =
          (res && res.data && res.data.data) || (res && res.data) || {};
        this.categoryList = Array.isArray(payload.categoryList)
          ? payload.categoryList
          : [];
        this.exclusiveProductList = Array.isArray(payload.exclusiveProductList)
          ? payload.exclusiveProductList
          : [];
        this.newProductList = Array.isArray(payload.newProductList)
          ? payload.newProductList
          : [];
        this.recommendProductList = Array.isArray(payload.recommendProductList)
          ? payload.recommendProductList
          : [];
      } catch (error) {
        uni.showToast({
          title: "首页数据加载失败",
          icon: "none",
        });
      }
    },
    formatPrice(value) {
      if (typeof value !== "number") {
        return value || "--";
      }
      return value.toLocaleString("zh-CN");
    },
    withObsPic(item) {
      if (!item || !item.pic) {
        return item;
      }
      const pic = String(item.pic);
      if (pic.startsWith("http://") || pic.startsWith("https://")) {
        return item;
      }
      const base = OBS_URL.replace(/\/$/, "");
      const path = pic.startsWith("/") ? pic : `/${pic}`;
      return {
        ...item,
        pic: `${base}${path}`,
      };
    },
    goDetail(item) {
      if (!item || !item.id) {
        return;
      }
      uni.navigateTo({
        url: `/pages/product/detail?id=${item.id}`,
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
  color: #1a1a1a;
  display: flex;
  flex-direction: column;
  gap: 0;
}

.header-bar {
  height: 326rpx;
  position: relative;
  overflow: hidden;
}

.header-bg {
  width: 750rpx;
  height: 326rpx;
}

.header-nav {
  position: absolute;
  left: 0;
  top: 0;
  width: 92%;
  height: auto;
  padding: 24rpx 4%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #ffffff;
}

.nav-left {
  display: flex;
  flex-direction: column;
  gap: 10rpx;
}

.nav-line {
  width: 32rpx;
  height: 4rpx;
  background: #ffffff;
}

.nav-line-small {
  width: 22rpx;
}

.nav-brand {
  font-size: 26rpx;
  letter-spacing: 5rpx;
  text-transform: uppercase;
  font-family: "Cinzel", serif;
  margin-top: 10rpx;
}

.nav-profile {
  width: 36rpx;
  height: 36rpx;
  border: 2rpx solid #ffffff;
  border-radius: 50%;
  position: relative;
}

.nav-profile::before {
  content: "";
  position: absolute;
  top: 6rpx;
  left: 50%;
  width: 12rpx;
  height: 12rpx;
  border: 2rpx solid #ffffff;
  border-radius: 50%;
  transform: translateX(-50%);
}

.nav-profile::after {
  content: "";
  position: absolute;
  left: 6rpx;
  right: 6rpx;
  bottom: 4rpx;
  height: 14rpx;
  border: 2rpx solid #ffffff;
  border-top-left-radius: 14rpx;
  border-top-right-radius: 14rpx;
  border-bottom: 0;
}

.hero-block {
  padding: 96rpx 0 72rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 48rpx;
}

.hero-text {
  width: 750rpx;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24rpx;
}

.hero-kicker {
  font-size: 13rpx;
  color: #9ca3af;
  letter-spacing: 5rpx;
  font-family: "Noto Serif SC", serif;
}

.hero-title {
  font-size: 38rpx;
  font-family: "Noto Serif SC", serif;
}

.hero-quote {
  font-size: 18rpx;
  color: #6b7280;
  letter-spacing: 6rpx;
  text-align: center;
  font-family: "Noto Serif SC", serif;
}

.category-block {
  width: 100%;
  padding: 0 41rpx 48rpx;
  display: flex;
  flex-direction: column;
  gap: 28rpx;
  box-sizing: border-box;
}

.category-card {
  position: relative;
  width: 668rpx;
  height: 240rpx;
  overflow: hidden;
  border-radius: 8rpx;
}

.category-image {
  width: 100%;
  height: 100%;
}

.category-text {
  position: absolute;
  left: 32rpx;
  bottom: 28rpx;
  display: flex;
  flex-direction: column;
  gap: 10rpx;
  color: #ffffff;
  text-shadow: 0 4rpx 10rpx rgba(0, 0, 0, 0.35);
}

.category-title {
  font-size: 26rpx;
  letter-spacing: 1rpx;
  font-family: "Noto Serif SC", serif;
}

.category-sub {
  font-size: 18rpx;
  letter-spacing: 1rpx;
  font-family: "Noto Serif SC", serif;
}

.promo-block {
  background: #f4f1ee;
  padding: 72rpx 41rpx 96rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20rpx;
}

.promo-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12rpx;
}

.promo-title {
  font-size: 31rpx;
  font-family: "Noto Serif SC", serif;
}

.promo-sub {
  font-size: 13rpx;
  letter-spacing: 3rpx;
  color: #6b7280;
  font-family: "Noto Serif SC", serif;
}

.promo-link {
  font-size: 13rpx;
  letter-spacing: 1rpx;
  font-family: "Noto Serif SC", serif;
  position: relative;
  padding-bottom: 6rpx;
}

.promo-link::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 84rpx;
  height: 2rpx;
  background: #1a1a1a;
  transform: translateX(-50%);
}

.promo-grid {
  width: 669rpx;
  display: flex;
  justify-content: space-between;
  margin-top: 24rpx;
}

.promo-card {
  width: 324rpx;
  height: 408rpx;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 24rpx 16rpx 20rpx;
  box-sizing: border-box;
}

.promo-image-wrap {
  width: 283rpx;
  height: 283rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.promo-image {
  width: 260rpx;
  height: 260rpx;
}

.promo-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6rpx;
  margin-top: 16rpx;
}

.promo-name {
  font-size: 13rpx;
  letter-spacing: 1rpx;
  font-family: "Noto Serif SC", serif;
  text-align: center;
}

.promo-old {
  font-size: 13rpx;
  color: #9ca3af;
  font-family: "Noto Serif SC", serif;
}

.promo-price {
  font-size: 13rpx;
  color: #8b5e3c;
  font-family: "Noto Serif SC", serif;
}

.arrival-block {
  padding: 101rpx 0 104rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24rpx;
}

.arrival-label {
  font-size: 12rpx;
  letter-spacing: 6rpx;
  color: #d1d5db;
  font-family: "Noto Serif SC", serif;
}

.arrival-title {
  font-size: 38rpx;
  font-family: "Noto Serif SC", serif;
}

.arrival-swiper {
  width: 668rpx;
  height: 1000rpx;
}

.arrival-image {
  width: 668rpx;
  height: 835rpx;
}

.arrival-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rpx;
}

.arrival-name {
  font-size: 26rpx;
  font-family: "Playfair Display", serif;
}

.arrival-sub {
  font-size: 13rpx;
  letter-spacing: 1rpx;
  color: #9ca3af;
  font-family: "Noto Serif SC", serif;
}

.recommend-block {
  padding: 51rpx 31rpx 94rpx;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.recommend-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.recommend-title {
  font-size: 38rpx;
  font-family: "Noto Serif SC", serif;
}

.recommend-link {
  font-size: 18rpx;
  text-decoration: underline;
  letter-spacing: 1rpx;
  font-family: "Noto Serif SC", serif;
}

.recommend-grid {
  display: flex;
  justify-content: space-between;
}

.recommend-card {
  width: 335rpx;
  display: flex;
  flex-direction: column;
  gap: 10rpx;
}

.recommend-image-wrap {
  width: 335rpx;
  height: 445rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.recommend-image {
  width: 315rpx;
  height: 425rpx;
}

.recommend-brand {
  font-size: 18rpx;
  letter-spacing: 1rpx;
  color: #9ca3af;
  font-family: "Noto Serif SC", serif;
}

.recommend-name {
  font-size: 23rpx;
  font-family: "Noto Serif SC", serif;
}

.recommend-price {
  font-size: 23rpx;
  font-family: "Noto Serif SC", serif;
}

.footer-block {
  background: #1f2a3d;
  color: #ffffff;
  padding: 72rpx 41rpx 56rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28rpx;
}

.footer-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rpx;
}

.footer-title {
  font-size: 32rpx;
  letter-spacing: 6rpx;
  font-family: "Cinzel", serif;
}

.footer-sub {
  font-size: 16rpx;
  letter-spacing: 1rpx;
  font-family: "Noto Serif SC", serif;
  color: rgba(255, 255, 255, 0.85);
}

.footer-link {
  width: 668rpx;
  height: 52rpx;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  font-size: 20rpx;
  letter-spacing: 1rpx;
  font-family: "Noto Serif SC", serif;
  color: rgba(255, 255, 255, 0.85);
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.35);
  padding-left: 8rpx;
  box-sizing: border-box;
}

.footer-copy {
  font-size: 16rpx;
  letter-spacing: 1rpx;
  text-align: center;
  font-family: "Noto Serif SC", serif;
  color: rgba(255, 255, 255, 0.7);
  margin-top: 12rpx;
}
</style>
