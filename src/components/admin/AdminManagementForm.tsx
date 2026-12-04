
"use client";

import { useEffect, useState } from "react";
import {
  X,
  Save,
  Loader2,
  Plus,
  Pencil,
} from "lucide-react";

export type FormField = {
  name: string;
  label: string;
  type?:
    | "text"
    | "email"
    | "number"
    | "textarea"
    | "select"
    | "file";
  placeholder?: string;
  required?: boolean;
  options?: {
    label: string;
    value: string;
  }[];
};

type ManagementFormProps = {
  title: string;
  fields: FormField[];
  initialData?: Record<string, any> | null;
  loading?: boolean;
  submitText?: string;
  onSubmit: (values: Record<string, any>) => void;
  onCancel: () => void;
};

export default function ManagementForm({
  title,
  fields,
  initialData,
  loading = false,
  submitText,
  onSubmit,
  onCancel,
}: ManagementFormProps) {
  const [values, setValues] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isEdit = Boolean(initialData);

  // Reset form when opening Create/Edit or changing the record.
  useEffect(() => {
    const initialValues: Record<string, any> = {};

    fields.forEach((field) => {
      initialValues[field.name] =
        initialData?.[field.name] ?? "";
    });

    setValues(initialValues);
    setErrors({});
  }, [initialData]);

  const changeValue = (
    name: string,
    value: string | number | File | null
  ) => {
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};

    fields.forEach((field) => {
      if (
        field.required &&
        (values[field.name] === undefined ||
          values[field.name] === null ||
          values[field.name] === "")
      ) {
        newErrors[field.name] = `${field.label} is required`;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(values);
  };

  const renderField = (field: FormField) => {
    const commonClass =
      "w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

    switch (field.type) {
      case "textarea":
        return (
          <textarea
            rows={4}
            name={field.name}
            placeholder={field.placeholder}
            required={field.required}
            value={values[field.name] ?? ""}
            onChange={(e) =>
              changeValue(field.name, e.target.value)
            }
            className={commonClass}
          />
        );

      case "select":
        return (
          <select
            name={field.name}
            required={field.required}
            value={values[field.name] ?? ""}
            onChange={(e) =>
              changeValue(field.name, e.target.value)
            }
            className={commonClass}
          >
            <option value="">Select {field.label}</option>

            {field.options?.map((option) => (
              <option
                key={option.value}
                value={option.value}
              >
                {option.label}
              </option>
            ))}
          </select>
        );

      case "file":
        return (
          <input
            type="file"
            name={field.name}
            required={field.required && !isEdit}
            onChange={(e) =>
              changeValue(
                field.name,
                e.target.files?.[0] ?? null
              )
            }
            className={commonClass}
          />
        );

      default:
        return (
          <input
            type={field.type ?? "text"}
            name={field.name}
            placeholder={field.placeholder}
            required={field.required}
            value={values[field.name] ?? ""}
            onChange={(e) => {
              const value =
                field.type === "number"
                  ? e.target.value === ""
                    ? ""
                    : Number(e.target.value)
                  : e.target.value;

              changeValue(field.name, value);
            }}
            className={commonClass}
          />
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between border-b bg-white px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
              {isEdit ? (
                <Pencil size={20} />
              ) : (
                <Plus size={20} />
              )}
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {title}
              </h2>
              <p className="text-sm text-gray-500">
                {isEdit
                  ? "Update existing information"
                  : "Add new information"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2">
            {fields.map((field) => (
              <div
                key={field.name}
                className={
                  field.type === "textarea"
                    ? "sm:col-span-2"
                    : ""
                }
              >
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  {field.label}

                  {field.required && (
                    <span className="ml-1 text-red-500">
                      *
                    </span>
                  )}
                </label>

                {renderField(field)}

                {errors[field.name] && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors[field.name]}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 flex justify-end gap-3 border-t bg-white px-6 py-4">
            <button
              type="button"
              onClick={onCancel}
              disabled={loading}
              className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <Save size={17} />
              )}

              {loading
                ? "Saving..."
                : submitText ??
                  (isEdit ? "Update" : "Create")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
