
"use client";

import {
  Users,
  MessageSquare,
  UserCheck,
  Wrench,
  ClipboardList,
  MapPin,
} from "lucide-react";

import {
  useStaff,
  useTechnicians,
  useComplaints,
  useAssignments,
  useLocations,
} from "@/hooks";

export default function AdminDashboard() {
  const staff = useStaff();
  const technicians = useTechnicians();
  const complaints = useComplaints();
  const assignments = useAssignments();
  const locations = useLocations();

  const stats = [
    {
      title: "Total Staff",
      value: staff.data?.data?.length ?? 0,
      icon: UserCheck,
    },
    {
      title: "Technicians",
      value: technicians.data?.data?.length ?? 0,
      icon: Wrench,
    },
    {
      title: "Complaints",
      value: complaints.data?.data?.length ?? 0,
      icon: MessageSquare,
    },
    {
      title: "Assignments",
      value: assignments.data?.data?.length ?? 0,
      icon: ClipboardList,
    },
    {
      title: "Locations",
      value: locations.data?.data?.length ?? 0,
      icon: MapPin,
    },
  ];

  const loading =
    staff.isLoading ||
    technicians.isLoading ||
    complaints.isLoading ||
    assignments.isLoading ||
    locations.isLoading;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Welcome to your CityCare administration panel.
        </p>
      </div>

      {loading ? (
        <div className="rounded-xl bg-white p-10 text-center text-slate-500">
          Loading dashboard...
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    {item.title}
                  </p>
                  <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                    <Icon size={22} />
                  </div>
                </div>

                <h2 className="mt-4 text-3xl font-bold text-slate-900">
                  {item.value}
                </h2>
              </div>
            );
          })}
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Recent Complaints
        </h2>

        {complaints.isLoading ? (
          <p className="py-8 text-center text-slate-500">Loading...</p>
        ) : complaints.isError ? (
          <p className="py-8 text-center text-red-500">
            Failed to load complaints.
          </p>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <p className="text-sm text-slate-500">
              Total complaints: {complaints.data?.data?.length ?? 0}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
