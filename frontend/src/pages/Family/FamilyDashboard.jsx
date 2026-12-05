
import React from "react";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  UserRound,
  Settings,
  Bell,
  Clock,
  CheckCircle,
  Heart,
  Phone,
  MapPin,
  Activity,
  LogOut,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const FamilyDashboard = () => {
  const location = useLocation();

  const elderly = {
    name: "Ramesh Kumar",
    age: 72,
    location: "Hyderabad, Telangana",
    caregiver: "Ananya Sharma",
    caregiverRole: "Personal Caregiver",
    phone: "+91 98765 43210",
  };

  const bookings = [
    {
      id: 1,
      service: "Daily Personal Care",
      caregiver: "Ananya Sharma",
      date: "04 December 2026",
      time: "09:00 AM - 12:00 PM",
      status: "Confirmed",
    },
    {
      id: 2,
      service: "Medical Assistance",
      caregiver: "Priya Reddy",
      date: "06 December 2026",
      time: "10:00 AM - 11:00 AM",
      status: "Pending",
    },
  ];

  const activities = [
    "Morning medication reminder completed",
    "Breakfast assistance completed",
    "Morning walk completed",
    "Health check-up recorded",
  ];

  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/family/dashboard",
    },
    {
      name: "Elderly Details",
      icon: UserRound,
      path: "/family/elderly-details",
    },
    {
      name: "Bookings",
      icon: CalendarDays,
      path: "/family/bookings",
    },
    {
      name: "Caregivers",
      icon: Users,
      path: "/elderly/caregivers",
    },
    {
      name: "Notifications",
      icon: Bell,
      path: "/family/notifications",
    },
    {
      name: "Settings",
      icon: Settings,
      path: "/family/settings",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F3EE] text-[#171A1F] md:flex">

      {/* Sidebar */}
      <aside className="flex w-full flex-col bg-[#171A1F] p-5 text-white md:min-h-screen md:w-64 md:shrink-0">
        <h1 className="mb-2 text-2xl font-bold text-[#0FA3A8]">
          ElderCare
        </h1>

        <p className="mb-8 text-sm text-gray-400">
          Family Portal
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                  active
                    ? "bg-[#087F8C] text-white"
                    : "text-gray-300 hover:bg-[#242A31]"
                }`}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <Link
          to="/login"
          className="mt-8 flex items-center gap-3 border-t border-gray-700 px-4 py-4 text-gray-300 hover:text-white md:mt-auto"
        >
          <LogOut size={19} />
          Logout
        </Link>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1 p-5 md:p-8">

        {/* Header */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">
              Family Dashboard
            </h2>

            <p className="mt-1 text-gray-500">
              Welcome back! Here's your loved one's care overview.
            </p>
          </div>

          <Link
            to="/family/notifications"
            className="rounded-full bg-white p-3 shadow-sm hover:bg-gray-100"
            aria-label="Notifications"
          >
            <Bell size={21} />
          </Link>
        </header>

        {/* Elderly Profile */}
        <section className="mb-8 rounded-2xl bg-[#242A31] p-6 text-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="mb-2 text-sm text-gray-400">
                Elderly Person
              </p>

              <h3 className="text-2xl font-bold">
                {elderly.name}
              </h3>

              <p className="mt-2 text-gray-300">
                Age: {elderly.age} years
              </p>

              <p className="mt-1 flex items-center gap-2 text-sm text-gray-300">
                <MapPin size={16} />
                {elderly.location}
              </p>

              <Link
                to="/family/elderly-details"
                className="mt-4 inline-block text-sm font-semibold text-[#20C5CE] hover:underline"
              >
                View Elderly Details →
              </Link>
            </div>

            <div className="rounded-xl bg-[#087F8C] p-5">
              <Heart size={30} />
              <p className="mt-2 text-sm">Care Status</p>
              <p className="font-semibold">Care Active</p>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Total Bookings",
              value: "12",
              icon: CalendarDays,
            },
            {
              title: "Completed",
              value: "08",
              icon: CheckCircle,
            },
            {
              title: "Upcoming",
              value: "02",
              icon: Clock,
            },
            {
              title: "Caregivers",
              value: "04",
              icon: Users,
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl bg-white p-5 shadow-sm"
              >
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm text-gray-500">
                    {stat.title}
                  </p>

                  <Icon className="text-[#087F8C]" size={23} />
                </div>

                <h3 className="text-3xl font-bold">
                  {stat.value}
                </h3>
              </div>
            );
          })}
        </section>

        {/* Caregiver Information */}
        <section className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-xl font-bold">
              Current Caregiver
            </h3>

            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
              Active
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E1F1EF] text-[#087F8C]">
                <UserRound size={28} />
              </div>

              <div>
                <h4 className="font-semibold">
                  {elderly.caregiver}
                </h4>

                <p className="text-sm text-gray-500">
                  {elderly.caregiverRole}
                </p>
              </div>
            </div>

            <a
              href={`tel:${elderly.phone}`}
              className="flex items-center gap-2 rounded-lg bg-[#087F8C] px-4 py-2 text-white hover:bg-[#066873]"
            >
              <Phone size={17} />
              Contact
            </a>
          </div>
        </section>

        {/* Upcoming Bookings */}
        <section className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-bold">
              Upcoming Bookings
            </h3>

            <Link
              to="/family/bookings"
              className="text-sm font-semibold text-[#087F8C] hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="space-y-4">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-xl border border-gray-100 p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="font-semibold">
                      {booking.service}
                    </h4>

                    <p className="mt-1 text-sm text-gray-500">
                      Caregiver: {booking.caregiver}
                    </p>

                    <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                      <CalendarDays size={16} />
                      {booking.date}
                    </p>

                    <p className="mt-1 flex items-center gap-2 text-sm text-gray-600">
                      <Clock size={16} />
                      {booking.time}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      booking.status === "Confirmed"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {booking.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Care Activities */}
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <Activity className="text-[#087F8C]" size={23} />

            <h3 className="text-xl font-bold">
              Recent Care Activities
            </h3>
          </div>

          <div className="space-y-4">
            {activities.map((activity, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle
                  size={19}
                  className="shrink-0 text-green-600"
                />

                <p className="text-sm text-gray-600">
                  {activity}
                </p>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-8 text-center text-sm text-gray-400">
          © 2026 ElderCare. Caring for your loved ones.
        </footer>

      </main>
    </div>
  );
};

export default FamilyDashboard;
