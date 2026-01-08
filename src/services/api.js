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

  // ADD-ON ENDPOINTS
    ADDONS: {
    CREATE: "/api/admin/addons",
    // fetch all add-ons
    LIST: "/api/admin/addons",
    // fetch add-on by id
    GET_BY_ID: (id) => `/api/admin/addons/${id}`
  }
};


