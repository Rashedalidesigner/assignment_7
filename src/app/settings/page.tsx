
"use client";

import { useGetMe } from "@/hooks";
import AdminSettings from "@/components/settings/admin-settings";
import UserSettings from "@/components/settings/user-settings";
import {
  Loader2,
  AlertCircle,
  Settings,
} from "lucide-react";

type AuthUser = {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
};

function getUser(response: any): AuthUser | null {
  const user =
    response?.data?.data ||
    response?.data?.user ||
    response?.data ||
    response?.user ||
    null;

  return user?.id ? user : null;
}

const ADMIN_ROLES = [
  "SUPER_ADMIN",
  "CITY_ADMIN",
  "DEPARTMENT_MANAGER",
];

export default function SettingsPage() {
  const { data, isLoading, isError, refetch } = useGetMe();

  const user = getUser(data);

  if (isLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-600" />
      </div>
    );
  }

  if (isError || !user) {
    return (
      <div className="flex min-h-75 flex-col items-center justify-center rounded-lg border border-gray-200 bg-white p-6 text-center">
        <AlertCircle className="h-9 w-9 text-red-500" />
        <h2 className="mt-3 font-semibold text-gray-900">
          Unable to load your account
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Please login again or try refreshing.
        </p>
        <button
          onClick={() => refetch()}
          className="mt-4 rounded-lg bg-gray-900 px-4 py-2 text-sm text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  const role = (user.role || "").toUpperCase();
  const isAdmin = ADMIN_ROLES.includes(role);

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-gray-100 p-2.5">
          <Settings className="h-5 w-5 text-gray-700" />
        </div>

        <div>
          <h1 className="text-xl font-bold text-gray-900">
            Settings
          </h1>
          <p className="text-sm text-gray-500">
            Manage your CityCare account preferences.
          </p>
        </div>
      </div>

      {isAdmin ? (
        <AdminSettings user={user} />
      ) : (
        <UserSettings user={user} />
      )}
    </div>
  );
}
