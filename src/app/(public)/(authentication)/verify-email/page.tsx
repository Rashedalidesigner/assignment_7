
"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Mail,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { VerifyEmailInput, verifyEmailSchema } from "@/validation/auth/password";


function VerifyEmailForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const email = searchParams.get("email") || "";

  const [success, setSuccess] = useState(false);
  const [resending, setResending] = useState(false);
  const [message, setMessage] = useState("");

  const form = useForm({
    defaultValues: {
      email,
      otp: "",
    } as VerifyEmailInput,

    onSubmit: async ({ value }) => {
      const result = verifyEmailSchema.safeParse(value);

      if (!result.success) return;

      try {
        setMessage("");

        // TODO: Connect your email verification API.
        console.log("Verify Email:", result.data);

        // Example:
        // await axios.post("/api/auth/verify-email", result.data);

        setSuccess(true);
      } catch (error) {
        console.error("Verification failed:", error);
        setMessage("Invalid or expired verification code.");
      }
    },
  });

  const handleResendOTP = async () => {
    try {
      setResending(true);
      setMessage("");

      // TODO: Connect your resend OTP API.
      // await axios.post("/api/auth/resend-verification-otp", { email });

      console.log("Resend OTP:", email);
      setMessage("A new verification code has been requested.");
    } catch (error) {
      console.error("Resend OTP failed:", error);
      setMessage("Unable to resend OTP. Please try again.");
    } finally {
      setResending(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-black outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/5";

  if (!email) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        <Mail size={35} className="mx-auto mb-4 text-gray-400" />

        <h1 className="text-xl font-bold text-black">
          Email Address Missing
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Please register first to receive your verification code.
        </p>

        <Link
          href="/register"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
        >
          Go to Register
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

      {!success ? (
        <>
          {/* Icon */}
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gray-100 text-black">
            <ShieldCheck size={27} />
          </div>

          {/* Heading */}
          <h1 className="text-2xl font-bold tracking-tight text-black">
            Verify Your Email
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            We have sent a 6-digit verification code to your email address.
            Enter the code below to verify your account.
          </p>

          {/* Email */}
          <div className="mt-7">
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
                value={email}
                readOnly
                className={`${inputClass} cursor-not-allowed bg-gray-50 pl-10 text-gray-500`}
              />
            </div>
          </div>

          {/* OTP Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
            className="mt-6 space-y-5"
          >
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
                        e.target.value.replace(/\D/g, "").slice(0, 6)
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

            {message && (
              <p className="text-sm text-gray-600">
                {message}
              </p>
            )}

            {/* Verify Button */}
            <form.Subscribe selector={(state) => state.isSubmitting}>
              {(isSubmitting) => (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Verifying..." : "Verify Email"}
                  {!isSubmitting && <ArrowRight size={17} />}
                </button>
              )}
            </form.Subscribe>
          </form>

          {/* Resend OTP */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              Didn't receive the code?
            </p>

            <button
              type="button"
              onClick={handleResendOTP}
              disabled={resending}
              className="mt-2 text-sm font-semibold text-black underline underline-offset-4 hover:text-gray-600 disabled:opacity-50"
            >
              {resending ? "Sending..." : "Resend OTP"}
            </button>
          </div>

          {/* Back */}
          <Link
            href="/register"
            className="mt-7 flex items-center justify-center gap-2 text-sm font-medium text-gray-500 transition hover:text-black"
          >
            <ArrowLeft size={16} />
            Back to Register
          </Link>
        </>
      ) : (
        /* Success */
        <div className="py-6 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
            <CheckCircle2 size={34} />
          </div>

          <h1 className="text-2xl font-bold text-black">
            Email Verified!
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Your email address has been successfully verified. You can now
            sign in to your CityCare account.
          </p>

          <button
            onClick={() => router.push("/login")}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            Continue to Login
            <ArrowRight size={17} />
          </button>
        </div>
      )}
    </div>
  );
}

export default function VerifyEmailPage() {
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

        <Suspense
          fallback={
            <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
              Loading verification page...
            </div>
          }
        >
          <VerifyEmailForm />
        </Suspense>

        <p className="mt-6 text-center text-xs text-gray-400">
          © 2026 CityCare. All rights reserved.
        </p>
      </div>
    </div>
  );
}
