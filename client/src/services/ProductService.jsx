import apiClient from "./apiClient"


export const getProductApi = async () => {
  const res = await apiClient("/product/getproduct")
  return res;
}

export const searchProductsApi = async (query) => {
  const res = await apiClient.get(`/product/search?query=${query}`);
  return res.data;
} 