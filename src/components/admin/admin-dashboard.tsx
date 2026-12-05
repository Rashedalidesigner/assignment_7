
"use client"


import { useGetAllUsers } from "@/hooks";
import { useAssignments } from "@/hooks/assignment.hook";
import { useComplaints } from "@/hooks/complaint.hook";
import { useDepartments } from "@/hooks/department.hook";
import { useStaff } from "@/hooks/staff.hook";
import { useTechnicians } from "@/hooks/technician.hook";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  ClipboardList,
  Clock,
  Users,
  Wrench,
  UserCog,
  RefreshCw,
} from "lucide-react";




// Handle common API response formats
function getArray(response: any): any[] {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.data?.data)) return response.data.data;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.data?.result)) return response.data.result;
  if (Array.isArray(response?.result)) return response.result;
  return [];
}

function getStatus(status: string | undefined) {
  return (status || "").toUpperCase().replaceAll(" ", "_");
}

function getStatusStyle(status: string) {
  switch (getStatus(status)) {
    case "RESOLVED":
    case "COMPLETED":
      return "bg-green-100 text-green-700";

    case "IN_PROGRESS":
    case "ASSIGNED":
      return "bg-blue-100 text-blue-700";

    case "PENDING":
    case "REQUESTED":
      return "bg-yellow-100 text-yellow-700";

    case "REJECTED":
    case "CANCELLED":
      return "bg-red-100 text-red-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
}

function formatDate(date: string | Date | undefined) {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function AdminDashboardPage() {
  // Existing React Query hooks
  const complaintsQuery = useComplaints();
  const usersQuery = useGetAllUsers();
  const departmentsQuery = useDepartments();
  const staffQuery = useStaff();
  const techniciansQuery = useTechnicians();
  const assignmentsQuery = useAssignments();

  // Extract API data
  const complaints = getArray(complaintsQuery.data);
  const users = getArray(usersQuery.data);
  const departments = getArray(departmentsQuery.data);
  const staff = getArray(staffQuery.data);
  const technicians = getArray(techniciansQuery.data);
  const assignments = getArray(assignmentsQuery.data);

  const isLoading =
    complaintsQuery.isLoading ||
    usersQuery.isLoading ||
    departmentsQuery.isLoading ||
    staffQuery.isLoading ||
    techniciansQuery.isLoading ||
    assignmentsQuery.isLoading;

  const isError =
    complaintsQuery.isError ||
    usersQuery.isError ||
    departmentsQuery.isError ||
    staffQuery.isError ||
    techniciansQuery.isError ||
    assignmentsQuery.isError;

  // Complaint statistics
  const totalComplaints = complaints.length;

  const pendingComplaints = complaints.filter((item) =>
    ["PENDING", "REQUESTED", "SEARCHING"].includes(
      getStatus(item.status)
    )
  ).length;

  const inProgressComplaints = complaints.filter((item) =>
    ["IN_PROGRESS", "ASSIGNED", "UNDER_INVESTIGATION"].includes(
      getStatus(item.status)
    )
  ).length;

  const resolvedComplaints = complaints.filter((item) =>
    ["RESOLVED", "COMPLETED"].includes(
      getStatus(item.status)
    )
  ).length;

  // Other statistics
  const totalUsers = users.length;
  const totalDepartments = departments.length;
  const totalStaff = staff.length;
  const totalTechnicians = technicians.length;
  const totalAssignments = assignments.length;

  // Recent complaints
  const recentComplaints = [...complaints]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0).getTime() -
        new Date(a.createdAt || 0).getTime()
    )
    .slice(0, 5);

  // Complaint percentage
  const getPercentage = (value: number) => {
    if (!totalComplaints) return 0;

    return Math.round((value / totalComplaints) * 100);
  };

  const stats = [
    {
      title: "Total Complaints",
      value: totalComplaints,
      description: "All submitted complaints",
      icon: ClipboardList,
      iconStyle: "bg-blue-50 text-blue-600",
    },
    {
      title: "Pending Complaints",
      value: pendingComplaints,
      description: "Waiting for action",
      icon: Clock,
      iconStyle: "bg-yellow-50 text-yellow-600",
    },
    {
      title: "In Progress",
      value: inProgressComplaints,
      description: "Currently being processed",
      icon: AlertCircle,
      iconStyle: "bg-purple-50 text-purple-600",
    },
    {
      title: "Resolved Complaints",
      value: resolvedComplaints,
      description: "Successfully resolved",
      icon: CheckCircle2,
      iconStyle: "bg-green-50 text-green-600",
    },
  ];

  if (isLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="h-8 w-8 animate-spin text-blue-600" />
          <p className="text-sm text-gray-500">
            Loading dashboard data...
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-100 flex-col items-center justify-center gap-4">
        <AlertCircle className="h-10 w-10 text-red-500" />
        <h2 className="text-lg font-semibold text-gray-800">
          Failed to load dashboard data
        </h2>
        <p className="text-sm text-gray-500">
          Please check your API connection and try again.
        </p>
        <button
          onClick={() => {
            complaintsQuery.refetch();
            usersQuery.refetch();
            departmentsQuery.refetch();
            staffQuery.refetch();
            techniciansQuery.refetch();
            assignmentsQuery.refetch();
          }}
          className="rounded-lg bg-gray-900 px-5 py-2 text-sm font-medium text-white hover:bg-gray-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Monitor your CityCare platform activities.
        </p>
      </div>

      {/* Complaint Statistics */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-lg border border-gray-200 bg-white p-3.5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-lg p-3 ${stat.iconStyle}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>

              <div className="mt-5">
                <p className="text-sm font-medium text-gray-500">
                  {stat.title}
                </p>

                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {stat.value.toLocaleString()}
                </h2>

                <p className="mt-2 text-xs text-gray-400">
                  {stat.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Platform Statistics */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

        {[
          {
            title: "Total Users",
            value: totalUsers,
            icon: Users,
            color: "text-blue-600 bg-blue-50",
          },
          {
            title: "Departments",
            value: totalDepartments,
            icon: Building2,
            color: "text-purple-600 bg-purple-50",
          },
          {
            title: "Department Staff",
            value: totalStaff,
            icon: UserCog,
            color: "text-orange-600 bg-orange-50",
          },
          {
            title: "Technicians",
            value: totalTechnicians,
            icon: Wrench,
            color: "text-green-600 bg-green-50",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3.5 shadow-sm"
            >
              <div className={`rounded-lg p-3 ${item.color}`}>
                <Icon className="h-6 w-6" />
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  {item.title}
                </p>
                <h3 className="mt-1 text-2xl font-bold text-gray-900">
                  {item.value.toLocaleString()}
                </h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* Complaint Overview and Summary */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Complaint Overview */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 xl:col-span-2">
          <h2 className="text-lg font-semibold text-gray-900">
            Complaint Overview
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Complaint status distribution
          </p>

          <div className="mt-7 space-y-6">
            {[
              {
                label: "Pending",
                count: pendingComplaints,
                color: "bg-yellow-500",
              },
              {
                label: "In Progress",
                count: inProgressComplaints,
                color: "bg-blue-500",
              },
              {
                label: "Resolved",
                count: resolvedComplaints,
                color: "bg-green-500",
              },
            ].map((item) => {
              const percentage = getPercentage(item.count);

              return (
                <div key={item.label}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-700">
                      {item.label}
                    </span>

                    <span className="text-gray-500">
                      {item.count} ({percentage}%)
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Summary */}
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Quick Summary
          </h2>

          <div className="mt-6 space-y-5">
            {[
              { label: "Total Assignments", count: totalAssignments },
              { label: "Total Complaints", count: totalComplaints },
              {
                label: "Active Departments",
                count: departments.filter((item) => item.isActive === true).length,
              },
              {
                label: "Active Technicians",
                count: technicians.filter((item) => item.isActive === true).length,
              },
            ].map(({ label, count }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{label}</span>
                <span className="font-bold text-gray-900">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Complaints */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="flex items-center justify-between border-b border-gray-200 p-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Recent Complaints
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Latest submitted complaints
            </p>
          </div>

          <a
            href="/admin/complaints"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            View All
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-187.5 text-left text-sm">

            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-6 py-4 font-medium">
                  Complaint ID
                </th>
                <th className="px-6 py-4 font-medium">
                  Title
                </th>
                <th className="px-6 py-4 font-medium">
                  Category
                </th>
                <th className="px-6 py-4 font-medium">
                  Date
                </th>
                <th className="px-6 py-4 font-medium">
                  Status
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {recentComplaints.length > 0 ? (
                recentComplaints.map((complaint) => (
                  <tr
                    key={complaint.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {complaint.id?.slice(0, 8) || "N/A"}
                    </td>

                    <td className="px-6 py-4 text-gray-700">
                      {complaint.title || complaint.description || "Untitled"}
                    </td>

                    <td className="px-6 py-4 text-gray-500">
                      {complaint.category?.name ||
                        complaint.categoryName ||
                        "N/A"}
                    </td>

                    <td className="px-6 py-4 text-gray-500">
                      {formatDate(complaint.createdAt)}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          complaint.status
                        )}`}
                      >
                        {getStatus(complaint.status).replaceAll("_", " ") || "UNKNOWN"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    No complaints found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Department Overview */}
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Department Overview
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Registered departments and their complaint statistics
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {departments.length > 0 ? (
            departments.map((department) => {
              const departmentComplaints = complaints.filter(
                (complaint) =>
                  complaint.departmentId === department.id ||
                  complaint.department?.id === department.id
              ).length;

              return (
                <div
                  key={department.id}
                  className="rounded-lg border border-gray-200 p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-600">
                      {department.code || "DEPT"}
                    </span>

                    <span className="text-xs font-medium text-green-600">
                      {department.isActive === false
                        ? "Inactive"
                        : "Active"}
                    </span>
                  </div>

                  <h3 className="mt-4 font-semibold text-gray-900">
                    {department.name}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {departmentComplaints} complaints
                  </p>
                </div>
              );
            })
          ) : (
            <p className="text-sm text-gray-500">
              No departments found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
