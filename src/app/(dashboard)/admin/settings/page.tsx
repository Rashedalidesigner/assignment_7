"use client";

import AdminSettings from "@/components/settings/admin-settings";
import UserSettings from "@/components/settings/user-settings";
import { useGetMe } from "@/hooks";
import { Loader2, AlertCircle } from "lucide-react";

function getUser(response: any) {
  return (
    response?.data?.data ||
    response?.data?.user ||
    response?.data ||
    response?.user ||
    null
  );
}

export default function SettingsPage() {
  const { data, isLoading, isError, refetch } = useGetMe();

  const user = getUser(data);

  if (isLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !user) {
    return (
      <div className="flex min-h-100 flex-col items-center justify-center gap-3">
        <AlertCircle className="h-10 w-10 text-red-500" />
        <p className="text-sm text-muted-foreground">
          Unable to load your account settings.
        </p>
        <button
          onClick={() => refetch()}
          className="rounded-lg bg-black px-4 py-2 text-sm text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  const adminRoles = [
    "SUPER_ADMIN",
    "CITY_ADMIN",
    "DEPARTMENT_MANAGER",
  ];

  const isAdmin = adminRoles.includes(
    String(user.role || "").toUpperCase()
  );

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 p-4 md:p-6">
      {isAdmin ? (
        <AdminSettings user={user} />
      ) : (
        <UserSettings user={user} />
      )}
    </div>
  );
}