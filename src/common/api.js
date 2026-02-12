import { clearToken } from "./auth.js";

const BASE_URL_KEY = "apiBaseUrl";
const DEFAULT_BASE_URL = "http://192.168.31.37:8080";

export const getBaseUrl = () => {
  const stored = uni.getStorageSync(BASE_URL_KEY);
  return stored || DEFAULT_BASE_URL;
};

export const setBaseUrl = (value) => {
  const trimmed = String(value || "").trim();
  if (trimmed) {
    uni.setStorageSync(BASE_URL_KEY, trimmed);
  }
};

const redirectToLogin = () => {
  try {
    const pages = getCurrentPages();
    const current = pages && pages.length ? pages[pages.length - 1] : null;
    if (current && current.route === "pages/login/index") {
      return;
    }
  } catch (error) {
    // ignore route check errors
  }
  clearToken();
  uni.reLaunch({
    url: "/pages/login/index",
    fail: () => {
      uni.redirectTo({
        url: "/pages/login/index",
      });
    },
  });
};

const request = (options) => {
  return new Promise((resolve, reject) => {
    uni.request({
      ...options,
      success: (res) => {
        const code = res && res.data && res.data.code;
        if (code === 401) {
          redirectToLogin();
          reject(res);
          return;
        }
        resolve(res);
      },
      fail: (err) => reject(err),
    });
  });
};

export const login = (account, password) => {
  return request({
    url: `${getBaseUrl()}/api/auth/login`,
    method: "POST",
    data: {
      account,
      password,
    },
  });
};

export const register = (account, code, password) => {
  return request({
    url: `${getBaseUrl()}/api/auth/register`,
    method: "POST",
    data: {
      account,
      code,
      password,
    },
  });
};

export const sendRegisterCode = (account) => {
  return request({
    url: `${getBaseUrl()}/api/auth/sendRegisterCode`,
    method: "POST",
    data: {
      account,
    },
  });
};

export const fetchHome = () => {
  return request({
    url: `${getBaseUrl()}/api/home`,
    method: "GET",
  });
};

export const fetchProducts = ({
  pageNum = 1,
  pageSize = 10,
  categoryId,
  tag,
} = {}) => {
  return request({
    url: `${getBaseUrl()}/api/product`,
    method: "GET",
    data: {
      pageNum,
      pageSize,
      categoryId,
      tag,
    },
  });
};

export const addProductFavorite = (productId, token) => {
  return request({
    url: `${getBaseUrl()}/api/product-favorite/add`,
    method: "POST",
    header: {
      authorization: token,
    },
    data: {
      productId,
    },
  });
};

export const fetchProductFavorites = ({ pageNum = 1, pageSize = 10, token } = {}) => {
  return request({
    url: `${getBaseUrl()}/api/product-favorite`,
    method: "GET",
    header: {
      authorization: token,
    },
    data: {
      pageNum,
      pageSize,
    },
  });
};

export const fetchProductDetail = (productId) => {
  return request({
    url: `${getBaseUrl()}/api/product/${productId}`,
    method: "GET",
  });
};

export { DEFAULT_BASE_URL };
