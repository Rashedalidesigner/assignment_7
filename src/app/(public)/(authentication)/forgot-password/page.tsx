
"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Mail,
  CheckCircle2,
} from "lucide-react";

const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "Email address is required")
    .email("Please enter a valid email address"),
});

type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm({
    defaultValues: {
      email: "",
    } as ForgotPasswordInput,

    onSubmit: async ({ value }) => {
      const result = forgotPasswordSchema.safeParse(value);

      if (!result.success) return;

      try {
        // TODO: Connect your forgot password API here.
        console.log("Reset password request:", result.data.email);

        setSubmitted(true);
      } catch (error) {
        console.error("Something went wrong:", error);
      }
    },
  });

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-black outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/5";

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

          {!submitted ? (
            <>
              {/* Icon */}
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gray-100 text-black">
                <Mail size={25} />
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-black">
                Forgot your password?
              </h1>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                No worries! Enter your registered email address and we will
                send you a password reset link.
              </p>

              {/* Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  form.handleSubmit();
                }}
                className="mt-8 space-y-5"
              >
                <form.Field
                  name="email"
                  validators={{
                    onChange: ({ value }) => {
                      const result =
                        forgotPasswordSchema.shape.email.safeParse(value);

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
                        <p className="mt-1.5 text-xs text-red-500">
                          {field.state.meta.errors.join(", ")}
                        </p>
                      )}
                    </div>
                  )}
                </form.Field>

                <form.Subscribe selector={(state) => state.isSubmitting}>
                  {(isSubmitting) => (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:opacity-60"
                    >
                      {isSubmitting
                        ? "Sending..."
                        : "Send Reset Link"}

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
            <div className="py-5 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
                <CheckCircle2 size={32} />
              </div>

              <h1 className="text-2xl font-bold text-black">
                Check your email
              </h1>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                If an account exists with that email address, you will receive
                a password reset link shortly.
              </p>

              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm font-semibold text-black underline underline-offset-4"
              >
                Try another email
              </button>

              <Link
                href="/login"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800"
              >
                Back to Login
                <ArrowRight size={17} />
              </Link>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          © 2026 CityCare. All rights reserved.
        </p>
      </div>
    </div>
  );
}
