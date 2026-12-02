import { useMutation, useQuery } from "@tanstack/react-query";
import { forgotPassword, getCurrentUser, GoogleOAuth, logoutUser, RegisterUser, resetPassword, userLogin, verifyEmail } from "@/api";

export const useLogin = () => {
  return useMutation({
    mutationFn: userLogin,
  });
};

export const useLogout = () => {
  return useMutation({
    mutationFn: logoutUser,
  });
};

export const useGoogleOAuth = () => {
 return useMutation({
    mutationFn:GoogleOAuth
 })
};

export const useGetMe = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: getCurrentUser,
    retry: false,
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn:RegisterUser
  })
}

export const useVerifyEmail = () => {
  return useMutation({
    mutationFn:verifyEmail
  })
}

export const useForgotPassword = () => {
  return useMutation({
    mutationFn:forgotPassword
  })
}

export const useResetPassword = () => {
  return useMutation({
    mutationFn:resetPassword
  })
}