import { Check, Trash2 } from "lucide-react";
import React, { Suspense } from "react";

type TableProps = {
  columns: { key: string; label: React.ReactNode }[];
  onEdit?: (id: any) => void;
  onDelete?: (id: any) => void;
  onApprove?: (id: any) => void;
  loading: boolean;
  paginatedData: Record<string, any>[];
  getNestedValue: (item: Record<string, any>, key: string) => any;
};

export const Table = ({
  columns,
  onEdit,
  onDelete,
  onApprove,
  loading,
  paginatedData,
  getNestedValue,
}: TableProps) => {
  return (
    <Suspense>
      <div>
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
      </div>
    </Suspense>
  );
};
