
"use client";

import { useMemo, useState } from "react";
import Table, { type Column } from "@/components/ui/table";

interface ManagementTableProps {
  title?: string;
  columns: Column[];
  data: any[];
  loading?: boolean;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onApprove?: (id: string) => void;
  pageSize?: number;
}

export default function ManagementTable({
  title,
  columns,
  data = [],
  loading = false,
  onEdit,
  onDelete,
  onApprove,
  pageSize = 10,
}: ManagementTableProps) {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const getNestedValue = (obj: any, path: string) =>
    path.split(".").reduce((value, key) => value?.[key], obj);

  const filteredData = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return data;

    return data.filter((item) =>
      columns.some((column) =>
        String(getNestedValue(item, column.key) ?? "")
          .toLowerCase()
          .includes(term),
      ),
    );
  }, [data, search, columns]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredData.length / pageSize),
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedData = filteredData.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        {title && (
          <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        )}

        <input
          type="search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          placeholder="Search records..."
          className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none focus:border-blue-500 sm:max-w-xs"
        />
      </div>

      {loading ? (
        <div className="rounded-lg border p-10 text-center text-gray-500">
          Loading records...
        </div>
      ) : (
        <Table
          columns={columns}
          data={paginatedData}
          onEdit={onEdit}
          onDelete={onDelete}
          onApprove={onApprove}
          getNestedValue={getNestedValue}
        />
      )}

      {!loading && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing {filteredData.length === 0 ? 0 : (safePage - 1) * pageSize + 1}
            {" - "}
            {Math.min(safePage * pageSize, filteredData.length)}
            {" of "}
            {filteredData.length}
          </p>

          <div className="flex gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              className="rounded-lg border px-3 py-2 text-sm disabled:opacity-40"
            >
              Previous
            </button>

            <span className="px-3 py-2 text-sm">
              {safePage} / {totalPages}
            </span>

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="rounded-lg border px-3 py-2 text-sm disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
