
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useForm } from "@tanstack/react-form";
import { useQueryClient } from "@tanstack/react-query";

import {
  GoogleLogin,
  type CredentialResponse,
} from "@react-oauth/google";

import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
} from "lucide-react";

import {
  LoginInput,
  loginSchema,
} from "@/validation/auth/password";

import { toast } from "../ui/toast";
import { useLogin, useGoogleOAuth } from "@/hooks";
import { getErrorMessage } from "@/util/showError";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();
  const queryClient = useQueryClient();

  const {
    mutate: login,
    isPending: loginPending,
  } = useLogin();

  const {
    mutate: googleOAuth,
    isPending: googlePending,
  } = useGoogleOAuth();

  // Email and password login
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    } as LoginInput,

    onSubmit: async ({ value }) => {
      const result = loginSchema.safeParse(value);

      if (!result.success) {
        const firstError = result.error.issues[0]?.message;

        toast.add({
          title: "Validation Failed",
          description:
            firstError || "Please check your email and password.",
          type: "error",
        });

        return;
      }

      login(result.data, {
        onSuccess: async (response) => {
          await queryClient.invalidateQueries();

          toast.add({
            title: "Login Successful",
            description:
              response?.message || "Welcome back!",
            type: "success",
          });

          router.replace("/");
          router.refresh();
        },

        onError: (error: Error) => {
          toast.add({
            title: "Authorization Failed",
            description: getErrorMessage(
              error,
              "Unable to login. Please try again."
            ),
            type: "error",
          });
        },
      });
    },
  });

  // Google login success
  const handleGoogleSuccess = (
    credentialResponse: CredentialResponse
  ) => {
    const idToken = credentialResponse.credential;

    if (!idToken) {
      toast.add({
        title: "Google Login Failed",
        description: "Google did not return an ID token.",
        type: "error",
      });

      return;
    }

    googleOAuth(
      { idToken },
      {
        onSuccess: async (response) => {
          await queryClient.invalidateQueries();

          toast.add({
            title: "Google Login Successful",
            description:
              response?.message ||
              "Welcome! You are now logged in.",
            type: "success",
          });

          router.replace("/");
          router.refresh();
        },

        onError: (error: Error) => {
          toast.add({
            title: "Google Login Failed",
            description: getErrorMessage(
              error,
              "Unable to login with Google."
            ),
            type: "error",
          });
        },
      }
    );
  };

  // Google authentication error
  const handleGoogleError = () => {
    toast.add({
      title: "Google Login Failed",
      description: "Google authentication was unsuccessful.",
      type: "error",
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F6F8] px-4 py-10">
      <div className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">

        {/* Header */}
        <div className="mb-8">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-black text-white">
            <LockKeyhole size={23} />
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
            Welcome back
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Enter your details to sign in to your account.
          </p>
        </div>

        {/* Login Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
          className="space-y-5"
        >
          {/* Email */}
          <form.Field
            name="email"
            validators={{
              onChange: ({ value }) => {
                const result =
                  loginSchema.shape.email.safeParse(value);

                return result.success
                  ? undefined
                  : result.error.issues[0]?.message;
              },
            }}
          >
            {(field) => (
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Email address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={field.state.value}
                    onChange={(e) =>
                      field.handleChange(e.target.value)
                    }
                    onBlur={field.handleBlur}
                    placeholder="name@example.com"
                    className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                  />
                </div>

                {field.state.meta.errors.length > 0 && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {field.state.meta.errors.join(", ")}
                  </p>
                )}
              </div>
            )}
          </form.Field>

          {/* Password */}
          <form.Field
            name="password"
            validators={{
              onChange: ({ value }) => {
                const result =
                  loginSchema.shape.password.safeParse(value);

                return result.success
                  ? undefined
                  : result.error.issues[0]?.message;
              },
            }}
          >
            {(field) => (
              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={field.state.value}
                    onChange={(e) =>
                      field.handleChange(e.target.value)
                    }
                    onBlur={field.handleBlur}
                    placeholder="Enter your password"
                    className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-11 text-sm outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword((prev) => !prev)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-black"
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>

                {field.state.meta.errors.length > 0 && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {field.state.meta.errors.join(", ")}
                  </p>
                )}
              </div>
            )}
          </form.Field>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <Link
              href="/forgot-password"
              className="text-sm font-medium text-gray-500 transition hover:text-black"
            >
              Forgot password?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loginPending || googlePending}
            className="w-full rounded-lg bg-black py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loginPending ? "Signing in..." : "Sign in"}
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-200" />

          <span className="text-xs font-medium text-gray-400">
            OR CONTINUE WITH
          </span>

          <div className="h-px flex-1 bg-gray-200" />
        </div>

        {/* Google Login */}
        <div className="relative flex justify-center">
          <div
            className={
              loginPending || googlePending
                ? "pointer-events-none opacity-40"
                : ""
            }
          >
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              theme="outline"
              size="large"
              shape="rectangular"
              text="continue_with"
              width="320"
            />
          </div>

          {googlePending && (
            <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-white/80 text-sm font-medium text-gray-600">
              Signing in with Google...
            </div>
          )}
        </div>

        {/* Register */}
        <p className="mt-7 text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-black hover:underline"
          >
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}
