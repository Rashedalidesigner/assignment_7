
"use client";

import ManagementPage from "@/components/admin/adminManagement";
import { FormField } from "@/components/admin/AdminManagementForm";
import {
  useCreateDepartment,
  useDeleteDepartment,
  useDepartments,
  useUpdateDepartment,
} from "@/hooks/department.hook";

const fields: FormField[] = [
  {
    name: "name",
    label: "Department Name",
    required: true,
    placeholder: "e.g. Waste Management Department",
  },
  {
    name: "code",
    label: "Department Code",
    required: true,
    placeholder: "e.g. WMD",
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    placeholder: "Describe department responsibilities...",
  },
  {
    name: "departmentHeadId",
    label: "Department Head ID",
    placeholder: "Enter department head user ID",
  },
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
        { key: "name", label: "Department Name" },
        { key: "code", label: "Department Code" },
        { key: "description", label: "Description" },
        { key: "departmentHeadId", label: "Department Head" },
      ]}
      fields={fields}
      data={query.data?.data ?? []}
      loading={query.isLoading}
      isPending={create.isPending || update.isPending}
      onCreate={(values, callbacks) =>
        create.mutate(values as Parameters<typeof create.mutate>[0], {
          onSuccess: callbacks.onSuccess,
        })
      }
      onUpdate={(id, values, callbacks) =>
        update.mutate(
          {
            id,
            payload: values as Parameters<typeof update.mutate>[0]["payload"],
          },
          { onSuccess: callbacks.onSuccess }
        )
      }
      onDelete={(id) => remove.mutate(id)}
    />
  );
}
