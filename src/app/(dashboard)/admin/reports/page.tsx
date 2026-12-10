
"use client";

import { useMemo } from "react";

import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  Download,
  RefreshCw,
  Users,
  Building2,
  Clock,
  Loader2,
  BarChart3,
} from "lucide-react";

import { useGetAllUsers } from "@/hooks";
import { Chart } from "@/components/ui/chart";
import { useComplaints } from "@/hooks/complaint.hook";
import { useDepartments } from "@/hooks/department.hook";
import { useAssignments } from "@/hooks/assignment.hook";

import { getErrorMessage } from "@/util/showError"; 

// Types
type DataRecord = Record<string, unknown>;

type Complaint = DataRecord & {
  id?: string;
  title?: string;
  status?: string;
  createdAt?: string;
};

type Department = DataRecord & {
  id?: string;
  name?: string;
};

type StatItem = {
  title: string;
  value: number;
  icon: React.ElementType;
  style: string;
};

// Safe type guards
function isRecord(value: unknown): value is DataRecord {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function getText(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  return "";
}

function getNestedRecord(
  value: unknown,
  key: string
): DataRecord | null {
  if (!isRecord(value)) return null;

  const nested = value[key];

  return isRecord(nested) ? nested : null;
}

function getNestedText(
  value: unknown,
  key: string
): string {
  const nested = getNestedRecord(value, key);
  return getText(nested?.name);
}

// Extract arrays from common API response formats
function getArray(response: unknown): DataRecord[] {
  if (Array.isArray(response)) {
    return response.filter(isRecord);
  }

  if (!isRecord(response)) return [];

  const data = response.data;

  if (Array.isArray(data)) {
    return data.filter(isRecord);
  }

  if (isRecord(data)) {
    const candidates = [
      data.data,
      data.result,
      data.results,
      data.users,
      data.complaints,
      data.departments,
      data.assignments,
    ];

    for (const candidate of candidates) {
      if (Array.isArray(candidate)) {
        return candidate.filter(isRecord);
      }
    }
  }

  const candidates = [
    response.result,
    response.results,
    response.users,
    response.complaints,
    response.departments,
    response.assignments,
  ];

  for (const candidate of candidates) {
    if (Array.isArray(candidate)) {
      return candidate.filter(isRecord);
    }
  }

  return [];
}

function getStatus(status: unknown): string {
  return getText(status)
    .toUpperCase()
    .replaceAll(" ", "_");
}

function formatDate(date: unknown): string {
  const value = getText(date);

  if (!value) return "N/A";

  const parsedDate = new Date(value);

  if (Number.isNaN(parsedDate.getTime())) {
    return "N/A";
  }

  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getComplaintStatus(status: unknown): string {
  const value = getStatus(status);

  if (["RESOLVED", "COMPLETED"].includes(value)) {
    return "Resolved";
  }

  if (
    ["IN_PROGRESS", "ASSIGNED", "UNDER_INVESTIGATION"].includes(
      value
    )
  ) {
    return "In Progress";
  }

  if (["CANCELLED", "REJECTED", "CLOSED"].includes(value)) {
    return "Closed";
  }

  return "Pending";
}

function escapeCSV(value: unknown): string {
  const text = String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}

function getDepartmentId(department: Department): string {
  return getText(department.id);
}

export default function ReportsPage() {
  const {
    data: complaintResponse,
    isLoading: complaintsLoading,
    isError: complaintsError,
    error: complaintsErrorData,
    refetch: refetchComplaints,
    isFetching: complaintsFetching,
  } = useComplaints();

  const {
    data: userResponse,
    isLoading: usersLoading,
    isError: usersError,
    error: usersErrorData,
    refetch: refetchUsers,
    isFetching: usersFetching,
  } = useGetAllUsers();

  const {
    data: departmentResponse,
    isLoading: departmentsLoading,
    isError: departmentsError,
    error: departmentsErrorData,
    refetch: refetchDepartments,
    isFetching: departmentsFetching,
  } = useDepartments();

  const {
    data: assignmentResponse,
    isLoading: assignmentsLoading,
    isError: assignmentsError,
    error: assignmentsErrorData,
    refetch: refetchAssignments,
    isFetching: assignmentsFetching,
  } = useAssignments();

  // API data
  const complaints = getArray(complaintResponse) as Complaint[];
  const users = getArray(userResponse);
  const departments = getArray(
    departmentResponse
  ) as Department[];
  const assignments = getArray(assignmentResponse);

  // Loading and error states
  const isLoading =
    complaintsLoading ||
    usersLoading ||
    departmentsLoading ||
    assignmentsLoading;

  const hasError =
    complaintsError ||
    usersError ||
    departmentsError ||
    assignmentsError;

  const isFetching =
    complaintsFetching ||
    usersFetching ||
    departmentsFetching ||
    assignmentsFetching;

  // Complaint status summary
  const statusSummary = useMemo(() => {
    const summary = {
      pending: 0,
      inProgress: 0,
      resolved: 0,
      closed: 0,
    };

    complaints.forEach((complaint) => {
      const status = getComplaintStatus(complaint.status);

      if (status === "Pending") {
        summary.pending++;
      } else if (status === "In Progress") {
        summary.inProgress++;
      } else if (status === "Resolved") {
        summary.resolved++;
      } else {
        summary.closed++;
      }
    });

    return summary;
  }, [complaints]);

  const totalComplaints = complaints.length;

  const resolutionRate =
    totalComplaints > 0
      ? Math.round(
          (statusSummary.resolved / totalComplaints) * 100
        )
      : 0;

  // Department-wise complaint count
  const departmentReports = useMemo(() => {
    return departments.map((department) => {
      const departmentId = getDepartmentId(department);

      const count = complaints.filter((complaint) => {
        const directDepartmentId = getText(
          complaint.departmentId
        );

        const nestedDepartmentId = getText(
          getNestedRecord(
            complaint.department,
            "department"
          )?.id
        );

        const departmentRelation = getNestedRecord(
          complaint,
          "department"
        );

        return (
          directDepartmentId === departmentId ||
          getText(departmentRelation?.id) === departmentId ||
          nestedDepartmentId === departmentId
        );
      }).length;

      return {
        id: departmentId,
        name: getText(department.name) || "Unnamed Department",
        count,
      };
    });
  }, [departments, complaints]);

  // Complaint status chart
  const statusChartData = useMemo(
    () => ({
      chartType: "bar" as const,
      xKey: "status",
      series: [
        {
          dataKey: "count",
          label: "Complaints",
        },
      ],
      data: [
        { status: "Pending", count: statusSummary.pending },
        { status: "In Progress", count: statusSummary.inProgress },
        { status: "Resolved", count: statusSummary.resolved },
        { status: "Closed", count: statusSummary.closed },
      ],
    }),
    [statusSummary]
  );

  // Department chart
  const departmentChartData = useMemo(
    () => ({
      chartType: "bar" as const,
      xKey: "department",
      series: [
        {
          dataKey: "complaints",
          label: "Complaints",
        },
      ],
      data: departmentReports.map((department) => ({
        department: department.name,
        complaints: department.count,
      })),
    }),
    [departmentReports]
  );

  // Latest complaints
  const recentComplaints = useMemo(() => {
    return [...complaints]
      .sort((a, b) => {
        const dateA = new Date(
          getText(a.createdAt) || 0
        ).getTime();

        const dateB = new Date(
          getText(b.createdAt) || 0
        ).getTime();

        return dateB - dateA;
      })
      .slice(0, 8);
  }, [complaints]);

  // Refresh all queries
  const handleRefresh = () => {
    refetchComplaints();
    refetchUsers();
    refetchDepartments();
    refetchAssignments();
  };

  // Export CSV
  const handleExport = () => {
    try {
      const headers = [
        "Complaint ID",
        "Title",
        "Category",
        "Department",
        "Location",
        "Status",
        "Created At",
      ];

      const rows = complaints.map((complaint) => [
        complaint.id,
        complaint.title,
        getNestedText(complaint.category, "category") ||
          getText(complaint.categoryName),
        getNestedText(complaint.department, "department") ||
          getText(complaint.departmentName),
        getNestedText(complaint.location, "location") ||
          getText(complaint.locationName),
        complaint.status,
        formatDate(complaint.createdAt),
      ]);

      const csvContent = [
        headers.map(escapeCSV).join(","),
        ...rows.map((row) => row.map(escapeCSV).join(",")),
      ].join("\n");

      const blob = new Blob(["\uFEFF" + csvContent], {
        type: "text/csv;charset=utf-8;",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `citycare-complaint-report-${new Date()
        .toISOString()
        .slice(0, 10)}.csv`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);
    } catch (error: unknown) {
      console.error("CSV export error:", error);

      alert(
        getErrorMessage(error, "Failed to export complaint report.")
      );
    }
  };

  // Loading UI
  if (isLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-600" />
      </div>
    );
  }

  // Error UI
  if (hasError) {
    const errorMessages = [
      complaintsError && {
        label: "Complaints",
        message: getErrorMessage(
          complaintsErrorData,
          "Failed to load complaints."
        ),
      },
      usersError && {
        label: "Users",
        message: getErrorMessage(
          usersErrorData,
          "Failed to load users."
        ),
      },
      departmentsError && {
        label: "Departments",
        message: getErrorMessage(
          departmentsErrorData,
          "Failed to load departments."
        ),
      },
      assignmentsError && {
        label: "Assignments",
        message: getErrorMessage(
          assignmentsErrorData,
          "Failed to load assignments."
        ),
      },
    ].filter(
      (
        item
      ): item is {
        label: string;
        message: string;
      } => Boolean(item)
    );

    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6">
        <div className="text-center">
          <AlertCircle className="mx-auto h-8 w-8 text-red-500" />

          <h2 className="mt-2 font-semibold text-red-700">
            Failed to load report data
          </h2>

          <p className="mt-1 text-sm text-red-600">
            Some report information could not be loaded.
          </p>
        </div>

        <div className="mx-auto mt-4 max-w-xl space-y-2">
          {errorMessages.map((item) => (
            <div
              key={item.label}
              className="rounded-md border border-red-200 bg-white p-3 text-sm"
            >
              <p className="font-semibold text-gray-800">
                {item.label}
              </p>
              <p className="mt-1 text-red-600">
                {item.message}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={isFetching}
            className="flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm text-white disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${
                isFetching ? "animate-spin" : ""
              }`}
            />
            {isFetching ? "Retrying..." : "Try Again"}
          </button>
        </div>
      </div>
    );
  }

  // Summary stats
  const stats: StatItem[] = [
    {
      title: "Total Complaints",
      value: totalComplaints,
      icon: ClipboardList,
      style: "bg-blue-50 text-blue-600",
    },
    {
      title: "Resolved Complaints",
      value: statusSummary.resolved,
      icon: CheckCircle2,
      style: "bg-green-50 text-green-600",
    },
    {
      title: "Pending Complaints",
      value: statusSummary.pending,
      icon: Clock,
      style: "bg-yellow-50 text-yellow-600",
    },
    {
      title: "Total Citizens",
      value: users.length,
      icon: Users,
      style: "bg-purple-50 text-purple-600",
    },
    {
      title: "Departments",
      value: departments.length,
      icon: Building2,
      style: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Assignments",
      value: assignments.length,
      icon: BarChart3,
      style: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-gray-900">
            Reports & Analytics
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor complaints and platform performance.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={isFetching}
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${
                isFetching ? "animate-spin" : ""
              }`}
            />
            Refresh
          </button>

          <button
            type="button"
            onClick={handleExport}
            className="flex items-center gap-2 rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-lg border border-gray-200 bg-white p-3.5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {stat.title}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-gray-900">
                    {stat.value.toLocaleString()}
                  </h2>
                </div>

                <div className={`rounded-lg p-2 ${stat.style}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Resolution Rate */}
      <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-gray-900">
              Complaint Resolution Rate
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Percentage of complaints successfully resolved.
            </p>
          </div>

          <span className="text-2xl font-bold text-green-600">
            {resolutionRate}%
          </span>
        </div>

        <div className="mt-4 h-3 overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-green-500 transition-all"
            style={{ width: `${resolutionRate}%` }}
          />
        </div>

        <div className="mt-2 flex justify-between text-xs text-gray-500">
          <span>{statusSummary.resolved} Resolved</span>
          <span>{totalComplaints} Total</span>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-4 font-semibold text-gray-900">
            Complaint Status Overview
          </h2>

          <Chart content={statusChartData} />
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-4 font-semibold text-gray-900">
            Department-wise Complaints
          </h2>

          {departmentReports.length > 0 ? (
            <Chart content={departmentChartData} />
          ) : (
            <div className="flex h-48 items-center justify-center text-sm text-gray-500">
              No department data available.
            </div>
          )}
        </div>
      </div>

      {/* Status Breakdown */}
      <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
        <h2 className="mb-4 font-semibold text-gray-900">
          Complaint Breakdown
        </h2>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            {
              label: "Pending",
              value: statusSummary.pending,
              color: "text-yellow-600",
              bg: "bg-yellow-50",
            },
            {
              label: "In Progress",
              value: statusSummary.inProgress,
              color: "text-blue-600",
              bg: "bg-blue-50",
            },
            {
              label: "Resolved",
              value: statusSummary.resolved,
              color: "text-green-600",
              bg: "bg-green-50",
            },
            {
              label: "Closed",
              value: statusSummary.closed,
              color: "text-gray-600",
              bg: "bg-gray-100",
            },
          ].map((item) => (
            <div
              key={item.label}
              className={`rounded-lg p-3 ${item.bg}`}
            >
              <p className={`text-sm ${item.color}`}>
                {item.label}
              </p>

              <h3 className={`mt-1 text-xl font-bold ${item.color}`}>
                {item.value}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* Department Performance */}
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-4 py-3">
          <h2 className="font-semibold text-gray-900">
            Department Performance
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-4 py-3 font-medium">Department</th>
                <th className="px-4 py-3 font-medium">Complaints</th>
                <th className="px-4 py-3 font-medium">Share</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {departmentReports.length > 0 ? (
                departmentReports.map((department) => {
                  const percentage =
                    totalComplaints > 0
                      ? Math.round(
                          (department.count / totalComplaints) * 100
                        )
                      : 0;

                  return (
                    <tr key={department.id || department.name}>
                      <td className="px-4 py-3 font-medium text-gray-800">
                        {department.name}
                      </td>

                      <td className="px-4 py-3 text-gray-600">
                        {department.count}
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-24 overflow-hidden rounded-full bg-gray-100">
                            <div
                              className="h-full rounded-full bg-blue-500"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>

                          <span className="text-xs text-gray-500">
                            {percentage}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={3}
                    className="px-4 py-8 text-center text-gray-500"
                  >
                    No department records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Complaints */}
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-4 py-3">
          <h2 className="font-semibold text-gray-900">
            Recent Complaints
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Latest 8 complaint records.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-4 py-3 font-medium">Complaint</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {recentComplaints.length > 0 ? (
                recentComplaints.map((complaint, index) => {
                  const status = getComplaintStatus(
                    complaint.status
                  );

                  const statusStyle =
                    status === "Resolved"
                      ? "bg-green-50 text-green-700"
                      : status === "In Progress"
                        ? "bg-blue-50 text-blue-700"
                        : status === "Closed"
                          ? "bg-gray-100 text-gray-700"
                          : "bg-yellow-50 text-yellow-700";

                  return (
                    <tr
                      key={
                        getText(complaint.id) ||
                        `${getText(complaint.title)}-${index}`
                      }
                    >
                      <td className="max-w-55 px-4 py-3">
                        <p className="truncate font-medium text-gray-800">
                          {getText(complaint.title) ||
                            "Untitled Complaint"}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {getText(complaint.id) || "N/A"}
                        </p>
                      </td>

                      <td className="px-4 py-3 text-gray-600">
                        {getNestedText(
                          complaint.category,
                          "category"
                        ) ||
                          getText(complaint.categoryName) ||
                          "N/A"}
                      </td>

                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle}`}
                        >
                          {status}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3 text-gray-500">
                        {formatDate(complaint.createdAt)}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-8 text-center text-gray-500"
                  >
                    No complaints found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
