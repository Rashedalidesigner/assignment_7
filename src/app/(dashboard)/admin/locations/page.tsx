"use client";

import ManagementPage from "@/components/admin/adminManagement";
import { FormField } from "@/components/admin/AdminManagementForm";
import { useCreateLocation, useDeleteLocation, useLocations, useUpdateLocation } from "@/hooks/location.hook";

const fields: FormField[] = [
  { name: "name", label: "Location Name", required: true },
  { name: "addressLine", label: "Address", required: true },
  { name: "area", label: "Area", required: true },
  { name: "ward", label: "Ward", required: true },
  { name: "city", label: "City", required: true },
  { name: "postalCode", label: "Postal Code", type: "number" },
  { name: "latitude", label: "Latitude", type: "number" },
  { name: "longitude", label: "Longitude", type: "number" },
  { name: "landmark", label: "Landmark" },
];

export default function LocationsPage() {
  const query = useLocations();
  const create = useCreateLocation();
  const update = useUpdateLocation();
  const remove = useDeleteLocation();

  return (
      <ManagementPage
        title="Locations"
        columns={[
          { key: "name", label: "Name" },
          { key: "addressLine", label: "Address" },
          { key: "area", label: "Area" },
          { key: "ward", label: "Ward" },
          { key: "city", label: "City" },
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
            { onSuccess: callbacks.onSuccess },
          )
        }
        onDelete={(id) => remove.mutate(id)}
      />
  );
}
