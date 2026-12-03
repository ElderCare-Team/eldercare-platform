
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  UserRound,
  MapPin,
  Search,
  Eye,
  X,
  CheckCircle,
} from "lucide-react";

const initialBookings = [
  {
    id: "BK1001",
    caregiver: "Priya Sharma",
    service: "Daily Elderly Care",
    date: "2026-12-05",
    time: "09:00 AM - 01:00 PM",
    duration: "4 Hours",
    amount: 800,
    status: "Confirmed",
    location: "Hyderabad",
  },
  {
    id: "BK1002",
    caregiver: "Rahul Kumar",
    service: "Medical Assistance",
    date: "2026-12-07",
    time: "10:00 AM - 12:00 PM",
    duration: "2 Hours",
    amount: 500,
    status: "Pending",
    location: "Hyderabad",
  },
  {
    id: "BK1003",
    caregiver: "Sneha Reddy",
    service: "Personal Care",
    date: "2026-11-28",
    time: "08:00 AM - 11:00 AM",
    duration: "3 Hours",
    amount: 600,
    status: "Completed",
    location: "Secunderabad",
  },
  {
    id: "BK1004",
    caregiver: "Arjun Rao",
    service: "Companionship",
    date: "2026-11-25",
    time: "04:00 PM - 06:00 PM",
    duration: "2 Hours",
    amount: 400,
    status: "Cancelled",
    location: "Hyderabad",
  },
];

const FamilyBookings = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState(initialBookings);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedBooking, setSelectedBooking] = useState(null);

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.id.toLowerCase().includes(search.toLowerCase()) ||
      booking.caregiver.toLowerCase().includes(search.toLowerCase()) ||
      booking.service.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || booking.status === filter;

    return matchesSearch && matchesFilter;
  });

  const cancelBooking = (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    setBookings((previous) =>
      previous.map((booking) =>
        booking.id === id
          ? { ...booking, status: "Cancelled" }
          : booking
      )
    );

    setSelectedBooking(null);
  };

  const statusStyle = (status) => {
    const styles = {
      Confirmed: "bg-green-100 text-green-700",
      Pending: "bg-yellow-100 text-yellow-700",
      Completed: "bg-blue-100 text-blue-700",
      Cancelled: "bg-red-100 text-red-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  const counts = {
    All: bookings.length,
    Confirmed: bookings.filter((b) => b.status === "Confirmed").length,
    Pending: bookings.filter((b) => b.status === "Pending").length,
    Completed: bookings.filter((b) => b.status === "Completed").length,
    Cancelled: bookings.filter((b) => b.status === "Cancelled").length,
  };

  return (
    <div className="min-h-screen bg-[#F5F3EE] p-4 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <button
          onClick={() => navigate("/family/dashboard")}
          className="mb-5 flex items-center gap-2 text-sm text-gray-600 hover:text-[#087F8C]"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#171A1F]">
            Booking Management
          </h1>
          <p className="mt-2 text-gray-500">
            Manage and track your elderly care service bookings.
          </p>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
          {[
            { label: "Total Bookings", value: counts.All },
            { label: "Confirmed", value: counts.Confirmed },
            { label: "Pending", value: counts.Pending },
            { label: "Completed", value: counts.Completed },
            { label: "Cancelled", value: counts.Cancelled },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-white p-5 shadow-sm"
            >
              <p className="text-sm text-gray-500">{item.label}</p>
              <h2 className="mt-2 text-3xl font-bold text-[#171A1F]">
                {item.value}
              </h2>
            </div>
          ))}
        </div>

        {/* Search and Filter */}
        <div className="mb-6 flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-md">
            <Search
              className="absolute left-3 top-3 text-gray-400"
              size={19}
            />
            <input
              type="text"
              placeholder="Search booking or caregiver..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none focus:border-[#087F8C]"
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#087F8C]"
          >
            <option value="All">All Bookings</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        {/* Booking Cards */}
        <div className="space-y-4">
          {filteredBookings.length === 0 ? (
            <div className="rounded-2xl bg-white p-10 text-center">
              <CalendarDays
                size={40}
                className="mx-auto mb-3 text-gray-400"
              />
              <h3 className="font-semibold text-gray-700">
                No bookings found
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Try changing your search or filter.
              </p>
            </div>
          ) : (
            filteredBookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md md:p-6"
              >
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">

                  <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#087F8C]/10 text-[#087F8C]">
                      <UserRound size={28} />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-lg font-bold text-[#171A1F]">
                          {booking.caregiver}
                        </h3>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(
                            booking.status
                          )}`}
                        >
                          {booking.status}
                        </span>
                      </div>

                      <p className="mt-1 text-sm text-gray-500">
                        {booking.service} · {booking.id}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-2">
                          <CalendarDays size={16} className="text-[#087F8C]" />
                          {booking.date}
                        </span>

                        <span className="flex items-center gap-2">
                          <Clock size={16} className="text-[#087F8C]" />
                          {booking.time}
                        </span>

                        <span className="flex items-center gap-2">
                          <MapPin size={16} className="text-[#087F8C]" />
                          {booking.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                    <div>
                      <p className="text-xs text-gray-500">Estimated Amount</p>
                      <p className="mt-1 text-xl font-bold text-[#087F8C]">
                        ₹{booking.amount}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedBooking(booking)}
                        className="flex items-center gap-2 rounded-lg border border-[#087F8C] px-3 py-2 text-sm font-medium text-[#087F8C] hover:bg-[#087F8C]/10"
                      >
                        <Eye size={16} />
                        Details
                      </button>

                      {["Pending", "Confirmed"].includes(booking.status) && (
                        <button
                          onClick={() => cancelBooking(booking.id)}
                          className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Booking Details Modal */}
        {selectedBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#171A1F]">
                  Booking Details
                </h2>

                <button
                  onClick={() => setSelectedBooking(null)}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <Detail label="Booking ID" value={selectedBooking.id} />
                <Detail label="Caregiver" value={selectedBooking.caregiver} />
                <Detail label="Service" value={selectedBooking.service} />
                <Detail label="Date" value={selectedBooking.date} />
                <Detail label="Time" value={selectedBooking.time} />
                <Detail label="Duration" value={selectedBooking.duration} />
                <Detail label="Location" value={selectedBooking.location} />
                <Detail label="Amount" value={`₹${selectedBooking.amount}`} />

                <div className="flex items-center justify-between border-t pt-4">
                  <span className="text-sm text-gray-500">Booking Status</span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(
                      selectedBooking.status
                    )}`}
                  >
                    {selectedBooking.status}
                  </span>
                </div>
              </div>

              {["Pending", "Confirmed"].includes(selectedBooking.status) && (
                <button
                  onClick={() => cancelBooking(selectedBooking.id)}
                  className="mt-6 w-full rounded-xl bg-red-500 py-3 font-semibold text-white hover:bg-red-600"
                >
                  Cancel Booking
                </button>
              )}

              {selectedBooking.status === "Completed" && (
                <p className="mt-5 flex items-center justify-center gap-2 text-sm font-medium text-green-600">
                  <CheckCircle size={18} />
                  This booking has been completed.
                </p>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

const Detail = ({ label, value }) => (
  <div className="flex items-center justify-between gap-4 border-b border-gray-100 pb-3">
    <span className="text-sm text-gray-500">{label}</span>
    <span className="text-right text-sm font-semibold text-[#171A1F]">
      {value}
    </span>
  </div>
);

export default FamilyBookings;
