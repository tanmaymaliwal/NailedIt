import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL, 
    withCredentials: true,
   
});

// Before every request: attach a fresh Clerk token
api.interceptors.request.use(async (config) => {
    const token = await window.Clerk?.session?.getToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });
  
  // After every response: if the session is invalid, open the sign-in box
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401 && !window.Clerk?.user) {
        window.Clerk?.openSignIn();
      }
      return Promise.reject(error);
    }
  );
  
  
export default api;