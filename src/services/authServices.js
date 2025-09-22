import apiClient from "./apiClient";

export const loginApi = async (credentials) => {
  const { data } = await apiClient.post("/auth/login", credentials);
  if (data.token) {
    localStorage.setItem("token", data.token);
  }
  return data;
};

export const getProfileApi = async () => {
  const { data } = await apiClient.get("/auth/profile");
  return data;
};

// export const logoutApi = async () => {
//   await apiClient.post("/auth/logout");
// };

export const signupApi = async (data) => {
  const res =  await apiClient.post("/auth/signup", data);
  return res;
};

export const verifyOtpAPi = async (data) => {
  const res = await apiClient.post("/auth/verify-otp", data)
  return res;
}