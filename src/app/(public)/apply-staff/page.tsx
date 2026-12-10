
"use client";

import { useRef } from "react";
import { useForm } from "@tanstack/react-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  FileText,
  Loader2,
  Upload,
  X,
} from "lucide-react";

import { toast } from "@/components/ui/toast";
import { staffApplicationSchema } from "@/validation/staff/staff";
import { useStaffApplication } from "@/hooks/staff.hook";
import { useDepartments } from "@/hooks/department.hook";
import { getErrorMessage } from "@/util/showError";

const DEPARTMENT_ROLES = [
  { value: "ZONE_HEAD", label: "Zone Head" },
  { value: "STAFF", label: "Staff" },
  { value: "FIELD_OFFICER", label: "Field Officer" },
] as const;

type DepartmentRole =
  | "ZONE_HEAD"
  | "STAFF"
  | "FIELD_OFFICER";

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-gray-100";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_EXTENSIONS = ["pdf", "doc", "docx"];

const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

interface Department {
  id: string;
  name: string;
}

export default function ApplyStaffPage() {
  const router = useRouter();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const submittingRef = useRef(false);

  const { mutateAsync, isPending } = useStaffApplication();

  const {
    data: departmentsData,
    isLoading: isDepartmentsLoading,
    isError: isDepartmentsError,
    refetch: refetchDepartments,
  } = useDepartments();

  const departments: Department[] = departmentsData?.data ?? [];

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      departmentId: "",
      departmentRole: "",
      address: "",
      file: undefined as File | undefined,
    },

    validators: {
      onSubmit: staffApplicationSchema,
    },

    onSubmit: async ({ value }) => {
      if (submittingRef.current || isPending) {
        return;
      }

      // Validate resume.
      if (!value.file) {
        toast.add({
          title: "Resume Required",
          description: "Please upload your resume before submitting.",
          type: "error",
        });
        return;
      }

      if (isDepartmentsError) {
        toast.add({
          title: "Departments Unavailable",
          description:
            "Unable to load departments. Please retry and try again.",
          type: "error",
        });
        return;
      }

      if (!value.departmentRole) {
        toast.add({
          title: "Role Required",
          description: "Please select your department role.",
          type: "error",
        });
        return;
      }

      submittingRef.current = true;

      try {
        await mutateAsync({
          name: value.name.trim(),
          email: value.email.trim(),
          departmentId: value.departmentId,
          departmentRole: value.departmentRole as DepartmentRole,
          address: value.address.trim(),
          resume: value.file,
        });

        toast.add({
          title: "Application Submitted",
          description:
            "Your staff application has been submitted successfully.",
          type: "success",
        });

        // Reset file input before navigation.
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }

        router.push("/login");
      } catch (error: unknown) {
        toast.add({
          title: "Application Failed",
          description: getErrorMessage(
            error,
            "Unable to submit your staff application. Please try again.",
          ),
          type: "error",
        });
      } finally {
        submittingRef.current = false;
      }
    },
  });

  const handleResumeChange = (
    file: File | undefined,
    onChange: (value: File | undefined) => void,
  ) => {
    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase();

    if (
      !extension ||
      !ALLOWED_EXTENSIONS.includes(extension) ||
      !ALLOWED_TYPES.includes(file.type)
    ) {
      toast.add({
        title: "Invalid File",
        description: "Only PDF, DOC and DOCX files are allowed.",
        type: "error",
      });

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      onChange(undefined);
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      toast.add({
        title: "File Too Large",
        description: "Resume must be smaller than 5MB.",
        type: "error",
      });

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      onChange(undefined);
      return;
    }

    onChange(file);
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-2xl">
        {/* Back Button */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
          {/* Header */}
          <div className="mb-8">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <BriefcaseBusiness size={28} />
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Apply as Department Staff
            </h1>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Apply to join a CityCare department. Provide your
              information and upload your resume.
            </p>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              event.stopPropagation();
              form.handleSubmit();
            }}
            className="space-y-5"
          >
            {/* Full Name */}
            <form.Field name="name">
              {(field) => (
                <div>
                  <label
                    htmlFor="staff-name"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Full Name *
                  </label>

                  <input
                    id="staff-name"
                    type="text"
                    className={inputClass}
                    placeholder="Enter your full name"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    disabled={isPending}
                    onChange={(event) =>
                      field.handleChange(event.target.value)
                    }
                  />

                  {field.state.meta.errors.map((error, index) => (
                    <p
                      key={index}
                      className="mt-1 text-xs text-red-500"
                    >
                      {String(error)}
                    </p>
                  ))}
                </div>
              )}
            </form.Field>

            {/* Email */}
            <form.Field name="email">
              {(field) => (
                <div>
                  <label
                    htmlFor="staff-email"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Email Address *
                  </label>

                  <input
                    id="staff-email"
                    type="email"
                    className={inputClass}
                    placeholder="example@email.com"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    disabled={isPending}
                    onChange={(event) =>
                      field.handleChange(event.target.value)
                    }
                  />

                  {field.state.meta.errors.map((error, index) => (
                    <p
                      key={index}
                      className="mt-1 text-xs text-red-500"
                    >
                      {String(error)}
                    </p>
                  ))}
                </div>
              )}
            </form.Field>

            {/* Department */}
            <form.Field name="departmentId">
              {(field) => (
                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <label
                      htmlFor="staff-department"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Department *
                    </label>

                    {isDepartmentsError && (
                      <button
                        type="button"
                        onClick={() => void refetchDepartments()}
                        className="text-xs font-semibold text-blue-600 hover:underline"
                      >
                        Retry
                      </button>
                    )}
                  </div>

                  <select
                    id="staff-department"
                    className={inputClass}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) =>
                      field.handleChange(event.target.value)
                    }
                    disabled={
                      isDepartmentsLoading ||
                      isDepartmentsError ||
                      isPending
                    }
                  >
                    <option value="">
                      {isDepartmentsLoading
                        ? "Loading departments..."
                        : isDepartmentsError
                          ? "Unable to load departments"
                          : departments.length === 0
                            ? "No departments available"
                            : "Select your department"}
                    </option>

                    {departments.map((department) => (
                      <option
                        key={department.id}
                        value={department.id}
                      >
                        {department.name}
                      </option>
                    ))}
                  </select>

                  {isDepartmentsError && (
                    <p role="alert" className="mt-1 text-xs text-red-500">
                      Failed to load departments. Please retry.
                    </p>
                  )}

                  {!isDepartmentsLoading &&
                    !isDepartmentsError &&
                    departments.length === 0 && (
                      <p className="mt-1 text-xs text-amber-600">
                        No departments are currently available.
                      </p>
                    )}

                  {field.state.meta.errors.map((error, index) => (
                    <p
                      key={index}
                      className="mt-1 text-xs text-red-500"
                    >
                      {String(error)}
                    </p>
                  ))}
                </div>
              )}
            </form.Field>

            {/* Department Role */}
            <form.Field name="departmentRole">
              {(field) => (
                <div>
                  <label
                    htmlFor="staff-role"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Department Role *
                  </label>

                  <select
                    id="staff-role"
                    className={inputClass}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    disabled={isPending}
                    onChange={(event) =>
                      field.handleChange(event.target.value)
                    }
                  >
                    <option value="">
                      Select your department role
                    </option>

                    {DEPARTMENT_ROLES.map((role) => (
                      <option
                        key={role.value}
                        value={role.value}
                      >
                        {role.label}
                      </option>
                    ))}
                  </select>

                  {field.state.meta.errors.map((error, index) => (
                    <p
                      key={index}
                      className="mt-1 text-xs text-red-500"
                    >
                      {String(error)}
                    </p>
                  ))}
                </div>
              )}
            </form.Field>

            {/* Address */}
            <form.Field name="address">
              {(field) => (
                <div>
                  <label
                    htmlFor="staff-address"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Address *
                  </label>

                  <textarea
                    id="staff-address"
                    rows={3}
                    className={inputClass}
                    placeholder="Enter your current address"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    disabled={isPending}
                    onChange={(event) =>
                      field.handleChange(event.target.value)
                    }
                  />

                  {field.state.meta.errors.map((error, index) => (
                    <p
                      key={index}
                      className="mt-1 text-xs text-red-500"
                    >
                      {String(error)}
                    </p>
                  ))}
                </div>
              )}
            </form.Field>

            {/* Resume Upload */}
            <form.Field name="file">
              {(field) => (
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Upload Resume *
                  </label>

                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-5 py-8 text-center transition hover:border-blue-500 hover:bg-blue-50">
                    <Upload
                      className="mb-3 text-blue-600"
                      size={28}
                    />

                    <span className="text-sm font-semibold text-gray-800">
                      {field.state.value?.name ||
                        "Choose your resume"}
                    </span>

                    <span className="mt-1 text-xs text-gray-500">
                      PDF, DOC or DOCX (Maximum 5MB)
                    </span>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      className="hidden"
                      disabled={isPending}
                      onBlur={field.handleBlur}
                      onChange={(event) => {
                        handleResumeChange(
                          event.target.files?.[0],
                          field.handleChange,
                        );
                      }}
                    />
                  </label>

                  {field.state.value && (
                    <div className="mt-2 flex items-center justify-between gap-3 rounded-lg bg-green-50 px-3 py-2">
                      <p className="flex min-w-0 items-center gap-2 text-xs text-green-700">
                        <FileText size={15} className="shrink-0" />
                        <span className="truncate">
                          {field.state.value.name}
                        </span>
                      </p>

                      {!isPending && (
                        <button
                          type="button"
                          onClick={() => {
                            field.handleChange(undefined);

                            if (fileInputRef.current) {
                              fileInputRef.current.value = "";
                            }
                          }}
                          className="shrink-0 rounded-md p-1 text-red-500 hover:bg-red-100"
                          aria-label="Remove resume"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  )}

                  {field.state.meta.errors.map((error, index) => (
                    <p
                      key={index}
                      className="mt-1 text-xs text-red-500"
                    >
                      {String(error)}
                    </p>
                  ))}
                </div>
              )}
            </form.Field>

            {/* Information */}
            <div className="rounded-xl bg-blue-50 p-4">
              <p className="text-sm leading-6 text-blue-800">
                Your application will be reviewed by the CityCare
                administration team. If approved, your login
                credentials will be sent to your email.
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={
                isPending ||
                isDepartmentsLoading ||
                isDepartmentsError ||
                departments.length === 0
              }
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  Submitting...
                </>
              ) : (
                <>
                  Submit Application
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
