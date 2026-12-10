
"use client";

import { useState } from "react";

import ManagementForm, {
  type FormField,
} from "@/components/admin/AdminManagementForm";

import ManagementTable from "@/components/admin/DataTable";

import {
  useAttachments,
  useCreateAttachment,
} from "@/hooks/attachment.hook";

import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/util/showError"; 

import {
  AlertCircle,
  Loader2,
  RefreshCw,
} from "lucide-react";

type AttachmentValues = {
  complaintId: string;
  file: File | null;
};

const fields: FormField[] = [
  {
    name: "complaintId",
    label: "Complaint ID",
    type: "text",
    required: true,
  },
  {
    name: "file",
    label: "Attachment",
    type: "file",
    required: true,
  },
];

export default function AttachmentsPage() {
  const [showForm, setShowForm] = useState(false);

  const query = useAttachments();
  const create = useCreateAttachment();

  const handleSubmit = (values: AttachmentValues) => {
    if (!values.complaintId.trim()) {
      toast.add({
        title: "Validation error",
        description: "Complaint ID is required.",
        type: "error",
      });
      return;
    }

    if (!(values.file instanceof File)) {
      toast.add({
        title: "Validation error",
        description: "Please select an attachment file.",
        type: "error",
      });
      return;
    }

    create.mutate(
      {
        complaintId: values.complaintId.trim(),
        file: values.file,
      },
      {
      onSuccess: () => {
        toast.add({
          title: "Upload successful",
          description: "Attachment has been uploaded successfully.",
          type: "success",
        });

        setShowForm(false);
        void query.refetch();
      },
      onError: (error: unknown) => {
        toast.add({
          title: "Upload failed",
          description: getErrorMessage(error),
          type: "error",
        });
      },
    });
  };

  if (showForm) {
    return (
      <div className="space-y-4">
        <ManagementForm
          title="Upload Attachment"
          fields={fields}
          loading={create.isPending}
          onSubmit={(values) =>
            handleSubmit(values as AttachmentValues)
          }
          onCancel={() => setShowForm(false)}
        />

        {create.isError && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />

              <div>
                <p className="font-semibold text-red-700">
                  Upload failed
                </p>
                <p className="mt-1 text-sm text-red-600">
                  {getErrorMessage(create.error)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {query.isError && (
        <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />

            <div>
              <p className="font-semibold text-red-700">
                Failed to load attachments
              </p>
              <p className="mt-1 text-sm text-red-600">
                {getErrorMessage(query.error)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void query.refetch()}
            disabled={query.isFetching}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              className={`h-4 w-4 ${
                query.isFetching ? "animate-spin" : ""
              }`}
            />
            Retry
          </button>
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700 disabled:opacity-60"
          disabled={create.isPending}
        >
          + Upload Attachment
        </button>
      </div>

      {query.isLoading ? (
        <div className="flex items-center justify-center gap-2 py-10 text-gray-500">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span className="text-sm">Loading attachments...</span>
        </div>
      ) : (
        <ManagementTable
          title="Attachments"
          columns={[
            {
              key: "complaintId",
              label: "Complaint ID",
            },
            {
              key: "file",
              label: "File",
              render: (item) => {
                const fileUrl =
                  typeof item.file === "string" ? item.file : "";

                return fileUrl ? (
                  <a
                    href={fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline hover:text-blue-800"
                  >
                    View attachment
                  </a>
                ) : (
                  <span className="text-gray-400">No file</span>
                );
              },
            },
            {
              key: "createdAt",
              label: "Created At",
            },
          ]}
          data={query.data?.data ?? []}
          loading={query.isLoading}
        />
      )}
    </div>
  );
}
