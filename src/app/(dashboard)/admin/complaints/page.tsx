
"use client";

import ManagementPage from "@/components/admin/adminManagement";
import { type FormField } from "@/components/admin/AdminManagementForm";

import { useCategories } from "@/hooks/category.hook";
import {
  useComplaints,
  useCreateComplaint,
  useDeleteComplaint,
  useUpdateComplaint,
} from "@/hooks/complaint.hook";

import { useDepartments } from "@/hooks/department.hook";
import { useLocations } from "@/hooks/location.hook";

import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/util/showError"; 


import { AlertCircle, Loader2, RefreshCw } from "lucide-react";

type LookupItem = {
  id: string;
  name: string;
};

type DataRecord = Record<string, unknown>;

function isRecord(value: unknown): value is DataRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getLookupItems(response: unknown): LookupItem[] {
  if (!isRecord(response)) {
    return Array.isArray(response)
      ? response.filter(isRecord).filter(
          (item): item is DataRecord =>
            typeof item.id === "string" && typeof item.name === "string"
        ) as LookupItem[]
      : [];
  }

  const data = response.data;

  if (Array.isArray(data)) {
    return data.filter(isRecord).filter(
      (item) =>
        typeof item.id === "string" && typeof item.name === "string"
    ) as LookupItem[];
  }

  if (isRecord(data)) {
    const nestedData = data.data;

    if (Array.isArray(nestedData)) {
      return nestedData.filter(isRecord).filter(
        (item) =>
          typeof item.id === "string" && typeof item.name === "string"
      ) as LookupItem[];
    }
  }

  return [];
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

export default function ComplaintsPage() {
  const query = useComplaints();
  const categoryQuery = useCategories();
  const locationQuery = useLocations();
  const departmentQuery = useDepartments();

  const create = useCreateComplaint();
  const update = useUpdateComplaint();
  const remove = useDeleteComplaint();

  const categories = getLookupItems(categoryQuery.data);
  const locations = getLookupItems(locationQuery.data);
  const departments = getLookupItems(departmentQuery.data);

  const complaints = query.data?.data ?? [];

  const fields: FormField[] = [
    {
      name: "title",
      label: "Title",
      type: "text",
      required: true,
    },
    {
      name: "citizenId",
      label: "Citizen ID",
      type: "text",
      required: true,
    },
    {
      name: "description",
      label: "Description",
      type: "textarea",
      required: true,
    },
    {
      name: "categoryId",
      label: "Category",
      type: "select",
      required: true,
      options: categories.map((item) => ({
        label: item.name,
        value: item.id,
      })),
    },
    {
      name: "locationId",
      label: "Location",
      type: "select",
      required: true,
      options: locations.map((item) => ({
        label: item.name,
        value: item.id,
      })),
    },
    {
      name: "departmentId",
      label: "Department",
      type: "select",
      required: true,
      options: departments.map((item) => ({
        label: item.name,
        value: item.id,
      })),
    },
  ];

  const isLoading =
    query.isLoading ||
    categoryQuery.isLoading ||
    locationQuery.isLoading ||
    departmentQuery.isLoading;

  return (
    <div className="space-y-4">
      {query.isError && (
        <QueryError
          title="Failed to load complaints"
          error={query.error}
          onRetry={query.refetch}
          isFetching={query.isFetching}
        />
      )}

      {categoryQuery.isError && (
        <QueryError
          title="Failed to load categories"
          error={categoryQuery.error}
          onRetry={categoryQuery.refetch}
          isFetching={categoryQuery.isFetching}
        />
      )}

      {locationQuery.isError && (
        <QueryError
          title="Failed to load locations"
          error={locationQuery.error}
          onRetry={locationQuery.refetch}
          isFetching={locationQuery.isFetching}
        />
      )}

      {departmentQuery.isError && (
        <QueryError
          title="Failed to load departments"
          error={departmentQuery.error}
          onRetry={departmentQuery.refetch}
          isFetching={departmentQuery.isFetching}
        />
      )}

      {isLoading && (
        <div className="flex items-center justify-center gap-2 py-8 text-gray-500">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span className="text-sm">Loading complaints data...</span>
        </div>
      )}

      <ManagementPage
        title="Complaints"
        columns={[
          {
            key: "title",
            label: "Complaint",
          },
          {
            key: "description",
            label: "Description",
            render: (item) => (
              <p className="max-w-55 truncate text-gray-600">
                {item.description || "N/A"}
              </p>
            ),
          },
          {
            key: "imageId",
            label: "Image",
            render: (item) =>
              item.imageId ? (
                <a
                  href={item.imageId}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={item.imageId}
                    alt={item.title || "Complaint"}
                    className="h-14 w-20 rounded-lg border object-cover"
                  />
                </a>
              ) : (
                <span className="text-gray-400">No image</span>
              ),
          },
          {
            key: "citizen.name",
            label: "Citizen",
            render: (item) => (
              <div>
                <p className="font-semibold text-gray-800">
                  {item.citizen?.name || "Unknown"}
                </p>
                <p className="text-xs text-gray-500">
                  {item.citizen?.email || ""}
                </p>
              </div>
            ),
          },
          {
            key: "priority",
            label: "Priority",
            render: (item) => {
              const styles: Record<string, string> = {
                LOW: "bg-green-50 text-green-700",
                NORMAL: "bg-blue-50 text-blue-700",
                HIGH: "bg-orange-50 text-orange-700",
                URGENT: "bg-red-50 text-red-700",
              };

              return (
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    styles[item.priority] ?? "bg-gray-100 text-gray-600"
                  }`}
                >
                  {item.priority || "N/A"}
                </span>
              );
            },
          },
        ]}
        fields={fields}
        data={complaints}
        loading={isLoading}
        isPending={
          create.isPending || update.isPending || remove.isPending
        }
        onCreate={(values, callbacks) => {
          create.mutate(
            values as Parameters<typeof create.mutate>[0],
            {
              onSuccess: () => {
                toast.add({
                  title: "Complaint created",
                  description: "The complaint has been created successfully.",
                  type: "success",
                });

                callbacks.onSuccess();
                void query.refetch();
              },
              onError: (error: unknown) => {
                toast.add({
                  title: "Create failed",
                  description: getErrorMessage(error),
                  type: "error",
                });
              },
            }
          );
        }}
        onUpdate={(id, values, callbacks) => {
          const { status, priority, title, description } = values;

          update.mutate(
            {
              id,
              payload: {
                status,
                priority,
                title,
                description,
              },
            } as Parameters<typeof update.mutate>[0],
            {
              onSuccess: () => {
                toast.add({
                  title: "Complaint updated",
                  description: "The complaint has been updated successfully.",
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
                title: "Complaint deleted",
                description: "The complaint has been deleted successfully.",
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
