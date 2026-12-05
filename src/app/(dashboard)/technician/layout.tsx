
import TechnicianLayout from "@/components/technician/TechnicianLayout";
import RoleAuthGuard from "@/components/auth/RoleAuthGuard";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleAuthGuard allowedRoles={["TECHNICIAN"]}>
      <TechnicianLayout>{children}</TechnicianLayout>
    </RoleAuthGuard>
  );
}
