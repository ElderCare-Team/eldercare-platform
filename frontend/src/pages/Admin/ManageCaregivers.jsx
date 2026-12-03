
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
  CheckCircle,
  XCircle,
  Filter,
  X,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";

const ManageCaregivers = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [specialization, setSpecialization] = useState("All");
  const [selectedCaregiver, setSelectedCaregiver] = useState(null);

  const [caregivers, setCaregivers] = useState([
    {
      id: 1,
      name: "Ananya Sharma",
      email: "ananya@gmail.com",
      phone: "+91 9876543210",
      specialization: "Elderly Care",
      experience: "5 Years",
      rating: 4.8,
      status: "Approved",
    },
    {
      id: 2,
      name: "Priya Reddy",
      email: "priya@gmail.com",
      phone: "+91 9876543211",
      specialization: "Medical Assistance",
      experience: "3 Years",
      rating: 4.6,
      status: "Pending",
    },
    {
      id: 3,
      name: "Rahul Kumar",
      email: "rahul@gmail.com",
      phone: "+91 9876543212",
      specialization: "Personal Care",
      experience: "4 Years",
      rating: 4.7,
      status: "Approved",
    },
    {
      id: 4,
      name: "Meena Das",
      email: "meena@gmail.com",
      phone: "+91 9876543213",
      specialization: "Companion Care",
      experience: "2 Years",
      rating: 4.5,
      status: "Pending",
    },
    {
      id: 5,
      name: "Suresh Rao",
      email: "suresh@gmail.com",
      phone: "+91 9876543214",
      specialization: "Medical Assistance",
      experience: "6 Years",
      rating: 4.9,
      status: "Rejected",
    },
  ]);

  const updateStatus = (id, newStatus) => {
    setCaregivers((previous) =>
      previous.map((caregiver) =>
        caregiver.id === id
          ? { ...caregiver, status: newStatus }
          : caregiver
      )
    );

    setSelectedCaregiver((previous) =>
      previous?.id === id
        ? { ...previous, status: newStatus }
        : previous
    );
  };

  const filteredCaregivers = caregivers.filter((caregiver) => {
    const matchesSearch =
      caregiver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caregiver.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSpecialization =
      specialization === "All" ||
      caregiver.specialization === specialization;

    return matchesSearch && matchesSpecialization;
  });

  const stats = [
    {
      title: "Total Caregivers",
      value: caregivers.length,
      color: "text-[#087F8C]",
    },
    {
      title: "Approved",
      value: caregivers.filter((c) => c.status === "Approved").length,
      color: "text-green-600",
    },
    {
      title: "Pending",
      value: caregivers.filter((c) => c.status === "Pending").length,
      color: "text-yellow-600",
    },
    {
      title: "Rejected",
      value: caregivers.filter((c) => c.status === "Rejected").length,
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
    Approved: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Rejected: "bg-red-100 text-red-700",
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
                  item.name === "Caregivers"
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
              Manage Caregivers
            </h2>
            <p className="mt-1 text-gray-500">
              Review and manage registered caregivers.
            </p>
          </div>

          <button className="rounded-full bg-white p-3 shadow-sm">
            <Bell size={21} />
          </button>
        </header>

        {/* Statistics */}
        <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="rounded-2xl bg-white p-5 shadow-sm"
            >
              <p className="text-sm text-gray-500">{stat.title}</p>
              <h3 className={`mt-3 text-3xl font-bold ${stat.color}`}>
                {stat.value}
              </h3>
            </div>
          ))}
        </section>

        {/* Caregiver List */}
        <section className="rounded-2xl bg-white p-5 shadow-sm md:p-6">

          <div className="mb-6">
            <h3 className="text-xl font-bold">All Caregivers</h3>
            <p className="mt-1 text-sm text-gray-500">
              View caregiver information and application status.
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
                placeholder="Search caregiver by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 outline-none focus:border-[#087F8C]"
              />
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3">
              <Filter size={18} className="text-gray-500" />

              <select
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                className="bg-transparent py-3 outline-none"
              >
                <option value="All">All Specializations</option>
                <option value="Elderly Care">Elderly Care</option>
                <option value="Medical Assistance">Medical Assistance</option>
                <option value="Personal Care">Personal Care</option>
                <option value="Companion Care">Companion Care</option>
              </select>
            </div>
          </div>

          {/* Caregiver Cards */}
          <div className="space-y-4">
            {filteredCaregivers.map((caregiver) => (
              <div
                key={caregiver.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-gray-100 p-4 transition hover:shadow-sm lg:flex-row lg:items-center"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#E1F1EF] text-[#087F8C]">
                    <UserRound size={27} />
                  </div>

                  <div>
                    <h4 className="font-semibold">
                      {caregiver.name}
                    </h4>
                    <p className="text-sm text-gray-500">
                      {caregiver.email}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {caregiver.specialization} · {caregiver.experience}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-1 text-sm text-yellow-600">
                    <Star size={16} fill="currentColor" />
                    {caregiver.rating}
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle[caregiver.status]}`}
                  >
                    {caregiver.status}
                  </span>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedCaregiver(caregiver)}
                      title="View details"
                      className="rounded-lg border border-[#087F8C] p-2 text-[#087F8C] hover:bg-[#E1F1EF]"
                    >
                      <Eye size={18} />
                    </button>

                    {caregiver.status !== "Approved" && (
                      <button
                        onClick={() => updateStatus(caregiver.id, "Approved")}
                        title="Approve caregiver"
                        className="rounded-lg bg-green-100 p-2 text-green-700 hover:bg-green-200"
                      >
                        <CheckCircle size={18} />
                      </button>
                    )}

                    {caregiver.status !== "Rejected" && (
                      <button
                        onClick={() => updateStatus(caregiver.id, "Rejected")}
                        title="Reject caregiver"
                        className="rounded-lg bg-red-100 p-2 text-red-700 hover:bg-red-200"
                      >
                        <XCircle size={18} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {filteredCaregivers.length === 0 && (
              <p className="py-8 text-center text-gray-500">
                No caregivers found.
              </p>
            )}
          </div>

          <p className="mt-5 text-sm text-gray-500">
            Showing {filteredCaregivers.length} of {caregivers.length} caregivers
          </p>
        </section>

        {/* Caregiver Details Modal */}
        {selectedCaregiver && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-xl font-bold">
                  Caregiver Details
                </h3>

                <button
                  onClick={() => setSelectedCaregiver(null)}
                  className="rounded-full p-2 hover:bg-gray-100"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-3 text-sm">
                <p><strong>Name:</strong> {selectedCaregiver.name}</p>
                <p><strong>Email:</strong> {selectedCaregiver.email}</p>
                <p><strong>Phone:</strong> {selectedCaregiver.phone}</p>
                <p><strong>Specialization:</strong> {selectedCaregiver.specialization}</p>
                <p><strong>Experience:</strong> {selectedCaregiver.experience}</p>
                <p><strong>Rating:</strong> {selectedCaregiver.rating} / 5</p>
                <p><strong>Status:</strong> {selectedCaregiver.status}</p>
              </div>

              <button
                onClick={() => setSelectedCaregiver(null)}
                className="mt-6 w-full rounded-lg bg-[#087F8C] py-3 text-white hover:bg-[#066873]"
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

export default ManageCaregivers;
