const TOKEN_KEY = "authToken";
const MEMBER_KEY = "authMember";

export const setToken = (token) => {
  if (token) {
    uni.setStorageSync(TOKEN_KEY, token);
  }
};

export const setMember = (member) => {
  if (member) {
    uni.setStorageSync(MEMBER_KEY, member);
  }
};

export const getToken = () => {
  return uni.getStorageSync(TOKEN_KEY);
};

export const getMember = () => {
  return uni.getStorageSync(MEMBER_KEY);
};

export const clearToken = () => {
  uni.removeStorageSync(TOKEN_KEY);
  uni.removeStorageSync(MEMBER_KEY);
};
