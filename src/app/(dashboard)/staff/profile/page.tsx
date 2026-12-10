
"use client";

import { useGetMe } from "@/hooks";
import { getErrorMessage } from "@/util/showError"; 
import {
  UserRound,
  Mail,
  Phone,
  Building2,
  ShieldCheck,
  CalendarDays,
  BriefcaseBusiness,
  RefreshCw,
} from "lucide-react";

type DataRecord = Record<string, unknown>;

type ProfileDetail = {
  label: string;
  value: string;
  icon: React.ComponentType<{ size?: number }>;
};

function isRecord(value: unknown): value is DataRecord {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function getText(value: unknown): string {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  return "";
}

function getUser(result: unknown): DataRecord | null {
  if (!isRecord(result)) return null;

  const data = result.data;

  if (isRecord(data)) {
    if (isRecord(data.user)) return data.user;
    return data;
  }

  if (isRecord(result.user)) return result.user;

  return result;
}

function getDate(value: unknown): string {
  if (!value) return "—";

  const date = new Date(
    typeof value === "string" || typeof value === "number"
      ? value
      : "",
  );

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function StaffProfilePage() {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetMe();

  const user = getUser(data);

  const membership = isRecord(user?.departmentMembership)
    ? user.departmentMembership
    : null;

  const department =
    (isRecord(membership?.department)
      ? membership.department
      : null) ??
    (isRecord(user?.department) ? user.department : null);

  const name = getText(user?.name);
  const email = getText(user?.email);
  const phone = getText(user?.phone);
  const departmentName = getText(department?.name);

  const departmentRole = getText(
    membership?.departmentRole ?? user?.departmentRole,
  );

  const accountRole = getText(user?.role);
  const joinedDate = getDate(user?.createdAt);

  const isActive = user?.isActive !== false;

  const details: ProfileDetail[] = [
    {
      label: "Full Name",
      value: name,
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: email,
      icon: Mail,
    },
    {
      label: "Phone Number",
      value: phone,
      icon: Phone,
    },
    {
      label: "Department",
      value: departmentName,
      icon: Building2,
    },
    {
      label: "Department Role",
      value: departmentRole,
      icon: BriefcaseBusiness,
    },
    {
      label: "Account Role",
      value: accountRole,
      icon: ShieldCheck,
    },
    {
      label: "Joined Date",
      value: joinedDate,
      icon: CalendarDays,
    },
  ];

  if (isLoading) {
    return (
      <div className="flex min-h-75 items-center justify-center">
        <div className="text-center">
          <RefreshCw className="mx-auto mb-3 animate-spin text-gray-500" />
          <p className="text-sm text-gray-500">
            Loading profile...
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl border bg-white p-8 text-center">
        <ShieldCheck className="mx-auto mb-3 text-red-500" size={32} />

        <h2 className="font-bold text-gray-900">
          Unable to load profile
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {getErrorMessage(error, "Something went wrong while loading your profile.")}
        </p>

        <button
          type="button"
          onClick={() => void refetch()}
          disabled={isFetching}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={isFetching ? "animate-spin" : ""}
          />
          Try Again
        </button>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="rounded-2xl border bg-white p-8 text-center">
        <UserRound className="mx-auto mb-3 text-gray-400" size={32} />

        <h2 className="font-bold text-gray-900">
          Profile information unavailable
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          We couldn't find your account information.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-sm text-gray-500">
          Staff / Account
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          My Profile
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          View your personal and department information.
        </p>
      </div>

      {/* Profile Card */}
      <div className="overflow-hidden rounded-2xl border bg-white">
        <div className="h-36 bg-linear-to-r from-gray-900 to-gray-600" />

        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-black text-3xl font-bold text-white">
              {name.charAt(0).toUpperCase() || "S"}
            </div>

            <span
              className={`w-fit rounded-full px-4 py-2 text-xs font-semibold ${
                isActive
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {isActive ? "Active Account" : "Inactive"}
            </span>
          </div>

          <h2 className="mt-4 text-2xl font-bold text-gray-900">
            {name || "Department Staff"}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {departmentRole || "Department Staff"}
          </p>

          <p className="mt-1 text-sm text-gray-500">
            {departmentName || "Department not assigned"}
          </p>
        </div>
      </div>

      {/* Personal Information */}
      <div className="rounded-2xl border bg-white p-5 sm:p-6">
        <h2 className="mb-6 text-lg font-bold text-gray-900">
          Personal Information
        </h2>

        <div className="grid gap-6 sm:grid-cols-2">
          {details.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="flex min-w-0 items-start gap-3"
              >
                <div className="shrink-0 rounded-xl bg-gray-100 p-3 text-gray-700">
                  <Icon size={19} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-gray-500">
                    {item.label}
                  </p>

                  <p className="mt-1 wrap-break-word text-sm font-semibold text-gray-900">
                    {item.value || "Not provided"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
