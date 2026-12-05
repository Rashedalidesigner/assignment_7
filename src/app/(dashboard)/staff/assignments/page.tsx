"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ListChecks,
  Clock,
  CheckCircle2,
  Wrench,
} from "lucide-react";

import {  useGetMe } from "@/hooks";
import { useAssignments } from "@/hooks/assignment.hook";

function getArray(result: any) {
  const value =
    result?.data?.data ??
    result?.data?.results ??
    result?.data ??
    result?.results ??
    [];

  return Array.isArray(value) ? value : [];
}

export default function StaffAssignmentsPage() {
  const { data, isLoading } = useAssignments();
  const { data: userData } = useGetMe();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  const user =
    userData?.data?.user ??
    userData?.data ??
    userData?.user ??
    userData;

  const departmentId =
    user?.departmentMembership?.departmentId ??
    user?.department?.id;

  const assignments = getArray(data);

  const departmentAssignments = assignments.filter((item) => {
    const id = item.departmentId ?? item.department?.id;
    return !departmentId || id === departmentId;
  });

  const filtered = useMemo(() => {
    return departmentAssignments.filter((item) => {
      const currentStatus = String(
        item.workStatus ?? item.status ?? ""
      ).toUpperCase();

      const matchesStatus =
        status === "ALL" || currentStatus === status;

      const query = search.toLowerCase();

      const matchesSearch = [
        item.complaint?.title,
        item.complaint?.trackingId,
        item.technician?.user?.name,
        item.technician?.name,
        item.departmentMember?.user?.name,
        item.id,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query));

      return matchesStatus && matchesSearch;
    });
  }, [departmentAssignments, search, status]);

  const assigned = departmentAssignments.filter((item) =>
    ["ASSIGNED", "PENDING"].includes(
      String(item.workStatus ?? item.status).toUpperCase()
    )
  ).length;

  const inProgress = departmentAssignments.filter((item) =>
    String(item.workStatus ?? item.status).toUpperCase() === "IN_PROGRESS"
  ).length;

  const completed = departmentAssignments.filter((item) =>
    ["COMPLETED", "RESOLVED"].includes(
      String(item.workStatus ?? item.status).toUpperCase()
    )
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-gray-500">Staff / Operations</p>
        <h1 className="mt-2 text-3xl font-bold">Assignments</h1>
        <p className="mt-2 text-sm text-gray-500">
          Monitor department assignments and technician progress.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "Assigned",
            value: assigned,
            icon: ListChecks,
            color: "text-blue-600 bg-blue-50",
          },
          {
            label: "In Progress",
            value: inProgress,
            icon: Clock,
            color: "text-amber-600 bg-amber-50",
          },
          {
            label: "Completed",
            value: completed,
            icon: CheckCircle2,
            color: "text-green-600 bg-green-50",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.label} className="rounded-2xl border bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{item.label}</p>
                <div className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={21} />
                </div>
              </div>
              <h2 className="mt-3 text-3xl font-bold">{item.value}</h2>
            </div>
          );
        })}
      </div>

      <div className="grid gap-3 rounded-2xl border bg-white p-4 md:grid-cols-[1fr_220px]">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assignments..."
            className="w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none focus:border-black"
          />
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-xl border px-4 py-3 text-sm outline-none focus:border-black"
        >
          <option value="ALL">All Assignments</option>
          <option value="ASSIGNED">Assigned</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-white">
        <div className="border-b p-5">
          <h2 className="font-bold">Department Assignment List</h2>
          <p className="mt-1 text-xs text-gray-500">
            {filtered.length} assignments
          </p>
        </div>

        {isLoading ? (
          <div className="p-10 text-center text-sm text-gray-500">
            Loading assignments...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-gray-500">
            No assignments found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-187.5 text-left text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500">
                <tr>
                  <th className="px-5 py-4">Complaint</th>
                  <th className="px-5 py-4">Technician</th>
                  <th className="px-5 py-4">Assigned Staff</th>
                  <th className="px-5 py-4">Work Status</th>
                  <th className="px-5 py-4">Date</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {filtered.map((item, index) => {
                  const currentStatus = String(
                    item.workStatus ?? item.status ?? "UNKNOWN"
                  );

                  return (
                    <tr key={item.id || index} className="hover:bg-gray-50">
                      <td className="px-5 py-4">
                        <p className="font-semibold">
                          {item.complaint?.title || "Complaint"}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {item.complaint?.trackingId || item.complaintId || item.id}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <Wrench size={15} className="text-gray-400" />
                          {item.technician?.user?.name ||
                            item.technician?.name ||
                            "Not assigned"}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        {item.departmentMember?.user?.name ||
                          item.departmentMember?.name ||
                          "—"}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                          {currentStatus.replaceAll("_", " ")}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-gray-500">
                        {item.createdAt
                          ? new Date(item.createdAt).toLocaleDateString()
                          : "—"}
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