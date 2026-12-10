
"use client";

import ManagementPage from "@/components/admin/adminManagement";
import { type FormField } from "@/components/admin/AdminManagementForm";

import {
  useCategories,
  useCreateCategory,
  useDeleteCategory,
  useUpdateCategory,
} from "@/hooks/category.hook";

import { useDepartments } from "@/hooks/department.hook";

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
  let items: unknown = response;

  if (isRecord(response)) {
    items = response.data;

    if (isRecord(items)) {
      items = items.data;
    }
  }

  if (!Array.isArray(items)) return [];

  return items.filter(
    (item): item is LookupItem =>
      isRecord(item) &&
      typeof item.id === "string" &&
      typeof item.name === "string"
  );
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

export default function CategoriesPage() {
  const query = useCategories();
  const departmentQuery = useDepartments();

  const create = useCreateCategory();
  const update = useUpdateCategory();
  const remove = useDeleteCategory();

  const departments = getLookupItems(departmentQuery.data);

  const fields: FormField[] = [
    {
      name: "name",
      label: "Category Name",
      type: "text",
      required: true,
    },
    {
      name: "description",
      label: "Description",
      type: "textarea",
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

  const isLoading = query.isLoading || departmentQuery.isLoading;

  return (
    <div className="space-y-4">
      {query.isError && (
        <QueryError
          title="Failed to load categories"
          error={query.error}
          onRetry={query.refetch}
          isFetching={query.isFetching}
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
          <span className="text-sm">Loading categories...</span>
        </div>
      )}

      <ManagementPage
        title="Categories"
        columns={[
          {
            key: "name",
            label: "Name",
          },
          {
            key: "description",
            label: "Description",
          },
          {
            key: "departmentId",
            label: "Department ID",
          },
        ]}
        fields={fields}
        data={query.data?.data ?? []}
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
                  title: "Category created",
                  description: "Category has been created successfully.",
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
          update.mutate(
            {
              id,
              payload: values as Parameters<typeof update.mutate>[0]["payload"],
            },
            {
              onSuccess: () => {
                toast.add({
                  title: "Category updated",
                  description: "Category has been updated successfully.",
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
                title: "Category deleted",
                description: "Category has been deleted successfully.",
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
