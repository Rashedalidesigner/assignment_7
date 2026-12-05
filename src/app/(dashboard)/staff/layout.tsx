"use client";

import StaffLayout from "@/components/staff/StaffLayout";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StaffLayout>{children}</StaffLayout>;
}