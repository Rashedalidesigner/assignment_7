
"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  X,
  Loader2,
} from "lucide-react";

import ManagementForm, {
  type FormField,
} from "@/components/admin/AdminManagementForm";

import Table, {
  type Column,
} from "@/components/ui/table";

export interface MutationCallbacks {
  onSuccess: () => void;
}

export interface ManagementPageProps<
  T extends Record<string, any>
> {
  title: string;
  columns: Column[];
  fields: FormField[];
  data: any[];
  loading?: boolean;
  isPending?: boolean;

  onCreate: (
    values: T,
    callbacks: MutationCallbacks
  ) => void;

  onUpdate: (
    id: string,
    values: T,
    callbacks: MutationCallbacks
  ) => void;

  onDelete: (id: string) => void;
}

const EMPTY_VALUES: Record<string, any> = {};

export default function ManagementPage<
  T extends Record<string, any>
>({
  title,
  columns,
  fields,
  data = [],
  loading = false,
  isPending = false,
  onCreate,
  onUpdate,
  onDelete,
}: ManagementPageProps<T>) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Get row ID
  const getItemId = (item: any): string => {
    return String(item?.id ?? item?._id ?? "");
  };

  // Search and filter
  const filteredData = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) return data;

    return data.filter((item) => {
      const searchableValues = [
        item.title,
        item.name,
        item.email,
        item.description,
        item.status,
        item.priority,
        item.code,
      ];

      return searchableValues.some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(searchValue)
      );
    });
  }, [data, search]);

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredData.length / pageSize)
  );

  const currentPage = Math.min(page, totalPages);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;

    return filteredData.slice(
      startIndex,
      startIndex + pageSize
    );
  }, [filteredData, currentPage, pageSize]);

  // Open create form
  const openCreateForm = () => {
    setSelected(null);
    setIsFormOpen(true);
  };

  // Open edit form
  const openEditForm = (id: string) => {
    const item = data.find(
      (row) => getItemId(row) === String(id)
    );

    if (!item) return;

    setSelected(item);
    setIsFormOpen(true);
  };

  // Close form
  const closeForm = () => {
    if (isPending) return;

    setIsFormOpen(false);
    setSelected(null);
  };

  // After successful mutation
  const handleSuccess = () => {
    setIsFormOpen(false);
    setSelected(null);
  };

  // Submit form
  const handleSubmit = (
    values: Record<string, any>
  ) => {
    const payload = values as T;

    if (selected) {
      const id = getItemId(selected);

      if (!id) return;

      onUpdate(id, payload, {
        onSuccess: handleSuccess,
      });
    } else {
      onCreate(payload, {
        onSuccess: handleSuccess,
      });
    }
  };

  // Delete item
  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete this ${title.toLowerCase()}?`
    );

    if (confirmed) {
      onDelete(id);
    }
  };

  // Stable initial values
  const formInitialValues = useMemo(
    () => selected ?? EMPTY_VALUES,
    [selected]
  );

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Manage {title}
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage, search, create and update{" "}
            {title.toLowerCase()}.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="flex items-center justify-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
        >
          <Plus size={18} />
          Add {title}
        </button>
      </div>

      {/* Search and page size */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border bg-white p-4 sm:flex-row sm:items-center">

        <div className="relative w-full sm:max-w-sm">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder={`Search ${title.toLowerCase()}...`}
            className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-10 text-sm outline-none focus:border-black"
          />

          {search && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setPage(1);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>Rows per page</span>

          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none"
          >
            {[5, 10, 20, 50].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border bg-white">
        {loading ? (
          <div className="flex min-h-60 items-center justify-center gap-2 text-gray-500">
            <Loader2
              size={20}
              className="animate-spin"
            />
            Loading {title.toLowerCase()}...
          </div>
        ) : (
          <>
            <Table
              columns={columns}
              data={paginatedData}
              onEdit={openEditForm}
              onDelete={handleDelete}
            />

            {filteredData.length === 0 && (
              <div className="py-12 text-center text-sm text-gray-500">
                No {title.toLowerCase()} found.
              </div>
            )}
          </>
        )}
      </div>

      {/* Pagination */}
      {!loading && filteredData.length > 0 && (
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-medium text-gray-900">
              {(currentPage - 1) * pageSize + 1}
            </span>{" "}
            to{" "}
            <span className="font-medium text-gray-900">
              {Math.min(
                currentPage * pageSize,
                filteredData.length
              )}
            </span>{" "}
            of{" "}
            <span className="font-medium text-gray-900">
              {filteredData.length}
            </span>{" "}
            results
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() =>
                setPage((previous) => previous - 1)
              }
              className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="px-2 text-sm text-gray-600">
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() =>
                setPage((previous) => previous + 1)
              }
              className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Management Form */}
      {isFormOpen && (
        <ManagementForm
          title={
            selected
              ? `Update ${title}`
              : `Create ${title}`
          }
          fields={fields}
          initialValues={formInitialValues}
          loading={isPending}
          onSubmit={handleSubmit}
          onCancel={closeForm}
        />
      )}
    </div>
  );
}
