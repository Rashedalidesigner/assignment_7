
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import { useGetMe } from "@/hooks";
import { isAdmin, type AuthUser } from "@/lib/auth";

interface GetMeResponse {
  data?: {
    user?: AuthUser;
    id?: string;
    role?: string;
    isActive?: boolean;
  };
  user?: AuthUser;
}

export default function AdminAuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const {
    data,
    isLoading,
    isError,
  } = useGetMe();

  // Extract user from API response
  const response = data as GetMeResponse | undefined;

  const user = (
    response?.data?.user ??
    response?.data ??
    response?.user ??
    null
  ) as AuthUser | null;

  const authorized = isAdmin(user);

  useEffect(() => {
    if (isLoading) return;

    if (isError || !user) {
      router.replace("/login");
      return;
    }

    if (!authorized) {
      router.replace("/unauthorized");
    }
  }, [isLoading, isError, user, authorized, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />

          <p className="text-sm text-gray-500">
            Checking admin permissions...
          </p>
        </div>
      </div>
    );
  }

  if (isError || !authorized) {
    return null;
  }

  return <>{children}</>;
}
