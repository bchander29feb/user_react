import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
});

export const userRegister = (data) => API.post("/auth/register", data);
export const userLogin = (data) => API.post("/auth/login", data);

export const authMe = (token) => {
  return API.get("/auth/me");
};

export const userLogout = (token) => {
  return API.post("/auth/logout", {});
};

export const userUpdateProfile = (formData) => {
  return API.patch("users/me", formData);
};

export default API;
