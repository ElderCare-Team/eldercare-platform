
import { useState } from "react";
import { Settings, Bell, Shield, Eye, Save } from "lucide-react";

export default function FamilySettings() {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("familySettings");

    return saved
      ? JSON.parse(saved)
      : {
          bookingUpdates: true,
          careUpdates: true,
          emergencyAlerts: true,
          emailNotifications: false,
          profileVisibility: true,
        };
  });

  const handleToggle = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const saveSettings = () => {
    localStorage.setItem("familySettings", JSON.stringify(settings));
    alert("Family settings saved successfully!");
  };

  const SettingItem = ({ title, description, settingKey }) => (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-5 last:border-0">
      <div>
        <h3 className="font-semibold text-[#171A1F]">{title}</h3>
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>

      <button
        type="button"
        onClick={() => handleToggle(settingKey)}
        aria-pressed={settings[settingKey]}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          settings[settingKey] ? "bg-[#087F8C]" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            settings[settingKey] ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F3EE] p-4 md:p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <Settings size={30} className="text-[#087F8C]" />
            <h1 className="text-3xl font-bold text-[#171A1F]">
              Family Settings
            </h1>
          </div>
          <p className="mt-2 text-gray-600">
            Manage your family account preferences and notifications.
          </p>
        </div>

        <div className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-2 flex items-center gap-3">
            <Bell className="text-[#087F8C]" />
            <h2 className="text-xl font-semibold text-[#171A1F]">
              Notification Preferences
            </h2>
          </div>

          <SettingItem
            title="Booking Updates"
            description="Receive updates about caregiver bookings."
            settingKey="bookingUpdates"
          />

          <SettingItem
            title="Care Updates"
            description="Get updates about daily care activities."
            settingKey="careUpdates"
          />

          <SettingItem
            title="Emergency Alerts"
            description="Receive important emergency notifications."
            settingKey="emergencyAlerts"
          />

          <SettingItem
            title="Email Notifications"
            description="Receive notifications through email."
            settingKey="emailNotifications"
          />
        </div>

        <div className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-2 flex items-center gap-3">
            <Shield className="text-[#087F8C]" />
            <h2 className="text-xl font-semibold text-[#171A1F]">
              Privacy Settings
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <Eye className="text-gray-500" />
            <div className="flex-1">
              <SettingItem
                title="Profile Visibility"
                description="Allow authorized caregivers to view your family profile."
                settingKey="profileVisibility"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={saveSettings}
            className="flex items-center gap-2 rounded-xl bg-[#087F8C] px-6 py-3 font-semibold text-white hover:bg-[#066873]"
          >
            <Save size={18} />
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
