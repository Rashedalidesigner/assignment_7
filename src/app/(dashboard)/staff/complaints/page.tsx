
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ClipboardList,
  Eye,
  Filter,
  RefreshCw,
} from "lucide-react";

import { useGetMe } from "@/hooks";
import { useComplaints } from "@/hooks/complaint.hook";
import { getErrorMessage } from "@/util/showError"; 

type DataRecord = Record<string, unknown>;

type Complaint = DataRecord & {
  id?: string;
  title?: string;
  description?: string;
  trackingId?: string;
  status?: string;
  workStatus?: string;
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

function getArray(result: unknown): Complaint[] {
  if (!isRecord(result)) return [];

  const data = result.data;

  if (Array.isArray(data)) {
    return data.filter(isRecord) as Complaint[];
  }

  if (isRecord(data)) {
    const nestedData = data.data;

    if (Array.isArray(nestedData)) {
      return nestedData.filter(isRecord) as Complaint[];
    }

    if (Array.isArray(data.results)) {
      return data.results.filter(isRecord) as Complaint[];
    }

    if (Array.isArray(data.complaints)) {
      return data.complaints.filter(isRecord) as Complaint[];
    }
  }

  if (Array.isArray(result.results)) {
    return result.results.filter(isRecord) as Complaint[];
  }

  if (Array.isArray(result.complaints)) {
    return result.complaints.filter(isRecord) as Complaint[];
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
  const membership = getNestedRecord(
    user?.departmentMembership,
    "department",
  );

  const membershipData = isRecord(user?.departmentMembership)
    ? user.departmentMembership
    : null;

  return (
    getText(membershipData?.departmentId) ||
    getText(membership?.id) ||
    getText(getNestedRecord(user?.department, "id")?.id)
  );
}

function getComplaintDepartmentId(item: Complaint): string {
  const department = getNestedRecord(item.department, "id");
  const assignment = isRecord(item.assignment)
    ? item.assignment
    : null;
  const assignmentDepartment = getNestedRecord(
    assignment?.department,
    "id",
  );

  return (
    getText(item.departmentId) ||
    getText(department?.id) ||
    getText(assignment?.departmentId) ||
    getText(assignmentDepartment?.id)
  );
}

function getSearchValue(item: Complaint): string[] {
  const category = getNestedRecord(item.category, "name");
  const location = getNestedRecord(item.location, "name");

  return [
    getText(item.title),
    getText(item.description),
    getText(item.trackingId),
    getText(item.id),
    getText(category?.name),
    getText(location?.name),
  ];
}

function getStatus(item: Complaint): string {
  return (
    getText(item.status) ||
    getText(item.workStatus) ||
    "UNKNOWN"
  ).toUpperCase();
}

function getStatusStyle(status: string): string {
  switch (status) {
    case "COMPLETED":
    case "RESOLVED":
    case "CLOSED":
      return "bg-green-50 text-green-700";

    case "IN_PROGRESS":
    case "ASSIGNED":
      return "bg-blue-50 text-blue-700";

    case "PENDING":
    case "SUBMITTED":
    case "OPEN":
      return "bg-yellow-50 text-yellow-700";

    case "REJECTED":
    case "CANCELLED":
      return "bg-red-50 text-red-700";

    default:
      return "bg-gray-100 text-gray-600";
  }
}

export default function StaffComplaintsPage() {
  const {
    data: complaintData,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useComplaints();

  const { data: userData } = useGetMe();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  const user = getUser(userData);
  const complaints = getArray(complaintData);

  const departmentId = getDepartmentId(user);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return complaints.filter((item) => {
      const itemDepartmentId = getComplaintDepartmentId(item);

      const belongsToDepartment =
        !departmentId || itemDepartmentId === departmentId;

      const matchesSearch =
        !query ||
        getSearchValue(item).some((value) =>
          value.toLowerCase().includes(query),
        );

      const currentStatus = getStatus(item);

      const matchesStatus =
        status === "ALL" || currentStatus === status;

      return (
        belongsToDepartment &&
        matchesSearch &&
        matchesStatus
      );
    });
  }, [complaints, departmentId, search, status]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-sm text-gray-500">
          Staff / Work Management
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          My Complaints
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Review and process complaints assigned to your department.
        </p>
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
            placeholder="Search complaint, tracking ID, category..."
            className="w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none transition focus:border-black"
          />
        </div>

        <div className="relative">
          <Filter
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="w-full rounded-xl border py-3 pl-9 pr-3 text-sm outline-none transition focus:border-black"
          >
            <option value="ALL">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="SUBMITTED">Submitted</option>
            <option value="OPEN">Open</option>
            <option value="ASSIGNED">Assigned</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="UNDER_REVIEW">Under Review</option>
            <option value="RESOLVED">Resolved</option>
            <option value="COMPLETED">Completed</option>
            <option value="CLOSED">Closed</option>
            <option value="REJECTED">Rejected</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Complaint List */}
      <div className="overflow-hidden rounded-2xl border bg-white">
        <div className="flex items-center justify-between border-b p-5">
          <div>
            <h2 className="font-bold text-gray-900">
              Complaint List
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              {filtered.length} complaints found
            </p>
          </div>

          <ClipboardList className="text-gray-400" />
        </div>

        {isLoading ? (
          <div className="p-10 text-center">
            <RefreshCw
              className="mx-auto mb-3 animate-spin text-gray-400"
              size={22}
            />
            <p className="text-sm text-gray-500">
              Loading complaints...
            </p>
          </div>
        ) : isError ? (
          <div className="p-10 text-center">
            <p className="text-sm text-red-600">
              {getErrorMessage(
                error,
                "Unable to load complaints.",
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
              className="mx-auto mb-3 text-gray-300"
              size={36}
            />

            <h3 className="font-semibold text-gray-900">
              No complaints found
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or status filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-212.5 text-left text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500">
                <tr>
                  <th className="px-5 py-4">Complaint</th>
                  <th className="px-5 py-4">Citizen</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Location</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filtered.map((item, index) => {
                  const category = getNestedRecord(
                    item.category,
                    "name",
                  );

                  const location = getNestedRecord(
                    item.location,
                    "name",
                  );

                  const citizen =
                    getNestedRecord(item.user, "name") ||
                    getNestedRecord(item.citizen, "name") ||
                    getNestedRecord(item.complainant, "name");

                  const currentStatus = getStatus(item);
                  const complaintId = getText(item.id);

                  return (
                    <tr
                      key={complaintId || index}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-900">
                          {getText(item.title) ||
                            "Untitled complaint"}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {getText(item.trackingId) ||
                            complaintId ||
                            "No tracking ID"}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {getText(citizen?.name) || "Citizen"}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {getText(category?.name) || "General"}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {getText(location?.name) || "—"}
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

                      <td className="px-5 py-4">
                        {complaintId ? (
                          <Link
                            href={`/staff/complaints/${complaintId}`}
                            className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition hover:bg-gray-100"
                          >
                            <Eye size={15} />
                            View
                          </Link>
                        ) : (
                          <span className="text-xs text-gray-400">
                            Unavailable
                          </span>
                        )}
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
