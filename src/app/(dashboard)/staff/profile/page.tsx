"use client";

import { useGetMe } from "@/hooks";
import {
  UserRound,
  Mail,
  Phone,
  Building2,
  ShieldCheck,
  CalendarDays,
  BriefcaseBusiness,
} from "lucide-react";

export default function StaffProfilePage() {
  const { data, isLoading } = useGetMe();

  const user =
    data?.data?.user ??
    data?.data ??
    data?.user ??
    data;

  const membership = user?.departmentMembership;
  const department = membership?.department ?? user?.department;

  if (isLoading) {
    return <div className="p-10 text-center">Loading profile...</div>;
  }

  const details = [
    {
      label: "Full Name",
      value: user?.name,
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: user?.email,
      icon: Mail,
    },
    {
      label: "Phone Number",
      value: user?.phone,
      icon: Phone,
    },
    {
      label: "Department",
      value: department?.name,
      icon: Building2,
    },
    {
      label: "Department Role",
      value: membership?.departmentRole || user?.departmentRole,
      icon: BriefcaseBusiness,
    },
    {
      label: "Account Role",
      value: user?.role,
      icon: ShieldCheck,
    },
    {
      label: "Joined Date",
      value: user?.createdAt
        ? new Date(user.createdAt).toLocaleDateString()
        : "—",
      icon: CalendarDays,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-gray-500">Staff / Account</p>
        <h1 className="mt-2 text-3xl font-bold">My Profile</h1>
        <p className="mt-2 text-sm text-gray-500">
          View your personal and department information.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-white">
        <div className="h-36 bg-linear-to-r from-gray-900 to-gray-600" />

        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-black text-3xl font-bold text-white">
              {user?.name?.charAt(0)?.toUpperCase() || "S"}
            </div>

            <span className="w-fit rounded-full bg-green-50 px-4 py-2 text-xs font-semibold text-green-700">
              {user?.isActive === false ? "Inactive" : "Active Account"}
            </span>
          </div>

          <h2 className="mt-4 text-2xl font-bold">
            {user?.name || "Department Staff"}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {membership?.departmentRole || "Department Staff"}
          </p>

          <p className="mt-1 text-sm text-gray-500">
            {department?.name || "Department not assigned"}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border bg-white p-6">
        <h2 className="mb-6 text-lg font-bold">Personal Information</h2>

        <div className="grid gap-6 sm:grid-cols-2">
          {details.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="flex items-start gap-3">
                <div className="rounded-xl bg-gray-100 p-3">
                  <Icon size={19} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500">{item.label}</p>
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