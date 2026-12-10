
"use client";

import Link from "next/link";
import { useState } from "react";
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
  User,
  Mail,
  Phone,
  LockKeyhole,
  ArrowRight,
  Building2,
} from "lucide-react";

import {
  RegisterInput,
  registerSchema,
} from "@/validation/auth/password";

import { useRegister, useGoogleOAuth } from "@/hooks";
import { toast } from "../ui/toast";
import { getErrorMessage } from "@/util/showError";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const router = useRouter();
  const queryClient = useQueryClient();

  // Email registration
  const {
    mutate: register,
    isPending: registerPending,
  } = useRegister();

  // Google registration
  const {
    mutate: googleOAuth,
    isPending: googlePending,
  } = useGoogleOAuth();

  // Form setup
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    } as RegisterInput,

    onSubmit: async ({ value }) => {
      const result = registerSchema.safeParse(value);

      if (!result.success) {
        const firstError = result.error.issues[0]?.message;

        toast.add({
          title: "Validation Failed",
          description:
            firstError || "Please check your registration information.",
          type: "error",
        });

        return;
      }

      // Remove confirmPassword before sending to backend
      const { confirmPassword, ...registerData } = result.data;

      register(registerData, {
        onSuccess: async (response) => {
          await queryClient.invalidateQueries();

          toast.add({
            title: "Registration Successful",
            description:
              response?.message ||
              "Your account has been created successfully.",
            type: "success",
          });

          router.push("/verify-email");
        },

        onError: (error: Error) => {
          toast.add({
            title: "Registration Failed",
            description: getErrorMessage(
              error,
              "Unable to create your account."
            ),
            type: "error",
          });
        },
      });
    },
  });

  // Google registration success
  const handleGoogleSuccess = (
    credentialResponse: CredentialResponse
  ) => {
    const idToken = credentialResponse.credential;

    if (!idToken) {
      toast.add({
        title: "Google Authentication Failed",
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
            title: "Google Registration Successful",
            description:
              response?.message ||
              "Your account is ready. Welcome!",
            type: "success",
          });

          router.replace("/");
          router.refresh();
        },

        onError: (error: Error) => {
          toast.add({
            title: "Google Registration Failed",
            description: getErrorMessage(
              error,
              "Unable to register with Google."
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
      title: "Google Authentication Failed",
      description: "Google authentication was unsuccessful.",
      type: "error",
    });
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-black outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/5";

  const errorClass = "mt-1.5 text-xs text-red-500";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-lg">

        {/* Brand */}
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-black text-white">
              <Building2 size={23} />
            </div>

            <span className="text-2xl font-bold tracking-tight text-black">
              CityCare
            </span>
          </Link>

          <h1 className="mt-7 text-3xl font-bold tracking-tight text-black">
            Create your account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Join CityCare and help make your city better.
          </p>
        </div>

        {/* Register Card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
            className="space-y-5"
          >

            {/* Full Name */}
            <form.Field
              name="name"
              validators={{
                onChange: ({ value }) => {
                  const result =
                    registerSchema.shape.name.safeParse(value);

                  return result.success
                    ? undefined
                    : result.error.issues[0]?.message;
                },
              }}
            >
              {(field) => (
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Full Name
                  </label>

                  <div className="relative">
                    <User
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your full name"
                      className={`${inputClass} pl-10`}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) =>
                        field.handleChange(e.target.value)
                      }
                    />
                  </div>

                  {field.state.meta.errors.length > 0 && (
                    <p className={errorClass}>
                      {field.state.meta.errors.join(", ")}
                    </p>
                  )}
                </div>
              )}
            </form.Field>

            {/* Email */}
            <form.Field
              name="email"
              validators={{
                onChange: ({ value }) => {
                  const result =
                    registerSchema.shape.email.safeParse(value);

                  return result.success
                    ? undefined
                    : result.error.issues[0]?.message;
                },
              }}
            >
              {(field) => (
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="email"
                      autoComplete="email"
                      placeholder="example@email.com"
                      className={`${inputClass} pl-10`}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) =>
                        field.handleChange(e.target.value)
                      }
                    />
                  </div>

                  {field.state.meta.errors.length > 0 && (
                    <p className={errorClass}>
                      {field.state.meta.errors.join(", ")}
                    </p>
                  )}
                </div>
              )}
            </form.Field>

            {/* Phone */}
            <form.Field
              name="phone"
              validators={{
                onChange: ({ value }) => {
                  const result =
                    registerSchema.shape.phone.safeParse(value);

                  return result.success
                    ? undefined
                    : result.error.issues[0]?.message;
                },
              }}
            >
              {(field) => (
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Phone Number
                  </label>

                  <div className="relative">
                    <Phone
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="tel"
                      autoComplete="tel"
                      placeholder="01XXXXXXXXX"
                      className={`${inputClass} pl-10`}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) =>
                        field.handleChange(e.target.value)
                      }
                    />
                  </div>

                  {field.state.meta.errors.length > 0 && (
                    <p className={errorClass}>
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
                    registerSchema.shape.password.safeParse(value);

                  return result.success
                    ? undefined
                    : result.error.issues[0]?.message;
                },
              }}
            >
              {(field) => (
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Create a strong password"
                      className={`${inputClass} px-10`}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) =>
                        field.handleChange(e.target.value)
                      }
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword((prev) => !prev)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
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
                    <p className={errorClass}>
                      {field.state.meta.errors.join(", ")}
                    </p>
                  )}
                </div>
              )}
            </form.Field>

            {/* Confirm Password */}
            <form.Field
              name="confirmPassword"
              validators={{
                onChangeListenTo: ["password"],
                onChange: ({ value, fieldApi }) => {
                  if (!value) {
                    return "Please confirm your password";
                  }

                  return value ===
                    fieldApi.form.getFieldValue("password")
                    ? undefined
                    : "Passwords do not match";
                },
              }}
            >
              {(field) => (
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Confirm Password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Confirm your password"
                      className={`${inputClass} px-10`}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) =>
                        field.handleChange(e.target.value)
                      }
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword((prev) => !prev)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>

                  {field.state.meta.errors.length > 0 && (
                    <p className={errorClass}>
                      {field.state.meta.errors.join(", ")}
                    </p>
                  )}
                </div>
              )}
            </form.Field>

            {/* Terms */}
            <p className="text-xs leading-5 text-gray-500">
              By creating an account, you agree to our{" "}
              <Link
                href="/terms"
                className="font-medium text-black underline"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="font-medium text-black underline"
              >
                Privacy Policy
              </Link>.
            </p>

            {/* Submit */}
            <button
              type="submit"
              disabled={registerPending || googlePending}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {registerPending
                ? "Creating Account..."
                : "Create Account"}

              {!registerPending && <ArrowRight size={17} />}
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

          {/* Google Registration */}
          <div className="relative flex justify-center">
            <div
              className={
                googlePending || registerPending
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
                text="signup_with"
                width="320"
              />
            </div>

            {googlePending && (
              <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-white/80 text-sm font-medium text-gray-600">
                Creating your account...
              </div>
            )}
          </div>

          {/* Login Link */}
          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-black hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-gray-400">
          © 2026 CityCare. All rights reserved.
        </p>
      </div>
    </div>
  );
}
