import AdminDashboardPage from "@/components/admin/admin-dashboard";
import { Suspense } from "react";

export const instant = false;

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <p className="text-sm text-gray-500">
            Loading dashboard...
          </p>
        </div>
      }
    >
      <AdminDashboardPage />
    </Suspense>
  );
}