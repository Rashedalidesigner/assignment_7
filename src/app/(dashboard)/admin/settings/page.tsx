
"use client";

import AdminSettings from "@/components/settings/admin-settings";
import UserSettings from "@/components/settings/user-settings";

import { useGetMe } from "@/hooks";

import { Loader2, AlertCircle, RefreshCw } from "lucide-react";

import { getErrorMessage } from "@/util/showError"; 

type DataRecord = Record<string, unknown>;
type SettingsUser = DataRecord & { id: string };

function isRecord(value: unknown): value is DataRecord {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function getUser(response: unknown): SettingsUser | null {
  if (!isRecord(response)) return null;

  const data = response.data;
  let user: DataRecord | null = null;

  if (isRecord(data)) {
    if (isRecord(data.data)) {
      user = data.data;
    } else if (isRecord(data.user)) {
      user = data.user;
    } else {
      user = data;
    }
  } else if (isRecord(response.user)) {
    user = response.user;
  }

  return user && typeof user.id === "string" ? user as SettingsUser : null;
}

function getRole(user: DataRecord): string {
  const role = user.role;

  return typeof role === "string"
    ? role.toUpperCase()
    : "";
}

export default function SettingsPage() {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetMe();

  const user = getUser(data);

  const adminRoles = [
    "SUPER_ADMIN",
    "CITY_ADMIN",
    "DEPARTMENT_MANAGER",
  ];

  const isAdmin = user
    ? adminRoles.includes(getRole(user))
    : false;

  // Loading state
  if (isLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Error state
  if (isError || !user) {
    return (
      <div className="flex min-h-100 flex-col items-center justify-center gap-4 px-4 text-center">
        <AlertCircle className="h-10 w-10 text-red-500" />

        <div className="space-y-1">
          <h2 className="text-lg font-semibold">
            Unable to load settings
          </h2>

          <p className="max-w-md text-sm text-muted-foreground">
            {isError
              ? getErrorMessage(
                  error,
                  "Unable to load your account settings."
                )
              : "Your account information could not be found."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="inline-flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isFetching ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="h-4 w-4" />
          )}

          {isFetching ? "Retrying..." : "Try Again"}
        </button>
      </div>
    );
  }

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
