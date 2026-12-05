"use client";

import { useMemo, useState } from "react";
import { Search, Users, Wrench, Mail, Phone } from "lucide-react";
import { useGetMe } from "@/hooks";
import { useTechnicians } from "@/hooks/technician.hook";

function getArray(result: any) {
  const value =
    result?.data?.data ??
    result?.data?.results ??
    result?.data ??
    result?.results ??
    [];
  return Array.isArray(value) ? value : [];
}

export default function StaffTechniciansPage() {
  const { data } = useTechnicians();
  const { data: userData } = useGetMe();
  const [search, setSearch] = useState("");

  const user =
    userData?.data?.user ??
    userData?.data ??
    userData?.user ??
    userData;

  const departmentId =
    user?.departmentMembership?.departmentId ??
    user?.department?.id;

  const technicians = getArray(data);

  const filtered = useMemo(
    () =>
      technicians.filter((technician) => {
        const technicianDepartment =
          technician.departmentId ?? technician.department?.id;

        const sameDepartment =
          !departmentId || technicianDepartment === departmentId;

        const query = search.toLowerCase();

        const matches = [
          technician.name,
          technician.user?.name,
          technician.email,
          technician.user?.email,
          technician.phone,
          technician.specialization,
        ]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(query));

        return sameDepartment && matches;
      }),
    [technicians, departmentId, search]
  );

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-gray-500">Staff / Department</p>
        <h1 className="mt-2 text-3xl font-bold">Technicians</h1>
        <p className="mt-2 text-sm text-gray-500">
          View technicians working in your department.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border bg-white p-5">
          <Users className="mb-3 text-blue-600" />
          <p className="text-sm text-gray-500">Total Technicians</p>
          <h2 className="mt-1 text-3xl font-bold">{filtered.length}</h2>
        </div>
        <div className="rounded-2xl border bg-white p-5">
          <Wrench className="mb-3 text-green-600" />
          <p className="text-sm text-gray-500">Active Technicians</p>
          <h2 className="mt-1 text-3xl font-bold">
            {filtered.filter((t) => t.user?.isActive !== false && t.isActive !== false).length}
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
          placeholder="Search technicians..."
          className="w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-black"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border bg-white p-12 text-center text-sm text-gray-500">
          No technicians found in your department.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((technician, index) => {
            const technicianUser = technician.user ?? technician;

            return (
              <div
                key={technician.id || index}
                className="rounded-2xl border bg-white p-5 transition hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-lg font-bold">
                    {(technicianUser.name || "T").charAt(0).toUpperCase()}
                  </div>
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                    {technicianUser.isActive === false || technician.isActive === false
                      ? "Inactive"
                      : "Active"}
                  </span>
                </div>

                <h3 className="mt-4 font-bold">
                  {technicianUser.name || "Technician"}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {technician.specialization || technician.skills || "Field Technician"}
                </p>

                <div className="mt-5 space-y-3 border-t pt-4 text-sm text-gray-500">
                  <p className="flex items-center gap-2">
                    <Mail size={16} />
                    {technicianUser.email || "No email"}
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone size={16} />
                    {technicianUser.phone || technician.phone || "No phone"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}