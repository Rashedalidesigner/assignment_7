
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  Lock,
  ShieldCheck,
  Monitor,
  Mail,
  Smartphone,
  ClipboardList,
} from "lucide-react";

import { toast } from "@/components/ui/toast";

type ToggleProps = {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
};

function Toggle({ checked, onChange, label }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 ${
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

type PreferenceItemProps = {
  title: string;
  description: string;
  value: boolean;
  onChange: (value: boolean) => void;
  icon: React.ReactNode;
};

function PreferenceItem({
  title,
  description,
  value,
  onChange,
  icon,
}: PreferenceItemProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-b pb-4 last:border-0 last:pb-0">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 text-gray-400">{icon}</div>

        <div>
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="mt-1 text-xs text-gray-500">{description}</p>
        </div>
      </div>

      <Toggle
        label={title}
        checked={value}
        onChange={onChange}
      />
    </div>
  );
}

export default function TechnicianSettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [assignmentAlerts, setAssignmentAlerts] = useState(true);
  const [securityAlerts, setSecurityAlerts] = useState(true);

  const handlePreferenceChange = (
    setter: (value: boolean) => void,
    value: boolean,
    title: string,
  ) => {
    setter(value);

    toast.add({
      title: `${title} ${value ? "Enabled" : "Disabled"}`,
      description: `${title} has been ${value ? "enabled" : "disabled"}.`,
      type: "success",
    });
  };

  const preferences = [
    {
      title: "Push Notifications",
      description: "Receive notifications about your work.",
      value: notifications,
      change: (value: boolean) =>
        handlePreferenceChange(
          setNotifications,
          value,
          "Push Notifications",
        ),
      icon: <Smartphone size={18} />,
    },
    {
      title: "Email Notifications",
      description: "Receive account and work updates through email.",
      value: emailAlerts,
      change: (value: boolean) =>
        handlePreferenceChange(
          setEmailAlerts,
          value,
          "Email Notifications",
        ),
      icon: <Mail size={18} />,
    },
    {
      title: "New Assignment Alerts",
      description: "Get notified when a new assignment arrives.",
      value: assignmentAlerts,
      change: (value: boolean) =>
        handlePreferenceChange(
          setAssignmentAlerts,
          value,
          "Assignment Alerts",
        ),
      icon: <ClipboardList size={18} />,
    },
    {
      title: "Security Alerts",
      description: "Receive important security notifications.",
      value: securityAlerts,
      change: (value: boolean) =>
        handlePreferenceChange(
          setSecurityAlerts,
          value,
          "Security Alerts",
        ),
      icon: <ShieldCheck size={18} />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-sm text-gray-500">
          Technician / Account
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Settings
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Manage your technician account preferences.
        </p>
      </div>

      {/* Notifications */}
      <section className="rounded-2xl border bg-white p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <Bell size={21} />
          </div>

          <div>
            <h2 className="font-bold">Notifications</h2>
            <p className="text-xs text-gray-500">
              Configure your work notifications
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {preferences.map((item) => (
            <PreferenceItem
              key={item.title}
              title={item.title}
              description={item.description}
              value={item.value}
              onChange={item.change}
              icon={item.icon}
            />
          ))}
        </div>
      </section>

      {/* Password & Security */}
      <section className="rounded-2xl border bg-white p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
            <Lock size={21} />
          </div>

          <div>
            <h2 className="font-bold">
              Password & Security
            </h2>

            <p className="text-xs text-gray-500">
              Protect your technician account
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-sm font-semibold">
              Change Password
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              Keep your account secure.
            </p>
          </div>

          <Link
            href="/forgot-password"
            className="rounded-xl border px-4 py-2.5 text-center text-sm font-semibold transition hover:bg-gray-50"
          >
            Reset Password
          </Link>
        </div>
      </section>

      {/* Account Information */}
      <section className="rounded-2xl border bg-white p-6">
        <div className="mb-4 flex items-center gap-3">
          <ShieldCheck className="text-green-600" />

          <h2 className="font-bold">
            Account Information
          </h2>
        </div>

        <div className="space-y-4 text-sm">
          <div className="flex justify-between gap-3">
            <span className="text-gray-500">Portal</span>
            <span className="font-semibold">
              Technician Portal
            </span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-gray-500">Permissions</span>
            <span className="font-semibold">
              Assigned Work Only
            </span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-gray-500">Account Security</span>
            <span className="font-semibold text-green-600">
              Protected
            </span>
          </div>
        </div>
      </section>

      {/* Workspace */}
      <section className="rounded-2xl border bg-white p-6">
        <div className="flex items-center gap-3">
          <Monitor className="text-gray-500" />

          <div>
            <h2 className="font-bold">Workspace</h2>

            <p className="text-xs text-gray-500">
              CityCare Field Technician Workspace
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
