
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  FileText,
  Eye,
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
    description?: string;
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

export default function TechnicianComplaintsPage() {
  const [search, setSearch] = useState("");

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

    if (!query) return myAssignments;

    return myAssignments.filter((item) => {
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
        complaint?.description,
        category?.name,
        location?.name,
        item.workStatus,
        item.status,
      ];

      return searchableValues.some((value) =>
        getText(value).toLowerCase().includes(query)
      );
    });
  }, [myAssignments, search]);

  if (isLoading || isUserLoading) {
    return (
      <div className="flex min-h-87.5 items-center justify-center">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Loader2 size={20} className="animate-spin" />
          Loading assigned complaints...
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl border bg-white p-10 text-center">
        <p className="font-semibold text-red-600">
          Failed to load complaints
        </p>

        <p className="mt-2 text-sm text-gray-500">
          {getErrorMessage(error)}
        </p>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={isFetching ? "animate-spin" : ""}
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
          Technician / Work
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          My Complaints
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Complaints related to your assigned fieldwork.
        </p>
      </div>

      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search complaints..."
          className="w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-black"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((item, index) => {
          const complaint = item.complaint;

          const category = isRecord(complaint?.category)
            ? complaint.category
            : null;

          const location = isRecord(complaint?.location)
            ? complaint.location
            : null;

          const status = getText(
            item.workStatus ?? item.status ?? "UNKNOWN"
          ).replaceAll("_", " ");

          return (
            <div
              key={item.id || index}
              className="rounded-2xl border bg-white p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <FileText size={21} />
                </div>

                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold">
                  {status}
                </span>
              </div>

              <h2 className="mt-4 wrap-break-word font-bold">
                {getText(complaint?.title) || "Complaint"}
              </h2>

              <p className="mt-2 line-clamp-2 wrap-break-word text-sm text-gray-500">
                {getText(complaint?.description) ||
                  "No description available."}
              </p>

              <div className="mt-4 space-y-2 text-xs text-gray-500">
                <p className="break-all">
                  Tracking ID:{" "}
                  {getText(complaint?.trackingId) || "—"}
                </p>

                <p>
                  Category:{" "}
                  {getText(category?.name) || "General"}
                </p>

                <p>
                  Location:{" "}
                  {getText(location?.name) || "—"}
                </p>
              </div>

              {item.id && (
                <Link
                  href={`/technician/assignments/${item.id}`}
                  className="mt-5 flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold hover:bg-gray-50"
                >
                  <Eye size={16} />
                  View Complaint
                </Link>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="rounded-2xl border bg-white p-10 text-center text-sm text-gray-500 md:col-span-2">
            <FileText
              size={35}
              className="mx-auto mb-3 text-gray-300"
            />

            {search
              ? "No matching complaints found."
              : "No assigned complaints found."}
          </div>
        )}
      </div>
    </div>
  );
}
