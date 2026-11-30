
"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";
import { ResetPasswordInput, resetPasswordSchema } from "@/validation/auth/password";

export default function ResetPasswordPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [success, setSuccess] = useState(false);

  const form = useForm({
    defaultValues: {
      email: "",
      otp: "",
      password: "",
      confirmPassword: "",
    } as ResetPasswordInput,

    onSubmit: async ({ value }) => {
      const result = resetPasswordSchema.safeParse(value);

      if (!result.success) return;

      try {
        console.log("Reset Password Data:", result.data);

        // TODO: Connect your reset password API here.

        setSuccess(true);
      } catch (error) {
        console.error("Password reset failed:", error);
      }
    },
  });

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-black outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/5";

  const errorClass = "mt-1.5 text-xs text-red-500";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-md">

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
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

          {!success ? (
            <>
              {/* Heading */}
              <div className="mb-7">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gray-100 text-black">
                  <ShieldCheck size={26} />
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-black">
                  Reset Password
                </h1>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Enter your email, verification code and create a new secure
                  password for your account.
                </p>
              </div>

              {/* Form */}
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
                        resetPasswordSchema.shape.email.safeParse(value);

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
                          placeholder="example@email.com"
                          className={inputClass}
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

                {/* OTP */}
                <form.Field
                  name="otp"
                  validators={{
                    onChange: ({ value }) => {
                      const result =
                        resetPasswordSchema.shape.otp.safeParse(value);

                      return result.success
                        ? undefined
                        : result.error.issues[0]?.message;
                    },
                  }}
                >
                  {(field) => (
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Verification Code (OTP)
                      </label>

                      <input
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={6}
                        placeholder="Enter 6-digit OTP"
                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-center text-lg font-semibold tracking-[0.5em] text-black outline-none transition placeholder:text-sm placeholder:font-normal placeholder:tracking-normal placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/5"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) =>
                          field.handleChange(
                            e.target.value.replace(/\D/g, "").slice(0, 6)
                          )
                        }
                      />

                      {field.state.meta.errors.length > 0 && (
                        <p className={errorClass}>
                          {field.state.meta.errors.join(", ")}
                        </p>
                      )}

                      <p className="mt-2 text-xs text-gray-400">
                        Enter the 6-digit verification code sent to your email.
                      </p>
                    </div>
                  )}
                </form.Field>

                {/* New Password */}
                <form.Field
                  name="password"
                  validators={{
                    onChange: ({ value }) => {
                      const result =
                        resetPasswordSchema.shape.password.safeParse(value);

                      return result.success
                        ? undefined
                        : result.error.issues[0]?.message;
                    },
                  }}
                >
                  {(field) => (
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        New Password
                      </label>

                      <div className="relative">
                        <LockKeyhole
                          size={18}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter new password"
                          className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-11 pr-11 text-sm text-black outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/5"
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) =>
                            field.handleChange(e.target.value)
                          }
                        />

                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
                          aria-label={showPassword ? "Hide password" : "Show password"}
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
                      if (!value) return "Please confirm your password";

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
                        Confirm New Password
                      </label>

                      <div className="relative">
                        <LockKeyhole
                          size={18}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Confirm new password"
                          className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-11 pr-11 text-sm text-black outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/5"
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) =>
                            field.handleChange(e.target.value)
                          }
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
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

                {/* Submit */}
                <form.Subscribe selector={(state) => state.isSubmitting}>
                  {(isSubmitting) => (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting
                        ? "Resetting Password..."
                        : "Reset Password"}

                      {!isSubmitting && <ArrowRight size={17} />}
                    </button>
                  )}
                </form.Subscribe>
              </form>

              {/* Back to Login */}
              <Link
                href="/login"
                className="mt-7 flex items-center justify-center gap-2 text-sm font-medium text-gray-500 transition hover:text-black"
              >
                <ArrowLeft size={16} />
                Back to Login
              </Link>
            </>
          ) : (
            /* Success State */
            <div className="py-6 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
                <ShieldCheck size={32} />
              </div>

              <h1 className="text-2xl font-bold text-black">
                Password Reset Successful!
              </h1>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Your password has been updated successfully. You can now sign
                in using your new password.
              </p>

              <Link
                href="/login"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800"
              >
                Go to Login
                <ArrowRight size={17} />
              </Link>
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-gray-400">
          © 2026 CityCare. All rights reserved.
        </p>
      </div>
    </div>
  );
}
