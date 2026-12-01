
import { ofetch } from "ofetch";

const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

if (!baseURL) {
  throw new Error("NEXT_PUBLIC_BASE_URL is not configured");
}

const apiClient = ofetch.create({
  baseURL,
  credentials: "include",
  headers: {
    "Content-Type": "application/json",
  },
});

export const logoutUser = async () => {
  return apiClient("/auth/logout", {
    method: "POST",
    credentials: "include",
  });
};

export const getCurrentUser = async () => {
  return apiClient("/auth/me", {
    method: "GET",
    credentials: "include",
  });
};

export default apiClient;
