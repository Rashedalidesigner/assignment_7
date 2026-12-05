"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ClipboardList, Eye, Filter } from "lucide-react";
import {  useGetMe } from "@/hooks";
import { useComplaints } from "@/hooks/complaint.hook";

function extract(result: any) {
  const value =
    result?.data?.data ??
    result?.data?.results ??
    result?.data ??
    result?.results ??
    [];
  return Array.isArray(value) ? value : [];
}

export default function StaffComplaintsPage() {
  const { data: complaintData, isLoading } = useComplaints();
  const { data: userData } = useGetMe();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  const user =
    userData?.data?.user ??
    userData?.data ??
    userData?.user ??
    userData;

  const complaints = extract(complaintData);

  const departmentId =
    user?.departmentMembership?.departmentId ??
    user?.department?.id;

  const filtered = useMemo(() => {
    return complaints.filter((item) => {
      const itemDepartment =
        item.departmentId ??
        item.department?.id ??
        item.assignment?.departmentId;

      const belongsToDepartment =
        !departmentId || itemDepartment === departmentId;

      const query = search.toLowerCase();

      const matchesSearch = [
        item.title,
        item.description,
        item.trackingId,
        item.category?.name,
        item.location?.name,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query));

      const currentStatus = String(
        item.status ?? item.workStatus ?? ""
      ).toUpperCase();

      const matchesStatus =
        status === "ALL" || currentStatus === status;

      return belongsToDepartment && matchesSearch && matchesStatus;
    });
  }, [complaints, departmentId, search, status]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-gray-500">Staff / Work Management</p>
        <h1 className="mt-2 text-3xl font-bold">My Complaints</h1>
        <p className="mt-2 text-sm text-gray-500">
          Review and process complaints assigned to your department.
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
            placeholder="Search complaint, tracking ID, category..."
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
            className="w-full rounded-xl border py-3 pl-9 pr-3 text-sm outline-none focus:border-black"
          >
            <option value="ALL">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="SUBMITTED">Submitted</option>
            <option value="ASSIGNED">Assigned</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="RESOLVED">Resolved</option>
            <option value="COMPLETED">Completed</option>
            <option value="CLOSED">Closed</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-white">
        <div className="flex items-center justify-between border-b p-5">
          <div>
            <h2 className="font-bold">Complaint List</h2>
            <p className="mt-1 text-xs text-gray-500">
              {filtered.length} complaints found
            </p>
          </div>
          <ClipboardList className="text-gray-400" />
        </div>

        {isLoading ? (
          <div className="p-10 text-center text-sm text-gray-500">
            Loading complaints...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-gray-500">
            No complaints found.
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
              <tbody className="divide-y">
                {filtered.map((item, index) => (
                  <tr key={item.id || index} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold">
                        {item.title || "Untitled complaint"}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {item.trackingId || item.id}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      {item.user?.name ||
                        item.citizen?.name ||
                        item.complainant?.name ||
                        "Citizen"}
                    </td>
                    <td className="px-5 py-4">
                      {item.category?.name || "General"}
                    </td>
                    <td className="px-5 py-4">
                      {item.location?.name || "—"}
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        {item.status || item.workStatus || "UNKNOWN"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <Link
                        href={`/staff/complaints/${item.id}`}
                        className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold hover:bg-gray-100"
                      >
                        <Eye size={15} /> View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}