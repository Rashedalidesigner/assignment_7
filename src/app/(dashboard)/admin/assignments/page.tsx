
"use client";

import ManagementPage from "@/components/admin/adminManagement";
import { type FormField } from "@/components/admin/AdminManagementForm";

import {
  useAssignments,
  useCreateAssignment,
  useDeleteAssignment,
  useUpdateAssignment,
} from "@/hooks/assignment.hook";

import { useComplaints } from "@/hooks/complaint.hook";
import { useTechnicians } from "@/hooks/technician.hook";

import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/util/showError"; 

import {
  AlertCircle,
  Loader2,
  RefreshCw,
} from "lucide-react";

type LookupItem = {
  id: string;
  name?: string;
  title?: string;
};

type DataRecord = Record<string, unknown>;

function isRecord(value: unknown): value is DataRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getArray(response: unknown): DataRecord[] {
  let result: unknown = response;

  if (isRecord(result)) {
    result = result.data;

    if (isRecord(result)) {
      result = result.data;
    }
  }

  if (!Array.isArray(result)) return [];

  return result.filter(isRecord);
}

function getTechnicians(response: unknown): LookupItem[] {
  return getArray(response).filter(
    (item) =>
      typeof item.id === "string" &&
      (typeof item.name === "string" ||
        (isRecord(item.user) && typeof item.user.name === "string"))
  ).map((item) => ({
    id: item.id as string,
    name: typeof item.name === "string"
      ? item.name
      : isRecord(item.user) && typeof item.user.name === "string"
        ? item.user.name
        : "Unknown Technician",
  }));
}

function getComplaints(response: unknown): LookupItem[] {
  return getArray(response).filter(
    (item) =>
      typeof item.id === "string" && typeof item.title === "string"
  ).map((item) => ({
    id: item.id as string,
    title: item.title as string,
  }));
}

function QueryError({
  title,
  error,
  onRetry,
  isFetching,
}: {
  title: string;
  error: unknown;
  onRetry: () => Promise<unknown>;
  isFetching: boolean;
}) {
  return (
    <div className="mb-4 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />

        <div>
          <p className="font-semibold text-red-700">{title}</p>
          <p className="mt-1 text-sm text-red-600">
            {getErrorMessage(error)}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => void onRetry()}
        disabled={isFetching}
        className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <RefreshCw
          className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
        />
        Retry
      </button>
    </div>
  );
}

export default function AssignmentsPage() {
  const query = useAssignments();
  const technicianQuery = useTechnicians();
  const complaintQuery = useComplaints();

  const create = useCreateAssignment();
  const update = useUpdateAssignment();
  const remove = useDeleteAssignment();

  const technicians = getTechnicians(technicianQuery.data);
  const complaints = getComplaints(complaintQuery.data);

  const fields: FormField[] = [
    {
      name: "technicianId",
      label: "Technician",
      type: "select",
      required: true,
      options: technicians.map((item) => ({
        label: item.name ?? "Unknown Technician",
        value: item.id,
      })),
    },
    {
      name: "compaintId",
      label: "Complaint",
      type: "select",
      required: true,
      options: complaints.map((item) => ({
        label: item.title ?? "Untitled Complaint",
        value: item.id,
      })),
    },
    {
      name: "workStatus",
      label: "Work Status",
      type: "select",
      options: [
        { label: "Pending", value: "PENDING" },
        { label: "In Progress", value: "IN_PROGRESS" },
        { label: "Completed", value: "COMPLETED" },
      ],
    },
  ];

  const isLoading =
    query.isLoading ||
    technicianQuery.isLoading ||
    complaintQuery.isLoading;

  return (
    <div className="space-y-4">
      {query.isError && (
        <QueryError
          title="Failed to load assignments"
          error={query.error}
          onRetry={query.refetch}
          isFetching={query.isFetching}
        />
      )}

      {technicianQuery.isError && (
        <QueryError
          title="Failed to load technicians"
          error={technicianQuery.error}
          onRetry={technicianQuery.refetch}
          isFetching={technicianQuery.isFetching}
        />
      )}

      {complaintQuery.isError && (
        <QueryError
          title="Failed to load complaints"
          error={complaintQuery.error}
          onRetry={complaintQuery.refetch}
          isFetching={complaintQuery.isFetching}
        />
      )}

      {isLoading && (
        <div className="flex items-center justify-center gap-2 py-8 text-gray-500">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span className="text-sm">Loading assignments...</span>
        </div>
      )}

      <ManagementPage
        title="Assignments"
        columns={[
          {
            key: "technicianId",
            label: "Technician ID",
          },
          {
            key: "compaintId",
            label: "Complaint ID",
          },
          {
            key: "workStatus",
            label: "Work Status",
          },
        ]}
        fields={fields}
        data={query.data?.data ?? []}
        loading={isLoading}
        isPending={
          create.isPending ||
          update.isPending ||
          remove.isPending
        }
        onCreate={(values, callbacks) => {
          create.mutate(
            {
              technicianId: values.technicianId,
              compaintId: values.compaintId,
              workStatus: values.workStatus,
            } as Parameters<typeof create.mutate>[0],
            {
              onSuccess: () => {
                toast.add({
                  title: "Assignment created",
                  description: "Technician has been assigned successfully.",
                  type: "success",
                });

                callbacks.onSuccess();
                void query.refetch();
              },
              onError: (error: unknown) => {
                toast.add({
                  title: "Assignment failed",
                  description: getErrorMessage(error),
                  type: "error",
                });
              },
            }
          );
        }}
        onUpdate={(id, values, callbacks) => {
          update.mutate(
            {
              id,
              payload: {
                technicianId: values.technicianId,
                workStatus: values.workStatus,
              },
            } as Parameters<typeof update.mutate>[0],
            {
              onSuccess: () => {
                toast.add({
                  title: "Assignment updated",
                  description: "Assignment has been updated successfully.",
                  type: "success",
                });

                callbacks.onSuccess();
                void query.refetch();
              },
              onError: (error: unknown) => {
                toast.add({
                  title: "Update failed",
                  description: getErrorMessage(error),
                  type: "error",
                });
              },
            }
          );
        }}
        onDelete={(id) => {
          remove.mutate(id, {
            onSuccess: () => {
              toast.add({
                title: "Assignment deleted",
                description: "Assignment has been deleted successfully.",
                type: "success",
              });

              void query.refetch();
            },
            onError: (error: unknown) => {
              toast.add({
                title: "Delete failed",
                description: getErrorMessage(error),
                type: "error",
              });
            },
          });
        }}
      />
    </div>
  );
}
