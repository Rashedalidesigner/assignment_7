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
} from "lucide-react";

import {
  useGetMe,
} from "@/hooks";
import { useComplaints } from "@/hooks/complaint.hook";
import { useAssignments } from "@/hooks/assignment.hook";
import { useTechnicians } from "@/hooks/technician.hook";

function getArray(result: any): any[] {
  const value =
    result?.data?.data ??
    result?.data?.results ??
    result?.data ??
    result?.results ??
    [];

  return Array.isArray(value) ? value : [];
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  color,
}: any) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="mt-2 text-3xl font-bold">{value}</h3>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={23} />
        </div>
      </div>
      <p className="mt-4 text-xs text-gray-500">{description}</p>
    </div>
  );
}

export default function StaffDashboard() {
  const { data: userData } = useGetMe();
  const { data: complaintData, isLoading: complaintsLoading } = useComplaints();
  const { data: assignmentData } = useAssignments();
  const { data: technicianData } = useTechnicians();

  const user =
    userData?.data?.user ??
    userData?.data ??
    userData?.user ??
    userData;

  const complaints = getArray(complaintData);
  const assignments = getArray(assignmentData);
  const technicians = getArray(technicianData);

  const departmentId =
    user?.departmentMembership?.departmentId ??
    user?.department?.id;

  const departmentComplaints = complaints.filter((item) => {
    const itemDepartmentId =
      item.departmentId ??
      item.department?.id ??
      item.assignment?.departmentId;

    return !departmentId || itemDepartmentId === departmentId;
  });

  const departmentAssignments = assignments.filter((item) => {
    const itemDepartmentId =
      item.departmentId ?? item.department?.id;

    return !departmentId || itemDepartmentId === departmentId;
  });

  const departmentTechnicians = technicians.filter((item) => {
    const itemDepartmentId =
      item.departmentId ?? item.department?.id;

    return !departmentId || itemDepartmentId === departmentId;
  });

  const statusOf = (item: any) =>
    String(item.status ?? item.workStatus ?? "").toUpperCase();

  const pending = departmentComplaints.filter((item) =>
    ["PENDING", "SUBMITTED", "OPEN", "REQUESTED"].includes(statusOf(item))
  ).length;

  const inProgress = departmentComplaints.filter((item) =>
    ["IN_PROGRESS", "ASSIGNED", "UNDER_REVIEW", "INVESTIGATING"].includes(
      statusOf(item)
    )
  ).length;

  const completed = departmentComplaints.filter((item) =>
    ["COMPLETED", "RESOLVED", "CLOSED"].includes(statusOf(item))
  ).length;

  const recentComplaints = [...departmentComplaints]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0).getTime() -
        new Date(a.createdAt || 0).getTime()
    )
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-gray-500">Staff Workspace / Overview</p>
          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
            Welcome back, {user?.name?.split(" ")[0] || "Staff"}!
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

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Users size={22} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Department Technicians</p>
              <h3 className="text-2xl font-bold">
                {departmentTechnicians.length}
              </h3>
            </div>
          </div>
          <Link
            href="/staff/technicians"
            className="mt-5 flex items-center justify-between border-t pt-4 text-sm font-semibold hover:text-blue-600"
          >
            View technicians <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="rounded-2xl border bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <ListChecks size={22} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Department Assignments</p>
              <h3 className="text-2xl font-bold">
                {departmentAssignments.length}
              </h3>
            </div>
          </div>
          <Link
            href="/staff/assignments"
            className="mt-5 flex items-center justify-between border-t pt-4 text-sm font-semibold hover:text-purple-600"
          >
            Manage assignments <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border bg-white">
        <div className="flex items-center justify-between border-b p-5">
          <div>
            <h2 className="font-bold">Recent Department Complaints</h2>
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

        {complaintsLoading ? (
          <div className="p-10 text-center text-sm text-gray-500">
            Loading complaints...
          </div>
        ) : recentComplaints.length === 0 ? (
          <div className="p-10 text-center">
            <AlertCircle className="mx-auto mb-2 text-gray-400" />
            <p className="text-sm text-gray-500">No complaints found.</p>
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
                {recentComplaints.map((item, index) => (
                  <tr key={item.id || index}>
                    <td className="px-5 py-4 font-semibold">
                      {item.title || item.trackingId || item.id || "Complaint"}
                    </td>
                    <td className="px-5 py-4 text-gray-500">
                      {item.category?.name || item.categoryName || "General"}
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        {statusOf(item) || "UNKNOWN"}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-gray-500">
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString()
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}