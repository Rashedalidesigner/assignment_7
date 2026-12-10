
"use client";

import { Suspense, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useResetPassword } from "@/hooks";
import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/util/showError"; 
import {
  resetPasswordSchema,
} from "@/validation/auth/password";
import type {
  ResetPasswordInput,
} from "@/validation/auth/password";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const submittingRef = useRef(false);

  const emailFromUrl = searchParams.get("email") || "";

  const { mutateAsync: resetPassword, isPending } =
    useResetPassword();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const form = useForm({
    defaultValues: {
      email: emailFromUrl.trim().toLowerCase(),
      otp: "",
      password: "",
      confirmPassword: "",
    } satisfies ResetPasswordInput,

    validators: {
      onSubmit: resetPasswordSchema,
    },

    onSubmit: async ({ value }) => {
      if (submittingRef.current) return;

      submittingRef.current = true;

      try {
        const {
          confirmPassword,
          password,
          ...payload
        } = value;

        await resetPassword({
          email: payload.email.trim().toLowerCase(),
          otp: payload.otp.trim(),
          newPassword: password,
        });

        toast.add({
          title: "Password Reset Successful",
          description:
            "Your password has been changed successfully. Please log in with your new password.",
          type: "success",
        });

        router.replace("/login");
        router.refresh();
      } catch (error: unknown) {
        console.error("Reset password failed:", error);

        toast.add({
          title: "Password Reset Failed",
          description: getErrorMessage(
            error,
            "Unable to reset password. Please try again.",
          ),
          type: "error",
        });
      } finally {
        submittingRef.current = false;
      }
    },
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-white">
            <LockKeyhole size={27} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Reset Password
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Enter your verification code and create a new password.
          </p>
        </div>

        {/* Form */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
            className="space-y-5"
          >
            {/* Email */}
            <form.Field name="email">
              {(field) => (
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={field.state.value}
                      readOnly
                      disabled={isPending}
                      className="w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-600 outline-none"
                    />
                  </div>

                  {field.state.meta.errors.map((error, index) => (
                    <p
                      key={index}
                      className="mt-1 text-xs text-red-500"
                    >
                      {typeof error === "string"
                        ? error
                        : error?.message}
                    </p>
                  ))}
                </div>
              )}
            </form.Field>

            {/* OTP */}
            <form.Field name="otp">
              {(field) => (
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Verification OTP
                  </label>

                  <div className="relative">
                    <ShieldCheck
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      placeholder="Enter 6 digit OTP"
                      value={field.state.value}
                      disabled={isPending}
                      onBlur={field.handleBlur}
                      onChange={(e) =>
                        field.handleChange(
                          e.target.value.replace(/\D/g, "").slice(0, 6),
                        )
                      }
                      className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-4 text-sm tracking-[0.3em] outline-none transition focus:border-black focus:ring-1 focus:ring-black disabled:cursor-not-allowed disabled:bg-slate-50"
                    />
                  </div>

                  {field.state.meta.errors.map((error, index) => (
                    <p
                      key={index}
                      className="mt-1 text-xs text-red-500"
                    >
                      {typeof error === "string"
                        ? error
                        : error?.message}
                    </p>
                  ))}
                </div>
              )}
            </form.Field>

            {/* New Password */}
            <form.Field name="password">
              {(field) => (
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    New Password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Enter new password"
                      value={field.state.value}
                      disabled={isPending}
                      onBlur={field.handleBlur}
                      onChange={(e) =>
                        field.handleChange(e.target.value)
                      }
                      className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-11 text-sm outline-none transition focus:border-black focus:ring-1 focus:ring-black disabled:cursor-not-allowed disabled:bg-slate-50"
                    />

                    <button
                      type="button"
                      disabled={isPending}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      onClick={() =>
                        setShowPassword((previous) => !previous)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-black disabled:opacity-50"
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>

                  {field.state.meta.errors.map((error, index) => (
                    <p
                      key={index}
                      className="mt-1 text-xs text-red-500"
                    >
                      {typeof error === "string"
                        ? error
                        : error?.message}
                    </p>
                  ))}
                </div>
              )}
            </form.Field>

            {/* Confirm Password */}
            <form.Field name="confirmPassword">
              {(field) => (
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Confirm Password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type={
                        showConfirmPassword ? "text" : "password"
                      }
                      autoComplete="new-password"
                      placeholder="Confirm your password"
                      value={field.state.value}
                      disabled={isPending}
                      onBlur={field.handleBlur}
                      onChange={(e) =>
                        field.handleChange(e.target.value)
                      }
                      className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-11 text-sm outline-none transition focus:border-black focus:ring-1 focus:ring-black disabled:cursor-not-allowed disabled:bg-slate-50"
                    />

                    <button
                      type="button"
                      disabled={isPending}
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                      onClick={() =>
                        setShowConfirmPassword((previous) => !previous)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-black disabled:opacity-50"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>

                  {field.state.meta.errors.map((error, index) => (
                    <p
                      key={index}
                      className="mt-1 text-xs text-red-500"
                    >
                      {typeof error === "string"
                        ? error
                        : error?.message}
                    </p>
                  ))}
                </div>
              )}
            </form.Field>

            {/* Submit */}
            <form.Subscribe selector={(state) => state.canSubmit}>
              {(canSubmit) => (
                <Button
                  type="submit"
                  disabled={!canSubmit || isPending}
                  className="h-12 w-full bg-black text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isPending
                    ? "Resetting Password..."
                    : "Reset Password"}
                </Button>
              )}
            </form.Subscribe>
          </form>

          {/* Footer Link */}
          <div className="mt-6 border-t border-slate-100 pt-5">
            <Link
              href="/forgot-password"
              className="flex items-center justify-center gap-2 text-sm font-medium text-slate-600 transition hover:text-black"
            >
              <ArrowLeft size={16} />
              Back to Forgot Password
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          CityCare — Public Service Management Platform
        </p>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          Loading...
        </div>
      }
    >
      <ResetPasswordForm />
    </Suspense>
  );
}
