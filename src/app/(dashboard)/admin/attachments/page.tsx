
"use client";

import { useState } from "react";


import ManagementForm, { FormField } from "@/components/admin/AdminManagementForm";
import ManagementTable from "@/components/admin/DataTable";
import { useAttachments, useCreateAttachment } from "@/hooks/attachment.hook";

const fields: FormField[] = [
  {
    name: "complaintId",
    label: "Complaint ID",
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

  const handleSubmit = (values: any) => {
    create.mutate(values, {
      onSuccess: () => setShowForm(false),
    });
  };

  if (showForm) {
    return (
      <ManagementForm
        title="Upload Attachment"
        fields={fields}
        loading={create.isPending}
        onSubmit={handleSubmit}
        onCancel={() => setShowForm(false)}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <button
          onClick={() => setShowForm(true)}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white"
        >
          + Upload Attachment
        </button>
      </div>

      <ManagementTable
        title="Attachments"
        columns={[
          { key: "complaintId", label: "Complaint ID" },
          { key: "file", label: "File" },
          { key: "createdAt", label: "Created At" },
        ]}
        data={query.data?.data ?? []}
        loading={query.isLoading}
      />
    </div>
  );
}
