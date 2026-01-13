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
   otpsend: (mobile) =>
    api.post(API_ENDPOINTS.AUTH.OTPSEND, null, {
      params: { mobile },
    }),

  otpverify: ({ mobile, otp }) =>
    api.post(API_ENDPOINTS.AUTH.OTPVERIFY, null, {
      params: { mobile, otp },
    }),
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
// VENDOR DISCOUNT SERVICES
// ======================================
export const vendorDiscountServices = {
  upsertDiscount: (data) =>
    api.post(API_ENDPOINTS.VENDOR_DISCOUNT.UPSERT, data),

  getAllDiscounts: () =>
    api.get(API_ENDPOINTS.VENDOR_DISCOUNT.LIST)
};

// ======================================
// REFERRAL PROGRAM SERVICES
// ======================================
export const referralProgramServices = {
  upsertReferral: (data) =>
    api.post(API_ENDPOINTS.REFERRAL_PROGRAM.UPSERT, data),

  getAllReferrals: () =>
    api.get(API_ENDPOINTS.REFERRAL_PROGRAM.LIST)
};

// ======================================
// COUPON / OFFER SERVICES
// ======================================
export const couponServices = {
  upsertCoupon: (data) =>
    api.post(API_ENDPOINTS.COUPONS.UPSERT, data),

  getAllCoupons: () =>
    api.get(API_ENDPOINTS.COUPONS.LIST)
};



// ======================================
// VENDOR LICENSE SERVICES
// ======================================
export const vendorLicenseServices = {
  // Search/List license batches with pagination, sorting, and filtering
  getLicenseBatches: (params = {}) => {
    const queryParams = new URLSearchParams();
    
    // Add query parameters if they exist
    if (params.vendorId) queryParams.append('vendorId', params.vendorId);
    if (params.page !== undefined) queryParams.append('page', params.page);
    if (params.size !== undefined) queryParams.append('size', params.size);
    if (params.sortBy) queryParams.append('sortBy', params.sortBy);
    if (params.sortDir) queryParams.append('sortDir', params.sortDir);
    if (params.status) queryParams.append('status', params.status);
    if (params.planId) queryParams.append('planId', params.planId);
    if (params.startDate) queryParams.append('startDate', params.startDate);
    if (params.endDate) queryParams.append('endDate', params.endDate);
    
    const url = `${API_ENDPOINTS.VENDOR_LICENSES.BATCHES}?${queryParams.toString()}`;
    return api.get(url);
  },

  // Get batch details by ID
  getBatchById: (id) => 
    api.get(API_ENDPOINTS.VENDOR_LICENSES.BATCH_DETAIL(id)),

  // Create new license batch
  createBatch: (data) =>
    api.post(API_ENDPOINTS.VENDOR_LICENSES.BATCHES, data),

  // Update license batch
  updateBatch: (id, data) =>
    api.put(API_ENDPOINTS.VENDOR_LICENSES.BATCH_DETAIL(id), data),

  // Delete license batch
  deleteBatch: (id) =>
    api.delete(API_ENDPOINTS.VENDOR_LICENSES.BATCH_DETAIL(id)),

  // ======================================
  // LICENSE KEYS SERVICES
  // ======================================
  
  // Get license keys with pagination and filtering
  getLicenseKeys: (params) => {
    const queryParams = new URLSearchParams();
    
    if (params.vendorBatchId) queryParams.append('vendorBatchId', params.vendorBatchId);
    if (params.page !== undefined) queryParams.append('page', params.page);
    if (params.size !== undefined) queryParams.append('size', params.size);
    if (params.sortBy) queryParams.append('sortBy', params.sortBy);
    if (params.sortDir) queryParams.append('sortDir', params.sortDir);
    if (params.status) queryParams.append('status', params.status);
    if (params.issuedToEmail) queryParams.append('issuedToEmail', params.issuedToEmail);
    if (params.issuedToPhone) queryParams.append('issuedToPhone', params.issuedToPhone);
    if (params.plainCodeLast4) queryParams.append('plainCodeLast4', params.plainCodeLast4);
    
    const url = `${API_ENDPOINTS.VENDOR_LICENSES.KEYS}?${queryParams.toString()}`;
    return api.get(url);
  },

  // Issue a license key
  issueLicenseKey: (id) =>
    api.post(API_ENDPOINTS.VENDOR_LICENSES.ISSUE_KEY(id)),
};

// ======================================
// COUPON / OFFER SERVICES
// ======================================
export const caServices = {
  redemption: (params = {}) => {
  const queryParams = new URLSearchParams();

  if (params.page !== undefined) queryParams.append('page', params.page);
  if (params.size !== undefined) queryParams.append('size', params.size);
  if (params.sortBy) queryParams.append('sortBy', params.sortBy);
  if (params.sortDir) queryParams.append('sortDir', params.sortDir);

  // Filters
  if (params.status) queryParams.append('status', params.status);
  if (params.referredTenantName) queryParams.append('referredTenantName', params.referredTenantName);

  const url = `${API_ENDPOINTS.CA.REDEMPTION}?${queryParams.toString()}`;
  return api.get(url);
},

};

// ======================================
// DEFAULT EXPORT (optional)
// ======================================
export default api;
