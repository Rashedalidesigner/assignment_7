"use client";

import { useState } from "react";
import {
  Settings,
  Bell,
  Lock,
  Eye,
  ShieldCheck,
  Monitor,
} from "lucide-react";

export default function StaffSettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [securityAlerts, setSecurityAlerts] = useState(true);

  const Toggle = ({
    checked,
    onChange,
  }: {
    checked: boolean;
    onChange: (value: boolean) => void;
  }) => (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      role="switch"
      aria-checked={checked}
      className={`relative h-6 w-11 rounded-full transition ${
        checked ? "bg-black" : "bg-gray-300"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
          checked ? "left-6" : "left-1"
        }`}
      />
    </button>
  );

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-gray-500">Staff / Account</p>
        <h1 className="mt-2 text-3xl font-bold">Settings</h1>
        <p className="mt-2 text-sm text-gray-500">
          Manage your account preferences and security.
        </p>
      </div>

      <div className="space-y-5">
        <section className="rounded-2xl border bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Bell size={21} />
            </div>
            <div>
              <h2 className="font-bold">Notifications</h2>
              <p className="text-xs text-gray-500">
                Manage notification preferences
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {[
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
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-4 border-b pb-4 last:border-0 last:pb-0"
              >
                <div>
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="mt-1 text-xs text-gray-500">
                    {item.description}
                  </p>
                </div>
                <Toggle
                  checked={item.value}
                  onChange={item.change}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border bg-white p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <Lock size={21} />
            </div>
            <div>
              <h2 className="font-bold">Password & Security</h2>
              <p className="text-xs text-gray-500">
                Protect your staff account
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-sm font-semibold">Change Password</h3>
              <p className="mt-1 text-xs text-gray-500">
                Update your account password regularly.
              </p>
            </div>

            <a
              href="/forgot-password"
              className="inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold hover:bg-gray-50"
            >
              <Eye size={16} /> Reset Password
            </a>
          </div>
        </section>

        <section className="rounded-2xl border bg-white p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-600">
              <ShieldCheck size={21} />
            </div>
            <div>
              <h2 className="font-bold">Account Privacy</h2>
              <p className="text-xs text-gray-500">
                Your account security information
              </p>
            </div>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between gap-3">
              <span className="text-gray-500">Account access</span>
              <span className="font-semibold">Staff Portal</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-gray-500">Email verification</span>
              <span className="font-semibold">Managed by CityCare</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-gray-500">Role permissions</span>
              <span className="font-semibold">Department Staff</span>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border bg-white p-6">
          <div className="flex items-center gap-3">
            <Monitor className="text-gray-500" />
            <div>
              <h2 className="font-bold">Workspace</h2>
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