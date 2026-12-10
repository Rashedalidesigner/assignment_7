
"use client";

import ManagementTable from "@/components/admin/DataTable";
import { useGetAllUsers, useDeleteUser } from "@/hooks";
import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/util/showError"; 

type User = {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function getUsers(result: unknown): User[] {
  if (!isRecord(result)) return [];

  const data = result.data;

  let users: unknown = [];

  if (Array.isArray(data)) {
    users = data;
  } else if (isRecord(data)) {
    users = data.data ?? data.results ?? data.users ?? [];
  } else {
    users = result.results ?? result.users ?? [];
  }

  if (!Array.isArray(users)) return [];

  return users.filter(
    (item): item is User =>
      isRecord(item) && typeof item.id === "string",
  );
}

export default function UsersPage() {
  const query = useGetAllUsers();
  const remove = useDeleteUser();

  const users = getUsers(query.data);

  const handleDelete = (item: User | string) => {
    const userId = typeof item === "string" ? item : item.id;

    if (!userId) {
      toast.add({
        title: "Error",
        description: "User ID not found.",
        type: "error",
      });
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this user?",
    );

    if (!confirmed) return;

    remove.mutate(userId, {
      onSuccess: () => {
        toast.add({
          title: "Success",
          description: "User deleted successfully.",
          type: "success",
        });
      },
      onError: (error: unknown) => {
        toast.add({
          title: "Delete Failed",
          description: getErrorMessage(
            error,
            "Unable to delete user. Please try again.",
          ),
          type: "error",
        });
      },
    });
  };

  return (
    <div className="space-y-4">
      {query.isError && (
        <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-red-700">
              Failed to load users
            </p>
            <p className="mt-1 text-sm text-red-600">
              {getErrorMessage(
                query.error,
                "Unable to fetch users. Please try again.",
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={() => void query.refetch()}
            disabled={query.isFetching}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
          >
            {query.isFetching ? "Retrying..." : "Try Again"}
          </button>
        </div>
      )}

      <ManagementTable
        title="Users Management"
        columns={[
          { key: "id", label: "ID" },
          { key: "name", label: "Name" },
          { key: "email", label: "Email" },
          { key: "phone", label: "Phone" },
          { key: "role", label: "Role" },
        ]}
        data={users}
        loading={query.isLoading}
        onDelete={handleDelete}
      />
    </div>
  );
}
