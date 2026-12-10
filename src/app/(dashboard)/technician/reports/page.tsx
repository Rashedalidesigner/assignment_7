
"use client";

import { useMemo, useState } from "react";
import {
  ClipboardCheck,
  Search,
  CalendarDays,
  FileText,
  RefreshCw,
} from "lucide-react";

import { useGetMe } from "@/hooks";
import { useAssignments } from "@/hooks/assignment.hook";
import { getErrorMessage } from "@/util/showError"; 

type DataRecord = Record<string, unknown>;

type WorkReport = DataRecord & {
  id?: string;
  title?: string;
  description?: string;
  content?: string;
  status?: string;
  createdAt?: string | Date;
  assignment?: Assignment;
};

type Assignment = DataRecord & {
  id?: string;
  technicianId?: string;
  technician?: DataRecord;
  complaint?: DataRecord;
  workReports?: WorkReport[];
  reports?: WorkReport[];
};

function isRecord(value: unknown): value is DataRecord {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function getString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function getNestedRecord(
  value: unknown,
  key: string,
): DataRecord | undefined {
  if (!isRecord(value)) return undefined;

  const nested = value[key];

  return isRecord(nested) ? nested : undefined;
}

function getArray(result: unknown): Assignment[] {
  if (Array.isArray(result)) {
    return result.filter(isRecord) as Assignment[];
  }

  if (!isRecord(result)) return [];

  const data = result.data;

  if (Array.isArray(data)) {
    return data.filter(isRecord) as Assignment[];
  }

  if (isRecord(data)) {
    const nestedData = data.data;
    const results = data.results;

    if (Array.isArray(nestedData)) {
      return nestedData.filter(isRecord) as Assignment[];
    }

    if (Array.isArray(results)) {
      return results.filter(isRecord) as Assignment[];
    }
  }

  const results = result.results;

  return Array.isArray(results)
    ? (results.filter(isRecord) as Assignment[])
    : [];
}

function getReports(assignment: Assignment): WorkReport[] {
  const reports = assignment.workReports ?? assignment.reports ?? [];

  if (!Array.isArray(reports)) return [];

  return reports
    .filter(isRecord)
    .map((report) => ({
      ...report,
      assignment,
    })) as WorkReport[];
}

function formatDate(value: unknown): string {
  if (!value) return "Date unavailable";

  const date = new Date(value as string | number | Date);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function TechnicianReportsPage() {
  const {
    data: assignmentData,
    isLoading: assignmentsLoading,
    isError: assignmentsError,
    error: assignmentError,
    refetch: refetchAssignments,
    isFetching: assignmentsFetching,
  } = useAssignments();

  const {
    data: userData,
    isLoading: userLoading,
    isError: userError,
    error: currentUserError,
    refetch: refetchUser,
    isFetching: userFetching,
  } = useGetMe();

  const [search, setSearch] = useState("");

  const user = useMemo(() => {
    if (!isRecord(userData)) return undefined;

    const data = getNestedRecord(userData, "data");
    const nestedUser = getNestedRecord(data, "user");

    return (
      nestedUser ??
      data ??
      getNestedRecord(userData, "user") ??
      userData
    );
  }, [userData]);

  const reports = useMemo(() => {
    const assignments = getArray(assignmentData);

    const technician = getNestedRecord(user, "technician");

    const technicianId =
      getString(technician?.id) ||
      getString(user?.technicianId);

    const userId = getString(user?.id);

    return assignments
      .filter((assignment) => {
        const assignedTechnician = getNestedRecord(
          assignment,
          "technician",
        );

        const technicianUser = getNestedRecord(
          assignedTechnician,
          "user",
        );

        return (
          (!!technicianId &&
            assignment.technicianId === technicianId) ||
          (!!userId &&
            assignedTechnician?.userId === userId) ||
          (!!userId && technicianUser?.id === userId)
        );
      })
      .flatMap(getReports);
  }, [assignmentData, user]);

  const filtered = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    if (!searchTerm) return reports;

    return reports.filter((report) => {
      const complaint = getNestedRecord(
        report.assignment?.complaint,
        "unused",
      );

      const complaintTitle = getString(
        report.assignment?.complaint &&
          isRecord(report.assignment.complaint)
          ? report.assignment.complaint.title
          : "",
      );

      const values = [
        report.description,
        report.title,
        report.content,
        complaintTitle,
        complaint?.title,
      ];

      return values.some(
        (value) =>
          typeof value === "string" &&
          value.toLowerCase().includes(searchTerm),
      );
    });
  }, [reports, search]);

  const reportedAssignments = new Set(
    reports
      .map((report) => report.assignment?.id)
      .filter((id): id is string => typeof id === "string"),
  ).size;

  const isLoading = assignmentsLoading || userLoading;

  const hasError = assignmentsError || userError;

  const isRetrying = assignmentsFetching || userFetching;

  const handleRetry = () => {
    void refetchAssignments();
    void refetchUser();
  };

  if (isLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <div className="text-center">
          <RefreshCw className="mx-auto mb-3 animate-spin text-gray-500" size={28} />
          <p className="text-sm text-gray-500">
            Loading your work reports...
          </p>
        </div>
      </div>
    );
  }

  if (hasError) {
    const errorMessage = assignmentsError
      ? getErrorMessage(
          assignmentError,
          "Unable to load your assignments.",
        )
      : getErrorMessage(
          currentUserError,
          "Unable to load your account information.",
        );

    return (
      <div className="rounded-2xl border bg-white p-10 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
          <FileText size={24} />
        </div>

        <h2 className="text-lg font-bold text-gray-900">
          Failed to Load Reports
        </h2>

        <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
          {errorMessage}
        </p>

        <button
          type="button"
          onClick={handleRetry}
          disabled={isRetrying}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={isRetrying ? "animate-spin" : ""}
          />
          {isRetrying ? "Retrying..." : "Try Again"}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-sm text-gray-500">
          Technician / Work
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Work Reports
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Review your submitted fieldwork reports.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border bg-white p-5">
          <ClipboardCheck className="mb-3 text-green-600" />

          <p className="text-sm text-gray-500">
            Submitted Reports
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {reports.length}
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-5">
          <FileText className="mb-3 text-blue-600" />

          <p className="text-sm text-gray-500">
            Reported Assignments
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {reportedAssignments}
          </h2>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search work reports..."
          className="w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-black focus:ring-1 focus:ring-black"
        />
      </div>

      {/* Reports */}
      <div className="space-y-3">
        {filtered.map((report, index) => {
          const complaint = isRecord(report.assignment?.complaint)
            ? report.assignment.complaint
            : undefined;

          const title =
            getString(report.title) ||
            getString(complaint?.title) ||
            "Work Report";

          const trackingId =
            getString(complaint?.trackingId) || "Assignment";

          const description =
            getString(report.description) ||
            getString(report.content) ||
            "No description.";

          const status =
            getString(report.status) || "Submitted";

          return (
            <div
              key={getString(report.id) || `${index}`}
              className="rounded-2xl border bg-white p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold">{title}</h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {trackingId}
                  </p>
                </div>

                <span className="shrink-0 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                  {status}
                </span>
              </div>

              <p className="mt-4 whitespace-pre-wrap text-sm text-gray-600">
                {description}
              </p>

              <p className="mt-4 flex items-center gap-2 text-xs text-gray-400">
                <CalendarDays size={15} />
                {formatDate(report.createdAt)}
              </p>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="rounded-2xl border bg-white p-12 text-center">
            <FileText
              size={32}
              className="mx-auto mb-3 text-gray-300"
            />

            <h3 className="font-semibold text-gray-700">
              No Work Reports Found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              {search
                ? "Try searching with a different keyword."
                : "You have not submitted any work reports yet."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
