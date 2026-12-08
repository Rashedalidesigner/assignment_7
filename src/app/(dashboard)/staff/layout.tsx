
import StaffLayout from "@/components/staff/StaffLayout";
import RoleAuthGuard from "@/components/auth/RoleAuthGuard";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleAuthGuard allowedRoles={["DEPARTMENT_STAFF","ZONE_HEAD"]}>
      <StaffLayout>{children}</StaffLayout>
    </RoleAuthGuard>
  );
}
