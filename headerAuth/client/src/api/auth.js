import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getRegistration = (formData) =>
  API.post("/auth/register", formData);
export const getLogin = (formData) => API.post("/auth/login", formData);

export const getMe = (token) => {
  return API.get("/auth/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getProfile = (token) => {
  return API.get("/profile", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
