import { ApiResponse, Killer } from "../types";
import apiClient from "./api";

export const topKillersService = {
  
  getTopKillers: async (
    limit: number
  ): Promise<ApiResponse<{ total: number; data: Killer[] }>> => {
    console.log("API_BASE_URL:", process.env.REACT_APP_API_URL);
    const response = await apiClient.get(`/kills/top/${limit}`);
    return response.data;
  },
};
