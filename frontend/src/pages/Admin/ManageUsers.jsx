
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
  UserPlus,
  Filter,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

const ManageUsers = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [selectedUser, setSelectedUser] = useState(null);

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Ramesh Kumar",
      email: "ramesh@gmail.com",
      phone: "+91 9876543210",
      role: "Elderly",
      status: "Active",
      joined: "12 Nov 2026",
    },
    {
      id: 2,
      name: "Ananya Sharma",
      email: "ananya@gmail.com",
      phone: "+91 9876543211",
      role: "Family",
      status: "Active",
      joined: "14 Nov 2026",
    },
    {
      id: 3,
      name: "Priya Reddy",
      email: "priya@gmail.com",
      phone: "+91 9876543212",
      role: "Caregiver",
      status: "Active",
      joined: "16 Nov 2026",
    },
    {
      id: 4,
      name: "Suresh Rao",
      email: "suresh@gmail.com",
      phone: "+91 9876543213",
      role: "Elderly",
      status: "Inactive",
      joined: "18 Nov 2026",
    },
    {
      id: 5,
      name: "Meena Das",
      email: "meena@gmail.com",
      phone: "+91 9876543214",
      role: "Caregiver",
      status: "Active",
      joined: "20 Nov 2026",
    },
    {
      id: 6,
      name: "Krishna Murthy",
      email: "krishna@gmail.com",
      phone: "+91 9876543215",
      role: "Family",
      status: "Active",
      joined: "22 Nov 2026",
    },
  ]);

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.phone.includes(searchTerm);

    const matchesRole =
      roleFilter === "All" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  const toggleStatus = (id) => {
    setUsers((previousUsers) =>
      previousUsers.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === "Active" ? "Inactive" : "Active",
            }
          : user
      )
    );
  };

  const stats = [
    {
      title: "Total Users",
      value: users.length,
      color: "text-[#087F8C]",
    },
    {
      title: "Elderly Users",
      value: users.filter((u) => u.role === "Elderly").length,
      color: "text-blue-600",
    },
    {
      title: "Family Members",
      value: users.filter((u) => u.role === "Family").length,
      color: "text-purple-600",
    },
    {
      title: "Caregivers",
      value: users.filter((u) => u.role === "Caregiver").length,
      color: "text-green-600",
    },
  ];

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
    { name: "Users", icon: Users, path: "/admin/users" },
    { name: "Caregivers", icon: UserRound, path: "/admin/caregivers" },
    { name: "Bookings", icon: CalendarDays, path: "/admin/bookings" },
    { name: "Settings", icon: Settings, path: "/admin/settings" },
  ];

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
                  item.name === "Users"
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
              Manage Users
            </h2>
            <p className="mt-1 text-gray-500">
              View and manage all registered ElderCare users.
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

        {/* Users Table */}
        <section className="rounded-2xl bg-white p-5 shadow-sm md:p-6">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold">All Users</h3>
              <p className="mt-1 text-sm text-gray-500">
                Registered users and their account details
              </p>
            </div>

            <button
              disabled
              title="User creation will be connected to the backend"
              className="flex cursor-not-allowed items-center gap-2 rounded-lg bg-[#087F8C] px-4 py-2 text-white opacity-60"
            >
              <UserPlus size={18} />
              Add User
            </button>
          </div>

          {/* Search and Filter */}
          <div className="mb-6 flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-3 text-gray-400"
                size={19}
              />
              <input
                type="text"
                placeholder="Search by name, email or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 outline-none focus:border-[#087F8C]"
              />
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3">
              <Filter size={18} className="text-gray-500" />
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="bg-transparent py-3 outline-none"
              >
                <option value="All">All Roles</option>
                <option value="Elderly">Elderly</option>
                <option value="Family">Family</option>
                <option value="Caregiver">Caregiver</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead>
                <tr className="border-b bg-gray-50 text-sm text-gray-500">
                  <th className="p-3">User</th>
                  <th className="p-3">Phone</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Joined Date</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-gray-100 text-sm hover:bg-gray-50"
                  >
                    <td className="p-3">
                      <p className="font-semibold">{user.name}</p>
                      <p className="text-xs text-gray-500">
                        {user.email}
                      </p>
                    </td>

                    <td className="p-3">{user.phone}</td>

                    <td className="p-3">
                      <span className="rounded-full bg-[#E1F1EF] px-3 py-1 text-xs font-medium text-[#087F8C]">
                        {user.role}
                      </span>
                    </td>

                    <td className="p-3">{user.joined}</td>

                    <td className="p-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          user.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>

                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setSelectedUser(user)}
                          title="View user"
                          className="text-[#087F8C] hover:text-[#066873]"
                        >
                          <Eye size={18} />
                        </button>

                        <button
                          onClick={() => toggleStatus(user.id)}
                          className="text-xs font-medium text-orange-600 hover:underline"
                        >
                          {user.status === "Active"
                            ? "Deactivate"
                            : "Activate"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredUsers.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="p-8 text-center text-gray-500"
                    >
                      No users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-sm text-gray-500">
            Showing {filteredUsers.length} of {users.length} users
          </p>
        </section>

        {/* User Details Modal */}
        {selectedUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-xl font-bold">User Details</h3>

                <button
                  onClick={() => setSelectedUser(null)}
                  className="rounded-full p-2 hover:bg-gray-100"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-3 text-sm">
                <p><strong>Name:</strong> {selectedUser.name}</p>
                <p><strong>Email:</strong> {selectedUser.email}</p>
                <p><strong>Phone:</strong> {selectedUser.phone}</p>
                <p><strong>Role:</strong> {selectedUser.role}</p>
                <p><strong>Joined:</strong> {selectedUser.joined}</p>
                <p><strong>Status:</strong> {selectedUser.status}</p>
              </div>

              <button
                onClick={() => setSelectedUser(null)}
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

export default ManageUsers;
