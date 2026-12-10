
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  Lock,
  Eye,
  ShieldCheck,
  Monitor,
  Settings,
  ChevronRight,
} from "lucide-react";

type ToggleProps = {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
};

function Toggle({ label, checked, onChange }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
        checked ? "bg-black" : "bg-gray-300"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
          checked ? "left-6" : "left-1"
        }`}
      />
    </button>
  );
}

type SettingItem = {
  title: string;
  description: string;
  value: boolean;
  change: (value: boolean) => void;
};

export default function StaffSettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [securityAlerts, setSecurityAlerts] = useState(true);

  const notificationSettings: SettingItem[] = [
    {
      title: "Push Notifications",
      description: "Receive updates about department activities.",
      value: notifications,
      change: setNotifications,
    },
    {
      title: "Email Notifications",
      description: "Receive complaint and assignment updates.",
      value: emailAlerts,
      change: setEmailAlerts,
    },
    {
      title: "Security Alerts",
      description: "Receive important account security alerts.",
      value: securityAlerts,
      change: setSecurityAlerts,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-sm text-gray-500">Staff / Account</p>

        <div className="mt-2 flex items-center gap-3">
          <div className="rounded-xl bg-gray-100 p-3">
            <Settings size={24} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">
            Settings
          </h1>
        </div>

        <p className="mt-2 text-sm text-gray-500">
          Manage your account preferences and security.
        </p>
      </div>

      <div className="space-y-5">
        {/* Notifications */}
        <section className="rounded-2xl border bg-white p-5 sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Bell size={21} />
            </div>

            <div>
              <h2 className="font-bold text-gray-900">
                Notifications
              </h2>
              <p className="text-xs text-gray-500">
                Manage your notification preferences.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {notificationSettings.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-4 border-b pb-4 last:border-0 last:pb-0"
              >
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {item.description}
                  </p>
                </div>

                <Toggle
                  label={item.title}
                  checked={item.value}
                  onChange={item.change}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Password & Security */}
        <section className="rounded-2xl border bg-white p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <Lock size={21} />
            </div>

            <div>
              <h2 className="font-bold text-gray-900">
                Password & Security
              </h2>
              <p className="text-xs text-gray-500">
                Protect your staff account.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-sm font-semibold text-gray-900">
                Change Password
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Update your account password regularly.
              </p>
            </div>

            <Link
              href="/forgot-password"
              className="inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition hover:bg-gray-50"
            >
              <Eye size={16} />
              Reset Password
              <ChevronRight size={15} />
            </Link>
          </div>
        </section>

        {/* Account Privacy */}
        <section className="rounded-2xl border bg-white p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-600">
              <ShieldCheck size={21} />
            </div>

            <div>
              <h2 className="font-bold text-gray-900">
                Account Privacy
              </h2>
              <p className="text-xs text-gray-500">
                Your account security information.
              </p>
            </div>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between gap-3">
              <span className="text-gray-500">Account access</span>
              <span className="font-semibold text-gray-900">
                Staff Portal
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-gray-500">
                Email verification
              </span>
              <span className="font-semibold text-gray-900">
                Managed by CityCare
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-gray-500">Role permissions</span>
              <span className="font-semibold text-gray-900">
                Department Staff
              </span>
            </div>
          </div>
        </section>

        {/* Workspace */}
        <section className="rounded-2xl border bg-white p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-gray-100 p-3 text-gray-600">
              <Monitor size={21} />
            </div>

            <div>
              <h2 className="font-bold text-gray-900">
                Workspace
              </h2>
              <p className="text-xs text-gray-500">
                CityCare Department Staff Portal
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
