import { ApiResponse } from "../types";
import apiClient from "./api";

export const topKillersService = {
    getTopKillers: async (limit: number): Promise<ApiResponse> => {
    const response = await apiClient.get(`/kills/top/${limit}`);
    return response.data;
  }};
