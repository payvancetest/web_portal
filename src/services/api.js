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
};


