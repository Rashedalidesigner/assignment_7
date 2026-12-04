
"use client";

import ManagementTable from "@/components/admin/DataTable";
import { useGetAllUsers, useDeleteUser } from "@/hooks";

export default function UsersPage() {
  const query = useGetAllUsers();
  const remove = useDeleteUser();

  const users = query.data?.data ?? [];

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this user?")) {
      remove.mutate(id);
    }
  };

  return (
    <ManagementTable
      title="Users Management"
      columns={[
        { key: "name", label: "Name" },
        { key: "email", label: "Email" },
        { key: "phone", label: "Phone" },
        { key: "role", label: "Role" },
      ]}
      data={users}
      loading={query.isLoading}
      onDelete={handleDelete}
    />
  );
}
