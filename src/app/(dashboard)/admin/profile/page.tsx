
"use client";

import { useGetMe } from "@/hooks";
import { getErrorMessage } from "@/util/showError";
import {
  User,
  Mail,
  ShieldCheck,
  CalendarDays,
  Phone,
  BadgeCheck,
  Shield,
  Clock,
  AtSign,
  Building2,
  ArrowLeft,
  Loader2,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import Link from "next/link";
import type { ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

type AuthUser = {
  id?: string;
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
  isActive?: boolean;
  isEmailVerified?: boolean;
  isemailVerified?: boolean;
  createdAt?: string;
  updatedAt?: string;
  department?: {
    name?: string;
  };
};

type DataRecord = Record<string, unknown>;

/* -------------------------------------------------------------------------- */
/*                                  Helpers                                   */
/* -------------------------------------------------------------------------- */

function isRecord(value: unknown): value is DataRecord {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function getUser(response: unknown): AuthUser | null {
  if (!isRecord(response)) return null;

  // { data: { data: { user: {...} } } }
  const outerData = response.data;

  if (isRecord(outerData)) {
    const nestedData = outerData.data;

    if (isRecord(nestedData)) {
      if (isRecord(nestedData.user)) {
        return nestedData.user as AuthUser;
      }

      if (nestedData.id || nestedData.email) {
        return nestedData as AuthUser;
      }
    }

    // { data: { user: {...} } }
    if (isRecord(outerData.user)) {
      return outerData.user as AuthUser;
    }

    if (outerData.id || outerData.email) {
      return outerData as AuthUser;
    }
  }

  // { user: {...} }
  if (isRecord(response.user)) {
    return response.user as AuthUser;
  }

  // Raw user object
  if (response.id || response.email) {
    return response as AuthUser;
  }

  return null;
}

function formatDate(date?: string): string {
  if (!date) return "Not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return parsedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getInitials(name?: string): string {
  if (!name?.trim()) return "AD";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function getRole(role?: string): string {
  if (!role) return "Administrator";

  return role
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/* -------------------------------------------------------------------------- */
/*                              Reusable Components                           */
/* -------------------------------------------------------------------------- */

function InfoItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value?: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
      <div className="rounded-lg bg-blue-50 p-2 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
        <Icon size={19} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
          {label}
        </p>

        <p className="mt-1 wrap-break-word text-sm font-semibold text-gray-800 dark:text-gray-100">
          {value || "Not available"}
        </p>
      </div>
    </div>
  );
}

function StatusItem({
  icon: Icon,
  label,
  description,
  active,
}: {
  icon: React.ElementType;
  label: string;
  description: string;
  active: boolean | null;
}) {
  const statusText =
    active === null
      ? "Unknown"
      : active
        ? "Verified"
        : "Not verified";

  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-100 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
      <div className="flex min-w-0 items-center gap-3">
        <div className="rounded-lg bg-gray-100 p-2 text-gray-600 dark:bg-gray-800 dark:text-gray-300">
          <Icon size={19} />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
            {label}
          </p>

          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            {description}
          </p>
        </div>
      </div>

      <span
        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
          active === null
            ? "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
            : active
              ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
              : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400"
        }`}
      >
        {statusText}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Profile Page                                  */
/* -------------------------------------------------------------------------- */

export default function AdminProfilePage() {
  const {
    data,
    isLoading,
    isError,
    error,
    isFetching,
    refetch,
  } = useGetMe();

  const user = getUser(data);

  const emailVerified =
    typeof user?.isEmailVerified === "boolean"
      ? user.isEmailVerified
      : typeof user?.isemailVerified === "boolean"
        ? user.isemailVerified
        : null;

  const accountActive =
    typeof user?.isActive === "boolean"
      ? user.isActive
      : null;

  const handleRetry = () => {
    void refetch();
  };

  /* ------------------------------- Loading -------------------------------- */

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto animate-spin text-blue-600" size={40} />

          <p className="mt-4 text-sm font-medium text-gray-600 dark:text-gray-300">
            Loading profile information...
          </p>
        </div>
      </div>
    );
  }

  /* ------------------------------ API Error ------------------------------- */

  if (isError) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm dark:border-red-900 dark:bg-gray-950">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400">
            <AlertCircle size={28} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-gray-900 dark:text-white">
            Unable to Load Profile
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
            {getErrorMessage(
              error,
              "We couldn't load your profile. Please check your internet connection and try again."
            )}
          </p>

          <button
            type="button"
            onClick={handleRetry}
            disabled={isFetching}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={isFetching ? "animate-spin" : ""}
            />
            {isFetching ? "Retrying..." : "Try Again"}
          </button>
        </div>
      </div>
    );
  }

  /* ------------------------------ Empty State ----------------------------- */

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm dark:border-gray-800 dark:bg-gray-950">
          <AlertCircle
            size={36}
            className="mx-auto text-amber-500"
          />

          <h2 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
            Profile Not Found
          </h2>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            The API request succeeded, but no valid user profile was returned.
            Please refresh and try again.
          </p>

          <button
            type="button"
            onClick={handleRetry}
            disabled={isFetching}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={isFetching ? "animate-spin" : ""}
            />
            {isFetching ? "Refreshing..." : "Refresh Profile"}
          </button>
        </div>
      </div>
    );
  }

  /* -------------------------------- Profile ------------------------------- */

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/dashboard"
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-blue-600 dark:text-gray-400"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>

          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            My Profile
          </h1>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage and view your administrator account information.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRetry}
          disabled={isFetching}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
        >
          <RefreshCw
            size={16}
            className={isFetching ? "animate-spin" : ""}
          />
          {isFetching ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* Profile Card */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <div className="h-32 bg-linear-to-r from-blue-700 via-blue-600 to-indigo-600" />

        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-blue-100 text-3xl font-bold text-blue-700 shadow-sm dark:border-gray-950 dark:bg-blue-950 dark:text-blue-300">
                {getInitials(user.name)}
              </div>

              <div className="pb-1">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {user.name || "Administrator"}
                </h2>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {getRole(user.role)}
                </p>
              </div>
            </div>

            <span
              className={`mb-1 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                accountActive === null
                  ? "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
                  : accountActive
                    ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
                    : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400"
              }`}
            >
              {accountActive === null ? (
                <AlertCircle size={14} />
              ) : accountActive ? (
                <CheckCircle2 size={14} />
              ) : (
                <XCircle size={14} />
              )}

              {accountActive === null
                ? "Status Unknown"
                : accountActive
                  ? "Active Account"
                  : "Inactive Account"}
            </span>
          </div>

          <div className="mt-6 grid gap-3 border-t border-gray-100 pt-5 dark:border-gray-800 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              <Mail size={17} className="text-blue-600" />
              <span className="break-all">
                {user.email || "No email available"}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              <Phone size={17} className="text-blue-600" />
              <span>{user.phone || "No phone available"}</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              <CalendarDays size={17} className="text-blue-600" />
              <span>Joined {formatDate(user.createdAt)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Account Information */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <User size={20} className="text-blue-600" />

          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            Account Information
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <InfoItem
            icon={User}
            label="Full Name"
            value={user.name}
          />

          <InfoItem
            icon={AtSign}
            label="Email Address"
            value={user.email}
          />

          <InfoItem
            icon={Phone}
            label="Phone Number"
            value={user.phone}
          />

          <InfoItem
            icon={Shield}
            label="Account Role"
            value={getRole(user.role)}
          />

          <InfoItem
            icon={Building2}
            label="Department"
            value={user.department?.name || "City Administration"}
          />

          <InfoItem
            icon={CalendarDays}
            label="Member Since"
            value={formatDate(user.createdAt)}
          />
        </div>
      </section>

      {/* Security & Verification */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck size={20} className="text-blue-600" />

          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            Security & Verification
          </h2>
        </div>

        <div className="space-y-3">
          <StatusItem
            icon={BadgeCheck}
            label="Email Verification"
            description="Your email verification status."
            active={emailVerified}
          />

          <StatusItem
            icon={ShieldCheck}
            label="Account Status"
            description="Your administrator account status."
            active={accountActive}
          />
        </div>
      </section>

      {/* Last Updated */}
      <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900">
        <Clock size={19} className="text-gray-500" />

        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Last Updated
          </p>

          <p className="mt-1 text-sm font-semibold text-gray-800 dark:text-gray-200">
            {formatDate(user.updatedAt)}
          </p>
        </div>
      </div>
    </div>
  );
}
