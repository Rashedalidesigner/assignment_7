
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
      { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    ],
  },
  {
    title: "Management",
    items: [
      { name: "Users", href: "/admin/users", icon: Users },
      { name: "Departments", href: "/admin/departments", icon: Building2 },
      { name: "Staff", href: "/admin/staff", icon: UserCog },
      { name: "Technicians", href: "/admin/technicians", icon: Wrench },
      { name: "Locations", href: "/admin/locations", icon: MapPin },
      { name: "Categories", href: "/admin/categories", icon: Tags },
    ],
  },
  {
    title: "Service Management",
    items: [
      { name: "Complaints", href: "/admin/complaints", icon: ClipboardList },
      { name: "Assignments", href: "/admin/assignments", icon: FileText },
      { name: "Feedback", href: "/admin/feedback", icon: MessageSquare },
    ],
  },
  {
    title: "System",
    items: [
      { name: "Reports", href: "/admin/reports", icon: BarChart3 },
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

  const { data, isLoading, isError } = useGetMe();
  const logout = useLogout();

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

  const handleLogout = async () => {
    try {
      await logout.mutateAsync();
      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const isActive = (href: string) => {
    if (href === "/admin") {
      return pathname === "/admin";
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  };

  const getLinkClass = (href: string) => {
    return `flex items-center justify-between rounded-lg px-3 py-2 text-[13px] font-medium transition-all ${
      isActive(href)
        ? "bg-blue-50 text-blue-700"
        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
    }`;
  };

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
        <div className="flex h-18 shrink-0 items-center justify-between border-b border-gray-100 px-5">

          <Link
            href="/admin"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
              <ShieldCheck size={21} />
            </div>

            <div>
              <h1 className="text-base font-bold text-gray-900">
                CityCare
              </h1>
              <p className="text-[11px] text-gray-400">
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
            <X size={19} />
          </button>
        </div>

        {/* Main Navigation */}
        <nav className="min-h-0 flex-1 space-y-5 overflow-y-auto px-3 py-5">

          {navigation.map((section) => (
            <div key={section.title}>

              <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-wider text-gray-400">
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
                        <Icon
                          size={17}
                          className={active ? "text-blue-600" : "text-gray-400"}
                        />
                        {item.name}
                      </span>

                      {active && (
                        <ChevronRight size={14} />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Account Section */}
        <div className="mt-auto shrink-0 border-t border-gray-200 bg-white px-3 pb-3 pt-2">

          {/* Account Label */}
          <p className="mb-1 px-3 text-[10px] font-bold uppercase tracking-wider text-gray-400">
            Account
          </p>

          {/* Profile and Settings */}
          <div className="space-y-0.5">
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
                    <Icon
                      size={16}
                      className={active ? "text-blue-600" : "text-gray-400"}
                    />
                    {item.name}
                  </span>

                  {active && (
                    <ChevronRight size={14} />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Compact Admin Information */}
          <div className="mt-2 flex items-center gap-2.5 border-t border-gray-100 px-2 pt-2.5">

            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
              {user?.name?.charAt(0)?.toUpperCase() || "A"}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-gray-800">
                {user?.name || "Administrator"}
              </p>

              <p className="truncate text-[10px] text-gray-400">
                {user?.role?.replaceAll("_", " ") || "Admin"}
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              disabled={logout.isPending}
              title="Logout"
              aria-label="Logout"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-red-500 transition hover:bg-red-50 disabled:opacity-50"
            >
              {logout.isPending ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <LogOut size={15} />
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-h-screen lg:pl-72">

        {/* Header */}
        <header className="sticky top-0 z-30 flex h-18 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-3">

            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={21} />
            </button>

            <div>
              <h2 className="text-base font-bold text-gray-900">
                Admin Panel
              </h2>

              <p className="hidden text-xs text-gray-400 sm:block">
                Manage your CityCare platform
              </p>
            </div>
          </div>

          {/* Header User */}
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
              className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700 transition hover:ring-2 hover:ring-blue-300"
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
