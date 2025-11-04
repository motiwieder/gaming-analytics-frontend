import axios from "axios";
import { ApiResponse } from "@/types";

export const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:3001/api";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const apiService = {
  // Health check
  healthCheck: async (): Promise<ApiResponse> => {
    const response = await apiClient.get("/health");
    return response.data;
  },

  // User endpoints
  createUser: async (userData: {
    email: string;
    password: string;
    name: string;
  }): Promise<ApiResponse> => {
    const response = await apiClient.post("/users", userData);
    return response.data;
  },

  login: async (credentials: {
    email: string;
    password: string;
  }): Promise<ApiResponse> => {
    const response = await apiClient.post("/auth/login", credentials);
    return response.data;
  },

  // Post endpoints
  getPosts: async (): Promise<ApiResponse> => {
    const response = await apiClient.get("/posts");
    return response.data;
  },

  createPost: async (postData: {
    title: string;
    content: string;
  }): Promise<ApiResponse> => {
    const response = await apiClient.post("/posts", postData);
    return response.data;
  },
};

export default apiClient;
