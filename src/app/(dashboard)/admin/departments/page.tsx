
"use client";


import ManagementPage from "@/components/admin/adminManagement";
import { FormField } from "@/components/admin/AdminManagementForm";
import { useCreateDepartment, useDeleteDepartment, useDepartments, useUpdateDepartment } from "@/hooks/department.hook";


const fields: FormField[] = [
  { name: "name", label: "Department Name", required: true },
  { name: "code", label: "Department Code", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone", required: true },
  { name: "description", label: "Description", type: "textarea", required: true },
];

export default function DepartmentsPage() {
  const query = useDepartments();
  const create = useCreateDepartment();
  const update = useUpdateDepartment();
  const remove = useDeleteDepartment();

  return (
    <ManagementPage
      title="Departments"
      columns={[
        { key: "name", label: "Name" },
        { key: "code", label: "Code" },
        { key: "email", label: "Email" },
        { key: "phone", label: "Phone" },
      ]}
      fields={fields}
      data={query.data?.data ?? []}
      loading={query.isLoading}
      isPending={create.isPending || update.isPending}
      onCreate={(values, callbacks) =>
        create.mutate(values, { onSuccess: callbacks.onSuccess })
      }
      onUpdate={(id, values, callbacks) =>
        update.mutate(
          { id, payload: values },
          { onSuccess: callbacks.onSuccess }
        )
      }
      onDelete={(id) => remove.mutate(id)}
    />
  );
}
