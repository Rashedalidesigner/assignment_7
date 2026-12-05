"use client";

import { useState } from "react";
import Link from "next/link";
import { History, Search, Eye, CalendarDays } from "lucide-react";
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

export default function TechnicianHistoryPage() {
  const { data } = useAssignments();
  const { data: userData } = useGetMe();
  const [search, setSearch] = useState("");

  const user =
    userData?.data?.user ??
    userData?.data ??
    userData?.user ??
    userData;

  const assignments = getArray(data);

  const history = assignments.filter(
    (item) =>
      (item.technicianId === user?.technician?.id ||
        item.technicianId === user?.technicianId ||
        item.technician?.userId === user?.id ||
        item.technician?.user?.id === user?.id) &&
      ["COMPLETED", "RESOLVED", "CANCELLED"].includes(
        String(item.workStatus ?? item.status ?? "").toUpperCase()
      )
  );

  const filtered = history.filter((item) =>
    [
      item.complaint?.title,
      item.complaint?.trackingId,
      item.complaint?.category?.name,
    ]
      .filter(Boolean)
      .some((value) =>
        String(value).toLowerCase().includes(search.toLowerCase())
      )
  );

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-gray-500">Technician / Records</p>
        <h1 className="mt-2 text-3xl font-bold">Assignment History</h1>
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
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search history..."
          className="w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm outline-none"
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
            No assignment history found.
          </div>
        ) : (
          <div className="divide-y">
            {filtered.map((item, index) => (
              <div
                key={item.id || index}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-green-50 p-3 text-green-600">
                    <History size={21} />
                  </div>
                  <div>
                    <h3 className="font-semibold">
                      {item.complaint?.title || "Completed complaint"}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      {item.complaint?.trackingId || item.complaintId}
                    </p>
                    <p className="mt-2 flex items-center gap-1 text-xs text-gray-400">
                      <CalendarDays size={14} />
                      {item.updatedAt
                        ? new Date(item.updatedAt).toLocaleDateString()
                        : "Date unavailable"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                    {String(item.workStatus ?? item.status).replaceAll("_", " ")}
                  </span>
                  <Link
                    href={`/technician/assignments/${item.id}`}
                    className="rounded-lg border p-2 hover:bg-gray-50"
                    aria-label="View assignment"
                  >
                    <Eye size={17} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}