
"use client";

import { useState } from "react";


import ManagementForm, {
  FormField,
} from "@/components/admin/AdminManagementForm";

import ManagementTable from "@/components/admin/DataTable";
import { useApproveStaff, useDeleteStaff, useStaff, useStaffApplication } from "@/hooks/staff.hook";

const fields: FormField[] = [
  {
    name: "name",
    label: "Name",
    required: true,
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    required: true,
  },
  {
    name: "phone",
    label: "Phone",
    required: true,
  },
  {
    name: "department",
    label: "Department",
    required: true,
  },
  {
    name: "designation",
    label: "Designation",
    required: true,
  },
  {
    name: "address",
    label: "Address",
    required: true,
  },
  {
    name: "role",
    label: "Role",
    required: true,
  },
  {
    name: "File",
    label: "Resume / Document",
    type: "file",
    required: true,
  },
];

export default function StaffPage() {
  const [showForm, setShowForm] = useState(false);

  const query = useStaff();
  const application = useStaffApplication();
  const approve = useApproveStaff();
  const remove = useDeleteStaff();

  const handleSubmit = (values: any) => {
    application.mutate(values, {
      onSuccess: () => {
        
        setShowForm(false);
      },
    });
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this staff member?")) {
      remove.mutate(id);
    }
  };

  if (showForm) {
    return (
      <ManagementForm
        title="New Staff Application"
        fields={fields}
        onSubmit={handleSubmit}
        onCancel={() => setShowForm(false)}
        loading={application.isPending}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          + New Staff Application
        </button>
      </div>

      <ManagementTable
        title="Staff Management"
        columns={[
          {
            key: "user.name",
            label: "Name",
          },
          {
            key: "user.email",
            label: "Email",
          },
          {
            key: "user.phone",
            label: "Phone",
          },
          {
            key: "department.name",
            label: "Department",
          },
          {
            key: "departmentRole",
            label: "Designation",
          },
          {
            key: "address",
            label: "Address",
          },
        ]}
        data={query.data?.data ?? []}
        loading={query.isLoading}
        onApprove={(id) => approve.mutate(id)}
        onDelete={handleDelete}
      />
    </div>
  );
}
