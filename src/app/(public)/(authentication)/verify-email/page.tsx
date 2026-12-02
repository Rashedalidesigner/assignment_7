"use client";

import Link from "next/link";
import { useForm } from "@tanstack/react-form";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Mail,
  ShieldCheck,
} from "lucide-react";


import { useVerifyEmail } from "@/hooks";
import { toast } from "@/components/ui/toast";
import {
  VerifyEmailInput,
  verifyEmailSchema,
} from "@/validation/auth/password";
import { useRouter } from "next/navigation";

export default function VerifyEmailPage() {
  const router = useRouter();
  const { mutateAsync: verifyEmail, isPending } = useVerifyEmail();

  const form = useForm({
    defaultValues: {
      email: "",
      otp: "",
    } as VerifyEmailInput,

    onSubmit: async ({ value }) => {
      const result = verifyEmailSchema.safeParse(value);

      if (!result.success) {
        toast.add({
          title: "Validation Error",
          description: result.error.issues[0]?.message,
          type: "error",
        });
        return;
      }

      try {
        const response = await verifyEmail(result.data);

        toast.add({
          title: "Email Verified",
          description:
            response?.message || "Your email has been verified successfully.",
          type: "success",
        });

        form.reset();
        router.replace("/");
        router.refresh();
      } catch (error: any) {
        console.error("Email verification failed:", error);

        const errorMessage =
          error?.response?.data?.message ||
          error?.data?.message ||
          error?.message ||
          "Email verification failed. Please try again.";

        toast.add({
          title: "Verification Failed",
          description: errorMessage,
          type: "error",
        });
      }
    },
  });

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-black outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/5";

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
            Enter your email address and the 6-digit verification code sent to
            your inbox.
          </p>

          {/* Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
            className="mt-7 space-y-5"
          >
            {/* Email */}
            <form.Field
              name="email"
              validators={{
                onChange: ({ value }) => {
                  const result = verifyEmailSchema.shape.email.safeParse(value);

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
                      autoComplete="email"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className={`${inputClass} pl-10`}
                    />
                  </div>

                  {field.state.meta.errors.length > 0 && (
                    <p className="mt-2 text-xs text-red-500">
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
                  const result = verifyEmailSchema.shape.otp.safeParse(value);

                  return result.success
                    ? undefined
                    : result.error.issues[0]?.message;
                },
              }}
            >
              {(field) => (
                <div>
                  <label className="mb-3 block text-sm font-medium text-gray-700">
                    Verification Code
                  </label>

                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    placeholder="000000"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) =>
                      field.handleChange(
                        e.target.value.replace(/\D/g, "").slice(0, 6),
                      )
                    }
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-4 text-center text-2xl font-bold tracking-[0.6em] text-black outline-none transition placeholder:text-gray-300 focus:border-black focus:ring-2 focus:ring-black/5"
                  />

                  {field.state.meta.errors.length > 0 && (
                    <p className="mt-2 text-xs text-red-500">
                      {field.state.meta.errors.join(", ")}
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
              {isPending ? "Verifying..." : "Verify Email"}

              {!isPending && <ArrowRight size={17} />}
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

        <p className="mt-6 text-center text-xs text-gray-400">
          © 2026 CityCare. All rights reserved.
        </p>
      </div>
    </div>
  );
}
