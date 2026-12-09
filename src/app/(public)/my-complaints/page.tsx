
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CalendarDays,
  Eye,
  FileText,
  MapPin,
  RefreshCw,
  Search,
} from "lucide-react";
import { useMyComplaints } from "@/hooks/complaint.hook";


interface Complaint {
  id: string;
  title: string;
  description?: string;
  status: string;
  createdAt: string;
  trackingNumber?: string;
  category?: {
    name?: string;
  } | string;
  location?: {
    address?: string;
    name?: string;
  } | string;
  locationId?: string;
}

type FilterStatus =
  | "ALL"
  | "PENDING"
  | "IN_PROGRESS"
  | "RESOLVED"
  | "REJECTED";

const filters: FilterStatus[] = [
  "ALL",
  "PENDING",
  "IN_PROGRESS",
  "RESOLVED",
  "REJECTED",
];

const statusStyles: Record<string, string> = {
  PENDING: "bg-amber-50 text-amber-700 ring-amber-200",
  IN_PROGRESS: "bg-blue-50 text-blue-700 ring-blue-200",
  RESOLVED: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  COMPLETED: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  REJECTED: "bg-red-50 text-red-700 ring-red-200",
  APPROVED: "bg-purple-50 text-purple-700 ring-purple-200",
};

const getComplaintList = (response: any): Complaint[] => {
  const data = response?.data ?? response;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.complaints)) return data.complaints;
  if (Array.isArray(data?.data?.complaints)) return data.data.complaints;

  return [];
};

const getCategory = (category: Complaint["category"]) => {
  if (typeof category === "string") return category;
  return category?.name || "General";
};

const getLocation = (complaint: Complaint) => {
  const location = complaint.location;

  if (typeof location === "string") return location;
  return location?.address || location?.name || "Location unavailable";
};

const formatDate = (date?: string) => {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatStatus = (status?: string) => {
  return (status || "PENDING").replaceAll("_", " ");
};

export default function MyComplaintsPage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] =
    useState<FilterStatus>("ALL");

  const {
    data,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useMyComplaints();

  const complaints = useMemo(
    () => getComplaintList(data),
    [data]
  );

  const filteredComplaints = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return complaints.filter((complaint) => {
      const status = complaint.status?.toUpperCase();

      const matchesStatus =
        activeFilter === "ALL" || status === activeFilter;

      const matchesSearch =
        !searchValue ||
        complaint.title?.toLowerCase().includes(searchValue) ||
        complaint.description?.toLowerCase().includes(searchValue) ||
        complaint.trackingNumber?.toLowerCase().includes(searchValue) ||
        getCategory(complaint.category)
          .toLowerCase()
          .includes(searchValue);

      return matchesStatus && matchesSearch;
    });
  }, [complaints, activeFilter, search]);

  const getCount = (status: FilterStatus) => {
    if (status === "ALL") return complaints.length;

    return complaints.filter(
      (complaint) =>
        complaint.status?.toUpperCase() === status
    ).length;
  };

  const stats = [
    {
      label: "Total Complaints",
      value: complaints.length,
      color: "text-slate-900",
      icon: FileText,
      iconBg: "bg-slate-100",
    },
    {
      label: "Pending",
      value: getCount("PENDING"),
      color: "text-amber-600",
      icon: AlertCircle,
      iconBg: "bg-amber-50",
    },
    {
      label: "In Progress",
      value: getCount("IN_PROGRESS"),
      color: "text-blue-600",
      icon: RefreshCw,
      iconBg: "bg-blue-50",
    },
    {
      label: "Resolved",
      value: getCount("RESOLVED"),
      color: "text-emerald-600",
      icon: FileText,
      iconBg: "bg-emerald-50",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              My Complaints
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              View and track the complaints you have submitted.
            </p>
          </div>

          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={isFetching ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.label}
                    </p>
                    <p className={`mt-2 text-3xl font-bold ${stat.color}`}>
                      {isLoading ? "—" : stat.value}
                    </p>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.iconBg}`}>
                    <Icon size={22} className={stat.color} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Search and Filters */}
        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search complaints by title, category or tracking ID..."
              className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition ${
                  activeFilter === filter
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {filter.replaceAll("_", " ")}
                <span className="ml-2 opacity-80">
                  {isLoading ? "—" : getCount(filter)}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Complaint List */}
        <section className="space-y-4">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="h-5 w-1/3 rounded bg-slate-200" />
                <div className="mt-4 h-4 w-2/3 rounded bg-slate-100" />
                <div className="mt-5 h-4 w-1/2 rounded bg-slate-100" />
              </div>
            ))
          ) : isError ? (
            <div className="rounded-xl border border-red-200 bg-white px-6 py-12 text-center">
              <AlertCircle
                size={40}
                className="mx-auto text-red-500"
              />

              <h2 className="mt-4 text-lg font-semibold text-slate-900">
                Unable to load complaints
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Something went wrong while fetching your complaints.
                Please try again.
              </p>

              <button
                type="button"
                onClick={() => refetch()}
                className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                Try Again
              </button>
            </div>
          ) : filteredComplaints.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                <FileText size={30} className="text-slate-400" />
              </div>

              <h2 className="mt-4 text-lg font-semibold text-slate-900">
                No complaints found
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {search || activeFilter !== "ALL"
                  ? "Try changing your search or status filter."
                  : "You haven't submitted any complaints yet."}
              </p>
            </div>
          ) : (
            filteredComplaints.map((complaint) => {
              const status =
                complaint.status?.toUpperCase() || "PENDING";

              return (
                <article
                  key={complaint.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-lg font-semibold text-slate-900">
                          {complaint.title || "Untitled complaint"}
                        </h2>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
                            statusStyles[status] ||
                            "bg-slate-100 text-slate-600 ring-slate-200"
                          }`}
                        >
                          {formatStatus(status)}
                        </span>
                      </div>

                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
                        {complaint.description ||
                          "No description provided."}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-500">
                        <span className="inline-flex items-center gap-2">
                          <FileText size={15} />
                          {getCategory(complaint.category)}
                        </span>

                        <span className="inline-flex items-center gap-2">
                          <MapPin size={15} />
                          {getLocation(complaint)}
                        </span>

                        <span className="inline-flex items-center gap-2">
                          <CalendarDays size={15} />
                          {formatDate(complaint.createdAt)}
                        </span>
                      </div>

                      {complaint.trackingNumber && (
                        <p className="mt-3 text-xs font-medium text-slate-400">
                          Tracking ID: {complaint.trackingNumber}
                        </p>
                      )}
                    </div>

                    <Link
                      href={`/complaints/${complaint.id}`}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Eye size={16} />
                      View Details
                    </Link>
                  </div>
                </article>
              );
            })
          )}
        </section>

        {!isLoading && !isError && filteredComplaints.length > 0 && (
          <p className="pb-4 text-center text-sm text-slate-500">
            Showing {filteredComplaints.length} of {complaints.length} complaints
          </p>
        )}
      </div>
    </main>
  );
}
