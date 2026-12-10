
"use client";

import { useEffect, useState } from "react";
import {
  FileText,
  ImagePlus,
  X,
  Upload,
} from "lucide-react";
import { toast } from "@/components/ui/toast";

export interface FormOption {
  label: string;
  value: string;
}

export interface FormField {
  name: string;
  label: string;
  type?:
    | "text"
    | "email"
    | "number"
    | "textarea"
    | "select"
    | "file"
    | "image";
  required?: boolean;
  placeholder?: string;
  options?: FormOption[];
  accept?: string;
}

interface ManagementFormProps {
  title: string;
  fields: FormField[];
  initialValues?: Record<string, unknown>;
  loading?: boolean;
  onSubmit: (values: Record<string, any>) => void | Promise<void>;
  onCancel: () => void;
}

export default function ManagementForm({
  title,
  fields,
  initialValues = {},
  loading = false,
  onSubmit,
  onCancel,
}: ManagementFormProps) {
  const [values, setValues] = useState<Record<string, any>>({});
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  // Initialize form values
  useEffect(() => {
    const initial: Record<string, any> = {};
    const initialPreviews: Record<string, string> = {};

    fields.forEach((field) => {
      const value = initialValues[field.name];

      initial[field.name] =
        field.type === "file" || field.type === "image"
          ? null
          : value ?? "";

      if (
        (field.type === "file" || field.type === "image") &&
        typeof value === "string" &&
        value
      ) {
        initialPreviews[field.name] = value;
      }
    });

    setValues(initial);
    setPreviews(initialPreviews);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fields, initialValues]);

  // Cleanup blob URLs on unmount
  useEffect(() => {
    return () => {
      Object.values(previews).forEach((url) => {
        if (url.startsWith("blob:")) {
          URL.revokeObjectURL(url);
        }
      });
    };
  }, [previews]);

  const handleChange = (name: string, value: any) => {
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (name: string, file?: File) => {
    setValues((prev) => ({
      ...prev,
      [name]: file ?? null,
    }));

    setPreviews((prev) => {
      const oldUrl = prev[name];

      if (oldUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(oldUrl);
      }

      if (!file) {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      }

      return {
        ...prev,
        [name]: URL.createObjectURL(file),
      };
    });
  };

  const removeFile = (name: string) => {
    handleFileChange(name, undefined);
  };

  // Submit form
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (loading || submitting) return;

    const missingField = fields.find((field) => {
      if (!field.required) return false;

      const value = values[field.name];

      if (field.type === "file" || field.type === "image") {
        return !value && !previews[field.name];
      }

      return value === undefined || value === null || value === "";
    });

    if (missingField) {
      toast.add({
        title: "Validation Failed",
        description: `${missingField.label} is required.`,
        type: "error",
      });

      return;
    }

    const payload: Record<string, any> = {};

    fields.forEach((field) => {
      const value = values[field.name];

      payload[field.name] =
        field.type === "number" && value !== ""
          ? Number(value)
          : value;
    });

    try {
      setSubmitting(true);

      await onSubmit(payload);
    } catch {
      // Parent component should handle backend error toast.
    } finally {
      setSubmitting(false);
    }
  };

  const isLoading = loading || submitting;

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-xl bg-white p-6 shadow-sm"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">
          {title}
        </h2>

        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-50"
        >
          <X size={20} />
        </button>
      </div>

      {/* Fields */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {fields.map((field) => (
          <div
            key={field.name}
            className={
              field.type === "textarea" || field.type === "image"
                ? "md:col-span-2"
                : ""
            }
          >
            <label className="mb-2 block text-sm font-medium text-gray-700">
              {field.label}

              {field.required && (
                <span className="ml-1 text-red-500">*</span>
              )}
            </label>

            {/* Textarea */}
            {field.type === "textarea" ? (
              <textarea
                value={values[field.name] ?? ""}
                onChange={(e) =>
                  handleChange(field.name, e.target.value)
                }
                placeholder={field.placeholder}
                required={field.required}
                disabled={isLoading}
                rows={4}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 disabled:bg-gray-100"
              />
            ) : field.type === "select" ? (
              /* Select */
              <select
                value={values[field.name] ?? ""}
                onChange={(e) =>
                  handleChange(field.name, e.target.value)
                }
                required={field.required}
                disabled={isLoading}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 disabled:bg-gray-100"
              >
                <option value="">
                  Select {field.label}
                </option>

                {field.options?.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </option>
                ))}
              </select>
            ) : field.type === "file" || field.type === "image" ? (
              /* File and Image Upload */
              <div className="space-y-3">
                {previews[field.name] && (
                  <div className="relative w-fit">
                    {field.type === "image" ? (
                      <img
                        src={previews[field.name]}
                        alt={field.label}
                        className="h-32 w-32 rounded-lg border object-cover"
                      />
                    ) : (
                      <div className="flex items-center gap-2 rounded-lg border p-3">
                        <FileText size={22} />

                        <span className="max-w-48 truncate text-sm">
                          {values[field.name]?.name || "Existing file"}
                        </span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => removeFile(field.name)}
                      disabled={isLoading}
                      className="absolute -right-2 -top-2 rounded-full bg-red-600 p-1 text-white"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}

                <label
                  className={`flex items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 p-5 text-sm text-gray-600 transition ${
                    isLoading
                      ? "cursor-not-allowed opacity-50"
                      : "cursor-pointer hover:border-blue-500 hover:bg-blue-50"
                  }`}
                >
                  {field.type === "image" ? (
                    <ImagePlus size={20} />
                  ) : (
                    <Upload size={20} />
                  )}

                  <span>
                    {values[field.name] instanceof File
                      ? values[field.name].name
                      : "Choose file"}
                  </span>

                  <input
                    type="file"
                    accept={
                      field.accept ??
                      (field.type === "image" ? "image/*" : undefined)
                    }
                    required={
                      field.required &&
                      !previews[field.name] &&
                      !values[field.name]
                    }
                    disabled={isLoading}
                    className="hidden"
                    onChange={(e) => {
                      handleFileChange(
                        field.name,
                        e.target.files?.[0]
                      );

                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
            ) : (
              /* Text, Email, Number */
              <input
                type={field.type ?? "text"}
                value={values[field.name] ?? ""}
                onChange={(e) =>
                  handleChange(field.name, e.target.value)
                }
                placeholder={field.placeholder}
                required={field.required}
                disabled={isLoading}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 disabled:bg-gray-100"
              />
            )}
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          className="rounded-lg border px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isLoading}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Submitting..." : "Submit"}
        </button>
      </div>
    </form>
  );
}
