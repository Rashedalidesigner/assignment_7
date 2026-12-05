
"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Loader2, ShieldAlert } from "lucide-react";
import { useGetMe } from "@/hooks";

interface RoleAuthGuardProps {
  children: React.ReactNode;
  allowedRoles: string[];
}

export default function RoleAuthGuard({
  children,
  allowedRoles,
}: RoleAuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();

  const { data, isLoading, isError } = useGetMe();

  // Supports the API response:
  // { statusCode, success, message, data: user }
  const response = data as any;
  const user =
    response?.data?.data ??
    response?.data ??
    response;

  useEffect(() => {
    if (isLoading) return;

    if (isError || !user?.id) {
      router.replace(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
      return;
    }

    if (!allowedRoles.includes(user.role)) {
      router.replace("/unauthorized");
    }
  }, [isLoading, isError, user?.id, user?.role, allowedRoles, router, pathname]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50">
        <div className="text-center">
          <Loader2 className="mx-auto h-9 w-9 animate-spin text-zinc-900" />
          <p className="mt-3 text-sm font-medium text-zinc-600">
            Checking authentication...
          </p>
        </div>
      </div>
    );
  }

  if (isError || !user?.id || !allowedRoles.includes(user.role)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50">
        <div className="text-center">
          <ShieldAlert className="mx-auto h-10 w-10 text-red-500" />
          <p className="mt-3 text-sm text-zinc-600">
            Verifying your access permission...
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
