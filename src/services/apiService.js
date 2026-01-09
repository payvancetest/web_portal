import axios from "axios";
import { API_ENDPOINTS } from "./api";
import { getAccessToken } from "./authService";

// ======================================
// AXIOS INSTANCE
// ======================================
const api = axios.create({
  baseURL: API_ENDPOINTS.BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ===============================
// REQUEST INTERCEPTOR – attach token
// ===============================
api.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ======================================
// API SERVICES
// ======================================
export const authServices = {
  login: (email, password) =>
    api.post(API_ENDPOINTS.AUTH.LOGIN, {email, password }),
  getRoles: () => api.get(API_ENDPOINTS.AUTH.ROLE),
  signup: (data) => api.post(API_ENDPOINTS.AUTH.SIGNUP, data),
};

export const profileServices = {
  createOrUpdateProfile: (data, roleId) =>
    api.post(API_ENDPOINTS.PROFILE.CREATE, data, {
      headers: {
        ROLE_ID: roleId, // ✅ REQUIRED BY BACKEND
      },
    }),
};

// ======================================
// DEFAULT EXPORT (optional)
// ======================================
export default api;
