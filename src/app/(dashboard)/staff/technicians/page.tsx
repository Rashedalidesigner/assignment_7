
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Users,
  Wrench,
  Mail,
  Phone,
  Loader2,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import { useGetMe } from "@/hooks";
import { useTechnicians } from "@/hooks/technician.hook";
import { getErrorMessage } from "@/util/showError"; 

type DataRecord = Record<string, unknown>;

type Technician = DataRecord & {
  id?: string;
  name?: string;
  email?: string;
  phone?: string;
  departmentId?: string;
  specialization?: string;
  skills?: string;
  isActive?: boolean;
  department?: DataRecord;
  user?: DataRecord;
};

function isRecord(value: unknown): value is DataRecord {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function getArray(result: unknown): Technician[] {
  if (!isRecord(result)) return [];

  const data = result.data;

  let value: unknown;

  if (isRecord(data)) {
    value =
      data.data ??
      data.results ??
      data.technicians;
  } else {
    value = data;
  }

  value ??= result.results ?? result.technicians;

  if (!Array.isArray(value)) return [];

  return value.filter(isRecord) as Technician[];
}

function getUser(result: unknown): DataRecord | null {
  if (!isRecord(result)) return null;

  const data = result.data;

  if (isRecord(data)) {
    if (isRecord(data.user)) return data.user;
    return data;
  }

  if (isRecord(result.user)) return result.user;

  return result;
}

function getText(value: unknown): string {
  if (
    typeof value === "string" ||
    typeof value === "number"
  ) {
    return String(value);
  }

  return "";
}

function getNestedId(value: unknown): string {
  if (!isRecord(value)) return "";
  return getText(value.id);
}

function getTechnicianUser(
  technician: Technician
): DataRecord {
  return isRecord(technician.user)
    ? technician.user
    : technician;
}

function isTechnicianActive(
  technician: Technician
): boolean {
  const user = getTechnicianUser(technician);

  return (
    user.isActive !== false &&
    technician.isActive !== false
  );
}

export default function StaffTechniciansPage() {
  const [search, setSearch] = useState("");

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useTechnicians();

  const {
    data: userData,
    isLoading: isUserLoading,
    isError: isUserError,
    error: userError,
    refetch: refetchUser,
    isFetching: isUserFetching,
  } = useGetMe();

  const user = useMemo(
    () => getUser(userData),
    [userData]
  );

  const departmentId = useMemo(() => {
    const membership = isRecord(user?.departmentMembership)
      ? user.departmentMembership
      : null;

    const department = isRecord(user?.department)
      ? user.department
      : null;

    return (
      getText(membership?.departmentId) ||
      getText(department?.id)
    );
  }, [user]);

  const technicians = useMemo(
    () => getArray(data),
    [data]
  );

  const departmentTechnicians = useMemo(() => {
    return technicians.filter((technician) => {
      const technicianDepartment =
        getText(technician.departmentId) ||
        getNestedId(technician.department);

      return (
        !departmentId ||
        technicianDepartment === departmentId
      );
    });
  }, [technicians, departmentId]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return departmentTechnicians;

    return departmentTechnicians.filter((technician) => {
      const technicianUser =
        getTechnicianUser(technician);

      const searchableValues = [
        technician.name,
        technicianUser.name,
        technician.email,
        technicianUser.email,
        technician.phone,
        technicianUser.phone,
        technician.specialization,
        technician.skills,
      ];

      return searchableValues.some((value) =>
        getText(value).toLowerCase().includes(query)
      );
    });
  }, [departmentTechnicians, search]);

  const activeTechnicians = useMemo(
    () =>
      filtered.filter(isTechnicianActive).length,
    [filtered]
  );

  const handleRetry = () => {
    void refetch();
    void refetchUser();
  };

  const loading = isLoading || isUserLoading;

  const hasError = isError || isUserError;

  const fetching = isFetching || isUserFetching;

  if (loading) {
    return (
      <div className="flex min-h-87.5 items-center justify-center">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Loader2 size={20} className="animate-spin" />
          Loading technicians...
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="rounded-2xl border bg-white p-10 text-center">
        <AlertCircle
          size={35}
          className="mx-auto mb-3 text-red-500"
        />

        <h2 className="font-semibold text-red-600">
          Failed to load technicians
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {isError
            ? getErrorMessage(error)
            : getErrorMessage(userError)}
        </p>

        <button
          type="button"
          onClick={handleRetry}
          disabled={fetching}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={fetching ? "animate-spin" : ""}
          />
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-sm text-gray-500">
          Staff / Department
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Technicians
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          View technicians working in your department.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border bg-white p-5">
          <Users className="mb-3 text-blue-600" />

          <p className="text-sm text-gray-500">
            Total Technicians
          </p>

          <h2 className="mt-1 text-3xl font-bold">
            {filtered.length}
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-5">
          <Wrench className="mb-3 text-green-600" />

          <p className="text-sm text-gray-500">
            Active Technicians
          </p>

          <h2 className="mt-1 text-3xl font-bold">
            {activeTechnicians}
          </h2>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
          placeholder="Search technicians..."
          className="w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-black"
        />
      </div>

      {/* Technician List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border bg-white p-12 text-center text-sm text-gray-500">
          <Users
            size={35}
            className="mx-auto mb-3 text-gray-300"
          />

          {search
            ? "No matching technicians found."
            : "No technicians found in your department."}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((technician, index) => {
            const technicianUser =
              getTechnicianUser(technician);

            const name =
              getText(technicianUser.name) ||
              getText(technician.name) ||
              "Technician";

            const email =
              getText(technicianUser.email) ||
              getText(technician.email) ||
              "No email";

            const phone =
              getText(technicianUser.phone) ||
              getText(technician.phone) ||
              "No phone";

            const specialization =
              getText(technician.specialization) ||
              getText(technician.skills) ||
              "Field Technician";

            const active =
              isTechnicianActive(technician);

            return (
              <div
                key={getText(technician.id) || index}
                className="rounded-2xl border bg-white p-5 transition hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-lg font-bold">
                    {name.charAt(0).toUpperCase()}
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      active
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {active ? "Active" : "Inactive"}
                  </span>
                </div>

                <h3 className="mt-4 wrap-break-word font-bold">
                  {name}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {specialization}
                </p>

                <div className="mt-5 space-y-3 border-t pt-4 text-sm text-gray-500">
                  <p className="flex min-w-0 items-center gap-2">
                    <Mail
                      size={16}
                      className="shrink-0"
                    />
                    <span className="break-all">
                      {email}
                    </span>
                  </p>

                  <p className="flex items-center gap-2">
                    <Phone
                      size={16}
                      className="shrink-0"
                    />
                    <span className="break-all">
                      {phone}
                    </span>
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
