
"use client";

import { useState } from "react";
import ManagementForm, { FormField } from "./AdminManagementForm";
import ManagementTable from "./DataTable";


type Props = {
  title: string;
  columns: { key: string; label: string }[];
  fields: FormField[];
  data: any[];
  loading?: boolean;
  isPending?: boolean;
  onCreate: (values: any, callbacks: { onSuccess: () => void }) => void;
  onUpdate?: (
    id: string,
    values: any,
    callbacks: { onSuccess: () => void }
  ) => void;
  onDelete?: (id: string) => void;
  onApprove?: (id: string) => void;
};

export default function ManagementPage({
  title,
  columns,
  fields,
  data,
  loading,
  isPending,
  onCreate,
  onUpdate,
  onDelete,
  onApprove,
}: Props) {
  const [selected, setSelected] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);

  const closeForm = () => {
    setShowForm(false);
    setSelected(null);
  };

  const handleSubmit = (values: any) => {
    if (selected && onUpdate) {
      onUpdate(selected.id, values, { onSuccess: closeForm });
      return;
    }

    onCreate(values, { onSuccess: closeForm });
  };

  const handleDelete = (id: string) => {
    if (confirm(`Are you sure you want to delete this ${title.toLowerCase()}?`)) {
      onDelete?.(id);
    }
  };

  return (
    <div className="space-y-6">
      {showForm ? (
        <ManagementForm
          title={selected ? `Update ${title}` : `Create ${title}`}
          fields={fields}
          initialData={selected ?? {}}
          isPending={Boolean(isPending)}
          onSubmit={handleSubmit}
          onCancel={closeForm}
        />
      ) : (
        <>
          <div className="flex justify-end">
            <button
              onClick={() => {
                setSelected(null);
                setShowForm(true);
              }}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white"
            >
              + Create {title}
            </button>
          </div>

          <ManagementTable
            title={title}
            columns={columns}
            data={data}
            loading={loading}
            onEdit={
              onUpdate
                ? (item) => {
                    setSelected(item);
                    setShowForm(true);
                  }
                : undefined
            }
            onDelete={onDelete ? handleDelete : undefined}
            onApprove={onApprove}
          />
        </>
      )}
    </div>
  );
}
