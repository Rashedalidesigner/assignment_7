
"use client";

import { useEffect, useState } from "react";
import {
  User,
  Bell,
  Shield,
  Save,
  CheckCircle2,
  Mail,
} from "lucide-react";

import {
  SettingsSection,
  SettingsToggle,
  loadUserSettings,
  saveUserSettings,
} from "./settings-section";

type Props = {
  user: {
    id: string;
    name?: string;
    email?: string;
    role?: string;
    phone?: string;
  };
};

type UserPreferences = {
  emailNotifications: boolean;
  complaintUpdates: boolean;
  assignmentUpdates: boolean;
  feedbackUpdates: boolean;
  marketingEmails: boolean;
  loginAlerts: boolean;
  language: string;
  dateFormat: string;
};

const defaults: UserPreferences = {
  emailNotifications: true,
  complaintUpdates: true,
  assignmentUpdates: true,
  feedbackUpdates: true,
  marketingEmails: false,
  loginAlerts: true,
  language: "English",
  dateFormat: "DD/MM/YYYY",
};

export default function UserSettings({ user }: Props) {
  const [settings, setSettings] = useState(defaults);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(loadUserSettings(user.id, defaults));
  }, [user.id]);

  const update = <K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K]
  ) => {
    setSettings((previous) => ({ ...previous, [key]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    saveUserSettings(user.id, settings);
    setSaved(true);
  };

  const roleLabel = (user.role || "USER")
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

  return (
    <div className="space-y-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Account Settings
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage your personal preferences and notifications.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
        >
          <Save className="h-4 w-4" />
          Save Settings
        </button>
      </div>

      {saved && (
        <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          <CheckCircle2 className="h-4 w-4" />
          Your preferences have been saved on this device.
        </div>
      )}

      <SettingsSection
        title="Personal Information"
        description="Your account information from CityCare."
      >
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
            <User className="h-6 w-6 text-gray-500" />
          </div>

          <div className="min-w-0">
            <p className="font-semibold text-gray-900">
              {user.name || "User"}
            </p>
            <p className="text-xs text-gray-500">{roleLabel}</p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-gray-50 p-3">
            <p className="text-xs text-gray-500">Email Address</p>
            <p className="mt-1 flex items-center gap-2 break-all text-sm font-medium text-gray-800">
              <Mail className="h-4 w-4 shrink-0 text-gray-400" />
              {user.email || "Not available"}
            </p>
          </div>

          <div className="rounded-lg bg-gray-50 p-3">
            <p className="text-xs text-gray-500">Phone Number</p>
            <p className="mt-1 text-sm font-medium text-gray-800">
              {user.phone || "Not provided"}
            </p>
          </div>
        </div>

        <p className="mt-3 text-xs text-gray-400">
          Update personal information through your profile page.
        </p>
      </SettingsSection>

      <SettingsSection
        title="Notification Preferences"
        description="Choose the CityCare updates you want to receive."
      >
        <div className="mb-3 flex items-center gap-2 text-gray-700">
          <Bell className="h-4 w-4" />
          <span className="text-sm font-medium">Notifications</span>
        </div>

        <SettingsToggle
          title="Email Notifications"
          description="Receive notifications by email."
          checked={settings.emailNotifications}
          onChange={(v) => update("emailNotifications", v)}
        />

        <SettingsToggle
          title="Complaint Updates"
          description="Receive updates when your complaint status changes."
          checked={settings.complaintUpdates}
          onChange={(v) => update("complaintUpdates", v)}
        />

        <SettingsToggle
          title="Assignment Updates"
          description="Receive updates about assigned work."
          checked={settings.assignmentUpdates}
          onChange={(v) => update("assignmentUpdates", v)}
        />

        <SettingsToggle
          title="Feedback Updates"
          description="Receive notifications about feedback."
          checked={settings.feedbackUpdates}
          onChange={(v) => update("feedbackUpdates", v)}
        />

        <SettingsToggle
          title="Other Emails"
          description="Receive optional platform announcements."
          checked={settings.marketingEmails}
          onChange={(v) => update("marketingEmails", v)}
        />
      </SettingsSection>

      <SettingsSection
        title="Application Preferences"
        description="Customize how information is displayed."
      >
        <div className="mb-3 flex items-center gap-2 text-gray-700">
          <Shield className="h-4 w-4" />
          <span className="text-sm font-medium">Preferences</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-medium text-gray-700">
              Language
            </label>
            <select
              value={settings.language}
              onChange={(e) => update("language", e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gray-500"
            >
              <option value="English">English</option>
              <option value="Bangla">Bangla</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Date Format
            </label>
            <select
              value={settings.dateFormat}
              onChange={(e) => update("dateFormat", e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gray-500"
            >
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            </select>
          </div>
        </div>

        <div className="mt-3">
          <SettingsToggle
            title="Login Alerts"
            description="Receive alerts when your account is accessed."
            checked={settings.loginAlerts}
            onChange={(v) => update("loginAlerts", v)}
          />
        </div>
      </SettingsSection>

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
        >
          <Save className="h-4 w-4" />
          Save Changes
        </button>
      </div>
    </div>
  );
}
