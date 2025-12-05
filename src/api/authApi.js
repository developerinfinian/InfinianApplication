import client from "./client";

export const loginRequest = async (emailOrPhone, password) => {
  try {
    const res = await client.post("/api/auth/login", {
      emailOrPhone,
      password,
    });
    return res.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      error.response?.data?.error ||
      "Login failed"
    );
  }
};
