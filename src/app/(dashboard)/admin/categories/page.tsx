
"use client";


import ManagementPage from "@/components/admin/adminManagement";
import { FormField } from "@/components/admin/AdminManagementForm";
import { useCategories, useCreateCategory, useDeleteCategory, useUpdateCategory } from "@/hooks/category.hook";
import { useDepartments } from "@/hooks/department.hook";

export default function CategoriesPage() {
  const query = useCategories();
  const departmentQuery = useDepartments();

  const create = useCreateCategory();
  const update = useUpdateCategory();
  const remove = useDeleteCategory();

  const departments = departmentQuery.data?.data ?? [];

  const fields: FormField[] = [
    { name: "name", label: "Category Name", required: true },
    {
      name: "description",
      label: "Description",
      type: "textarea",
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
      title="Categories"
      columns={[
        { key: "name", label: "Name" },
        { key: "description", label: "Description" },
        { key: "departmentId", label: "Department ID" },
      ]}
      fields={fields}
      data={query.data?.data ?? []}
      loading={query.isLoading || departmentQuery.isLoading}
      isPending={create.isPending || update.isPending}
      onCreate={(values, callbacks) =>
        create.mutate(
          values as { name: string; description: string; departmentId: string },
          { onSuccess: callbacks.onSuccess }
        )
      }
      onUpdate={(id, values, callbacks) =>
        update.mutate(
          { id, payload: values as { name: string; description: string } },
          { onSuccess: callbacks.onSuccess }
        )
      }
      onDelete={(id) => remove.mutate(id)}
    />
  );
}
