"use client";

import { useState } from "react";

import ManagementForm, {
  FormField,
} from "@/components/admin/AdminManagementForm";
import ManagementTable from "@/components/admin/DataTable";
import {
  useApproveTechnician,
  useDeleteTechnician,
  useTechnicianApplication,
  useTechnicians,
} from "@/hooks/technician.hook";

const fields: FormField[] = [
  { name: "name", label: "Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone", required: true },
  { name: "department", label: "Department", required: true },
  {
    name: "experienceYears",
    label: "Experience Years",
    type: "number",
    required: true,
  },
  {
    name: "specialization",
    label: "Specialization",
    required: true,
  },
];

export default function TechniciansPage() {
  const [showForm, setShowForm] = useState(false);

  const query = useTechnicians();
  const application = useTechnicianApplication();
  const approve = useApproveTechnician();
  const remove = useDeleteTechnician();

  const handleSubmit = (values: any) => {
    application.mutate(values, {
      onSuccess: () => setShowForm(false),
    });
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this technician?")) {
      remove.mutate(id);
    }
  };

  if (showForm) {
    return (
      <ManagementForm
        title="Technician Application"
        fields={fields}
        loading={application.isPending}
        onSubmit={handleSubmit}
        onCancel={() => setShowForm(false)}
      />
    );
  }
  // console.log(query.data?.data)
  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <button
          onClick={() => setShowForm(true)}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white"
        >
          + New Technician Application
        </button>
      </div>

      <ManagementTable
        title="Technicians Management"
        columns={[
          { key: "user.name", label: "Name" },
          { key: "user.email", label: "Email" },
          { key: "user.phone", label: "Phone" },
          { key: "specialization", label: "Specialization" },
          { key: "experienceYears", label: "Experience" },
          {key:"zone.name",label:"Zone"},
          {key:"user.Status",label:"Status"}
        ]}
        data={query.data?.data ?? []}
        loading={query.isLoading}
        onApprove={(id) => approve.mutate(id)}
        onDelete={(id) => handleDelete(id)}
      />
    </div>
  );
}
