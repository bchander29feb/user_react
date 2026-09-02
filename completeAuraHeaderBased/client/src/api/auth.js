import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const userRegister = (data) => API.post("/auth/register", data);
export const userLogin = (data) => API.post("/auth/login", data);

export const authMe = (token) => {
  return API.get("/auth/me", {
    headers: {
      Authorization: `Bearer ${token} `,
    },
  });
};

export const userLogout = (token) => {
  return API.post(
    "/auth/logout",
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
};

export const userUpdateProfile = (token, formData) => {
  return API.patch("/profile", formData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export default API;
