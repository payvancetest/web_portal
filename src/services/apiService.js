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

// ======================================
// PLAN SERVICES
// ======================================
export const planServices = {
  createPlan: (data) =>
    api.post(API_ENDPOINTS.PLANS.CREATE, data),

  // fetch all plans
  getAllPlans: () =>
    api.get(API_ENDPOINTS.PLANS.LIST),

  // fetch plan by id
  getPlanById: (id) =>
    api.get(API_ENDPOINTS.PLANS.GET_BY_ID(id)),
};

// ======================================
// ADD-ON SERVICES
// ======================================
export const addonServices = {
  // create add-on
  createAddon: (data) =>
    api.post(API_ENDPOINTS.ADDONS.CREATE, data),

  // fetch all add-ons
  getAllAddons: () =>
    api.get(API_ENDPOINTS.ADDONS.LIST),

  // fetch add-on by id
  getAddonById: (id) =>
    api.get(API_ENDPOINTS.ADDONS.GET_BY_ID(id)),
};


// ======================================
// DEFAULT EXPORT (optional)
// ======================================
export default api;
