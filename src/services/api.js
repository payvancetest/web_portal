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
    // fetch all plans
    LIST: "/api/admin/plans",       
    // fetch plan by id
    GET_BY_ID: (id) => `/api/admin/plans/${id}` 
  },

    ADDONS: {
    CREATE: "/api/admin/addons",
    LIST: "/api/admin/addons",
    GET_BY_ID: (id) => `/api/v1/addons/${id}`
  }
};


