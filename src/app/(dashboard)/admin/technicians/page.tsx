
"use client";

import { useState } from "react";

import ManagementForm, {
  FormField,
} from "@/components/admin/AdminManagementForm";
import ManagementTable from "@/components/admin/DataTable";

import {
  useApproveTechnician,
  useDeleteTechnician,
  useTechnicianApplication,
  useTechnicians,
} from "@/hooks/technician.hook";

import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/util/showError"; 

type TechnicianApplicationValues = {
  name: string;
  email: string;
  phone: string;
  department: string;
  experienceYears: number;
  specialization: string;
};

const fields: FormField[] = [
  { name: "name", label: "Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone", required: true },
  { name: "department", label: "Department", required: true },
  {
    name: "experienceYears",
    label: "Experience Years",
    type: "number",
    required: true,
  },
  {
    name: "specialization",
    label: "Specialization",
    required: true,
  },
];

export default function TechniciansPage() {
  const [showForm, setShowForm] = useState(false);

  const query = useTechnicians();
  const application = useTechnicianApplication();
  const approve = useApproveTechnician();
  const remove = useDeleteTechnician();

  // Submit technician application
  const handleSubmit = (values: Record<string, any>) => {
    application.mutate(
      values as unknown as Parameters<typeof application.mutate>[0],
      {
      onSuccess: () => {
        toast.add({
          title: "Application submitted",
          description: "Technician application submitted successfully.",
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
            "Failed to submit technician application."
          ),
          type: "error",
        });
      },
      }
    );
  };

  // Approve technician
  const handleApprove = (id: string) => {
    if (!id) {
      toast.add({
        title: "Invalid technician",
        description: "Technician ID is missing.",
        type: "error",
      });
      return;
    }

    approve.mutate(id, {
      onSuccess: () => {
        toast.add({
          title: "Technician approved",
          description: "Technician approved successfully.",
          type: "success",
        });

        query.refetch();
      },
      onError: (error: unknown) => {
        toast.add({
          title: "Approval failed",
          description: getErrorMessage(
            error,
            "Failed to approve technician."
          ),
          type: "error",
        });
      },
    });
  };

  // Delete technician
  const handleDelete = (id: string) => {
    if (!id) {
      toast.add({
        title: "Invalid technician",
        description: "Technician ID is missing.",
        type: "error",
      });
      return;
    }

    if (!confirm("Are you sure you want to delete this technician?")) {
      return;
    }

    remove.mutate(id, {
      onSuccess: () => {
        toast.add({
          title: "Technician deleted",
          description: "Technician deleted successfully.",
          type: "success",
        });

        query.refetch();
      },
      onError: (error: unknown) => {
        toast.add({
          title: "Delete failed",
          description: getErrorMessage(
            error,
            "Failed to delete technician."
          ),
          type: "error",
        });
      },
    });
  };

  // Technician application form
  if (showForm) {
    return (
      <ManagementForm
        title="Technician Application"
        fields={fields}
        loading={application.isPending}
        onSubmit={handleSubmit}
        onCancel={() => setShowForm(false)}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
        >
          + New Technician Application
        </button>
      </div>

      {/* Query error */}
      {query.isError && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <p>
            {getErrorMessage(
              query.error,
              "Failed to load technicians."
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
        title="Technicians Management"
        columns={[
          { key: "user.name", label: "Name" },
          { key: "user.email", label: "Email" },
          { key: "user.phone", label: "Phone" },
          { key: "specialization", label: "Specialization" },
          { key: "experienceYears", label: "Experience" },
          { key: "zone.name", label: "Zone" },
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
