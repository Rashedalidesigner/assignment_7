
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ListChecks,
  Clock,
  CheckCircle2,
  Wrench,
  RefreshCw,
  ClipboardList,
} from "lucide-react";

import { useGetMe } from "@/hooks";
import { useAssignments } from "@/hooks/assignment.hook";
import { getErrorMessage } from "@/util/showError"; 

type DataRecord = Record<string, unknown>;

type Assignment = DataRecord & {
  id?: string;
  complaintId?: string;
  workStatus?: string;
  status?: string;
  createdAt?: string | Date;
};

type StatCardProps = {
  label: string;
  value: number;
  icon: React.ComponentType<{ size?: number }>;
  color: string;
};

function isRecord(value: unknown): value is DataRecord {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function getText(value: unknown): string {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  return "";
}

function getNestedRecord(
  value: unknown,
  key: string,
): DataRecord | null {
  if (!isRecord(value)) return null;

  const nested = value[key];

  return isRecord(nested) ? nested : null;
}

function getArray(result: unknown): Assignment[] {
  if (!isRecord(result)) return [];

  const data = result.data;

  if (Array.isArray(data)) {
    return data.filter(isRecord) as Assignment[];
  }

  if (isRecord(data)) {
    if (Array.isArray(data.data)) {
      return data.data.filter(isRecord) as Assignment[];
    }

    if (Array.isArray(data.results)) {
      return data.results.filter(isRecord) as Assignment[];
    }

    if (Array.isArray(data.assignments)) {
      return data.assignments.filter(isRecord) as Assignment[];
    }
  }

  if (Array.isArray(result.results)) {
    return result.results.filter(isRecord) as Assignment[];
  }

  if (Array.isArray(result.assignments)) {
    return result.assignments.filter(isRecord) as Assignment[];
  }

  return [];
}

function getUser(result: unknown): DataRecord | null {
  if (!isRecord(result)) return null;

  const data = result.data;

  if (isRecord(data)) {
    if (isRecord(data.user)) return data.user;
    return data;
  }

  if (isRecord(result.user)) return result.user;

  return result;
}

function getDepartmentId(user: DataRecord | null): string {
  const membership = isRecord(user?.departmentMembership)
    ? user.departmentMembership
    : null;

  const department = getNestedRecord(user?.department, "id");

  return (
    getText(membership?.departmentId) ||
    getText(department?.id)
  );
}

function getAssignmentDepartmentId(item: Assignment): string {
  const department = getNestedRecord(item.department, "id");

  const assignmentDepartment = getNestedRecord(
    item.assignment,
    "department",
  );

  const assignment = isRecord(item.assignment)
    ? item.assignment
    : null;

  return (
    getText(item.departmentId) ||
    getText(department?.id) ||
    getText(assignment?.departmentId) ||
    getText(assignmentDepartment?.id)
  );
}

function getStatus(item: Assignment): string {
  return (
    getText(item.workStatus) ||
    getText(item.status) ||
    "UNKNOWN"
  ).toUpperCase();
}

function getDate(value: unknown): string {
  if (
    typeof value !== "string" &&
    typeof value !== "number" &&
    !(value instanceof Date)
  ) {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getStatusStyle(status: string): string {
  switch (status) {
    case "COMPLETED":
    case "RESOLVED":
      return "bg-green-50 text-green-700";

    case "IN_PROGRESS":
      return "bg-amber-50 text-amber-700";

    case "ASSIGNED":
      return "bg-blue-50 text-blue-700";

    case "PENDING":
    case "UNDER_REVIEW":
      return "bg-yellow-50 text-yellow-700";

    case "CANCELLED":
    case "REJECTED":
      return "bg-red-50 text-red-700";

    default:
      return "bg-gray-100 text-gray-600";
  }
}

function StatCard({
  label,
  value,
  icon: Icon,
  color,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{label}</p>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>

      <h2 className="mt-3 text-3xl font-bold text-gray-900">
        {value}
      </h2>
    </div>
  );
}

export default function StaffAssignmentsPage() {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useAssignments();

  const { data: userData } = useGetMe();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  const user = getUser(userData);
  const assignments = getArray(data);

  const departmentId = getDepartmentId(user);

  const departmentAssignments = useMemo(() => {
    return assignments.filter((item) => {
      const itemDepartmentId =
        getAssignmentDepartmentId(item);

      return (
        !departmentId ||
        itemDepartmentId === departmentId
      );
    });
  }, [assignments, departmentId]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return departmentAssignments.filter((item) => {
      const currentStatus = getStatus(item);

      const matchesStatus =
        status === "ALL" || currentStatus === status;

      const complaint = getNestedRecord(item.complaint, "title");
      const technician = getNestedRecord(item.technician, "name");
      const technicianUser = getNestedRecord(
        item.technician,
        "user",
      );
      const assignedStaff = getNestedRecord(
        item.departmentMember,
        "name",
      );
      const assignedStaffUser = getNestedRecord(
        item.departmentMember,
        "user",
      );

      const searchValues = [
        getText(complaint?.title),
        getText(
          getNestedRecord(item.complaint, "trackingId")?.trackingId,
        ),
        getText(technicianUser?.name),
        getText(technician?.name),
        getText(assignedStaffUser?.name),
        getText(assignedStaff?.name),
        getText(item.complaintId),
        getText(item.id),
      ];

      const matchesSearch =
        !query ||
        searchValues.some((value) =>
          value.toLowerCase().includes(query),
        );

      return matchesStatus && matchesSearch;
    });
  }, [departmentAssignments, search, status]);

  const assigned = departmentAssignments.filter((item) =>
    ["ASSIGNED", "PENDING"].includes(getStatus(item)),
  ).length;

  const inProgress = departmentAssignments.filter(
    (item) => getStatus(item) === "IN_PROGRESS",
  ).length;

  const completed = departmentAssignments.filter((item) =>
    ["COMPLETED", "RESOLVED"].includes(getStatus(item)),
  ).length;

  const stats: StatCardProps[] = [
    {
      label: "Assigned",
      value: assigned,
      icon: ListChecks,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "In Progress",
      value: inProgress,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Completed",
      value: completed,
      icon: CheckCircle2,
      color: "bg-green-50 text-green-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-sm text-gray-500">
          Staff / Operations
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          Assignments
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Monitor department assignments and technician progress.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      {/* Search and Filter */}
      <div className="grid gap-3 rounded-2xl border bg-white p-4 md:grid-cols-[1fr_220px]">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search assignments..."
            className="w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none transition focus:border-black"
          />
        </div>

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-black"
        >
          <option value="ALL">All Assignments</option>
          <option value="PENDING">Pending</option>
          <option value="ASSIGNED">Assigned</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="UNDER_REVIEW">Under Review</option>
          <option value="COMPLETED">Completed</option>
          <option value="RESOLVED">Resolved</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>

      {/* Assignment List */}
      <div className="overflow-hidden rounded-2xl border bg-white">
        <div className="flex items-center justify-between border-b p-5">
          <div>
            <h2 className="font-bold text-gray-900">
              Department Assignment List
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              {filtered.length} assignments found
            </p>
          </div>

          <ClipboardList className="text-gray-400" />
        </div>

        {isLoading ? (
          <div className="p-10 text-center">
            <RefreshCw
              size={22}
              className="mx-auto mb-3 animate-spin text-gray-400"
            />

            <p className="text-sm text-gray-500">
              Loading assignments...
            </p>
          </div>
        ) : isError ? (
          <div className="p-10 text-center">
            <p className="text-sm text-red-600">
              {getErrorMessage(
                error,
                "Unable to load assignments.",
              )}
            </p>

            <button
              type="button"
              onClick={() => void refetch()}
              disabled={isFetching}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:opacity-50"
            >
              <RefreshCw
                size={15}
                className={isFetching ? "animate-spin" : ""}
              />
              Try Again
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center">
            <ClipboardList
              size={36}
              className="mx-auto mb-3 text-gray-300"
            />

            <h3 className="font-semibold text-gray-900">
              No assignments found
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or status filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-200 text-left text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500">
                <tr>
                  <th className="px-5 py-4">Complaint</th>
                  <th className="px-5 py-4">Technician</th>
                  <th className="px-5 py-4">Assigned Staff</th>
                  <th className="px-5 py-4">Work Status</th>
                  <th className="px-5 py-4">Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filtered.map((item, index) => {
                  const complaint = getNestedRecord(
                    item.complaint,
                    "title",
                  );

                  const complaintTracking = getNestedRecord(
                    item.complaint,
                    "trackingId",
                  );

                  const technician = getNestedRecord(
                    item.technician,
                    "name",
                  );

                  const technicianUser = getNestedRecord(
                    item.technician,
                    "user",
                  );

                  const assignedStaff = getNestedRecord(
                    item.departmentMember,
                    "name",
                  );

                  const assignedStaffUser = getNestedRecord(
                    item.departmentMember,
                    "user",
                  );

                  const currentStatus = getStatus(item);

                  const technicianName =
                    getText(technicianUser?.name) ||
                    getText(technician?.name) ||
                    "Not assigned";

                  const staffName =
                    getText(assignedStaffUser?.name) ||
                    getText(assignedStaff?.name) ||
                    "—";

                  return (
                    <tr
                      key={getText(item.id) || index}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-900">
                          {getText(complaint?.title) ||
                            "Complaint"}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {getText(complaintTracking?.trackingId) ||
                            getText(item.complaintId) ||
                            getText(item.id)}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-gray-700">
                          <Wrench
                            size={15}
                            className="shrink-0 text-gray-400"
                          />
                          {technicianName}
                        </div>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {staffName}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                            currentStatus,
                          )}`}
                        >
                          {currentStatus.replace(/_/g, " ")}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-gray-500">
                        {getDate(item.createdAt)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
