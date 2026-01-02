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
  loginData: () => api.get(API_ENDPOINTS.AUTH.LOGIN_DATA),
  login: (email, password) =>
    api.post(API_ENDPOINTS.AUTH.LOGIN, {email, password }),
};

export const chatbotService = {
  sendMessage: (data) => api.post(API_ENDPOINTS.CHATBOT.WEBHOOK, data),
};

// ======================================
// DEFAULT EXPORT (optional)
// ======================================
export default api;
