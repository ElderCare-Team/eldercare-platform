
import { useState } from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  User,
  CheckCircle,
  XCircle,
  CalendarCheck,
} from "lucide-react";

function CaregiverSchedule() {
  const [selectedDate, setSelectedDate] = useState("2026-12-05");
  const [filter, setFilter] = useState("All");

  const [appointments, setAppointments] = useState([
    {
      id: 1,
      client: "Ramesh Kumar",
      service: "Daily Elderly Care",
      date: "2026-12-05",
      time: "09:00 AM - 11:00 AM",
      location: "Hyderabad, Telangana",
      status: "Upcoming",
    },
    {
      id: 2,
      client: "Lakshmi Devi",
      service: "Medication Assistance",
      date: "2026-12-05",
      time: "12:00 PM - 01:00 PM",
      location: "Secunderabad, Telangana",
      status: "Upcoming",
    },
    {
      id: 3,
      client: "Suresh Rao",
      service: "Personal Care",
      date: "2026-12-05",
      time: "03:00 PM - 05:00 PM",
      location: "Miyapur, Hyderabad",
      status: "Completed",
    },
    {
      id: 4,
      client: "Annapurna",
      service: "Daily Assistance",
      date: "2026-12-06",
      time: "10:00 AM - 12:00 PM",
      location: "Kukatpally, Hyderabad",
      status: "Upcoming",
    },
  ]);

  const updateStatus = (id, status) => {
    setAppointments((previous) =>
      previous.map((appointment) =>
        appointment.id === id
          ? { ...appointment, status }
          : appointment
      )
    );
  };

  const dateAppointments = appointments.filter(
    (appointment) => appointment.date === selectedDate
  );

  const filteredAppointments = dateAppointments.filter(
    (appointment) =>
      filter === "All" || appointment.status === filter
  );

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const stats = [
    {
      title: "Total Appointments",
      value: dateAppointments.length,
      icon: CalendarDays,
    },
    {
      title: "Upcoming",
      value: dateAppointments.filter(
        (a) => a.status === "Upcoming"
      ).length,
      icon: Clock,
    },
    {
      title: "Completed",
      value: dateAppointments.filter(
        (a) => a.status === "Completed"
      ).length,
      icon: CheckCircle,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F3EE] p-5 md:p-8">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#171A1F]">
            My Schedule
          </h1>
          <p className="mt-2 text-gray-600">
            Manage your daily appointments and care sessions.
          </p>
        </div>

        <div className="mb-6 rounded-2xl bg-[#242A31] p-6 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-gray-300">Selected Date</p>
              <h2 className="mt-2 text-2xl font-bold">
                {formatDate(selectedDate)}
              </h2>
            </div>

            <div className="rounded-xl bg-[#087F8C] p-3">
              <CalendarCheck size={30} />
            </div>
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm text-gray-300">
              Choose Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="rounded-lg border border-gray-500 bg-[#171A1F] px-4 py-3 text-white outline-none focus:border-teal-400"
            />
          </div>
        </div>

        <div className="mb-8 grid gap-5 md:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-gray-500">{stat.title}</p>
                  <Icon className="text-[#087F8C]" size={24} />
                </div>

                <h3 className="mt-5 text-3xl font-bold text-[#171A1F]">
                  {stat.value}
                </h3>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-[#171A1F]">
              Appointments
            </h2>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-[#087F8C]"
            >
              <option value="All">All Appointments</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="space-y-5">
            {filteredAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="rounded-xl border border-gray-100 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#171A1F]">
                      {appointment.service}
                    </h3>

                    <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                      <User size={16} />
                      {appointment.client}
                    </p>

                    <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                      <Clock size={16} />
                      {appointment.time}
                    </p>

                    <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                      <MapPin size={16} />
                      {appointment.location}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      appointment.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : appointment.status === "Cancelled"
                        ? "bg-red-100 text-red-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {appointment.status}
                  </span>
                </div>

                {appointment.status === "Upcoming" && (
                  <div className="mt-5 flex flex-wrap gap-3 border-t border-gray-100 pt-4">
                    <button
                      onClick={() =>
                        updateStatus(appointment.id, "Completed")
                      }
                      className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm text-white hover:bg-green-700"
                    >
                      <CheckCircle size={16} />
                      Mark Completed
                    </button>

                    <button
                      onClick={() =>
                        updateStatus(appointment.id, "Cancelled")
                      }
                      className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600 hover:bg-red-100"
                    >
                      <XCircle size={16} />
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            ))}

            {filteredAppointments.length === 0 && (
              <div className="py-12 text-center text-gray-500">
                <CalendarDays
                  size={40}
                  className="mx-auto mb-3 text-gray-300"
                />
                No appointments found for this date.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default CaregiverSchedule;
