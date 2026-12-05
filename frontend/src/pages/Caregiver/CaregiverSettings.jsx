
import { useEffect, useState } from "react";
import {
  Bell,
  Briefcase,
  Shield,
  CreditCard,
  User,
  Save,
} from "lucide-react";

function CaregiverSettings() {
  const [settings, setSettings] = useState({
    bookingAlerts: true,
    emailNotifications: true,
    smsNotifications: false,
    availabilityAlerts: true,
    paymentAlerts: true,
    profileVisibility: true,
    newRequestAlerts: true,
  });

  useEffect(() => {
    const saved = localStorage.getItem("caregiverSettings");

    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch {
        console.error("Unable to load caregiver settings");
      }
    }
  }, []);

  const toggleSetting = (key) => {
    setSettings((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const saveSettings = () => {
    localStorage.setItem("caregiverSettings", JSON.stringify(settings));
    alert("Caregiver settings saved successfully!");
  };

  const SettingToggle = ({ title, description, settingKey }) => (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0">
      <div>
        <h3 className="font-medium text-[#171A1F]">{title}</h3>
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={settings[settingKey]}
        onClick={() => toggleSetting(settingKey)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition ${
          settings[settingKey] ? "bg-[#087F8C]" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
            settings[settingKey] ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );

  const Section = ({ icon: Icon, title, children }) => (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="mb-3 flex items-center gap-3 text-xl font-semibold text-[#171A1F]">
        <Icon className="text-[#087F8C]" size={22} />
        {title}
      </h2>
      {children}
    </section>
  );

  return (
    <div className="min-h-screen bg-[#F5F3EE] p-5 md:p-8">
      <div className="mx-auto max-w-4xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#171A1F]">
            Caregiver Settings
          </h1>
          <p className="mt-2 text-gray-600">
            Manage your work preferences and account notifications.
          </p>
        </div>

        <div className="space-y-6">

          <Section icon={Bell} title="Notifications">
            <SettingToggle
              title="Booking Alerts"
              description="Receive updates when a booking is created."
              settingKey="bookingAlerts"
            />
            <SettingToggle
              title="Email Notifications"
              description="Receive important updates through email."
              settingKey="emailNotifications"
            />
            <SettingToggle
              title="SMS Notifications"
              description="Receive updates through text messages."
              settingKey="smsNotifications"
            />
            <SettingToggle
              title="New Booking Requests"
              description="Get notified about new care requests."
              settingKey="newRequestAlerts"
            />
          </Section>

          <Section icon={Briefcase} title="Work Preferences">
            <SettingToggle
              title="Availability Alerts"
              description="Receive reminders about your availability."
              settingKey="availabilityAlerts"
            />
          </Section>

          <Section icon={CreditCard} title="Payment Notifications">
            <SettingToggle
              title="Payment Alerts"
              description="Receive updates about payment status."
              settingKey="paymentAlerts"
            />
          </Section>

          <Section icon={Shield} title="Privacy">
            <SettingToggle
              title="Profile Visibility"
              description="Allow elderly users and families to view your caregiver profile."
              settingKey="profileVisibility"
            />
          </Section>

          <Section icon={User} title="Account Information">
            <div className="space-y-3 pt-3">
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm text-gray-500">Account Role</p>
                <p className="font-medium text-[#171A1F]">Caregiver</p>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm text-gray-500">Account Status</p>
                <p className="font-medium text-green-700">Active</p>
              </div>
            </div>
          </Section>

          <div className="flex justify-end">
            <button
              onClick={saveSettings}
              className="flex items-center gap-2 rounded-lg bg-[#087F8C] px-6 py-3 font-medium text-white hover:bg-[#066b76]"
            >
              <Save size={18} />
              Save Settings
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default CaregiverSettings;
