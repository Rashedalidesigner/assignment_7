
"use client";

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
} from "lucide-react";

import { toast } from "@/components/ui/toast";
import { useDepartments, useStaffApplication } from "@/hooks";
import { staffApplicationSchema } from "@/validation/staff/staff";

const DEPARTMENT_ROLES = [
  { value: "DEPARTMENT_HEAD", label: "Department Head" },
  { value: "SUPERVISOR", label: "Supervisor" },
  { value: "STAFF", label: "Staff" },
  { value: "FIELD_OFFICER", label: "Field Officer" },
] as const;

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-gray-100";

type DepartmentRole =
  | "DEPARTMENT_HEAD"
  | "SUPERVISOR"
  | "STAFF"
  | "FIELD_OFFICER";

export default function ApplyStaffPage() {
  const router = useRouter();
  const { mutateAsync, isPending } = useStaffApplication();

  const {
    data: departmentsData,
    isLoading: isDepartmentsLoading,
    isError: isDepartmentsError,
  } = useDepartments();

  const departments = departmentsData?.data ?? [];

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
      if (!value.file) {
        toast.add({
          title: "Resume Required",
          description: "Please upload your resume.",
          type: "error",
        });
        return;
      }

      try {
        const response = await mutateAsync({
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
            response?.message ||
            "Your staff application has been submitted successfully.",
          type: "success",
        });

        router.push("/");
      } catch (error: any) {
        toast.add({
          title: "Application Failed",
          description:
            error?.response?.data?.message ||
            error?.message ||
            "Something went wrong. Please try again.",
          type: "error",
        });
      }
    },
  });

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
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
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
            className="space-y-5"
          >
            {/* Full Name */}
            <form.Field name="name">
              {(field) => (
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Name
                  </label>

                  <input
                    type="text"
                    className={inputClass}
                    placeholder="Enter your full name"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) =>
                      field.handleChange(e.target.value)
                    }
                  />

                  {field.state.meta.errors.map((error, i) => (
                    <p key={i} className="mt-1 text-xs text-red-500">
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
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    className={inputClass}
                    placeholder="example@email.com"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) =>
                      field.handleChange(e.target.value)
                    }
                  />

                  {field.state.meta.errors.map((error, i) => (
                    <p key={i} className="mt-1 text-xs text-red-500">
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
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Department
                  </label>

                  <select
                    className={inputClass}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) =>
                      field.handleChange(e.target.value)
                    }
                    disabled={
                      isDepartmentsLoading || isDepartmentsError
                    }
                  >
                    <option value="">
                      {isDepartmentsLoading
                        ? "Loading departments..."
                        : isDepartmentsError
                          ? "Unable to load departments"
                          : "Select your department"}
                    </option>

                    {departments.map(
                      (department: {
                        id: string;
                        name: string;
                      }) => (
                        <option
                          key={department.id}
                          value={department.id}
                        >
                          {department.name}
                        </option>
                      )
                    )}
                  </select>

                  {isDepartmentsError && (
                    <p className="mt-1 text-xs text-red-500">
                      Failed to load departments. Please refresh.
                    </p>
                  )}

                  {field.state.meta.errors.map((error, i) => (
                    <p key={i} className="mt-1 text-xs text-red-500">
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
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Department Role
                  </label>

                  <select
                    className={inputClass}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) =>
                      field.handleChange(e.target.value)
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

                  {field.state.meta.errors.map((error, i) => (
                    <p key={i} className="mt-1 text-xs text-red-500">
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
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Address
                  </label>

                  <textarea
                    rows={3}
                    className={inputClass}
                    placeholder="Enter your current address"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) =>
                      field.handleChange(e.target.value)
                    }
                  />

                  {field.state.meta.errors.map((error, i) => (
                    <p key={i} className="mt-1 text-xs text-red-500">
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
                    Upload Resume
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
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onBlur={field.handleBlur}
                      onChange={(e) => {
                        const file = e.target.files?.[0];

                        if (!file) return;

                        const allowedTypes = [
                          "application/pdf",
                          "application/msword",
                          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                        ];

                        if (!allowedTypes.includes(file.type)) {
                          toast.add({
                            title: "Invalid File",
                            description:
                              "Only PDF, DOC and DOCX files are allowed.",
                            type: "error",
                          });
                          e.target.value = "";
                          return;
                        }

                        if (file.size > 5 * 1024 * 1024) {
                          toast.add({
                            title: "File Too Large",
                            description:
                              "Resume must be smaller than 5MB.",
                            type: "error",
                          });
                          e.target.value = "";
                          return;
                        }

                        field.handleChange(file);
                      }}
                    />
                  </label>

                  {field.state.value && (
                    <p className="mt-2 flex items-center gap-2 text-xs text-green-600">
                      <FileText size={15} />
                      {field.state.value.name}
                    </p>
                  )}

                  {field.state.meta.errors.map((error, i) => (
                    <p key={i} className="mt-1 text-xs text-red-500">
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
                isDepartmentsError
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
