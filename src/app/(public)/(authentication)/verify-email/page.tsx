
"use client";

import Link from "next/link";
import { useRef } from "react";
import { useForm } from "@tanstack/react-form";
import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Mail,
  ShieldCheck,
  Loader2,
} from "lucide-react";

import { useVerifyEmail } from "@/hooks";
import { toast } from "@/components/ui/toast";

import {
  VerifyEmailInput,
  verifyEmailSchema,
} from "@/validation/auth/password";
import { getErrorMessage } from "@/util/showError";

export default function VerifyEmailPage() {
  const router = useRouter();

  const submittingRef = useRef(false);

  const {
    mutateAsync: verifyEmail,
    isPending,
  } = useVerifyEmail();

  const form = useForm({
    defaultValues: {
      email: "",
      otp: "",
    } as VerifyEmailInput,

    onSubmit: async ({ value }) => {
      if (submittingRef.current || isPending) {
        return;
      }

      // Normalize input values.
      const normalizedValue = {
        email: value.email.trim().toLowerCase(),
        otp: value.otp.trim(),
      };

      // Validate complete form.
      const result = verifyEmailSchema.safeParse(normalizedValue);

      if (!result.success) {
        toast.add({
          title: "Validation Error",
          description:
            result.error.issues[0]?.message ||
            "Please check your email and verification code.",
          type: "error",
        });

        return;
      }

      submittingRef.current = true;

      try {
        await verifyEmail(result.data);

        toast.add({
          title: "Email Verified",
          description:
            "Your email has been verified successfully.",
          type: "success",
        });

        form.reset();

        router.replace("/");
        router.refresh();
      } catch (error: unknown) {
        console.error("Email verification failed:", error);

        toast.add({
          title: "Verification Failed",
          description: getErrorMessage(
            error,
            "Email verification failed. Please try again.",
          ),
          type: "error",
        });
      } finally {
        submittingRef.current = false;
      }
    },
  });

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-black outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/5 disabled:cursor-not-allowed disabled:bg-gray-100";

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

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

          {/* Icon */}
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gray-100 text-black">
            <ShieldCheck size={27} />
          </div>

          {/* Heading */}
          <h1 className="text-2xl font-bold tracking-tight text-black">
            Verify Your Email
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Enter your email address and the 6-digit verification
            code sent to your inbox.
          </p>

          {/* Form */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              event.stopPropagation();
              form.handleSubmit();
            }}
            className="mt-7 space-y-5"
          >

            {/* Email */}
            <form.Field
              name="email"
              validators={{
                onChange: ({ value }) => {
                  const result =
                    verifyEmailSchema.shape.email.safeParse(
                      value.trim(),
                    );

                  return result.success
                    ? undefined
                    : result.error.issues[0]?.message;
                },
              }}
            >
              {(field) => (
                <div>
                  <label
                    htmlFor="verify-email"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="verify-email"
                      type="email"
                      placeholder="example@email.com"
                      autoComplete="email"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      disabled={isPending}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      className={`${inputClass} pl-10`}
                    />
                  </div>

                  {field.state.meta.errors.length > 0 && (
                    <p
                      role="alert"
                      className="mt-2 text-xs text-red-500"
                    >
                      {field.state.meta.errors
                        .map((error) => String(error))
                        .join(", ")}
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
                    verifyEmailSchema.shape.otp.safeParse(value);

                  return result.success
                    ? undefined
                    : result.error.issues[0]?.message;
                },
              }}
            >
              {(field) => (
                <div>
                  <label
                    htmlFor="verify-otp"
                    className="mb-3 block text-sm font-medium text-gray-700"
                  >
                    Verification Code
                  </label>

                  <input
                    id="verify-otp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    placeholder="000000"
                    value={field.state.value}
                    disabled={isPending}
                    onBlur={field.handleBlur}
                    onChange={(event) => {
                      const otp = event.target.value
                        .replace(/\D/g, "")
                        .slice(0, 6);

                      field.handleChange(otp);
                    }}
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-4 text-center text-2xl font-bold tracking-[0.6em] text-black outline-none transition placeholder:text-gray-300 focus:border-black focus:ring-2 focus:ring-black/5 disabled:cursor-not-allowed disabled:bg-gray-100"
                  />

                  {field.state.meta.errors.length > 0 && (
                    <p
                      role="alert"
                      className="mt-2 text-xs text-red-500"
                    >
                      {field.state.meta.errors
                        .map((error) => String(error))
                        .join(", ")}
                    </p>
                  )}

                  <p className="mt-2 text-xs text-gray-400">
                    Enter the 6-digit code sent to your email.
                  </p>
                </div>
              )}
            </form.Field>

            {/* Verify Button */}
            <button
              type="submit"
              disabled={isPending}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? (
                <>
                  <Loader2
                    size={18}
                    className="animate-spin"
                  />
                  Verifying...
                </>
              ) : (
                <>
                  Verify Email
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          {/* Back */}
          <Link
            href="/register"
            className="mt-7 flex items-center justify-center gap-2 text-sm font-medium text-gray-500 transition hover:text-black"
          >
            <ArrowLeft size={16} />
            Back to Register
          </Link>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} CityCare. All rights reserved.
        </p>
      </div>
    </div>
  );
}
