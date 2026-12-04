"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, ChevronLeft, ChevronRight, Check, Trash2 } from "lucide-react";

interface Column {
  key: string;
  label: string;
}

interface ManagementTableProps {
  title: string;
  columns: Column[];
  data: any[];
  loading?: boolean;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onApprove?: (id: string) => void;
  pageSize?: number;
}

/**
 * Access nested object values.
 * Example: getNestedValue(item, "user.name")
 */
const getNestedValue = (obj: any, path: string): any => {
  return path.split(".").reduce((value, key) => {
    return value?.[key];
  }, obj);
};

export default function ManagementTable({
  title,
  columns,
  data,
  loading = false,
  onEdit,
  onDelete,
  onApprove,
  pageSize = 10,
}: ManagementTableProps) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  // Search data, including nested properties
  const filteredData = useMemo(() => {
    const rows = Array.isArray(data) ? data : [];

    return rows.filter((item) =>
      columns.some((column) => {
        const value = getNestedValue(item, column.key);

        return String(value ?? "")
          .toLowerCase()
          .includes(search.toLowerCase());
      }),
    );
  }, [data, columns, search]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));

  const paginatedData = useMemo(() => {
    const startIndex = (page - 1) * pageSize;

    return filteredData.slice(startIndex, startIndex + pageSize);
  }, [filteredData, page, pageSize]);

  // Reset page when search changes
  useEffect(() => {
    setPage(1);
  }, [search]);

  // Keep page valid when data changes
  useEffect(() => {
    setPage((currentPage) => Math.min(currentPage, totalPages));
  }, [totalPages]);

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-gray-700 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            {title}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Total: {filteredData.length} records
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search records..."
            className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-3 text-sm text-gray-900 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-600 dark:bg-gray-800 dark:text-gray-300">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="whitespace-nowrap px-5 py-4 font-semibold"
                >
                  {column.label}
                </th>
              ))}

              {(onEdit || onDelete || onApprove) && (
                <th className="px-5 py-4 text-right">Actions</th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {loading ? (
              <tr>
                <td
                  colSpan={
                    columns.length + (onEdit || onDelete || onApprove ? 1 : 0)
                  }
                  className="px-5 py-10 text-center text-gray-500"
                >
                  Loading records...
                </td>
              </tr>
            ) : paginatedData.length === 0 ? (
              <tr>
                <td
                  colSpan={
                    columns.length + (onEdit || onDelete || onApprove ? 1 : 0)
                  }
                  className="px-5 py-10 text-center text-gray-500"
                >
                  No records found.
                </td>
              </tr>
            ) : (
              paginatedData.map((item, index) => (
                <tr
                  key={item.id ?? index}
                  className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/60"
                >
                  {columns.map((column) => {
                    const value = getNestedValue(item, column.key);

                    return (
                      <td
                        key={column.key}
                        className="whitespace-nowrap px-5 py-4 text-gray-700 dark:text-gray-300"
                      >
                        {value === null || value === undefined || value === ""
                          ? "—"
                          : typeof value === "object"
                            ? JSON.stringify(value)
                            : String(value)}
                      </td>
                    );
                  })}

                  {(onEdit || onDelete || onApprove) && (
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {onApprove &&
                          (item.user?.Status === "APPROVED" &&
                          item.user?.isActive === true ? (
                            <button
                              type="button"
                              disabled
                              className="flex items-center gap-2 rounded-md bg-green-100 px-3 py-2 text-sm font-medium text-green-700 cursor-not-allowed"
                            >
                              <Check size={16} />
                              Active
                            </button>
                          ) : item.user?.Status === "PENDING" ||
                            item.user?.Status === "PANDING" ? (
                            <button
                              type="button"
                              onClick={() => onApprove(item.id)}
                              className="flex items-center gap-2 rounded-md bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-200"
                            >
                              <Check size={16} />
                              Approve
                            </button>
                          ) : (
                            <span className="rounded-md bg-gray-100 px-3 py-2 text-sm text-gray-600">
                              {item.user?.Status ?? "Unknown"}
                            </span>
                          ))}

                        {onEdit && (
                          <button
                            type="button"
                            onClick={() => onEdit(item.id)}
                            className="rounded-md bg-blue-50 px-3 py-2 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20"
                          >
                            Edit
                          </button>
                        )}

                        {onDelete && (
                          <button
                            type="button"
                            onClick={() => onDelete(item.id)}
                            title="Delete"
                            className="rounded-md bg-red-50 p-2 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40"
                          >
                            <Trash2 size={17} />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {!loading && filteredData.length > 0 && (
        <div className="flex flex-col gap-3 border-t border-gray-200 px-5 py-4 dark:border-gray-700 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-500">
            Showing {(page - 1) * pageSize + 1}–
            {Math.min(page * pageSize, filteredData.length)} of{" "}
            {filteredData.length}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              className="rounded-lg border border-gray-300 p-2 text-gray-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:text-gray-300"
            >
              <ChevronLeft size={18} />
            </button>

            <span className="px-3 text-sm text-gray-600 dark:text-gray-300">
              Page {page} of {totalPages}
            </span>

            <button
              type="button"
              disabled={page === totalPages}
              onClick={() =>
                setPage((current) => Math.min(totalPages, current + 1))
              }
              className="rounded-lg border border-gray-300 p-2 text-gray-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:text-gray-300"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
