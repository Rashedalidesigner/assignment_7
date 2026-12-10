
"use client";

import ManagementPage from "@/components/admin/adminManagement";
import { FormField } from "@/components/admin/AdminManagementForm";

import {
  useCreateLocation,
  useDeleteLocation,
  useLocations,
  useUpdateLocation,
} from "@/hooks/location.hook";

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

type LocationValues = {
  name: string;
  zoonnumber: number;
  latitude?: number;
  longitude?: number;
};

/* -------------------------------------------------------------------------- */
/*                                    Fields                                  */
/* -------------------------------------------------------------------------- */

const fields: FormField[] = [
  {
    name: "name",
    label: "Zone Name",
    type: "text",
    placeholder: "e.g. Dhanmondi Zone",
    required: true,
  },
  {
    name: "zoonnumber",
    label: "Zone Number",
    type: "number",
    placeholder: "e.g. 101",
    required: true,
  },
  {
    name: "latitude",
    label: "Latitude",
    type: "number",
    placeholder: "e.g. 23.7465",
  },
  {
    name: "longitude",
    label: "Longitude",
    type: "number",
    placeholder: "e.g. 90.3760",
  },
];

/* -------------------------------------------------------------------------- */
/*                                  Page                                      */
/* -------------------------------------------------------------------------- */

export default function LocationsPage() {
  const query = useLocations();

  const create = useCreateLocation();
  const update = useUpdateLocation();
  const remove = useDeleteLocation();

  /* ------------------------------- Handlers ------------------------------- */

  const handleCreate = (
    values: Record<string, unknown>,
    callbacks: { onSuccess: () => void }
  ) => {
    create.mutate(
      values as unknown as Parameters<typeof create.mutate>[0],
      {
      onSuccess: () => {
        toast.add({
          title: "Zone Created",
          description: "The new zone has been created successfully.",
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
            "Unable to create zone. Please try again."
          ),
          type: "error",
        });
      },
      }
    );
  };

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
            title: "Zone Updated",
            description: "The zone has been updated successfully.",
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
              "Unable to update zone. Please try again."
            ),
            type: "error",
          });
        },
      }
    );
  };

  const handleDelete = (id: string) => {
    remove.mutate(id, {
      onSuccess: () => {
        toast.add({
          title: "Zone Deleted",
          description: "The zone has been deleted successfully.",
          type: "success",
        });

        void query.refetch();
      },

      onError: (error: Error) => {
        toast.add({
          title: "Delete Failed",
          description: getErrorMessage(
            error,
            "Unable to delete zone. Please try again."
          ),
          type: "error",
        });
      },
    });
  };

  /* ------------------------------- Retry ---------------------------------- */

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
                Failed to Load Zones
              </h3>

              <p className="mt-1 text-sm text-red-700 dark:text-red-400">
                {getErrorMessage(
                  query.error,
                  "Unable to load zones. Please check your connection."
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
          Loading zones...
        </div>
      )}

      {/* Management Page */}
      {!query.isLoading && (
        <ManagementPage
          title="Zones"
          columns={[
            { key: "zoonnumber", label: "Zone No." },
            { key: "name", label: "Zone Name" },
            { key: "latitude", label: "Latitude" },
            { key: "longitude", label: "Longitude" },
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

      {/* Delete Loading */}
      {remove.isPending && (
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Loader2 size={14} className="animate-spin" />
          Deleting zone...
        </div>
      )}
    </div>
  );
}
