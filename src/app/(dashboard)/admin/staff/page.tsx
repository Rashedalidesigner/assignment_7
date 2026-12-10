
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

import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/util/showError"; 

type StaffApplicationValues = {
  name: string;
  email: string;
  phone: string;
  departmentId: string;
  address: string;
  departmentRole: string;
  resume: File | null;
};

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

  // Submit staff application
  const handleSubmit = (values: StaffApplicationValues) => {
    application.mutate(
      {
        name: values.name,
        email: values.email,
        departmentId: values.departmentId,
        departmentRole: values.departmentRole,
        address: values.address,
        resume: values.resume!,
      },
      {
        onSuccess: () => {
          toast.add({
            title: "Application submitted",
            description: "Staff application submitted successfully.",
            type: "success",
          });

          setShowForm(false);
          query.refetch();
        },
        onError: (error: unknown) => {
          toast.add({
            title: "Application failed",
            description: getErrorMessage(
              error,
              "Failed to submit staff application."
            ),
            type: "error",
          });
        },
      }
    );
  };

  // Approve staff
  const handleApprove = (id: string) => {
    if (!id) {
      toast.add({
        title: "Invalid staff",
        description: "Staff ID is missing.",
        type: "error",
      });
      return;
    }

    if (!confirm("Are you sure you want to approve this staff member?")) {
      return;
    }

    approve.mutate(id, {
      onSuccess: () => {
        toast.add({
          title: "Staff approved",
          description: "Staff member approved successfully.",
          type: "success",
        });

        query.refetch();
      },
      onError: (error: unknown) => {
        toast.add({
          title: "Approval failed",
          description: getErrorMessage(
            error,
            "Failed to approve staff member."
          ),
          type: "error",
        });
      },
    });
  };

  // Delete staff
  const handleDelete = (id: string) => {
    if (!id) {
      toast.add({
        title: "Invalid staff",
        description: "Staff ID is missing.",
        type: "error",
      });
      return;
    }

    if (!confirm("Are you sure you want to delete this staff member?")) {
      return;
    }

    remove.mutate(id, {
      onSuccess: () => {
        toast.add({
          title: "Staff deleted",
          description: "Staff member deleted successfully.",
          type: "success",
        });

        query.refetch();
      },
      onError: (error: unknown) => {
        toast.add({
          title: "Delete failed",
          description: getErrorMessage(
            error,
            "Failed to delete staff member."
          ),
          type: "error",
        });
      },
    });
  };

  // Staff application form
  if (showForm) {
    return (
      <ManagementForm
        title="New Staff Application"
        fields={fields}
        onSubmit={(values) => handleSubmit(values as StaffApplicationValues)}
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

      {/* Query error */}
      {query.isError && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <p>
            {getErrorMessage(
              query.error,
              "Failed to load staff members."
            )}
          </p>

          <button
            type="button"
            onClick={() => query.refetch()}
            disabled={query.isFetching}
            className="rounded-md bg-red-600 px-4 py-2 text-white disabled:opacity-50"
          >
            {query.isFetching ? "Retrying..." : "Retry"}
          </button>
        </div>
      )}

      <ManagementTable
        title="Staff Management"
        columns={[
          { key: "user.name", label: "Name" },
          { key: "user.email", label: "Email" },
          { key: "user.phone", label: "Phone" },
          { key: "department.name", label: "Department" },
          { key: "address", label: "Address" },
          { key: "user.Status", label: "Status" },
        ]}
        data={query.data?.data ?? []}
        loading={query.isLoading}
        onApprove={handleApprove}
        onDelete={handleDelete}
      />
    </div>
  );
}
