"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ClipboardList,
  MapPin,
  Eye,
  Filter,
} from "lucide-react";

import {  useGetMe } from "@/hooks";
import { useAssignments } from "@/hooks/assignment.hook";

function getArray(result: any): any[] {
  const value =
    result?.data?.data ??
    result?.data?.results ??
    result?.data ??
    result?.results ??
    [];
  return Array.isArray(value) ? value : [];
}

export default function TechnicianAssignmentsPage() {
  const { data } = useAssignments();
  const { data: userData } = useGetMe();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  const user =
    userData?.data?.user ??
    userData?.data ??
    userData?.user ??
    userData;

  const assignments = getArray(data);

  const myAssignments = assignments.filter(
    (item) =>
      item.technicianId === user?.technician?.id ||
      item.technicianId === user?.technicianId ||
      item.technician?.userId === user?.id ||
      item.technician?.user?.id === user?.id
  );

  const filtered = useMemo(() => {
    return myAssignments.filter((item) => {
      const currentStatus = String(
        item.workStatus ?? item.status ?? ""
      ).toUpperCase();

      const matchesStatus =
        status === "ALL" || currentStatus === status;

      const query = search.toLowerCase();

      const matchesSearch = [
        item.complaint?.title,
        item.complaint?.trackingId,
        item.complaint?.location?.name,
        item.complaint?.category?.name,
        item.id,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query));

      return matchesStatus && matchesSearch;
    });
  }, [myAssignments, search, status]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-gray-500">
          Technician / Workspace
        </p>
        <h1 className="mt-2 text-3xl font-bold">My Assignments</h1>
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
            onChange={(e) => setSearch(e.target.value)}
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
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-xl border py-3 pl-9 pr-3 text-sm outline-none"
          >
            <option value="ALL">All Assignments</option>
            <option value="ASSIGNED">Assigned</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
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
              {filtered.map((item, index) => (
                <tr key={item.id || index}>
                  <td className="px-5 py-4 font-semibold">
                    {item.complaint?.title || "Complaint"}
                  </td>
                  <td className="px-5 py-4">
                    {item.complaint?.category?.name || "General"}
                  </td>
                  <td className="px-5 py-4 text-gray-500">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {item.complaint?.location?.name || "—"}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {String(item.workStatus ?? item.status ?? "UNKNOWN")
                        .replaceAll("_", " ")}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <Link
                      href={`/technician/assignments/${item.id}`}
                      className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold hover:bg-gray-100"
                    >
                      <Eye size={15} /> View Details
                    </Link>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-gray-500">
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