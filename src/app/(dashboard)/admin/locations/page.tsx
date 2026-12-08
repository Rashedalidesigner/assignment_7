
"use client";

import ManagementPage from "@/components/admin/adminManagement";
import { FormField } from "@/components/admin/AdminManagementForm";
import {
  useCreateLocation,
  useDeleteLocation,
  useLocations,
  useUpdateLocation,
} from "@/hooks/location.hook";

const fields: FormField[] = [
  {
    name: "name",
    label: "Zone Name",
    type: "text",
    placeholder: "e.g. Dhanmondi Zone",
    required: true,
  },
  {
    name: "zoonnumber",
    label: "Zone Number",
    type: "number",
    placeholder: "e.g. 101",
    required: true,
  },
  {
    name: "latitude",
    label: "Latitude",
    type: "number",
    placeholder: "e.g. 23.7465",
  },
  {
    name: "longitude",
    label: "Longitude",
    type: "number",
    placeholder: "e.g. 90.3760",
  },
];

export default function LocationsPage() {
  const query = useLocations();
  const create = useCreateLocation();
  const update = useUpdateLocation();
  const remove = useDeleteLocation();

  return (
    <ManagementPage
      title="Zones"
      columns={[
        { key: "zoonnumber", label: "Zone No." },
        { key: "name", label: "Zone Name" },
        { key: "latitude", label: "Latitude" },
        { key: "longitude", label: "Longitude" },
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
