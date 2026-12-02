import apiClient from "@/lib/apiClient";

export const userLogin = (payload: { email: string; password: string }) => {
  return apiClient("/auth/login", { method: "POST", body: payload });
};

export const userRegister = (payload: {
  name: string;
  email: string;
  password: string;
  phone: string;
}) => {
  return apiClient("/auth/register", { method: "POST", body: payload });
};

export const logoutUser = async () => {
  return apiClient("/auth/logout", {
    method: "POST"
  });
};

export const getCurrentUser = async () => {
  return apiClient("/auth/me");
};



export const GoogleOAuth = (payload: { idToken: string }) => {
  return apiClient("/auth/google", {
    method: "POST",
    body: payload,
    credentials: "include",
  });
};

export const RegisterUser = (payload: {
  name: string;
  email: string;  
  password: string;
  phone: string;
}) => {
  return apiClient("/auth/register", {
    method: "POST",
    body: payload,
  });
}

export const verifyEmail = (payload: { email: string, otp: string }) => {
  return apiClient("/auth/verify-email", {
    method: "POST",
    body: payload,
  });
}

export const forgotPassword = (payload: { email: string }) => {
  return apiClient("/auth/forgot-password", {
    method: "POST",
    body: payload,
  });
}

export const resetPassword = (payload:{email:string, otp:string, newPassword:string}) => {
  return apiClient("/auth/reset-password", {
    method: "POST",
    body: payload,
  });
}