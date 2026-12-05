"use client";

import { useMemo, useState } from "react";
import {
  ClipboardCheck,
  Search,
  CalendarDays,
  FileText,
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

export default function TechnicianReportsPage() {
  const { data } = useAssignments();
  const { data: userData } = useGetMe();
  const [search, setSearch] = useState("");

  const user =
    userData?.data?.user ??
    userData?.data ??
    userData?.user ??
    userData;

  const assignments = getArray(data);

  const reports = assignments
    .filter(
      (item) =>
        item.technicianId === user?.technician?.id ||
        item.technicianId === user?.technicianId ||
        item.technician?.userId === user?.id ||
        item.technician?.user?.id === user?.id
    )
    .flatMap((item) =>
      (item.workReports ?? item.reports ?? []).map((report: any) => ({
        ...report,
        assignment: item,
      }))
    );

  const filtered = useMemo(
    () =>
      reports.filter((report) =>
        [
          report.description,
          report.title,
          report.assignment?.complaint?.title,
        ]
          .filter(Boolean)
          .some((value) =>
            String(value).toLowerCase().includes(search.toLowerCase())
          )
      ),
    [reports, search]
  );

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-gray-500">Technician / Work</p>
        <h1 className="mt-2 text-3xl font-bold">Work Reports</h1>
        <p className="mt-2 text-sm text-gray-500">
          Review your submitted fieldwork reports.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border bg-white p-5">
          <ClipboardCheck className="mb-3 text-green-600" />
          <p className="text-sm text-gray-500">Submitted Reports</p>
          <h2 className="mt-2 text-3xl font-bold">{reports.length}</h2>
        </div>

        <div className="rounded-2xl border bg-white p-5">
          <FileText className="mb-3 text-blue-600" />
          <p className="text-sm text-gray-500">Reported Assignments</p>
          <h2 className="mt-2 text-3xl font-bold">
            {new Set(reports.map((report) => report.assignment?.id)).size}
          </h2>
        </div>
      </div>

      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search work reports..."
          className="w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm outline-none"
        />
      </div>

      <div className="space-y-3">
        {filtered.map((report, index) => (
          <div
            key={report.id || index}
            className="rounded-2xl border bg-white p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-bold">
                  {report.title ||
                    report.assignment?.complaint?.title ||
                    "Work Report"}
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  {report.assignment?.complaint?.trackingId || "Assignment"}
                </p>
              </div>

              <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                {report.status || "Submitted"}
              </span>
            </div>

            <p className="mt-4 text-sm text-gray-600">
              {report.description || report.content || "No description."}
            </p>

            <p className="mt-4 flex items-center gap-2 text-xs text-gray-400">
              <CalendarDays size={15} />
              {report.createdAt
                ? new Date(report.createdAt).toLocaleDateString()
                : "Date unavailable"}
            </p>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="rounded-2xl border bg-white p-12 text-center text-sm text-gray-500">
            No work reports found.
          </div>
        )}
      </div>
    </div>
  );
}