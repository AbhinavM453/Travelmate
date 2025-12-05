import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000/api";

export const registerUser = (data) =>
  axios.post(`${BASE_URL}/register/`, data);

export const loginUser = async (data) => {
  const res = await axios.post(`${BASE_URL}/token/`, data);
  localStorage.setItem("access", res.data.access);
  return res.data;
};

export const getAuthHeaders = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("access")}` },
});
