export const API_ENDPOINTS = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL, 

  AUTH: {
    LOGIN: "/api/auth/login",
    ROLE: "/api/roles/dropdown",
    SIGNUP: "/api/tenants/signup"
  },
  // ADMIN ENDPOINTS
    PLANS: {
    CREATE: "/api/admin/plans",
  },
};


