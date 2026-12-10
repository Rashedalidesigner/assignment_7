
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ClipboardList,
  MapPin,
  Eye,
  Filter,
  Loader2,
  RefreshCw,
} from "lucide-react";

import { useGetMe } from "@/hooks";
import { useAssignments } from "@/hooks/assignment.hook";
import { getErrorMessage } from "@/util/showError"; 

type DataRecord = Record<string, unknown>;

type Assignment = DataRecord & {
  id?: string;
  technicianId?: string;
  technician?: DataRecord & {
    id?: string;
    userId?: string;
    user?: DataRecord;
  };
  workStatus?: string;
  status?: string;
  complaint?: DataRecord & {
    title?: string;
    trackingId?: string;
    category?: DataRecord;
    location?: DataRecord;
  };
};

function isRecord(value: unknown): value is DataRecord {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function getArray(result: unknown): Assignment[] {
  if (!isRecord(result)) return [];

  const data = result.data;

  let value: unknown;

  if (isRecord(data)) {
    value =
      data.data ??
      data.results ??
      data.assignments;
  } else {
    value = data;
  }

  value ??= result.results ?? result.assignments;

  if (!Array.isArray(value)) return [];

  return value.filter(isRecord) as Assignment[];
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

function getText(value: unknown): string {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  return "";
}

export default function TechnicianAssignmentsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useAssignments();

  const {
    data: userData,
    isLoading: isUserLoading,
    isError: isUserError,
    error: userError,
    refetch: refetchUser,
    isFetching: isUserFetching,
  } = useGetMe();

  const user = useMemo(
    () => getUser(userData),
    [userData]
  );

  const assignments = useMemo(
    () => getArray(data),
    [data]
  );

  const myAssignments = useMemo(() => {
    if (!user) return [];

    const technician = isRecord(user.technician)
      ? user.technician
      : null;

    const technicianId = getText(technician?.id);
    const userTechnicianId = getText(user.technicianId);
    const userId = getText(user.id);

    return assignments.filter((item) => {
      const itemTechnician = item.technician;

      const technicianUser = isRecord(itemTechnician?.user)
        ? itemTechnician.user
        : null;

      return (
        (!!technicianId &&
          item.technicianId === technicianId) ||
        (!!userTechnicianId &&
          item.technicianId === userTechnicianId) ||
        (!!userId &&
          itemTechnician?.userId === userId) ||
        (!!userId &&
          technicianUser?.id === userId)
      );
    });
  }, [assignments, user]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return myAssignments.filter((item) => {
      const currentStatus = getText(
        item.workStatus ?? item.status
      ).toUpperCase();

      const matchesStatus =
        status === "ALL" || currentStatus === status;

      const complaint = item.complaint;

      const category = isRecord(complaint?.category)
        ? complaint.category
        : null;

      const location = isRecord(complaint?.location)
        ? complaint.location
        : null;

      const searchableValues = [
        complaint?.title,
        complaint?.trackingId,
        location?.name,
        category?.name,
        item.id,
      ];

      const matchesSearch = searchableValues.some((value) =>
        getText(value).toLowerCase().includes(query)
      );

      return matchesStatus && matchesSearch;
    });
  }, [myAssignments, search, status]);

  const handleRetry = () => {
    void refetch();
    void refetchUser();
  };

  if (isLoading || isUserLoading) {
    return (
      <div className="flex min-h-87.5 items-center justify-center">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Loader2 size={20} className="animate-spin" />
          Loading assignments...
        </div>
      </div>
    );
  }

  if (isError || isUserError) {
    return (
      <div className="rounded-2xl border bg-white p-10 text-center">
        <p className="font-semibold text-red-600">
          Failed to load assignments
        </p>

        <p className="mt-2 text-sm text-gray-500">
          {isError
            ? getErrorMessage(error)
            : getErrorMessage(userError)}
        </p>

        <button
          type="button"
          onClick={handleRetry}
          disabled={isFetching || isUserFetching}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={
              isFetching || isUserFetching
                ? "animate-spin"
                : ""
            }
          />
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-gray-500">
          Technician / Workspace
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          My Assignments
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          View and track all work assigned to you.
        </p>
      </div>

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
            className="w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none focus:border-black"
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
            className="w-full rounded-xl border py-3 pl-9 pr-3 text-sm outline-none"
          >
            <option value="ALL">All Assignments</option>
            <option value="ASSIGNED">Assigned</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
            <option value="RESOLVED">Resolved</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-white">
        <div className="flex items-center justify-between border-b p-5">
          <div>
            <h2 className="font-bold">Assignment List</h2>

            <p className="mt-1 text-xs text-gray-500">
              {filtered.length} assignments found
            </p>
          </div>

          <ClipboardList className="text-gray-400" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-200 text-left text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-4">Complaint</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Location</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {filtered.map((item, index) => {
                const complaint = item.complaint;

                const category = isRecord(complaint?.category)
                  ? complaint.category
                  : null;

                const location = isRecord(complaint?.location)
                  ? complaint.location
                  : null;

                const currentStatus = getText(
                  item.workStatus ?? item.status ?? "UNKNOWN"
                ).replaceAll("_", " ");

                return (
                  <tr key={item.id || index}>
                    <td className="px-5 py-4 font-semibold">
                      {getText(complaint?.title) || "Complaint"}
                    </td>

                    <td className="px-5 py-4">
                      {getText(category?.name) || "General"}
                    </td>

                    <td className="px-5 py-4 text-gray-500">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {getText(location?.name) || "—"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        {currentStatus}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      {item.id ? (
                        <Link
                          href={`/technician/assignments/${item.id}`}
                          className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold hover:bg-gray-100"
                        >
                          <Eye size={15} />
                          View Details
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

              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="p-12 text-center text-gray-500"
                  >
                    No assignments found.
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
