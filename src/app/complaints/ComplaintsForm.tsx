
"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  FileText,
  MapPin,
  Upload,
  X,
} from "lucide-react";

const categories = [
  { value: "WMD", label: "Waste Management" },
  { value: "RID", label: "Roads & Infrastructure" },
  { value: "EPD", label: "Environmental Protection" },
  { value: "WATER", label: "Water & Drainage" },
  { value: "LIGHT", label: "Street Lighting" },
  { value: "SAFETY", label: "Public Safety" },
];

interface ComplaintFormData {
  subject: string;
  categoryId: string;
  description: string;
  address: string;
  priority: string;
}

export default function ComplaintsForm() {
  const searchParams = useSearchParams();

  const service = searchParams.get("service") || "";

  const [form, setForm] = useState<ComplaintFormData>({
    subject: "",
    categoryId: service,
    description: "",
    address: "",
    priority: "MEDIUM",
  });

  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const updateField = (
    name: keyof ComplaintFormData,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "application/pdf",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Only JPG, PNG, WEBP and PDF files are allowed.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      return;
    }

    setError("");
    setFile(selectedFile);
  };

  const removeFile = () => {
    setFile(null);
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (
      !form.subject.trim() ||
      !form.categoryId ||
      !form.description.trim() ||
      !form.address.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    setLoading(true);

    try {
      /*
       * API INTEGRATION REQUIRED
       *
       * Connect your existing create complaint mutation here.
       *
       * Suggested payload:
       * {
       *   subject: form.subject,
       *   categoryId: form.categoryId,
       *   description: form.description,
       *   address: form.address,
       *   priority: form.priority
       * }
       *
       * Upload `file` through your attachment API.
       *
       * Do not send the category code as categoryId if your
       * backend expects a database UUID.
       */

      console.log("Complaint data:", form);
      console.log("Attachment:", file);

      setError(
        "Complaint API is not connected yet. Connect your create complaint mutation to submit this form."
      );
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

 

return (
  <main className="bg-transparent px-0 py-0">
    <div className="mx-auto max-w-2xl">

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">

        {/* Form Header */}
        <div className="border-b border-zinc-100 bg-linear-to-r from-zinc-950 to-zinc-800 px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
              <FileText size={21} />
            </div>

            <div>
              <h2 className="text-lg font-bold">
                Submit a Complaint
              </h2>
              <p className="mt-0.5 text-xs text-zinc-300">
                Help us improve your community
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6">

          {/* Error */}
          {error && (
            <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-100 bg-red-50 p-3 text-xs text-red-600">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            <div className="grid gap-4 sm:grid-cols-2">

              {/* Subject */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
                  Complaint Title *
                </label>
                <input
                  required
                  value={form.subject}
                  onChange={(e) => updateField("subject", e.target.value)}
                  placeholder="Enter complaint title"
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2.5 text-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:ring-2 focus:ring-zinc-900/5"
                />
              </div>

              {/* Category */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
                  Service Category *
                </label>
                <select
                  required
                  value={form.categoryId}
                  onChange={(e) => updateField("categoryId", e.target.value)}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2.5 text-sm outline-none transition focus:border-zinc-900 focus:bg-white"
                >
                  <option value="">Choose category</option>
                  {categories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Location */}
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-zinc-700">
                  <MapPin size={13} />
                  Location *
                </label>
                <input
                  required
                  value={form.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  placeholder="Area, street or ward"
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2.5 text-sm outline-none transition focus:border-zinc-900 focus:bg-white"
                />
              </div>

              {/* Priority */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
                  Priority Level
                </label>
                <select
                  value={form.priority}
                  onChange={(e) => updateField("priority", e.target.value)}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2.5 text-sm outline-none transition focus:border-zinc-900 focus:bg-white"
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                  <option value="URGENT">Urgent</option>
                </select>
              </div>

            </div>

            {/* Description */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
                Description *
              </label>
              <textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) => updateField("description", e.target.value)}
                placeholder="Briefly explain the problem..."
                className="w-full resize-none rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2.5 text-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white"
              />
            </div>

            {/* Attachment */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
                Attachment <span className="font-normal text-zinc-400">(Optional)</span>
              </label>

              <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-zinc-300 bg-zinc-50/50 px-4 py-3 transition hover:border-zinc-500 hover:bg-zinc-50">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-sm">
                  <Upload size={17} className="text-zinc-600" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-zinc-700">
                    {file ? file.name : "Upload image or document"}
                  </p>
                  <p className="mt-0.5 text-[11px] text-zinc-400">
                    JPG, PNG or PDF · Maximum 5 MB
                  </p>
                </div>

                <span className="text-xs font-semibold text-zinc-700">
                  Browse
                </span>

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,application/pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-3 border-t border-zinc-100 pt-4">
              <Link
                href="/services"
                className="text-xs font-semibold text-zinc-500 transition hover:text-zinc-950"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-zinc-800 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Submit Complaint"}
                <ArrowLeft className="rotate-180" size={15} />
              </button>
            </div>

          </form>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-zinc-400">
        Your complaint will be reviewed by the responsible city department.
      </p>

    </div>
  </main>
);


}
