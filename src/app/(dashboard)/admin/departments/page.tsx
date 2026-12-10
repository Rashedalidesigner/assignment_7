
"use client";

import ManagementPage from "@/components/admin/adminManagement";
import { FormField } from "@/components/admin/AdminManagementForm";

import {
  useCreateDepartment,
  useDeleteDepartment,
  useDepartments,
  useUpdateDepartment,
} from "@/hooks/department.hook";

import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/util/showError"; 

import {
  AlertCircle,
  Loader2,
  RefreshCw,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

type DepartmentValues = {
  name: string;
  code: string;
  description: string;
  email: string;
  phone: string;
  departmentHeadId?: string;
};

/* -------------------------------------------------------------------------- */
/*                                    Fields                                  */
/* -------------------------------------------------------------------------- */

const fields: FormField[] = [
  {
    name: "name",
    label: "Department Name",
    required: true,
    placeholder: "e.g. Waste Management Department",
  },
  {
    name: "code",
    label: "Department Code",
    required: true,
    placeholder: "e.g. WMD",
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    required: true,
    placeholder: "Describe department responsibilities...",
  },
  {
    name: "email",
    label: "Department Email",
    required: true,
    placeholder: "Enter department email",
  },
  {
    name: "phone",
    label: "Department Phone",
    required: true,
    placeholder: "Enter department phone",
  },
  {
    name: "departmentHeadId",
    label: "Department Head ID",
    placeholder: "Enter department head user ID",
  },
];

/* -------------------------------------------------------------------------- */
/*                               Departments Page                            */
/* -------------------------------------------------------------------------- */

export default function DepartmentsPage() {
  const query = useDepartments();

  const create = useCreateDepartment();
  const update = useUpdateDepartment();
  const remove = useDeleteDepartment();

  /* ------------------------------- Create --------------------------------- */

  const handleCreate = (
    values: Record<string, unknown>,
    callbacks: { onSuccess: () => void }
  ) => {
    create.mutate(
      values as DepartmentValues,
      {
        onSuccess: () => {
          toast.add({
            title: "Department Created",
            description: "Department created successfully.",
            type: "success",
          });

          callbacks.onSuccess();
          void query.refetch();
        },

        onError: (error: Error) => {
          toast.add({
            title: "Create Failed",
            description: getErrorMessage(
              error,
              "Unable to create department. Please try again."
            ),
            type: "error",
          });
        },
      }
    );
  };

  /* ------------------------------- Update --------------------------------- */

  const handleUpdate = (
    id: string,
    values: Record<string, unknown>,
    callbacks: { onSuccess: () => void }
  ) => {
    update.mutate(
      {
        id,
        payload: values as Parameters<typeof update.mutate>[0]["payload"],
      },
      {
        onSuccess: () => {
          toast.add({
            title: "Department Updated",
            description: "Department updated successfully.",
            type: "success",
          });

          callbacks.onSuccess();
          void query.refetch();
        },

        onError: (error: Error) => {
          toast.add({
            title: "Update Failed",
            description: getErrorMessage(
              error,
              "Unable to update department. Please try again."
            ),
            type: "error",
          });
        },
      }
    );
  };

  /* ------------------------------- Delete --------------------------------- */

  const handleDelete = (id: string) => {
    if (!id) {
      toast.add({
        title: "Delete Failed",
        description: "Department ID is missing.",
        type: "error",
      });
      return;
    }

    remove.mutate(id, {
      onSuccess: () => {
        toast.add({
          title: "Department Deleted",
          description: "Department deleted successfully.",
          type: "success",
        });

        void query.refetch();
      },

      onError: (error: Error) => {
        toast.add({
          title: "Delete Failed",
          description: getErrorMessage(
            error,
            "Unable to delete department. Please try again."
          ),
          type: "error",
        });
      },
    });
  };

  /* -------------------------------- Retry --------------------------------- */

  const handleRetry = () => {
    void query.refetch();
  };

  /* -------------------------------- Render -------------------------------- */

  return (
    <div className="space-y-4">

      {/* API Error */}
      {query.isError && (
        <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950/30 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <AlertCircle
              size={20}
              className="mt-0.5 shrink-0 text-red-600"
            />

            <div>
              <h3 className="text-sm font-semibold text-red-800 dark:text-red-300">
                Failed to Load Departments
              </h3>

              <p className="mt-1 text-sm text-red-700 dark:text-red-400">
                {getErrorMessage(
                  query.error,
                  "Unable to load departments. Please check your internet connection."
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRetry}
            disabled={query.isFetching}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              size={15}
              className={query.isFetching ? "animate-spin" : ""}
            />

            {query.isFetching ? "Retrying..." : "Try Again"}
          </button>
        </div>
      )}

      {/* Initial Loading */}
      {query.isLoading && (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white p-8 text-sm text-gray-500 dark:border-gray-800 dark:bg-gray-950">
          <Loader2 size={20} className="animate-spin text-blue-600" />
          Loading departments...
        </div>
      )}

      {/* Management Page */}
      {!query.isLoading && (
        <ManagementPage
          title="Departments"
          columns={[
            { key: "name", label: "Department Name" },
            { key: "code", label: "Department Code" },
            { key: "description", label: "Description" },
            { key: "departmentHeadId", label: "Department Head" },
          ]}
          fields={fields}
          data={query.data?.data ?? []}
          loading={query.isLoading}
          isPending={create.isPending || update.isPending}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      )}

      {/* Delete Pending */}
      {remove.isPending && (
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Loader2 size={14} className="animate-spin" />
          Deleting department...
        </div>
      )}
    </div>
  );
}
