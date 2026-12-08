
"use client";

import type { ReactNode } from "react";
import {
  Pencil,
  Trash2,
  CheckCircle,
} from "lucide-react";

export interface Column {
  key: string;
  label: string;
  render?: (item: any) => ReactNode;
}

interface TableProps {
  columns: Column[];
  data: any[];
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onApprove?: (id: string) => void;
  getNestedValue?: (obj: any, path: string) => any;
}

export default function Table({
  columns,
  data = [],
  onEdit,
  onDelete,
  onApprove,
  getNestedValue,
}: TableProps) {
  const getValue = (item: any, key: string) => {
    if (getNestedValue) {
      return getNestedValue(item, key);
    }

    return key.split(".").reduce(
      (value, part) => value?.[part],
      item
    );
  };

  const getId = (item: any) =>
    String(item?.id ?? item?._id ?? "");

  const hasActions = Boolean(
    onEdit || onDelete || onApprove
  );

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[700px] text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-600">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className="whitespace-nowrap px-5 py-4 font-semibold"
              >
                {column.label}
              </th>
            ))}

            {hasActions && (
              <th className="px-5 py-4 text-right font-semibold">
                Actions
              </th>
            )}
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {data.map((item, index) => {
            const id = getId(item);

            return (
              <tr
                key={id || index}
                className="transition hover:bg-gray-50"
              >
                {columns.map((column) => {
                  const value = getValue(item, column.key);

                  return (
                    <td
                      key={column.key}
                      className="px-5 py-4 text-gray-700"
                    >
                      {column.render
                        ? column.render(item)
                        : value === null || value === undefined
                          ? "-"
                          : String(value)}
                    </td>
                  );
                })}

                {hasActions && (
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      {onApprove && (
                        <button
                          type="button"
                          onClick={() => onApprove(id)}
                          disabled={!id}
                          title="Approve"
                          className="rounded-lg border p-2 text-green-600 transition hover:bg-green-50 disabled:opacity-40"
                        >
                          <CheckCircle size={16} />
                        </button>
                      )}

                      {onEdit && (
                        <button
                          type="button"
                          onClick={() => onEdit(id)}
                          disabled={!id}
                          title="Edit"
                          className="rounded-lg border p-2 text-blue-600 transition hover:bg-blue-50 disabled:opacity-40"
                        >
                          <Pencil size={16} />
                        </button>
                      )}

                      {onDelete && (
                        <button
                          type="button"
                          onClick={() => onDelete(id)}
                          disabled={!id}
                          title="Delete"
                          className="rounded-lg border p-2 text-red-600 transition hover:bg-red-50 disabled:opacity-40"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            );
          })}

          {data.length === 0 && (
            <tr>
              <td
                colSpan={columns.length + (hasActions ? 1 : 0)}
                className="px-5 py-12 text-center text-gray-500"
              >
                No records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
