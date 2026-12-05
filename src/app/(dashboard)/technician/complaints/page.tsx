"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, FileText, Eye } from "lucide-react";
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

export default function TechnicianComplaintsPage() {
  const { data } = useAssignments();
  const { data: userData } = useGetMe();
  const [search, setSearch] = useState("");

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

  const filtered = useMemo(
    () =>
      myAssignments.filter((item) => {
        const complaint = item.complaint ?? {};
        const query = search.toLowerCase();

        return [
          complaint.title,
          complaint.trackingId,
          complaint.description,
          complaint.category?.name,
        ]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(query));
      }),
    [myAssignments, search]
  );

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-gray-500">Technician / Work</p>
        <h1 className="mt-2 text-3xl font-bold">My Complaints</h1>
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
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search complaints..."
          className="w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-black"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((item, index) => {
          const complaint = item.complaint ?? {};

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
                  {String(item.workStatus ?? item.status ?? "UNKNOWN").replaceAll("_", " ")}
                </span>
              </div>

              <h2 className="mt-4 font-bold">
                {complaint.title || "Complaint"}
              </h2>

              <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                {complaint.description || "No description available."}
              </p>

              <div className="mt-4 space-y-2 text-xs text-gray-500">
                <p>Tracking ID: {complaint.trackingId || "—"}</p>
                <p>Category: {complaint.category?.name || "General"}</p>
                <p>Location: {complaint.location?.name || "—"}</p>
              </div>

              <Link
                href={`/technician/assignments/${item.id}`}
                className="mt-5 flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold hover:bg-gray-50"
              >
                <Eye size={16} /> View Complaint
              </Link>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="rounded-2xl border bg-white p-10 text-center text-sm text-gray-500 md:col-span-2">
            No assigned complaints found.
          </div>
        )}
      </div>
    </div>
  );
}