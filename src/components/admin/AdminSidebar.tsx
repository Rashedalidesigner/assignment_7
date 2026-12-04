
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Users,
  MapPin,
  UserCheck,
  Wrench,
  Building2,
  Layers,
  MessageSquare,
  ClipboardList,
  Paperclip,
  X,
  Settings,
  UserRound,
} from "lucide-react";

const menuItems = [
  { title: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { title: "Users", href: "/admin/users", icon: Users },
  { title: "Locations", href: "/admin/locations", icon: MapPin },
  { title: "Staff", href: "/admin/staff", icon: UserCheck },
  { title: "Technicians", href: "/admin/technicians", icon: Wrench },
  { title: "Departments", href: "/admin/departments", icon: Building2 },
  { title: "Categories", href: "/admin/categories", icon: Layers },
  { title: "Complaints", href: "/admin/complaints", icon: MessageSquare },
  { title: "Assignments", href: "/admin/assignments", icon: ClipboardList },
  { title: "Attachments", href: "/admin/attachments", icon: Paperclip },
];

const accountItems = [
  { title: "My Profile", href: "/admin/profile", icon: UserRound },
  { title: "Settings", href: "/admin/settings", icon: Settings },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function AdminSidebar({ open, onClose }: Props) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/admin") {
      return pathname === "/admin";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const linkClass = (href: string) =>
    `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
      isActive(href)
        ? "bg-blue-600 text-white"
        : "text-slate-400 hover:bg-slate-800 hover:text-white"
    }`;

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 flex-col bg-slate-950 text-white shadow-xl transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-slate-800 px-6">
          <Link href="/admin" onClick={onClose}>
            <h1 className="text-xl font-bold tracking-wide">CityCare</h1>
            <p className="text-xs text-slate-400">Admin Dashboard</p>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        {/* Main Navigation */}
        <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto p-4">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Main Menu
          </p>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={linkClass(item.href)}
              >
                <Icon size={19} className="shrink-0" />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>

        {/* Account Navigation - Always at Bottom */}
        <div className="mt-auto shrink-0 space-y-1 border-t border-slate-800 bg-slate-950 p-4">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Account
          </p>

          {accountItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={linkClass(item.href)}
              >
                <Icon size={19} className="shrink-0" />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </div>
      </aside>
    </>
  );
}
