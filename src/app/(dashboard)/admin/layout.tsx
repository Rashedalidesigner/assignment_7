import AdminLayout from "@/components/admin/AdminLayout";
import { ReactNode } from "react";

const Layout = ({ children }: { children: ReactNode }) => {
   
  return (
    <>
      <AdminLayout>{children}</AdminLayout>
    </>
  );
};

export default Layout;
