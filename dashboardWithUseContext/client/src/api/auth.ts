import axios from "axios";
const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

interface LoginType {
  email: string;
  password: string;
}

interface RegisterType {
  firstName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
}

export const loginUser = (data: LoginType) => API.post("/auth/login", data);
export const registerUser = (data: RegisterType) =>
  API.post("/auth/register", data);

export default API;
