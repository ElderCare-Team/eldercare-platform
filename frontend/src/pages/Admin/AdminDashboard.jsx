
import React from "react";
import {
  LayoutDashboard,
  Users,
  UserRound,
  CalendarDays,
  Settings,
  LogOut,
  Bell,
  IndianRupee,
  CheckCircle,
  Clock,
  UserCheck,
  TrendingUp,
  Eye,
  MoreHorizontal,
} from "lucide-react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const stats = [
    {
      title: "Total Users",
      value: "256",
      icon: Users,
      change: "+12 this month",
    },
    {
      title: "Caregivers",
      value: "48",
      icon: UserCheck,
      change: "+5 this month",
    },
    {
      title: "Total Bookings",
      value: "184",
      icon: CalendarDays,
      change: "+18 this month",
    },
    {
      title: "Total Revenue",
      value: "₹85,400",
      icon: IndianRupee,
      change: "+8% this month",
    },
  ];

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
    { name: "Users", icon: Users, path: "/admin/users" },
    { name: "Caregivers", icon: UserRound, path: "/admin/caregivers" },
    { name: "Bookings", icon: CalendarDays, path: "/admin/bookings" },
    { name: "Settings", icon: Settings, path: "/admin/settings" },
  ];

  const recentBookings = [
    {
      id: "BK1001",
      customer: "Ramesh Kumar",
      caregiver: "Ananya Sharma",
      service: "Personal Care",
      date: "04 Dec 2026",
      status: "Confirmed",
    },
    {
      id: "BK1002",
      customer: "Lakshmi Devi",
      caregiver: "Priya Reddy",
      service: "Medical Assistance",
      date: "05 Dec 2026",
      status: "Pending",
    },
    {
      id: "BK1003",
      customer: "Suresh Rao",
      caregiver: "Rahul Kumar",
      service: "Daily Assistance",
      date: "06 Dec 2026",
      status: "Completed",
    },
    {
      id: "BK1004",
      customer: "Krishna Murthy",
      caregiver: "Meena Das",
      service: "Companion Care",
      date: "07 Dec 2026",
      status: "Pending",
    },
  ];

  const statusStyle = {
    Confirmed: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Completed: "bg-blue-100 text-blue-700",
  };

  return (
    <div className="min-h-screen bg-[#F5F3EE] text-[#171A1F] md:flex">

      {/* Sidebar */}
      <aside className="w-full bg-[#171A1F] p-5 text-white md:min-h-screen md:w-64 md:shrink-0">
        <h1 className="mb-2 text-2xl font-bold text-[#0FA3A8]">
          ElderCare
        </h1>

        <p className="mb-8 text-sm text-gray-400">
          Admin Portal
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                  item.name === "Dashboard"
                    ? "bg-[#087F8C] text-white"
                    : "text-gray-300 hover:bg-[#242A31]"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <Link
          to="/login"
          className="mt-8 flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white"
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
              Admin Dashboard
            </h2>
            <p className="mt-1 text-gray-500">
              Monitor and manage your ElderCare platform.
            </p>
          </div>

          <button className="rounded-full bg-white p-3 shadow-sm">
            <Bell size={21} />
          </button>
        </header>

        {/* Welcome Section */}
        <section className="mb-8 rounded-2xl bg-[#242A31] p-6 text-white">
          <h3 className="text-2xl font-bold">
            Welcome, Administrator!
          </h3>
          <p className="mt-2 text-gray-300">
            Here's an overview of your ElderCare platform.
          </p>
          <p className="mt-4 text-sm text-[#50C5C5]">
            Manage users, caregivers and bookings from one place.
          </p>
        </section>

        {/* Statistics */}
        <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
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
                  <Icon size={23} className="text-[#087F8C]" />
                </div>

                <h3 className="text-3xl font-bold">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs text-green-600">
                  {stat.change}
                </p>
              </div>
            );
          })}
        </section>

        {/* Quick Overview */}
        <section className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-3">
              <div className="rounded-lg bg-green-100 p-3 text-green-700">
                <CheckCircle size={22} />
              </div>
              <p className="font-medium">Completed Bookings</p>
            </div>
            <h3 className="text-3xl font-bold">126</h3>
            <p className="mt-1 text-sm text-gray-500">
              Successfully completed
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-3">
              <div className="rounded-lg bg-yellow-100 p-3 text-yellow-700">
                <Clock size={22} />
              </div>
              <p className="font-medium">Pending Bookings</p>
            </div>
            <h3 className="text-3xl font-bold">18</h3>
            <p className="mt-1 text-sm text-gray-500">
              Waiting for confirmation
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-3">
              <div className="rounded-lg bg-blue-100 p-3 text-blue-700">
                <TrendingUp size={22} />
              </div>
              <p className="font-medium">Platform Activity</p>
            </div>
            <h3 className="text-3xl font-bold">Active</h3>
            <p className="mt-1 text-sm text-gray-500">
              Platform overview
            </p>
          </div>

        </section>

        {/* Recent Bookings */}
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold">
                Recent Bookings
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Latest booking activity on the platform
              </p>
            </div>

            <Link
              to="/admin/bookings"
              className="text-sm font-semibold text-[#087F8C] hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead>
                <tr className="border-b text-sm text-gray-500">
                  <th className="p-3">Booking ID</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Caregiver</th>
                  <th className="p-3">Service</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {recentBookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="border-b border-gray-100 text-sm"
                  >
                    <td className="p-3 font-medium">
                      {booking.id}
                    </td>

                    <td className="p-3">
                      {booking.customer}
                    </td>

                    <td className="p-3">
                      {booking.caregiver}
                    </td>

                    <td className="p-3">
                      {booking.service}
                    </td>

                    <td className="p-3">
                      {booking.date}
                    </td>

                    <td className="p-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle[booking.status]}`}
                      >
                        {booking.status}
                      </span>
                    </td>

                    <td className="p-3">
                      <button
                        title="View booking"
                        className="text-[#087F8C] hover:text-[#066873]"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-8 text-center text-sm text-gray-400">
          © 2026 ElderCare. Admin Management Portal.
        </footer>

      </main>
    </div>
  );
};

export default AdminDashboard;
