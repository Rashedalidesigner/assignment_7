
type ApiError = {
  message?: string;
  data?: {
    message?: string;
  };
  response?: {
    data?: {
      message?: string;
    };
  };
};

export const getErrorMessage = (
  error: unknown,
  fallback = "Something went wrong. Please try again."
): string => {
  if (!error || typeof error !== "object") {
    return fallback;
  }

  const err = error as ApiError;

  return (
    err.response?.data?.message ||
    err.data?.message ||
    err.message ||
    fallback
  );
};
