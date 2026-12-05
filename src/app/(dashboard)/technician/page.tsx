"use client";

import Link from "next/link";
import {
  ClipboardList,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Wrench,
  MapPin,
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

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  color,
}: any) {
  return (
    <div className="rounded-2xl border bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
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

export default function TechnicianDashboard() {
  const { data: userData } = useGetMe();
  const { data, isLoading } = useAssignments();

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

  const getStatus = (item: any) =>
    String(item.workStatus ?? item.status ?? "").toUpperCase();

  const pending = myAssignments.filter((item) =>
    ["ASSIGNED", "PENDING"].includes(getStatus(item))
  ).length;

  const inProgress = myAssignments.filter((item) =>
    getStatus(item) === "IN_PROGRESS"
  ).length;

  const completed = myAssignments.filter((item) =>
    ["COMPLETED", "RESOLVED"].includes(getStatus(item))
  ).length;

  const recent = [...myAssignments]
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
          <p className="text-sm text-gray-500">
            Technician Workspace / Overview
          </p>
          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
            Welcome back, {user?.name?.split(" ")[0] || "Technician"}!
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Here is your fieldwork overview.
          </p>
        </div>

        <Link
          href="/technician/assignments"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white"
        >
          <ClipboardList size={17} />
          View Assignments
        </Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="My Assignments"
          value={myAssignments.length}
          description="Total assigned work"
          icon={ClipboardList}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Pending"
          value={pending}
          description="Work waiting to start"
          icon={Clock}
          color="bg-amber-50 text-amber-600"
        />
        <StatCard
          title="In Progress"
          value={inProgress}
          description="Currently working"
          icon={Wrench}
          color="bg-purple-50 text-purple-600"
        />
        <StatCard
          title="Completed"
          value={completed}
          description="Successfully completed"
          icon={CheckCircle2}
          color="bg-green-50 text-green-600"
        />
      </section>

      <section className="rounded-2xl border bg-white p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-bold">My Work Progress</h2>
            <p className="mt-1 text-xs text-gray-500">
              Your completed assignments
            </p>
          </div>
          <span className="text-lg font-bold">
            {myAssignments.length
              ? Math.round((completed / myAssignments.length) * 100)
              : 0}%
          </span>
        </div>

        <div className="mt-5 h-3 overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-black transition-all"
            style={{
              width: `${
                myAssignments.length
                  ? (completed / myAssignments.length) * 100
                  : 0
              }%`,
            }}
          />
        </div>

        <p className="mt-3 text-xs text-gray-500">
          {completed} of {myAssignments.length} assignments completed
        </p>
      </section>

      <section className="overflow-hidden rounded-2xl border bg-white">
        <div className="flex items-center justify-between border-b p-5">
          <div>
            <h2 className="font-bold">Recent Assignments</h2>
            <p className="mt-1 text-xs text-gray-500">
              Your latest assigned tasks
            </p>
          </div>
          <Link
            href="/technician/assignments"
            className="text-sm font-semibold hover:text-blue-600"
          >
            View all
          </Link>
        </div>

        {isLoading ? (
          <div className="p-10 text-center text-sm text-gray-500">
            Loading assignments...
          </div>
        ) : recent.length === 0 ? (
          <div className="p-10 text-center">
            <AlertCircle className="mx-auto mb-2 text-gray-400" />
            <p className="text-sm text-gray-500">
              No assignments found.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-162.5 text-left text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500">
                <tr>
                  <th className="px-5 py-4">Complaint</th>
                  <th className="px-5 py-4">Location</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {recent.map((item, index) => (
                  <tr key={item.id || index}>
                    <td className="px-5 py-4 font-semibold">
                      {item.complaint?.title || "Complaint"}
                    </td>
                    <td className="px-5 py-4 text-gray-500">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {item.complaint?.location?.name || "Not available"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        {getStatus(item).replaceAll("_", " ")}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <Link
                        href={`/technician/assignments/${item.id}`}
                        className="inline-flex items-center gap-1 font-semibold hover:text-blue-600"
                      >
                        Open <ArrowUpRight size={15} />
                      </Link>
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