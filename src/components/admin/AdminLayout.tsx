
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  LayoutDashboard,
  Users,
  Building2,
  MapPin,
  ClipboardList,
  UserCog,
  Wrench,
  Tags,
  FileText,
  MessageSquare,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  Loader2,
  ChevronRight,
  UserRound,
} from "lucide-react";

import { useGetMe, useLogout } from "@/hooks";

const ADMIN_ROLES = ["SUPER_ADMIN", "CITY_ADMIN"];

const navigation = [
  {
    title: "Overview",
    items: [
      {
        name: "Dashboard",
        href: "/admin",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Management",
    items: [
      {
        name: "Users",
        href: "/admin/users",
        icon: Users,
      },
      {
        name: "Departments",
        href: "/admin/departments",
        icon: Building2,
      },
      {
        name: "Staff",
        href: "/admin/staff",
        icon: UserCog,
      },
      {
        name: "Technicians",
        href: "/admin/technicians",
        icon: Wrench,
      },
      {
        name: "Locations",
        href: "/admin/locations",
        icon: MapPin,
      },
      {
        name: "Categories",
        href: "/admin/categories",
        icon: Tags,
      },
    ],
  },
  {
    title: "Service Management",
    items: [
      {
        name: "Complaints",
        href: "/admin/complaints",
        icon: ClipboardList,
      },
      {
        name: "Assignments",
        href: "/admin/assignments",
        icon: FileText,
      },
      {
        name: "Feedback",
        href: "/admin/feedback",
        icon: MessageSquare,
      },
    ],
  },
  {
    title: "System",
    items: [
      {
        name: "Reports",
        href: "/admin/reports",
        icon: BarChart3,
      },
    ],
  },
];

const accountNavigation = [
  {
    name: "My Profile",
    href: "/admin/profile",
    icon: UserRound,
  },
  {
    name: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({
  children,
}: AdminLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const {
    data,
    isLoading,
    isError,
  } = useGetMe();

  const logout = useLogout();

  // Extract current user from API response
  const user =
    data?.data?.user ??
    data?.data ??
    data?.user ??
    data;

  const isAuthenticated =
    !!user?.id && user?.isActive === true;

  const isAdmin =
    isAuthenticated &&
    ADMIN_ROLES.includes(user?.role);

  // Authentication and authorization
  useEffect(() => {
    if (isLoading) return;

    if (isError || !isAuthenticated) {
      router.replace("/login");
      return;
    }

    if (!isAdmin) {
      router.replace("/unauthorized");
    }
  }, [
    isLoading,
    isError,
    isAuthenticated,
    isAdmin,
    router,
  ]);

  // Logout
  const handleLogout = async () => {
    try {
      await logout.mutateAsync();
      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // Active route checker
  const isActive = (href: string) => {
    if (href === "/admin") {
      return pathname === "/admin";
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  };

  // Navigation link style
  const getLinkClass = (href: string) => {
    return `flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition ${
      isActive(href)
        ? "bg-blue-50 text-blue-700"
        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
    }`;
  };

  // Loading
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />

          <p className="text-sm text-gray-500">
            Verifying admin access...
          </p>
        </div>
      </div>
    );
  }

  if (isError || !isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-72 flex-col border-r border-gray-200 bg-white transition-transform duration-300 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        } lg:translate-x-0`}
      >

        {/* Logo */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b px-6">

          <Link
            href="/admin"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <ShieldCheck size={23} />
            </div>

            <div>
              <h1 className="text-lg font-bold text-gray-900">
                CityCare
              </h1>

              <p className="text-xs text-gray-400">
                Administration
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Main Navigation */}
        <nav className="min-h-0 flex-1 space-y-7 overflow-y-auto px-4 py-6">

          {navigation.map((section) => (
            <div key={section.title}>

              <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                {section.title}
              </p>

              <div className="space-y-1">

                {section.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={getLinkClass(item.href)}
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={18} />
                        {item.name}
                      </span>

                      {active && (
                        <ChevronRight size={16} />
                      )}
                    </Link>
                  );
                })}

              </div>
            </div>
          ))}

        </nav>

        {/* Account Navigation */}
        <div className="mt-auto shrink-0 border-t border-gray-100 bg-white p-4">

          <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400">
            Account
          </p>

          <div className="space-y-1">

            {accountNavigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={getLinkClass(item.href)}
                >
                  <span className="flex items-center gap-3">
                    <Icon size={18} />
                    {item.name}
                  </span>

                  {active && (
                    <ChevronRight size={16} />
                  )}
                </Link>
              );
            })}

          </div>

          {/* Admin Information */}
          <div className="mt-4 border-t border-gray-100 pt-4">

            <div className="mb-4 flex items-center gap-3 rounded-xl bg-gray-50 p-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                {user?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-gray-900">
                  {user?.name}
                </p>

                <p className="truncate text-xs text-gray-500">
                  {user?.role}
                </p>
              </div>

            </div>

            {/* Logout */}
            <button
              type="button"
              onClick={handleLogout}
              disabled={logout.isPending}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
            >
              {logout.isPending ? (
                <Loader2
                  size={18}
                  className="animate-spin"
                />
              ) : (
                <LogOut size={18} />
              )}

              {logout.isPending
                ? "Logging out..."
                : "Logout"}
            </button>

          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-h-screen lg:pl-72">

        {/* Header */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-3">

            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Admin Panel
              </h2>

              <p className="hidden text-xs text-gray-400 sm:block">
                Manage your CityCare platform
              </p>
            </div>

          </div>

          {/* Header User Information */}
          <div className="flex items-center gap-3">

            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-gray-900">
                {user?.name}
              </p>

              <p className="text-xs text-gray-500">
                {user?.email}
              </p>
            </div>

            <Link
              href="/admin/profile"
              onClick={() => setSidebarOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700 transition hover:ring-2 hover:ring-blue-300"
              title="My Profile"
            >
              {user?.name?.charAt(0)?.toUpperCase() || "A"}
            </Link>

          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>

      </div>
    </div>
  );
}
