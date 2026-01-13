export const API_ENDPOINTS = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL, 

  AUTH: {
    LOGIN: "/api/auth/login",
    ROLE: "/api/roles/dropdown",
    SIGNUP: "/api/tenants/signup",
    OTPSEND: "/api/otp/send",
    OTPVERIFY: "/api/otp/verify",
  },
  PROFILE: {
    CREATE: "/api/profile/upsert",  
  },
  
  // VENDOR LICENSE ENDPOINTS
  VENDOR_LICENSES: {
    BATCHES: "/api/vendor/licenses/batches",
    BATCH_DETAIL: (id) => `/api/vendor/licenses/batches/${id}`,
    KEYS: "/api/vendor/licenses/keys",
    ISSUE_KEY: (vendorBatchId) => `/api/vendor/licenses/keys/${vendorBatchId}`,
  },
  
  // ADMIN ENDPOINTS
  PLANS: {
    CREATE: "/api/admin/plans",
    LIST: "/api/admin/plans",       
    GET_BY_ID: (id) => `/api/admin/plans/${id}` 
  },

  // ADD-ON ENDPOINTS
  ADDONS: {
    CREATE: "/api/admin/addons",
    LIST: "/api/admin/addons",
    GET_BY_ID: (id) => `/api/admin/addons/${id}`
  },

  // VENDOR DISCOUNT ENDPOINTS
  VENDOR_DISCOUNT: {
    UPSERT: "/api/vendor-discount/upsert",
    LIST: "/api/vendor-discount/all"
  },

  // REFERRAL PROGRAM ENDPOINTS
  REFERRAL_PROGRAM: {
    UPSERT: "/api/super-admin/referral-programs",
    LIST: "/api/super-admin/referral-programs"
  },

  // COUPON / OFFER ENDPOINTS
  COUPONS: {
    UPSERT: "/api/super-admin/coupons",
    LIST: "/api/super-admin/coupons"
  },

   CA: {
    REDEMPTION: "/api/ca/referrals/redemptions",
  }


};


