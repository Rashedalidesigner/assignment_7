
"use client";

import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  CalendarDays,
  Building2,
  MapPin,
  BadgeCheck,
  Clock,
  RefreshCw,
  UserRound,
} from "lucide-react";

import { useGetMe } from "@/hooks";

function getUser(response: any) {
  return (
    response?.data?.data ||
    response?.data?.user ||
    response?.data ||
    response?.user ||
    null
  );
}

function formatDate(date?: string) {
  if (!date) return "Not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return parsedDate.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getInitials(name?: string) {
  if (!name) return "U";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part: string) => part[0])
    .join("")
    .toUpperCase();
}

function getRoleLabel(role?: string) {
  if (!role) return "User";

  return role
    .toLowerCase()
    .split("_")
    .map((word: string) =>
      word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");
}

function InfoItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value?: string | null;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4">
      <div className="rounded-lg bg-gray-100 p-2">
        <Icon className="h-5 w-5 text-gray-600" />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-medium text-gray-500">{label}</p>
        <p className="mt-1 wrap-break-word text-sm font-semibold text-gray-900">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const { data, isLoading, isError, refetch, isFetching } = useGetMe();

  const user = getUser(data);

  if (isLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <RefreshCw className="h-8 w-8 animate-spin text-gray-600" />
      </div>
    );
  }

  if (isError || !user) {
    return (
      <div className="flex min-h-100 flex-col items-center justify-center gap-3">
        <UserRound className="h-12 w-12 text-gray-400" />

        <h2 className="text-lg font-semibold text-gray-900">
          Unable to load profile
        </h2>

        <p className="text-sm text-gray-500">
          Please check your connection and try again.
        </p>

        <button
          onClick={() => refetch()}
          className="rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
        >
          Try Again
        </button>
      </div>
    );
  }

  const name = user.name || "Unknown User";
  const role = getRoleLabel(user.role);
  const isActive = user.isActive;
  const isVerified = user.isEmailVerified ?? user.isemailVerified;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            My Profile
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            View your personal information and account details.
          </p>
        </div>

        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw
            className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
          />
          Refresh
        </button>
      </div>

      {/* Profile Header Card */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="h-32 bg-linear-to-r from-gray-900 to-gray-700" />

        <div className="px-5 pb-6 md:px-8">
          <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-gray-200 text-3xl font-bold text-gray-700 shadow-sm">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={name}
                    className="h-full w-full rounded-xl object-cover"
                  />
                ) : (
                  getInitials(name)
                )}
              </div>

              <div className="pb-1">
                <h2 className="text-xl font-bold text-gray-900">
                  {name}
                </h2>
                <p className="text-sm text-gray-500">{role}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 sm:pb-1">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                  isActive
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {isActive ? "Active" : "Inactive"}
              </span>

              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                  isVerified
                    ? "bg-blue-50 text-blue-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                <BadgeCheck className="h-3.5 w-3.5" />
                {isVerified ? "Verified" : "Not Verified"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Information */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 md:p-6">
            <div className="mb-5 flex items-center gap-2">
              <User className="h-5 w-5 text-gray-700" />
              <h3 className="font-semibold text-gray-900">
                Personal Information
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <InfoItem
                icon={User}
                label="Full Name"
                value={user.name}
              />

              <InfoItem
                icon={Mail}
                label="Email Address"
                value={user.email}
              />

              <InfoItem
                icon={Phone}
                label="Phone Number"
                value={user.phone}
              />

              <InfoItem
                icon={ShieldCheck}
                label="Account Role"
                value={role}
              />

              <InfoItem
                icon={MapPin}
                label="Address"
                value={user.address}
              />

              <InfoItem
                icon={Building2}
                label="Department"
                value={
                  user.department?.name ||
                  user.departmentMembership?.department?.name
                }
              />
            </div>
          </div>

          {/* Account Information */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 md:p-6">
            <div className="mb-5 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-gray-700" />
              <h3 className="font-semibold text-gray-900">
                Account Information
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <InfoItem
                icon={CalendarDays}
                label="Account Created"
                value={formatDate(user.createdAt)}
              />

              <InfoItem
                icon={Clock}
                label="Last Updated"
                value={formatDate(user.updatedAt)}
              />

              <InfoItem
                icon={BadgeCheck}
                label="Email Verification"
                value={isVerified ? "Verified" : "Pending"}
              />

              <InfoItem
                icon={UserRound}
                label="Account Status"
                value={isActive ? "Active" : "Inactive"}
              />
            </div>
          </div>
        </div>

        {/* Account Summary */}
        <div className="h-fit rounded-2xl border border-gray-200 bg-white p-5">
          <h3 className="mb-5 font-semibold text-gray-900">
            Account Summary
          </h3>

          <div className="space-y-4">
            <div>
              <p className="text-xs text-gray-500">User ID</p>
              <p className="mt-1 break-all text-sm font-medium text-gray-800">
                {user.id || "Not available"}
              </p>
            </div>

            <div className="border-t border-gray-100" />

            <div>
              <p className="text-xs text-gray-500">Account Role</p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {role}
              </p>
            </div>

            <div className="border-t border-gray-100" />

            <div>
              <p className="text-xs text-gray-500">Account Status</p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {isActive ? "Active" : "Inactive"}
              </p>
            </div>

            <div className="border-t border-gray-100" />

            <div>
              <p className="text-xs text-gray-500">Email Status</p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {isVerified ? "Verified" : "Not Verified"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
