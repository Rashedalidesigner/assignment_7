"use client";

import ManagementTable from "@/components/admin/DataTable";
import { useGetAllUsers, useDeleteUser } from "@/hooks";

export default function UsersPage() {
  const query = useGetAllUsers();
  const remove = useDeleteUser();

  const users = query.data?.data ?? [];

  const handleDelete = (item: any) => {
    const staffId = typeof item === "string" ? item : item?.id;

    if (!staffId) {
      console.error("Staff ID not found:", item);
      return;
    }

    if (confirm("Are you sure you want to delete this staff member?")) {
      remove.mutate(staffId);
    }
  };

  return (
    <ManagementTable
      title="Users Management"
      columns={[
        { key: "id", label: "Id" },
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
