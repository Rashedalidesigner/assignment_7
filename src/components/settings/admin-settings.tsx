
"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  Bell,
  Shield,
  Settings,
  Save,
  CheckCircle2,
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
  };
};

type AdminPreferences = {
  emailNotifications: boolean;
  complaintAlerts: boolean;
  assignmentAlerts: boolean;
  feedbackAlerts: boolean;
  weeklyReports: boolean;
  loginAlerts: boolean;
  twoFactorEnabled: boolean;
  publicRegistration: boolean;
  complaintSubmission: boolean;
  feedbackEnabled: boolean;
  maintenanceMode: boolean;
};

const defaults: AdminPreferences = {
  emailNotifications: true,
  complaintAlerts: true,
  assignmentAlerts: true,
  feedbackAlerts: true,
  weeklyReports: true,
  loginAlerts: true,
  twoFactorEnabled: false,
  publicRegistration: true,
  complaintSubmission: true,
  feedbackEnabled: true,
  maintenanceMode: false,
};

export default function AdminSettings({ user }: Props) {
  const [settings, setSettings] = useState(defaults);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(loadUserSettings(user.id, defaults));
  }, [user.id]);

  const update = (key: keyof AdminPreferences, value: boolean) => {
    setSettings((previous) => ({ ...previous, [key]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    saveUserSettings(user.id, settings);
    setSaved(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Administrator Settings
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage platform preferences and administrative notifications.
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
        title="Platform Configuration"
        description="Control the availability of citizen-facing features."
      >
        <div className="mb-3 flex items-center gap-2 text-gray-700">
          <Building2 className="h-4 w-4" />
          <span className="text-sm font-medium">Platform access</span>
        </div>

        <SettingsToggle
          title="Public Registration"
          description="Allow new citizens to register."
          checked={settings.publicRegistration}
          onChange={(v) => update("publicRegistration", v)}
        />

        <SettingsToggle
          title="Complaint Submission"
          description="Allow citizens to submit complaints."
          checked={settings.complaintSubmission}
          onChange={(v) => update("complaintSubmission", v)}
        />

        <SettingsToggle
          title="Feedback System"
          description="Allow citizens to submit feedback."
          checked={settings.feedbackEnabled}
          onChange={(v) => update("feedbackEnabled", v)}
        />

        <SettingsToggle
          title="Maintenance Mode"
          description="Select maintenance mode for the platform."
          checked={settings.maintenanceMode}
          onChange={(v) => update("maintenanceMode", v)}
        />

        {settings.maintenanceMode && (
          <p className="mt-3 rounded-lg bg-yellow-50 p-3 text-xs text-yellow-800">
            Maintenance mode is selected. It will not restrict public access
            until connected to a backend setting.
          </p>
        )}
      </SettingsSection>

      <SettingsSection
        title="Notification Preferences"
        description="Choose which administrative updates you want to receive."
      >
        <div className="mb-3 flex items-center gap-2 text-gray-700">
          <Bell className="h-4 w-4" />
          <span className="text-sm font-medium">Notifications</span>
        </div>

        <SettingsToggle
          title="Email Notifications"
          description="Receive general platform updates by email."
          checked={settings.emailNotifications}
          onChange={(v) => update("emailNotifications", v)}
        />

        <SettingsToggle
          title="New Complaint Alerts"
          description="Get notified about new complaints."
          checked={settings.complaintAlerts}
          onChange={(v) => update("complaintAlerts", v)}
        />

        <SettingsToggle
          title="Assignment Alerts"
          description="Get notified about assignment updates."
          checked={settings.assignmentAlerts}
          onChange={(v) => update("assignmentAlerts", v)}
        />

        <SettingsToggle
          title="Feedback Alerts"
          description="Get notified about new citizen feedback."
          checked={settings.feedbackAlerts}
          onChange={(v) => update("feedbackAlerts", v)}
        />

        <SettingsToggle
          title="Weekly Reports"
          description="Receive weekly platform summaries."
          checked={settings.weeklyReports}
          onChange={(v) => update("weeklyReports", v)}
        />
      </SettingsSection>

      <SettingsSection
        title="Security Preferences"
        description="Manage your administrator account security preferences."
      >
        <div className="mb-3 flex items-center gap-2 text-gray-700">
          <Shield className="h-4 w-4" />
          <span className="text-sm font-medium">Account security</span>
        </div>

        <SettingsToggle
          title="Login Alerts"
          description="Receive alerts about account login activity."
          checked={settings.loginAlerts}
          onChange={(v) => update("loginAlerts", v)}
        />

        <SettingsToggle
          title="Two-Factor Authentication Preference"
          description="Save your preference for enabling additional login verification."
          checked={settings.twoFactorEnabled}
          onChange={(v) => update("twoFactorEnabled", v)}
        />
      </SettingsSection>

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
        >
          <Settings className="h-4 w-4" />
          Save Changes
        </button>
      </div>
    </div>
  );
}
