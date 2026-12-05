"use client";

import TechnicianLayout from "@/components/technician/TechnicianLayout";


export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <TechnicianLayout>{children}</TechnicianLayout>;
}