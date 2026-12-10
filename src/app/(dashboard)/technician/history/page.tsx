
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  History,
  Search,
  Eye,
  CalendarDays,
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
  complaintId?: string;
  status?: string;
  workStatus?: string;
  updatedAt?: string | Date;
  technician?: DataRecord & {
    userId?: string;
    user?: DataRecord;
  };
  complaint?: DataRecord & {
    title?: string;
    trackingId?: string;
    category?: DataRecord;
  };
};

function isRecord(value: unknown): value is DataRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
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
  return typeof value === "string" || typeof value === "number"
    ? String(value)
    : "";
}

function getDate(value: unknown): string {
  if (!value) return "Date unavailable";

  const date = new Date(value as string | number | Date);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return date.toLocaleDateString();
}

export default function TechnicianHistoryPage() {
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

  const user = useMemo(() => getUser(userData), [userData]);

  const assignments = useMemo(() => getArray(data), [data]);

  const history = useMemo(() => {
    if (!user) return [];

    const technician = isRecord(user.technician)
      ? user.technician
      : null;

    const technicianId = getText(technician?.id);
    const userTechnicianId = getText(user.technicianId);
    const userId = getText(user.id);

    return assignments.filter((item) => {
      const itemTechnician = item.technician;
      const itemTechnicianUser = isRecord(itemTechnician?.user)
        ? itemTechnician.user
        : null;

      const belongsToTechnician =
        (!!technicianId && item.technicianId === technicianId) ||
        (!!userTechnicianId && item.technicianId === userTechnicianId) ||
        (!!userId && itemTechnician?.userId === userId) ||
        (!!userId && itemTechnicianUser?.id === userId);

      const status = getText(
        item.workStatus ?? item.status
      ).toUpperCase();

      return (
        belongsToTechnician &&
        ["COMPLETED", "RESOLVED", "CANCELLED"].includes(status)
      );
    });
  }, [assignments, user]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return history;

    return history.filter((item) => {
      const complaint = item.complaint;
      const category = isRecord(complaint?.category)
        ? complaint.category
        : null;

      const searchableValues = [
        complaint?.title,
        complaint?.trackingId,
        category?.name,
        item.complaintId,
        item.workStatus,
        item.status,
      ];

      return searchableValues.some((value) =>
        getText(value).toLowerCase().includes(query)
      );
    });
  }, [history, search]);

  if (isLoading || isUserLoading) {
    return (
      <div className="flex min-h-87.5 items-center justify-center">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Loader2 className="animate-spin" size={20} />
          Loading assignment history...
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl border bg-white p-10 text-center">
        <p className="font-semibold text-red-600">
          Failed to load assignment history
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
          Technician / Records
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Assignment History
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Review your previously completed assignments.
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
          placeholder="Search history..."
          className="w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-500"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border bg-white">
        <div className="border-b p-5">
          <h2 className="font-bold">Completed Work</h2>

          <p className="mt-1 text-xs text-gray-500">
            {filtered.length} historical assignments
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-gray-500">
            <History
              size={35}
              className="mx-auto mb-3 text-gray-300"
            />

            {search
              ? "No matching assignment history found."
              : "No assignment history found."}
          </div>
        ) : (
          <div className="divide-y">
            {filtered.map((item, index) => {
              const complaint = item.complaint;
              const status = getText(
                item.workStatus ?? item.status
              ).replaceAll("_", " ");

              const title =
                getText(complaint?.title) ||
                "Completed complaint";

              const trackingId =
                getText(complaint?.trackingId) ||
                getText(item.complaintId);

              return (
                <div
                  key={item.id || index}
                  className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="rounded-xl bg-green-50 p-3 text-green-600">
                      <History size={21} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="wrap-break-word font-semibold">
                        {title}
                      </h3>

                      <p className="mt-1 break-all text-xs text-gray-500">
                        {trackingId || "Tracking ID unavailable"}
                      </p>

                      <p className="mt-2 flex items-center gap-1 text-xs text-gray-400">
                        <CalendarDays size={14} />
                        {getDate(item.updatedAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                      {status || "Unknown"}
                    </span>

                    {item.id && (
                      <Link
                        href={`/technician/assignments/${item.id}`}
                        className="rounded-lg border p-2 hover:bg-gray-50"
                        aria-label="View assignment"
                      >
                        <Eye size={17} />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
