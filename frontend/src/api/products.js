import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
});

export const searchProducts = async (query) => {
  const response = await apiClient.get("/products/search", {
    params: { q: query },
  });

  return response.data;
};

export const fetchRecentSearches = async (limit = 6) => {
  const response = await apiClient.get("/products/recent", {
    params: { limit },
  });

  return response.data.items || [];
};

export const getApiErrorMessage = (error) =>
  error?.response?.data?.message ||
  error?.message ||
  "Couldn't load data right now.";
