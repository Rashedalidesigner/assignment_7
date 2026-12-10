
"use client";

import Link from "next/link";
import {
  ClipboardList,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Users,
  ListChecks,
  RefreshCw,
  Loader2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { useGetMe } from "@/hooks";
import { useComplaints } from "@/hooks/complaint.hook";
import { useAssignments } from "@/hooks/assignment.hook";
import { useTechnicians } from "@/hooks/technician.hook";
import { getErrorMessage } from "@/util/showError"; 

type DataRecord = Record<string, unknown>;

type Complaint = DataRecord & {
  id?: string;
  title?: string;
  trackingId?: string;
  status?: string;
  workStatus?: string;
  departmentId?: string;
  department?: DataRecord;
  assignment?: DataRecord;
  category?: DataRecord;
  categoryName?: string;
  createdAt?: string | Date;
};

type Assignment = DataRecord & {
  departmentId?: string;
  department?: DataRecord;
};

type Technician = DataRecord & {
  departmentId?: string;
  department?: DataRecord;
};

type StatCardProps = {
  title: string;
  value: number;
  description: string;
  icon: LucideIcon;
  color: string;
};

function isRecord(value: unknown): value is DataRecord {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function getArray<T extends DataRecord>(
  result: unknown
): T[] {
  if (!isRecord(result)) return [];

  const data = result.data;

  let value: unknown;

  if (isRecord(data)) {
    value =
      data.data ??
      data.results ??
      data.complaints ??
      data.assignments ??
      data.technicians;
  } else {
    value = data;
  }

  value ??=
    result.results ??
    result.complaints ??
    result.assignments ??
    result.technicians;

  if (!Array.isArray(value)) return [];

  return value.filter(isRecord) as T[];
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
  if (
    typeof value === "string" ||
    typeof value === "number"
  ) {
    return String(value);
  }

  return "";
}

function getNestedId(value: unknown): string {
  if (!isRecord(value)) return "";
  return getText(value.id);
}

function getStatus(item: DataRecord): string {
  return getText(
    item.status ?? item.workStatus
  ).toUpperCase();
}

function getDate(value: unknown): string {
  if (!value) return "—";

  const date = new Date(value as string | number | Date);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString();
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  color,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">
            {title}
          </p>

          <h3 className="mt-2 text-3xl font-bold">
            {value}
          </h3>
        </div>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={23} />
        </div>
      </div>

      <p className="mt-4 text-xs text-gray-500">
        {description}
      </p>
    </div>
  );
}

export default function StaffDashboard() {
  const {
    data: userData,
    isLoading: userLoading,
    isError: userIsError,
    error: userError,
    refetch: refetchUser,
    isFetching: userFetching,
  } = useGetMe();

  const {
    data: complaintData,
    isLoading: complaintsLoading,
    isError: complaintsIsError,
    error: complaintsError,
    refetch: refetchComplaints,
    isFetching: complaintsFetching,
  } = useComplaints();

  const {
    data: assignmentData,
    isLoading: assignmentsLoading,
    isError: assignmentsIsError,
    error: assignmentsError,
    refetch: refetchAssignments,
    isFetching: assignmentsFetching,
  } = useAssignments();

  const {
    data: technicianData,
    isLoading: techniciansLoading,
    isError: techniciansIsError,
    error: techniciansError,
    refetch: refetchTechnicians,
    isFetching: techniciansFetching,
  } = useTechnicians();

  const user = getUser(userData);

  const complaints =
    getArray<Complaint>(complaintData);

  const assignments =
    getArray<Assignment>(assignmentData);

  const technicians =
    getArray<Technician>(technicianData);

  const membership = isRecord(user?.departmentMembership)
    ? user.departmentMembership
    : null;

  const department = isRecord(user?.department)
    ? user.department
    : null;

  const departmentId =
    getText(membership?.departmentId) ||
    getText(department?.id);

  const departmentComplaints = complaints.filter((item) => {
    const itemDepartmentId =
      getText(item.departmentId) ||
      getNestedId(item.department) ||
      (isRecord(item.assignment)
        ? getText(item.assignment.departmentId)
        : "");

    return (
      !departmentId ||
      itemDepartmentId === departmentId
    );
  });

  const departmentAssignments = assignments.filter((item) => {
    const itemDepartmentId =
      getText(item.departmentId) ||
      getNestedId(item.department);

    return (
      !departmentId ||
      itemDepartmentId === departmentId
    );
  });

  const departmentTechnicians = technicians.filter((item) => {
    const itemDepartmentId =
      getText(item.departmentId) ||
      getNestedId(item.department);

    return (
      !departmentId ||
      itemDepartmentId === departmentId
    );
  });

  const pending = departmentComplaints.filter((item) =>
    [
      "PENDING",
      "SUBMITTED",
      "OPEN",
      "REQUESTED",
    ].includes(getStatus(item))
  ).length;

  const inProgress = departmentComplaints.filter((item) =>
    [
      "IN_PROGRESS",
      "ASSIGNED",
      "UNDER_REVIEW",
      "INVESTIGATING",
    ].includes(getStatus(item))
  ).length;

  const completed = departmentComplaints.filter((item) =>
    [
      "COMPLETED",
      "RESOLVED",
      "CLOSED",
    ].includes(getStatus(item))
  ).length;

  const recentComplaints = [...departmentComplaints]
    .sort((a, b) => {
      const dateA = new Date(
        a.createdAt ?? 0
      ).getTime();

      const dateB = new Date(
        b.createdAt ?? 0
      ).getTime();

      return dateB - dateA;
    })
    .slice(0, 5);

  const isLoading =
    userLoading ||
    complaintsLoading ||
    assignmentsLoading ||
    techniciansLoading;

  const hasError =
    userIsError ||
    complaintsIsError ||
    assignmentsIsError ||
    techniciansIsError;

  const isFetching =
    userFetching ||
    complaintsFetching ||
    assignmentsFetching ||
    techniciansFetching;

  const errorMessage = userIsError
    ? getErrorMessage(userError)
    : complaintsIsError
      ? getErrorMessage(complaintsError)
      : assignmentsIsError
        ? getErrorMessage(assignmentsError)
        : getErrorMessage(techniciansError);

  const handleRetry = () => {
    void refetchUser();
    void refetchComplaints();
    void refetchAssignments();
    void refetchTechnicians();
  };

  if (isLoading) {
    return (
      <div className="flex min-h-87.5 items-center justify-center">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Loader2 size={20} className="animate-spin" />
          Loading staff dashboard...
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="rounded-2xl border bg-white p-10 text-center">
        <AlertCircle
          size={35}
          className="mx-auto mb-3 text-red-500"
        />

        <h2 className="font-semibold text-red-600">
          Failed to load dashboard
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {errorMessage}
        </p>

        <button
          type="button"
          onClick={handleRetry}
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

  const firstName =
    getText(user?.name).split(" ")[0] || "Staff";

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-gray-500">
            Staff Workspace / Overview
          </p>

          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
            Welcome back, {firstName}!
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Here is what's happening in your department today.
          </p>
        </div>

        <Link
          href="/staff/complaints"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
        >
          <ClipboardList size={17} />
          View My Work
        </Link>
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Department Complaints"
          value={departmentComplaints.length}
          description="Total complaints in your department"
          icon={ClipboardList}
          color="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Pending Complaints"
          value={pending}
          description="Waiting for processing"
          icon={Clock}
          color="bg-amber-50 text-amber-600"
        />

        <StatCard
          title="In Progress"
          value={inProgress}
          description="Currently being handled"
          icon={RefreshCw}
          color="bg-purple-50 text-purple-600"
        />

        <StatCard
          title="Resolved"
          value={completed}
          description="Successfully completed"
          icon={CheckCircle2}
          color="bg-green-50 text-green-600"
        />
      </section>

      {/* Department Overview */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Users size={22} />
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Department Technicians
              </p>

              <h3 className="text-2xl font-bold">
                {departmentTechnicians.length}
              </h3>
            </div>
          </div>

          <Link
            href="/staff/technicians"
            className="mt-5 flex items-center justify-between border-t pt-4 text-sm font-semibold hover:text-blue-600"
          >
            View technicians
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="rounded-2xl border bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <ListChecks size={22} />
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Department Assignments
              </p>

              <h3 className="text-2xl font-bold">
                {departmentAssignments.length}
              </h3>
            </div>
          </div>

          <Link
            href="/staff/assignments"
            className="mt-5 flex items-center justify-between border-t pt-4 text-sm font-semibold hover:text-purple-600"
          >
            Manage assignments
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* Recent Complaints */}
      <section className="overflow-hidden rounded-2xl border bg-white">
        <div className="flex items-center justify-between border-b p-5">
          <div>
            <h2 className="font-bold">
              Recent Department Complaints
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Latest complaints from your department
            </p>
          </div>

          <Link
            href="/staff/complaints"
            className="text-sm font-semibold hover:text-blue-600"
          >
            View all
          </Link>
        </div>

        {recentComplaints.length === 0 ? (
          <div className="p-10 text-center">
            <AlertCircle className="mx-auto mb-2 text-gray-400" />

            <p className="text-sm text-gray-500">
              No complaints found.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-162.5 text-left text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500">
                <tr>
                  <th className="px-5 py-4">Complaint</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Date</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {recentComplaints.map((item, index) => {
                  const category = isRecord(item.category)
                    ? item.category
                    : null;

                  const title =
                    getText(item.title) ||
                    getText(item.trackingId) ||
                    getText(item.id) ||
                    "Complaint";

                  const categoryName =
                    getText(category?.name) ||
                    getText(item.categoryName) ||
                    "General";

                  return (
                    <tr key={getText(item.id) || index}>
                      <td className="px-5 py-4 font-semibold">
                        {title}
                      </td>

                      <td className="px-5 py-4 text-gray-500">
                        {categoryName}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                          {getStatus(item) || "UNKNOWN"}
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
      </section>
    </div>
  );
}
