
"use client";


import ManagementPage from "@/components/admin/adminManagement";
import { FormField } from "@/components/admin/AdminManagementForm";
import { useAssignments, useCreateAssignment, useDeleteAssignment, useUpdateAssignment } from "@/hooks/assignment.hook";
import { useComplaints } from "@/hooks/complaint.hook";
import { useTechnicians } from "@/hooks/technician.hook";

export default function AssignmentsPage() {
  const query = useAssignments();
  const technicianQuery = useTechnicians();
  const complaintQuery = useComplaints();


  const create = useCreateAssignment();
  const update = useUpdateAssignment();
  const remove = useDeleteAssignment();

  const technicians = technicianQuery.data?.data ?? [];
  const complaints = complaintQuery.data?.data ?? [];

  const fields: FormField[] = [
    {
      name: "technicianId",
      label: "Technician",
      type: "select",
      required: true,
      options: technicians.map((item: any) => ({
        label: item.name,
        value: item.id,
      })),
    },
    {
      name: "compaintId",
      label: "Complaint",
      type: "select",
      required: true,
      options: complaints.map((item: any) => ({
        label: item.title,
        value: item.id,
      })),
    },
    {
      name: "workStatus",
      label: "Work Status",
      type: "select",
      options: [
        { label: "Pending", value: "PENDING" },
        { label: "In Progress", value: "IN_PROGRESS" },
        { label: "Completed", value: "COMPLETED" },
      ],
    },
  ];

  return (
    <ManagementPage
      title="Assignments"
      columns={[
        { key: "technicianId", label: "Technician ID" },
        { key: "compaintId", label: "Complaint ID" },
        { key: "workStatus", label: "Work Status" },
      ]}
      fields={fields}
      data={query.data?.data ?? []}
      loading={
        query.isLoading ||
        technicianQuery.isLoading ||
        complaintQuery.isLoading
      }
      isPending={create.isPending || update.isPending}
      onCreate={(values, callbacks) =>
        create.mutate(
          {
            technicianId: values.technicianId,
            compaintId: values.compaintId,
            workStatus: values.workStatus,
          },
          { onSuccess: callbacks.onSuccess }
        )
      }
      onUpdate={(id, values, callbacks) => {
        const { technicianId, workStatus } = values;

        update.mutate(
          { id, payload: { technicianId, workStatus } },
          { onSuccess: callbacks.onSuccess }
        );
      }}
      onDelete={(id) => remove.mutate(id)}
    />
  );
}
