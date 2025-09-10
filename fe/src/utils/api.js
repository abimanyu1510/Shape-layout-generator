

import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function login(email) {
  try {
    const res = await axios.post(`${API_URL}/auth/login`, { email });
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || "Login failed");
  }
}

export async function fetchLayout(token) {
  try {
    const res = await axios.get(`${API_URL}/layout`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || "Failed to fetch layout");
  }
}

export async function saveLayout(token, shapes) {
  try {
    const res = await axios.post(
      `${API_URL}/layout`,
      { shapes },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || "Failed to save layout");
  }
}
