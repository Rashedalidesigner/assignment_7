
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
  Loader2,
  CheckCircle2,
} from "lucide-react";

import { useChangeUserPassword } from "@/hooks";
import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/util/showError";

// Keep this component OUTSIDE ChangePasswordPage
function PasswordField({
  id,
  label,
  value,
  onChange,
  show,
  toggle,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  show: boolean;
  toggle: () => void;
  placeholder: string;
}) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="text-sm font-semibold text-gray-700"
      >
        {label}
      </label>

      <div className="relative">
        <LockKeyhole
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          id={id}
          name={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={
            id === "currentPassword"
              ? "current-password"
              : "new-password"
          }
          required
          className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-12 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-lime-500 focus:bg-white focus:ring-4 focus:ring-lime-100"
        />

        <button
          type="button"
          onClick={toggle}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}

export default function ChangePasswordPage() {
  const router = useRouter();
  const changePasswordMutation = useChangeUserPassword();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Password strength calculation
  const strength =
    Number(newPassword.length >= 8) +
    Number(/[A-Z]/.test(newPassword)) +
    Number(/[a-z]/.test(newPassword)) +
    Number(/[0-9]/.test(newPassword)) +
    Number(/[^A-Za-z0-9]/.test(newPassword));

  // Password requirements
  const passwordRequirements = [
    {
      label: "At least 8 characters",
      valid: newPassword.length >= 8,
    },
    {
      label: "One uppercase letter",
      valid: /[A-Z]/.test(newPassword),
    },
    {
      label: "One lowercase letter",
      valid: /[a-z]/.test(newPassword),
    },
    {
      label: "One number",
      valid: /[0-9]/.test(newPassword),
    },
    {
      label: "One special character",
      valid: /[^A-Za-z0-9]/.test(newPassword),
    },
  ];

  // Check whether all password requirements are satisfied
  const isPasswordStrong = passwordRequirements.every(
    (requirement) => requirement.valid,
  );

  // Handle password change
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.add({
        title: "Missing Information",
        description: "Please fill in all password fields.",
        type: "error",
      });
      return;
    }

    if (newPassword.length < 8) {
      toast.add({
        title: "Weak Password",
        description: "Password must contain at least 8 characters.",
        type: "error",
      });
      return;
    }

    if (newPassword === currentPassword) {
      toast.add({
        title: "Invalid Password",
        description:
          "New password must be different from current password.",
        type: "error",
      });
      return;
    }

    if (!isPasswordStrong) {
      toast.add({
        title: "Weak Password",
        description:
          "Include uppercase, lowercase, number and special characters.",
        type: "error",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.add({
        title: "Password Mismatch",
        description:
          "New password and confirm password do not match.",
        type: "error",
      });
      return;
    }

    changePasswordMutation.mutate(
      {
        currentPassword,
        newPassword,
      },
      {
        onSuccess: (response) => {
          toast.add({
            title: "Password Changed",
            description:
              response?.message ||
              "Your password has been changed successfully.",
            type: "success",
          });

          // Clear password fields
          setCurrentPassword("");
          setNewPassword("");
          setConfirmPassword("");

          // Reset visibility
          setShowCurrent(false);
          setShowNew(false);
          setShowConfirm(false);
        },

        onError: (error: unknown) => {
          toast.add({
            title: "Password Change Failed",
            description: getErrorMessage(
              error,
              "Something went wrong. Please try again.",
            ),
            type: "error",
          });
        },
      },
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Back Button */}
        <button
          type="button"
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Page Header */}
        <div className="mb-8">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-100 text-lime-700">
            <LockKeyhole size={24} />
          </div>

          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Change Password
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Keep your CityCare account secure by updating your password.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* Password Form */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8">
            <h2 className="mb-2 text-lg font-bold text-gray-900">
              Password Settings
            </h2>

            <p className="mb-7 text-sm text-gray-500">
              Enter your current password and create a new password.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Current Password */}
              <PasswordField
                id="currentPassword"
                label="Current Password"
                value={currentPassword}
                onChange={setCurrentPassword}
                show={showCurrent}
                toggle={() =>
                  setShowCurrent((prev) => !prev)
                }
                placeholder="Enter current password"
              />

              {/* New Password */}
              <div className="space-y-3">
                <PasswordField
                  id="newPassword"
                  label="New Password"
                  value={newPassword}
                  onChange={setNewPassword}
                  show={showNew}
                  toggle={() => setShowNew((prev) => !prev)}
                  placeholder="Enter new password"
                />

                {/* Password Strength */}
                {newPassword && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">
                        Password strength
                      </span>

                      <span className="font-semibold text-gray-700">
                        {strength <= 2
                          ? "Weak"
                          : strength <= 4
                            ? "Medium"
                            : "Strong"}
                      </span>
                    </div>

                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((item) => (
                        <div
                          key={item}
                          className={`h-1.5 flex-1 rounded-full ${
                            item <= strength
                              ? strength <= 2
                                ? "bg-red-400"
                                : strength <= 4
                                  ? "bg-yellow-400"
                                  : "bg-green-500"
                              : "bg-gray-100"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <PasswordField
                id="confirmPassword"
                label="Confirm New Password"
                value={confirmPassword}
                onChange={setConfirmPassword}
                show={showConfirm}
                toggle={() =>
                  setShowConfirm((prev) => !prev)
                }
                placeholder="Confirm new password"
              />

              {/* Password Match */}
              {confirmPassword && (
                <p
                  className={`flex items-center gap-2 text-xs font-medium ${
                    newPassword === confirmPassword
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  <CheckCircle2 size={15} />

                  {newPassword === confirmPassword
                    ? "Passwords match"
                    : "Passwords do not match"}
                </p>
              )}

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="h-11 rounded-xl border border-gray-200 px-6 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={changePasswordMutation.isPending}
                  className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#C6F135] px-6 text-sm font-bold text-gray-900 hover:bg-[#b7e52b] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {changePasswordMutation.isPending ? (
                    <>
                      <Loader2
                        size={17}
                        className="animate-spin"
                      />
                      Updating...
                    </>
                  ) : (
                    <>
                      <ShieldCheck size={17} />
                      Update Password
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-5">
            {/* Password Requirements */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <ShieldCheck
                size={25}
                className="mb-4 text-lime-600"
              />

              <h3 className="font-bold text-gray-900">
                Password Requirements
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                For better security, use:
              </p>

              <ul className="mt-5 space-y-3 text-xs text-gray-600">
                {passwordRequirements.map((requirement) => (
                  <li
                    key={requirement.label}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2
                      size={15}
                      className={
                        requirement.valid
                          ? "text-green-500"
                          : "text-gray-300"
                      }
                    />

                    <span
                      className={
                        requirement.valid
                          ? "text-green-600"
                          : "text-gray-600"
                      }
                    >
                      {requirement.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Security Tip */}
            <div className="rounded-2xl border border-lime-100 bg-lime-50 p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={20}
                  className="mt-0.5 shrink-0 text-lime-700"
                />

                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    Security Tip
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-gray-600">
                    Never share your password. Avoid using the same
                    password across multiple websites.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
