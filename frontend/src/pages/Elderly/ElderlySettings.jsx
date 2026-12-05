
import { useEffect, useState } from "react";
import {
  Bell,
  Shield,
  Eye,
  Volume2,
  Lock,
  Save,
  Settings,
  Mail,
  MessageSquare,
  Phone,
} from "lucide-react";

function ElderlySettings() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: true,
    bookingUpdates: true,
    medicationReminders: true,
    largeText: false,
    soundAlerts: true,
    profileVisibility: true,
    twoFactor: false,
  });

  useEffect(() => {
    const saved = localStorage.getItem("elderlySettings");
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch {
        console.error("Unable to load saved settings");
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
    localStorage.setItem("elderlySettings", JSON.stringify(settings));
    alert("Settings saved successfully!");
  };

  const Toggle = ({ name, description, settingKey }) => (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0">
      <div>
        <h4 className="font-medium text-[#171A1F]">{name}</h4>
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

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#171A1F]">
              Settings
            </h1>
            <p className="mt-2 text-gray-600">
              Customize your ElderCare experience.
            </p>
          </div>

          <Settings size={35} className="text-[#087F8C]" />
        </div>

        <div className="space-y-6">

          <Section icon={Bell} title="Notifications">
            <Toggle
              name="Email Notifications"
              description="Receive updates through your email."
              settingKey="emailNotifications"
            />
            <Toggle
              name="SMS Notifications"
              description="Receive important updates through SMS."
              settingKey="smsNotifications"
            />
            <Toggle
              name="Booking Updates"
              description="Get notifications about your caregiver bookings."
              settingKey="bookingUpdates"
            />
            <Toggle
              name="Medication Reminders"
              description="Receive reminders for your medication schedule."
              settingKey="medicationReminders"
            />
          </Section>

          <Section icon={Eye} title="Accessibility">
            <Toggle
              name="Large Text"
              description="Enable larger text for easier reading."
              settingKey="largeText"
            />
            <Toggle
              name="Sound Alerts"
              description="Enable sound alerts for important notifications."
              settingKey="soundAlerts"
            />
          </Section>

          <Section icon={Shield} title="Privacy">
            <Toggle
              name="Profile Visibility"
              description="Allow authorized family members to view your profile."
              settingKey="profileVisibility"
            />
            <Toggle
              name="Two-Factor Authentication"
              description="Enable an additional verification step when signing in."
              settingKey="twoFactor"
            />
          </Section>

          <Section icon={Lock} title="Account Information">
            <div className="space-y-4 pt-3">
              <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
                <Mail className="text-[#087F8C]" />
                <div>
                  <p className="text-sm text-gray-500">Registered Email</p>
                  <p className="font-medium text-[#171A1F]">
                    ramesh@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
                <Phone className="text-[#087F8C]" />
                <div>
                  <p className="text-sm text-gray-500">Registered Phone</p>
                  <p className="font-medium text-[#171A1F]">
                    +91 9876543210
                  </p>
                </div>
              </div>
            </div>
          </Section>

          <div className="flex justify-end">
            <button
              onClick={saveSettings}
              className="flex items-center gap-2 rounded-lg bg-[#087F8C] px-6 py-3 font-medium text-white transition hover:bg-[#066b76]"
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

export default ElderlySettings;
