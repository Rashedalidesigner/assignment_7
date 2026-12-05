"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  ListChecks,
  UserRound,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  ChevronDown,
  Building2,
} from "lucide-react";

import { useGetMe, useLogout } from "@/hooks";

const navigation = [
  {
    label: "WORKSPACE",
    items: [
      { name: "Dashboard", href: "/staff", icon: LayoutDashboard },
      { name: "My Complaints", href: "/staff/complaints", icon: ClipboardList },
      { name: "Technicians", href: "/staff/technicians", icon: Users },
      { name: "Assignments", href: "/staff/assignments", icon: ListChecks },
    ],
  },
  {
    label: "ACCOUNT",
    items: [
      { name: "My Profile", href: "/staff/profile", icon: UserRound },
      { name: "Settings", href: "/staff/settings", icon: Settings },
    ],
  },
];

export default function StaffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const { data } = useGetMe();
  const logoutMutation = useLogout();

  const user =
    data?.data?.user ??
    data?.data ??
    data?.user ??
    data;

  const name = user?.name || "Department Staff";
  const email = user?.email || "staff@citycare.com";

  const active = (href: string) =>
    href === "/staff"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-gray-900">
      {open && (
        <button
          aria-label="Close sidebar"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-65 flex-col border-r border-gray-200 bg-white transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex h-19 items-center justify-between border-b px-6">
          <Link href="/staff" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white">
              <Building2 size={22} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">CityCare</h1>
              <p className="text-[11px] text-gray-500">Staff Portal</p>
            </div>
          </Link>

          <button
            onClick={() => setOpen(false)}
            className="lg:hidden"
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6">
          {navigation.map((section) => (
            <div key={section.label} className="mb-8">
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.5px] text-gray-400">
                {section.label}
              </p>

              <nav className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const selected = active(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                        selected
                          ? "bg-black text-white shadow-sm"
                          : "text-gray-600 hover:bg-gray-100 hover:text-black"
                      }`}
                    >
                      <Icon size={19} />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>

        <div className="border-t p-4">
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-gray-50 p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-200 font-bold">
              {name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{name}</p>
              <p className="truncate text-xs text-gray-500">Department Staff</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            disabled={logoutMutation.isPending}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
          >
            <LogOut size={18} />
            {logoutMutation.isPending ? "Logging out..." : "Logout"}
          </button>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-65">
        <header className="sticky top-0 z-30 flex h-19 items-center justify-between border-b border-gray-200 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="text-sm font-bold sm:text-base">
                Department Workspace
              </h2>
              <p className="hidden text-xs text-gray-500 sm:block">
                Manage your daily department operations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              aria-label="Notifications"
              className="relative rounded-full border border-gray-200 p-2.5 hover:bg-gray-50"
            >
              <Bell size={19} />
            </button>

            <div className="relative">
              <button
                onClick={() => setAccountOpen(!accountOpen)}
                className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-gray-50"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-sm font-bold text-white">
                  {name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden text-left sm:block">
                  <p className="max-w-32.5 truncate text-sm font-semibold">
                    {name}
                  </p>
                  <p className="text-xs text-gray-500">Staff Account</p>
                </div>
                <ChevronDown size={15} className="hidden sm:block" />
              </button>

              {accountOpen && (
                <div className="absolute right-0 top-14 w-52 rounded-xl border bg-white p-2 shadow-xl">
                  <p className="truncate px-3 py-2 text-xs text-gray-500">
                    {email}
                  </p>
                  <Link
                    href="/staff/profile"
                    onClick={() => setAccountOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm hover:bg-gray-100"
                  >
                    My Profile
                  </Link>
                  <Link
                    href="/staff/settings"
                    onClick={() => setAccountOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm hover:bg-gray-100"
                  >
                    Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}