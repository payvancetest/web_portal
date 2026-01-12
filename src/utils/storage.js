// ======================================
// AUTH STORAGE KEYS
// ======================================
export const AUTH_KEYS = {
  ACCESS_TOKEN: "accessToken",
  ROLE_ID: "roleId",
  REDIRECT_URL: "redirectUrl",
  USER_ID: "userId",
};

// ======================================
// SET AUTH DATA
// ======================================
export const setAuthData = ({ accessToken, roleId, redirectUrl, userId }) => {
  if (accessToken) {
    localStorage.setItem(AUTH_KEYS.ACCESS_TOKEN, accessToken);
  }

  if (roleId) {
    localStorage.setItem(AUTH_KEYS.ROLE_ID, roleId);
  }

  if (redirectUrl) {
    localStorage.setItem(AUTH_KEYS.REDIRECT_URL, redirectUrl);
  }

  if (userId) {
    localStorage.setItem(AUTH_KEYS.USER_ID, userId);
  }
};

// ======================================
// GETTERS
// ======================================
export const getAccessToken = () =>
  localStorage.getItem(AUTH_KEYS.ACCESS_TOKEN);

export const getRoleId = () =>
  localStorage.getItem(AUTH_KEYS.ROLE_ID);

export const getRedirectUrl = () =>
  localStorage.getItem(AUTH_KEYS.REDIRECT_URL);

export const getUserId = () =>
  localStorage.getItem(AUTH_KEYS.USER_ID);

// ======================================
// CLEAR AUTH DATA (LOGOUT)
// ======================================
export const clearAuthData = () => {
  Object.values(AUTH_KEYS).forEach((key) => {
    localStorage.removeItem(key);
  });
};
