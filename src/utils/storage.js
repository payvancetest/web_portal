// ======================================
// AUTH STORAGE KEYS
// ======================================
export const AUTH_KEYS = {
  ACCESS_TOKEN: "accessToken",
  ROLE_ID: "roleId",
  REDIRECT_URL: "redirectUrl",
};

// ======================================
// SET AUTH DATA
// ======================================
export const setAuthData = ({ accessToken, roleId, redirectUrl }) => {
  if (accessToken) {
    localStorage.setItem(AUTH_KEYS.ACCESS_TOKEN, accessToken);
  }

  if (roleId) {
    localStorage.setItem(AUTH_KEYS.ROLE_ID, roleId);
  }

  if (redirectUrl) {
    localStorage.setItem(AUTH_KEYS.REDIRECT_URL, redirectUrl);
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

// ======================================
// CLEAR AUTH DATA (LOGOUT)
// ======================================
export const clearAuthData = () => {
  Object.values(AUTH_KEYS).forEach((key) => {
    localStorage.removeItem(key);
  });
};
