
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  UserRound,
  LockKeyhole,
  Save,
  Loader2,
  Eye,
  EyeOff,
} from "lucide-react";

import {
  useGetMe,
  useUpdateUserProfile,
  useChangeUserPassword,
} from "@/hooks/auth.hook";

import ProfileImageUpload from "@/components/profile/ProfileImageUpload";
import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/util/showError";

export default function SettingsPage() {
  const { data, isLoading, isError } = useGetMe();

  // Supports both wrapped and unwrapped API responses.
  const user = data?.data ?? data;

  const updateProfile = useUpdateUserProfile();
  const changePassword = useChangeUserPassword();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);

  // Load profile information.
  useEffect(() => {
    if (user) {
      setName(user.name ?? "");
      setPhone(user.phone ?? "");
    }
  }, [user]);

  // Update profile.
  const handleProfileUpdate = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.add({
        title: "Validation Error",
        description: "Name is required.",
        type: "error",
      });
      return;
    }

    updateProfile.mutate(
      {
        name: name.trim(),
        phone: phone.trim(),
      },
      {
        onSuccess: (response) => {
          toast.add({
            title: "Profile Updated",
            description:
              response?.message || "Your profile has been updated successfully.",
            type: "success",
          });
        },
        onError: (error: unknown) => {
          toast.add({
            title: "Profile Update Failed",
            description: getErrorMessage(
              error,
              "Failed to update your profile. Please try again.",
            ),
            type: "error",
          });
        },
      },
    );
  };

  // Change password.
  const handlePasswordChange = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.add({
        title: "Validation Error",
        description: "Please fill in all password fields.",
        type: "error",
      });
      return;
    }

    if (newPassword.length < 8) {
      toast.add({
        title: "Invalid Password",
        description: "New password must be at least 8 characters.",
        type: "error",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.add({
        title: "Password Mismatch",
        description: "New password and confirmation do not match.",
        type: "error",
      });
      return;
    }

    if (currentPassword === newPassword) {
      toast.add({
        title: "Invalid Password",
        description: "New password must be different from your current password.",
        type: "error",
      });
      return;
    }

    changePassword.mutate(
      {
        currentPassword,
        newPassword,
      },
      {
        onSuccess: (response) => {
          setCurrentPassword("");
          setNewPassword("");
          setConfirmPassword("");
          setShowCurrent(false);
          setShowNew(false);

          toast.add({
            title: "Password Changed",
            description:
              response?.message || "Your password has been changed successfully.",
            type: "success",
          });
        },
        onError: (error: unknown) => {
          toast.add({
            title: "Password Change Failed",
            description: getErrorMessage(
              error,
              "Failed to change your password. Please try again.",
            ),
            type: "error",
          });
        },
      },
    );
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (isError || !user) {
    return (
      <div className="p-8 text-center text-red-500">
        Unable to load account settings.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 md:p-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/profile"
          className="rounded-lg border p-2 hover:bg-gray-50"
        >
          <ArrowLeft size={19} />
        </Link>

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Account Settings
          </h1>
          <p className="text-sm text-gray-500">
            Manage your profile and account security.
          </p>
        </div>
      </div>

      {/* Profile Image */}
      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold">
          <UserRound className="text-blue-600" size={21} />
          Profile Photo
        </h2>

        <ProfileImageUpload
          imageurl={user.imageurl}
          name={user.name}
        />
      </section>

      {/* Edit Profile */}
      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-lg font-semibold">
          Personal Information
        </h2>

        <form onSubmit={handleProfileUpdate} className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Full Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Phone Number
              </label>

              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="Enter your phone"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Email Address
            </label>

            <input
              type="email"
              value={user.email ?? ""}
              disabled
              className="w-full cursor-not-allowed rounded-lg border bg-gray-100 px-4 py-3 text-gray-500"
            />

            <p className="mt-1 text-xs text-gray-500">
              Email address cannot be changed here.
            </p>
          </div>

          <button
            type="submit"
            disabled={updateProfile.isPending}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {updateProfile.isPending ? (
              <Loader2 size={17} className="animate-spin" />
            ) : (
              <Save size={17} />
            )}

            {updateProfile.isPending ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </section>

      {/* Change Password */}
      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="mb-2 flex items-center gap-2 text-lg font-semibold">
          <LockKeyhole className="text-blue-600" size={21} />
          Change Password
        </h2>

        <p className="mb-6 text-sm text-gray-500">
          Choose a strong password with at least 8 characters.
        </p>

        <form onSubmit={handlePasswordChange} className="max-w-xl space-y-5">
          {/* Current Password */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Current Password
            </label>

            <div className="relative">
              <input
                type={showCurrent ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                className="w-full rounded-lg border px-4 py-3 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="Enter current password"
                autoComplete="current-password"
              />

              <button
                type="button"
                onClick={() => setShowCurrent((prev) => !prev)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                aria-label="Toggle current password visibility"
              >
                {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              New Password
            </label>

            <div className="relative">
              <input
                type={showNew ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={8}
                className="w-full rounded-lg border px-4 py-3 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="Enter new password"
                autoComplete="new-password"
              />

              <button
                type="button"
                onClick={() => setShowNew((prev) => !prev)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                aria-label="Toggle new password visibility"
              >
                {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Confirm New Password
            </label>

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={8}
              className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              placeholder="Confirm new password"
              autoComplete="new-password"
            />
          </div>

          <button
            type="submit"
            disabled={changePassword.isPending}
            className="flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
          >
            {changePassword.isPending ? (
              <Loader2 size={17} className="animate-spin" />
            ) : (
              <LockKeyhole size={17} />
            )}

            {changePassword.isPending
              ? "Updating..."
              : "Update Password"}
          </button>
        </form>
      </section>
    </div>
  );
}
