
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Settings,
  UserRound,
  Bell,
  ShieldCheck,
  Save,
  ArrowLeft,
  LogOut,
} from "lucide-react";

function AdminSettings() {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("adminSettings");

    return saved
      ? JSON.parse(saved)
      : {
          adminName: "Administrator",
          email: "admin@eldercare.com",
          notifications: true,
          bookingAlerts: true,
          userAlerts: false,
        };
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSave = () => {
    localStorage.setItem("adminSettings", JSON.stringify(settings));
    alert("Admin settings saved successfully!");
  };

  return (
    <div className="min-h-screen bg-[#F5F3EE] md:flex">

      {/* Sidebar */}
      <aside className="flex w-full flex-col bg-[#171A1F] p-5 text-white md:min-h-screen md:w-64">
        <h1 className="mb-2 text-2xl font-bold text-[#0FA3A8]">
          ElderCare
        </h1>
        <p className="mb-8 text-sm text-gray-400">Admin Portal</p>

        <nav className="space-y-2">
          <Link to="/admin/dashboard" className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-300 hover:bg-[#242A31]">
            <Settings size={19} />
            Dashboard
          </Link>

          <Link to="/admin/users" className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-300 hover:bg-[#242A31]">
            <UserRound size={19} />
            Users
          </Link>

          <Link to="/admin/caregivers" className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-300 hover:bg-[#242A31]">
            <ShieldCheck size={19} />
            Caregivers
          </Link>

          <Link to="/admin/bookings" className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-300 hover:bg-[#242A31]">
            <Bell size={19} />
            Bookings
          </Link>

          <Link to="/admin/settings" className="flex items-center gap-3 rounded-xl bg-[#087F8C] px-4 py-3 font-semibold text-white">
            <Settings size={19} />
            Settings
          </Link>
        </nav>

        <Link to="/login" className="mt-8 flex items-center gap-3 border-t border-gray-700 px-4 py-4 text-gray-300 hover:text-white md:mt-auto">
          <LogOut size={19} />
          Logout
        </Link>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1 p-5 md:p-8">

        <header className="mb-8">
          <Link to="/admin/dashboard" className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-[#087F8C] hover:underline">
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <h2 className="text-3xl font-bold text-[#171A1F]">
            Admin Settings
          </h2>
          <p className="mt-2 text-gray-500">
            Manage your administrator account and preferences.
          </p>
        </header>

        {/* Profile Settings */}
        <section className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-[#E6F5F4] p-3 text-[#087F8C]">
              <UserRound size={23} />
            </div>
            <div>
              <h3 className="text-xl font-bold">Admin Profile</h3>
              <p className="text-sm text-gray-500">
                Update your administrator information.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">Admin Name</label>
              <input
                type="text"
                name="adminName"
                value={settings.adminName}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#087F8C]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Email Address</label>
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#087F8C]"
              />
            </div>
          </div>
        </section>

        {/* Notification Settings */}
        <section className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-[#E6F5F4] p-3 text-[#087F8C]">
              <Bell size={23} />
            </div>
            <div>
              <h3 className="text-xl font-bold">Notification Preferences</h3>
              <p className="text-sm text-gray-500">
                Choose which notifications you want to receive.
              </p>
            </div>
          </div>

          {[
            { name: "notifications", label: "Enable all notifications" },
            { name: "bookingAlerts", label: "Booking notifications" },
            { name: "userAlerts", label: "New user notifications" },
          ].map((item) => (
            <label key={item.name} className="mb-4 flex cursor-pointer items-center justify-between gap-4">
              <span className="text-sm font-medium text-gray-700">
                {item.label}
              </span>
              <input
                type="checkbox"
                name={item.name}
                checked={settings[item.name]}
                onChange={handleChange}
                className="h-5 w-5 accent-[#087F8C]"
              />
            </label>
          ))}
        </section>

        {/* Security */}
        <section className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#E6F5F4] p-3 text-[#087F8C]">
              <ShieldCheck size={23} />
            </div>
            <div>
              <h3 className="text-xl font-bold">Security</h3>
              <p className="text-sm text-gray-500">
                Keep your administrator account secure.
              </p>
              <p className="mt-2 text-sm text-gray-600">
                Password management and role-based security will be connected with the backend.
              </p>
            </div>
          </div>
        </section>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 rounded-xl bg-[#087F8C] px-6 py-3 font-semibold text-white hover:bg-[#066b76]"
        >
          <Save size={19} />
          Save Settings
        </button>

      </main>
    </div>
  );
}

export default AdminSettings;
