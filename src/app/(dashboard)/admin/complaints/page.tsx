
"use client";

import ManagementPage from "@/components/admin/adminManagement";
import { type FormField } from "@/components/admin/AdminManagementForm";

import { useCategories } from "@/hooks/category.hook";
import {
  useComplaints,
  useCreateComplaint,
  useDeleteComplaint,
  useUpdateComplaint,
} from "@/hooks/complaint.hook";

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

  const complaints = query.data?.data ?? [];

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
        {
          key: "title",
          label: "Complaint",
        },
        {
          key: "description",
          label: "Description",
          render: (item) => (
            <p className="max-w-55 truncate text-gray-600">
              {item.description || "N/A"}
            </p>
          ),
        },
        {
          key: "imageId",
          label: "Image",
          render: (item) =>
            item.imageId ? (
              <a
                href={item.imageId}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={item.imageId}
                  alt={item.title || "Complaint"}
                  className="h-14 w-20 rounded-lg border object-cover"
                />
              </a>
            ) : (
              <span className="text-gray-400">No image</span>
            ),
        },
        {
          key: "citizen.name",
          label: "Citizen",
          render: (item) => (
            <div>
              <p className="font-semibold text-gray-800">
                {item.citizen?.name || "Unknown"}
              </p>
              <p className="text-xs text-gray-500">
                {item.citizen?.email || ""}
              </p>
            </div>
          ),
        },
        {
          key: "priority",
          label: "Priority",
          render: (item) => {
            const styles: Record<string, string> = {
              LOW: "bg-green-50 text-green-700",
              NORMAL: "bg-blue-50 text-blue-700",
              HIGH: "bg-orange-50 text-orange-700",
              URGENT: "bg-red-50 text-red-700",
            };

            return (
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  styles[item.priority] ?? "bg-gray-100 text-gray-600"
                }`}
              >
                {item.priority || "N/A"}
              </span>
            );
          },
        },
      ]}
      fields={fields}
      data={complaints}
      loading={
        query.isLoading ||
        categoryQuery.isLoading ||
        locationQuery.isLoading ||
        departmentQuery.isLoading
      }
      isPending={create.isPending || update.isPending}
      onCreate={(values, callbacks) =>
        create.mutate(values as Parameters<typeof create.mutate>[0], {
          onSuccess: callbacks.onSuccess,
        })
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
