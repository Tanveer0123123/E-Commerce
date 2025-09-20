import apiClient from "./apiClient"


export const getProductApi = async () => {
  const res = await apiClient("/product/getproduct")
  return res;
} 