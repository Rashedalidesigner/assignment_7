
"use client";

import { useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Mail,
} from "lucide-react";

import { useForgotPassword } from "@/hooks";
import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/util/showError"; 
const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email address is required")
    .email("Please enter a valid email address"),
});

type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const router = useRouter();
  const submittingRef = useRef(false);

  const {
    mutateAsync: forgotPassword,
    isPending,
  } = useForgotPassword();

  const form = useForm({
    defaultValues: {
      email: "",
    } satisfies ForgotPasswordInput,

    validators: {
      onSubmit: forgotPasswordSchema,
    },

    onSubmit: async ({ value }) => {
      if (submittingRef.current) return;

      submittingRef.current = true;

      try {
        const result = forgotPasswordSchema.safeParse(value);

        if (!result.success) {
          toast.add({
            title: "Validation Error",
            description:
              result.error.issues[0]?.message ||
              "Please enter a valid email address.",
            type: "error",
          });
          return;
        }

        const email = result.data.email.trim().toLowerCase();

        await forgotPassword({ email });

        toast.add({
          title: "Success",
          description:
            "Password reset verification code sent successfully.",
          type: "success",
        });

        router.push(
          `/reset-password?email=${encodeURIComponent(email)}`,
        );
      } catch (error: unknown) {
        console.error("Forgot password failed:", error);

        toast.add({
          title: "Forgot Password Failed",
          description: getErrorMessage(
            error,
            "Unable to process your request. Please try again.",
          ),
          type: "error",
        });
      } finally {
        submittingRef.current = false;
      }
    },
  });

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-black outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/5 disabled:cursor-not-allowed disabled:bg-gray-50";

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
          {/* Icon */}
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gray-100 text-black">
            <Mail size={25} />
          </div>

          {/* Heading */}
          <h1 className="text-2xl font-bold tracking-tight text-black">
            Forgot your password?
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            No worries! Enter your registered email address.
            We will send you a verification code to reset your password.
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
                onBlur: ({ value }) => {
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
                      autoComplete="email"
                      disabled={isPending}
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
                      {field.state.meta.errors
                        .map((error) =>
                          typeof error === "string"
                            ? error
                            : error?.message,
                        )
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                  )}
                </div>
              )}
            </form.Field>

            {/* Submit */}
            <form.Subscribe selector={(state) => state.canSubmit}>
              {(canSubmit) => (
                <button
                  type="submit"
                  disabled={!canSubmit || isPending}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isPending ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Reset Code
                      <ArrowRight size={17} />
                    </>
                  )}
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
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} CityCare. All rights reserved.
        </p>
      </div>
    </div>
  );
}
