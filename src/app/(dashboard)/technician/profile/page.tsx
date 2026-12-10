
"use client";

import {
  useMemo,
} from "react";

import { useGetMe } from "@/hooks";
import { getErrorMessage } from "@/util/showError"; 

import {
  UserRound,
  Mail,
  Phone,
  Building2,
  Wrench,
  ShieldCheck,
  CalendarDays,
  RefreshCw,
} from "lucide-react";

type DataRecord = Record<string, unknown>;

function isRecord(value: unknown): value is DataRecord {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function getString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function getDate(value: unknown): string {
  if (!value) return "Not provided";

  const date = new Date(value as string | number | Date);

  if (Number.isNaN(date.getTime())) {
    return "Not provided";
  }

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getUser(data: unknown): DataRecord | undefined {
  if (!isRecord(data)) return undefined;

  const responseData = isRecord(data.data)
    ? data.data
    : undefined;

  if (responseData && isRecord(responseData.user)) {
    return responseData.user;
  }

  if (responseData) return responseData;

  if (isRecord(data.user)) return data.user;

  return data;
}

export default function TechnicianProfilePage() {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetMe();

  const user = useMemo(() => getUser(data), [data]);

  const technician = useMemo(() => {
    if (!user) return undefined;

    return isRecord(user.technician)
      ? user.technician
      : user;
  }, [user]);

  const department = useMemo(() => {
    if (!user || !technician) return undefined;

    if (isRecord(technician.department)) {
      return technician.department;
    }

    return isRecord(user.department)
      ? user.department
      : undefined;
  }, [user, technician]);

  const details = [
    {
      label: "Full Name",
      value: getString(user?.name),
      icon: UserRound,
    },
    {
      label: "Email",
      value: getString(user?.email),
      icon: Mail,
    },
    {
      label: "Phone",
      value: getString(user?.phone),
      icon: Phone,
    },
    {
      label: "Department",
      value: getString(department?.name),
      icon: Building2,
    },
    {
      label: "Specialization",
      value: getString(technician?.specialization),
      icon: Wrench,
    },
    {
      label: "Account Role",
      value: getString(user?.role),
      icon: ShieldCheck,
    },
    {
      label: "Joined Date",
      value: getDate(user?.createdAt),
      icon: CalendarDays,
    },
  ];

  if (isLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <div className="text-center">
          <RefreshCw
            size={28}
            className="mx-auto mb-3 animate-spin text-gray-500"
          />

          <p className="text-sm text-gray-500">
            Loading profile...
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl border bg-white p-10 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
          <UserRound size={24} />
        </div>

        <h2 className="text-lg font-bold">
          Failed to Load Profile
        </h2>

        <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
          {getErrorMessage(
            error,
            "Unable to load your profile information. Please try again.",
          )}
        </p>

        <button
          type="button"
          onClick={() => void refetch()}
          disabled={isFetching}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={isFetching ? "animate-spin" : ""}
          />

          {isFetching ? "Retrying..." : "Try Again"}
        </button>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="rounded-2xl border bg-white p-10 text-center">
        <UserRound
          size={32}
          className="mx-auto mb-3 text-gray-300"
        />

        <h2 className="font-bold">Profile Not Found</h2>

        <p className="mt-2 text-sm text-gray-500">
          Your account information is currently unavailable.
        </p>
      </div>
    );
  }

  const name = getString(user.name);
  const specialization = getString(technician?.specialization);
  const departmentName = getString(department?.name);

  const isActive = user.isActive !== false;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-sm text-gray-500">
          Technician / Account
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          My Profile
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Your personal and professional information.
        </p>
      </div>

      {/* Profile Card */}
      <div className="overflow-hidden rounded-2xl border bg-white">
        <div className="h-36 bg-linear-to-r from-gray-900 to-gray-600" />

        <div className="px-6 pb-6">
          <div className="-mt-12 flex items-end justify-between gap-3">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-black text-3xl font-bold text-white">
              {name.charAt(0).toUpperCase() || "T"}
            </div>

            <span
              className={`rounded-full px-4 py-2 text-xs font-semibold ${
                isActive
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {isActive ? "Active" : "Inactive"}
            </span>
          </div>

          <h2 className="mt-4 text-2xl font-bold">
            {name || "Technician"}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {specialization || "Field Technician"}
          </p>

          <p className="mt-1 text-sm text-gray-500">
            {departmentName || "Department not assigned"}
          </p>
        </div>
      </div>

      {/* Personal Information */}
      <div className="rounded-2xl border bg-white p-6">
        <h2 className="mb-6 text-lg font-bold">
          Personal Information
        </h2>

        <div className="grid gap-6 sm:grid-cols-2">
          {details.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="flex items-start gap-3"
              >
                <div className="rounded-xl bg-gray-100 p-3">
                  <Icon size={19} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-gray-500">
                    {item.label}
                  </p>

                  <p className="mt-1 wrap-break-word text-sm font-semibold">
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
