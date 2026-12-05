
"use client";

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
} from "lucide-react";
import Link from "next/link";
import { useGetMe } from "@/hooks";

interface AuthUser {
  id?: string;
  name?: string;
  email?: string;
  phone?: string | null;
  role?: string;
  isActive?: boolean;
  isEmailVerified?: boolean;
  isemailVerified?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export default function AdminProfilePage() {
  const { data, isLoading, isError, refetch } = useGetMe();

  const user: AuthUser | undefined =
    data?.data?.user ??
    data?.data ??
    data?.user ??
    data;

  const emailVerified =
    user?.isEmailVerified ?? user?.isemailVerified ?? false;

  const initials = (user?.name || "Admin")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const formatDate = (date?: string) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "Not available";

    return parsedDate.toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatRole = (role?: string) =>
    role
      ? role.replaceAll("_", " ").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())
      : "Administrator";

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-black" />
          <p className="mt-3 text-sm text-gray-500">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (isError || !user?.id) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="w-full max-w-sm rounded-2xl border bg-white p-8 text-center shadow-sm">
          <Shield className="mx-auto mb-3 text-red-500" size={36} />
          <h2 className="text-lg font-semibold text-gray-900">
            Unable to load profile
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Please check your login session and try again.
          </p>
          <button
            onClick={() => refetch()}
            className="mt-5 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50/70 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl space-y-6">

        {/* Page Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
              <Link href="/admin" className="hover:text-gray-900">
                Dashboard
              </Link>
              <span>/</span>
              <span className="text-gray-900">My Profile</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              My Profile
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              View your personal information and account details.
            </p>
          </div>

          <Link
            href="/admin"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>
        </div>

        {/* Profile Card */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="h-32 bg-linear-to-r from-gray-900 via-gray-800 to-gray-700" />

          <div className="px-6 pb-6 sm:px-8">
            <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
              <div className="flex items-end gap-4">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-gray-900 text-2xl font-bold text-white shadow-md">
                  {initials}
                </div>

                <div className="pb-1">
                  <h2 className="text-xl font-bold text-gray-900">
                    {user.name || "Administrator"}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    {formatRole(user.role)}
                  </p>
                </div>
              </div>

              <div className="pb-1">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                    user.isActive
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      user.isActive ? "bg-green-500" : "bg-red-500"
                    }`}
                  />
                  {user.isActive ? "Active Account" : "Inactive Account"}
                </span>
              </div>
            </div>

            <div className="mt-7 grid gap-4 border-t border-gray-100 pt-6 sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-gray-100 p-3">
                  <Mail size={19} className="text-gray-700" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500">Email Address</p>
                  <p className="truncate text-sm font-medium text-gray-900">
                    {user.email || "Not available"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-gray-100 p-3">
                  <Phone size={19} className="text-gray-700" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Phone Number</p>
                  <p className="text-sm font-medium text-gray-900">
                    {user.phone || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-gray-100 p-3">
                  <ShieldCheck size={19} className="text-gray-700" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Account Role</p>
                  <p className="text-sm font-medium text-gray-900">
                    {formatRole(user.role)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-gray-100 p-3">
                  <CalendarDays size={19} className="text-gray-700" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Member Since</p>
                  <p className="text-sm font-medium text-gray-900">
                    {formatDate(user.createdAt)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Account Information */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">
              Account Information
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Your account identity and verification status.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <InfoItem
              icon={<User size={18} />}
              label="Full Name"
              value={user.name || "Not available"}
            />

            <InfoItem
              icon={<AtSign size={18} />}
              label="Email"
              value={user.email || "Not available"}
            />

            <InfoItem
              icon={<Building2 size={18} />}
              label="Department"
              value="City Administration"
            />

            <InfoItem
              icon={<Shield size={18} />}
              label="Role"
              value={formatRole(user.role)}
            />
          </div>
        </section>

        {/* Security & Verification */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">
              Security & Verification
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Your account security status.
            </p>
          </div>

          <div className="space-y-4">
            <StatusItem
              icon={<BadgeCheck size={19} />}
              title="Email Verification"
              description="Email address verification status"
              verified={emailVerified}
            />

            <StatusItem
              icon={<ShieldCheck size={19} />}
              title="Account Status"
              description="Your account access status"
              verified={!!user.isActive}
              verifiedText="Active"
              unverifiedText="Inactive"
            />

            <StatusItem
              icon={<Clock size={19} />}
              title="Last Updated"
              description="Last profile update date"
              value={formatDate(user.updatedAt)}
            />
          </div>
        </section>

        <p className="pb-4 text-center text-xs text-gray-400">
          CityCare Administration Portal
        </p>
      </div>
    </main>
  );
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-gray-100 p-4">
      <div className="rounded-lg bg-gray-100 p-2.5 text-gray-700">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="mt-1 wrap-break-word text-sm font-semibold text-gray-900">
          {value}
        </p>
      </div>
    </div>
  );
}

function StatusItem({
  icon,
  title,
  description,
  verified,
  verifiedText = "Verified",
  unverifiedText = "Not verified",
  value,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  verified?: boolean;
  verifiedText?: string;
  unverifiedText?: string;
  value?: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-100 p-4">
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-gray-100 p-2.5 text-gray-700">
          {icon}
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900">{title}</p>
          <p className="mt-1 text-xs text-gray-500">{description}</p>
        </div>
      </div>

      <span
        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
          value
            ? "bg-gray-100 text-gray-700"
            : verified
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
        }`}
      >
        {value || (verified ? verifiedText : unverifiedText)}
      </span>
    </div>
  );
}
