
import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  UserRound,
  CalendarDays,
  Settings,
  LogOut,
  Search,
  Bell,
  Eye,
  Filter,
  X,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";
import { Link } from "react-router-dom";

const ManageBookings = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedBooking, setSelectedBooking] = useState(null);

  const [bookings, setBookings] = useState([
    {
      id: "BK1001",
      elderly: "Ramesh Kumar",
      caregiver: "Ananya Sharma",
      service: "Personal Care",
      date: "04 Dec 2026",
      time: "09:00 AM - 12:00 PM",
      amount: 1500,
      status: "Confirmed",
    },
    {
      id: "BK1002",
      elderly: "Lakshmi Devi",
      caregiver: "Priya Reddy",
      service: "Medical Assistance",
      date: "05 Dec 2026",
      time: "10:00 AM - 11:00 AM",
      amount: 800,
      status: "Pending",
    },
    {
      id: "BK1003",
      elderly: "Suresh Rao",
      caregiver: "Rahul Kumar",
      service: "Daily Assistance",
      date: "06 Dec 2026",
      time: "08:00 AM - 11:00 AM",
      amount: 1200,
      status: "Completed",
    },
    {
      id: "BK1004",
      elderly: "Krishna Murthy",
      caregiver: "Meena Das",
      service: "Companion Care",
      date: "07 Dec 2026",
      time: "02:00 PM - 04:00 PM",
      amount: 1000,
      status: "Cancelled",
    },
    {
      id: "BK1005",
      elderly: "Radha Devi",
      caregiver: "Ananya Sharma",
      service: "Personal Care",
      date: "08 Dec 2026",
      time: "09:00 AM - 12:00 PM",
      amount: 1500,
      status: "Pending",
    },
  ]);

  const updateStatus = (id, newStatus) => {
    setBookings((previous) =>
      previous.map((booking) =>
        booking.id === id
          ? { ...booking, status: newStatus }
          : booking
      )
    );

    setSelectedBooking((previous) =>
      previous?.id === id
        ? { ...previous, status: newStatus }
        : previous
    );
  };

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.elderly.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.caregiver.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || booking.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const stats = [
    {
      title: "Total Bookings",
      value: bookings.length,
      icon: CalendarDays,
      color: "text-[#087F8C]",
    },
    {
      title: "Pending",
      value: bookings.filter((b) => b.status === "Pending").length,
      icon: Clock,
      color: "text-yellow-600",
    },
    {
      title: "Confirmed",
      value: bookings.filter((b) => b.status === "Confirmed").length,
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      title: "Cancelled",
      value: bookings.filter((b) => b.status === "Cancelled").length,
      icon: XCircle,
      color: "text-red-600",
    },
  ];

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
    { name: "Users", icon: Users, path: "/admin/users" },
    { name: "Caregivers", icon: UserRound, path: "/admin/caregivers" },
    { name: "Bookings", icon: CalendarDays, path: "/admin/bookings" },
    { name: "Settings", icon: Settings, path: "/admin/settings" },
  ];

  const statusStyle = {
    Pending: "bg-yellow-100 text-yellow-700",
    Confirmed: "bg-green-100 text-green-700",
    Completed: "bg-blue-100 text-blue-700",
    Cancelled: "bg-red-100 text-red-700",
  };

  return (
    <div className="min-h-screen bg-[#F5F3EE] text-[#171A1F] md:flex">

      {/* Sidebar */}
      <aside className="w-full bg-[#171A1F] p-5 text-white md:min-h-screen md:w-64 md:shrink-0">
        <h1 className="mb-2 text-2xl font-bold text-[#0FA3A8]">
          ElderCare
        </h1>

        <p className="mb-8 text-sm text-gray-400">Admin Portal</p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                  item.name === "Bookings"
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
              Manage Bookings
            </h2>
            <p className="mt-1 text-gray-500">
              Monitor and manage all ElderCare service bookings.
            </p>
          </div>

          <button className="rounded-full bg-white p-3 shadow-sm">
            <Bell size={21} />
          </button>
        </header>

        {/* Statistics */}
        <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <Icon size={22} className={stat.color} />
                </div>

                <h3 className={`mt-3 text-3xl font-bold ${stat.color}`}>
                  {stat.value}
                </h3>
              </div>
            );
          })}
        </section>

        {/* Booking Table */}
        <section className="rounded-2xl bg-white p-5 shadow-sm md:p-6">

          <div className="mb-6">
            <h3 className="text-xl font-bold">All Bookings</h3>
            <p className="mt-1 text-sm text-gray-500">
              View booking details and update booking status.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="mb-6 flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-3 top-3 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search booking ID, elderly or caregiver..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 outline-none focus:border-[#087F8C]"
              />
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3">
              <Filter size={18} className="text-gray-500" />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent py-3 outline-none"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="border-b bg-gray-50 text-sm text-gray-500">
                  <th className="p-3">Booking ID</th>
                  <th className="p-3">Elderly Person</th>
                  <th className="p-3">Caregiver</th>
                  <th className="p-3">Service</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredBookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="border-b border-gray-100 text-sm hover:bg-gray-50"
                  >
                    <td className="p-3 font-medium">{booking.id}</td>
                    <td className="p-3">{booking.elderly}</td>
                    <td className="p-3">{booking.caregiver}</td>
                    <td className="p-3">{booking.service}</td>
                    <td className="p-3">{booking.date}</td>
                    <td className="p-3">₹{booking.amount}</td>

                    <td className="p-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle[booking.status]}`}
                      >
                        {booking.status}
                      </span>
                    </td>

                    <td className="p-3">
                      <button
                        onClick={() => setSelectedBooking(booking)}
                        title="View booking"
                        className="text-[#087F8C] hover:text-[#066873]"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredBookings.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      className="p-8 text-center text-gray-500"
                    >
                      No bookings found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-sm text-gray-500">
            Showing {filteredBookings.length} of {bookings.length} bookings
          </p>
        </section>

        {/* Booking Details Modal */}
        {selectedBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-xl font-bold">Booking Details</h3>

                <button
                  onClick={() => setSelectedBooking(null)}
                  className="rounded-full p-2 hover:bg-gray-100"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-3 text-sm">
                <p><strong>Booking ID:</strong> {selectedBooking.id}</p>
                <p><strong>Elderly Person:</strong> {selectedBooking.elderly}</p>
                <p><strong>Caregiver:</strong> {selectedBooking.caregiver}</p>
                <p><strong>Service:</strong> {selectedBooking.service}</p>
                <p><strong>Date:</strong> {selectedBooking.date}</p>
                <p><strong>Time:</strong> {selectedBooking.time}</p>
                <p><strong>Amount:</strong> ₹{selectedBooking.amount}</p>
                <p><strong>Status:</strong> {selectedBooking.status}</p>
              </div>

              {selectedBooking.status === "Pending" && (
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => updateStatus(selectedBooking.id, "Confirmed")}
                    className="flex-1 rounded-lg bg-green-600 py-3 text-white hover:bg-green-700"
                  >
                    Confirm
                  </button>

                  <button
                    onClick={() => updateStatus(selectedBooking.id, "Cancelled")}
                    className="flex-1 rounded-lg bg-red-600 py-3 text-white hover:bg-red-700"
                  >
                    Cancel
                  </button>
                </div>
              )}

              <button
                onClick={() => setSelectedBooking(null)}
                className="mt-3 w-full rounded-lg border border-gray-200 py-3 hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default ManageBookings;
