
"use client";


import ManagementPage from "@/components/admin/adminManagement";
import { FormField } from "@/components/admin/AdminManagementForm";
import { useCategories } from "@/hooks/category.hook";
import { useComplaints, useCreateComplaint, useDeleteComplaint, useUpdateComplaint } from "@/hooks/complaint.hook";
import { useDepartments } from "@/hooks/department.hook";
import { useLocations } from "@/hooks/location.hook";


export default function ComplaintsPage() {
  const query = useComplaints();
  const categoryQuery = useCategories();
  const locationQuery = useLocations();
  const departmentQuery = useDepartments();

  const create = useCreateComplaint();
  const update = useUpdateComplaint();
  const remove = useDeleteComplaint();

  const categories = categoryQuery.data?.data ?? [];
  const locations = locationQuery.data?.data ?? [];
  const departments = departmentQuery.data?.data ?? [];

  const fields: FormField[] = [
    { name: "title", label: "Title", required: true },
    { name: "citizenId", label: "Citizen ID", required: true },
    {
      name: "description",
      label: "Description",
      type: "textarea",
      required: true,
    },
    {
      name: "categoryId",
      label: "Category",
      type: "select",
      required: true,
      options: categories.map((item: any) => ({
        label: item.name,
        value: item.id,
      })),
    },
    {
      name: "locationId",
      label: "Location",
      type: "select",
      required: true,
      options: locations.map((item: any) => ({
        label: item.name,
        value: item.id,
      })),
    },
    {
      name: "departmentId",
      label: "Department",
      type: "select",
      required: true,
      options: departments.map((item: any) => ({
        label: item.name,
        value: item.id,
      })),
    },
  ];

  return (
    <ManagementPage
      title="Complaints"
      columns={[
        { key: "title", label: "Title" },
        { key: "status", label: "Status" },
        { key: "priority", label: "Priority" },
      ]}
      fields={fields}
      data={query.data?.data ?? []}
      loading={
        query.isLoading ||
        categoryQuery.isLoading ||
        locationQuery.isLoading ||
        departmentQuery.isLoading
      }
      isPending={create.isPending || update.isPending}
      onCreate={(values, callbacks) =>
        create.mutate(values, { onSuccess: callbacks.onSuccess })
      }
      onUpdate={(id, values, callbacks) => {
        const { status, priority, title, description } = values;

        update.mutate(
          {
            id,
            payload: { status, priority, title, description },
          },
          { onSuccess: callbacks.onSuccess }
        );
      }}
      onDelete={(id) => remove.mutate(id)}
    />
  );
}
