
"use client";

import { useState } from "react";

import ManagementForm, {
  type FormField,
} from "@/components/admin/AdminManagementForm";

import ManagementTable from "@/components/admin/DataTable";

import {
  useApproveStaff,
  useDeleteStaff,
  useStaff,
  useStaffApplication,
} from "@/hooks/staff.hook";

const fields: FormField[] = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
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
    type: "text",
    required: true,
  },
  {
    name: "departmentId",
    label: "Department ID",
    type: "text",
    required: true,
  },
  {
    name: "address",
    label: "Address",
    type: "textarea",
    required: true,
  },
  {
    name: "departmentRole",
    label: "Department Role",
    type: "select",
    required: true,
    options: [
      { label: "Supervisor", value: "SUPERVISOR" },
      { label: "Staff", value: "STAFF" },
      { label: "Manager", value: "MANAGER" },
    ],
  },
  {
    name: "resume",
    label: "Resume / Document",
    type: "file",
    accept: ".pdf,.doc,.docx",
    required: true,
  },
];

export default function StaffPage() {
  const [showForm, setShowForm] = useState(false);

  const query = useStaff();
  const application = useStaffApplication();
  const approve = useApproveStaff();
  const remove = useDeleteStaff();

  const handleSubmit = (values: Record<string, any>) => {
    application.mutate(
      {
        name: values.name,
        email: values.email,
        departmentId: values.departmentId,
        departmentRole: values.departmentRole,
        address: values.address,
        resume: values.resume,
      },
      {
      onSuccess: () => {
        setShowForm(false);
      },
      },
    );
  };

  const handleDelete = (id: string) => {
    if (!id) return;

    if (confirm("Are you sure you want to delete this staff member?")) {
      remove.mutate(id);
    }
  };

  const handleApprove = (id: string) => {
    if (!id) return;

    if (confirm("Are you sure you want to approve this staff member?")) {
      approve.mutate(id);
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
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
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
            key: "address",
            label: "Address",
          },
          {
            key: "user.Status",
            label: "Status",
          },
        ]}
        data={query.data?.data ?? []}
        loading={query.isLoading}
        onApprove={handleApprove}
        onDelete={handleDelete}
      />
    </div>
  );
}
