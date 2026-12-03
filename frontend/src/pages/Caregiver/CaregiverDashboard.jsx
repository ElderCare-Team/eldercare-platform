
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard,
  CalendarDays,
  Clock,
  MapPin,
  IndianRupee,
  CheckCircle,
  XCircle,
  UserRound,
  Bell,
  BriefcaseBusiness,
  TrendingUp,
  LogOut
} from 'lucide-react'

function CaregiverDashboard() {
  const [bookings, setBookings] = useState(() => {
    return JSON.parse(localStorage.getItem('eldercareBookings') || '[]')
  })

  const updateRequest = (id, status) => {
    const updatedBookings = bookings.map((booking) =>
      booking.id === id
        ? { ...booking, caregiverStatus: status }
        : booking
    )

    setBookings(updatedBookings)

    localStorage.setItem(
      'eldercareBookings',
      JSON.stringify(updatedBookings)
    )
  }

  const pendingBookings = bookings.filter(
    (booking) => !booking.caregiverStatus || booking.caregiverStatus === 'Pending'
  )

  const acceptedBookings = bookings.filter(
    (booking) => booking.caregiverStatus === 'Accepted'
  )

  const rejectedBookings = bookings.filter(
    (booking) => booking.caregiverStatus === 'Rejected'
  )

  const earnings = acceptedBookings.reduce(
    (total, booking) => total + Number(booking.totalCost || 0),
    0
  )

  return (
    <div className="min-h-screen bg-[#F5F3EE] md:flex">

      {/* Sidebar */}
      <aside className="flex w-full flex-col bg-[#171A1F] p-5 text-white md:min-h-screen md:w-64">
        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-xl bg-[#087F8C] p-2">
            <HeartIcon />
          </div>
          <div>
            <h1 className="text-xl font-bold">ElderCare</h1>
            <p className="text-xs text-gray-400">Caregiver Portal</p>
          </div>
        </div>

        <nav className="space-y-2">
          <Link
            to="/caregiver/dashboard"
            className="flex items-center gap-3 rounded-xl bg-[#087F8C] px-4 py-3 font-semibold"
          >
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <a
            href="#requests"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-300 hover:bg-[#242A31]"
          >
            <BriefcaseBusiness size={19} />
            Booking Requests
          </a>

          <a
            href="#earnings"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-300 hover:bg-[#242A31]"
          >
            <IndianRupee size={19} />
            Earnings
          </a>

          <a
            href="#profile"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-300 hover:bg-[#242A31]"
          >
            <UserRound size={19} />
            My Profile
          </a>
        </nav>

        <div className="mt-8 border-t border-gray-700 pt-5 md:mt-auto">
          <Link
            to="/login"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-300 hover:bg-[#242A31]"
          >
            <LogOut size={19} />
            Logout
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">

        {/* Header */}
        <header className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#087F8C]">
              Caregiver Portal
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[#171A1F]">
              Welcome, Caregiver!
            </h1>
            <p className="mt-2 text-gray-500">
              Manage your appointments and provide quality care.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white p-3 shadow-sm">
              <Bell className="text-[#087F8C]" />
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#087F8C] font-bold text-white">
              CG
            </div>
          </div>
        </header>

        {/* Stats */}
        <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Total Requests"
            value={bookings.length}
            icon={<BriefcaseBusiness />}
            color="text-blue-600"
            bg="bg-blue-50"
          />

          <StatCard
            title="Pending Requests"
            value={pendingBookings.length}
            icon={<Clock />}
            color="text-orange-600"
            bg="bg-orange-50"
          />

          <StatCard
            title="Accepted Bookings"
            value={acceptedBookings.length}
            icon={<CheckCircle />}
            color="text-green-600"
            bg="bg-green-50"
          />

          <StatCard
            title="Total Earnings"
            value={`₹${earnings}`}
            icon={<TrendingUp />}
            color="text-[#087F8C]"
            bg="bg-[#E6F5F4]"
          />

        </section>

        {/* Booking Requests */}
        <section id="requests" className="mb-8">

          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-[#171A1F]">
                Booking Requests
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Review and manage your incoming care requests.
              </p>
            </div>

            <span className="w-fit rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
              {pendingBookings.length} Pending
            </span>
          </div>

          {bookings.length === 0 ? (
            <div className="rounded-2xl bg-white px-6 py-14 text-center shadow-sm">
              <BriefcaseBusiness
                size={48}
                className="mx-auto text-gray-300"
              />
              <h3 className="mt-4 text-xl font-bold text-[#171A1F]">
                No Booking Requests
              </h3>
              <p className="mt-2 text-gray-500">
                New caregiver requests will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {bookings.map((booking) => {
                const status = booking.caregiverStatus || 'Pending'

                return (
                  <div
                    key={booking.id}
                    className="rounded-2xl bg-white p-5 shadow-sm md:p-6"
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

                      <div>
                        <h3 className="text-xl font-bold text-[#171A1F]">
                          {booking.caregiverName || 'Caregiver Request'}
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                          Booking ID: {booking.id}
                        </p>
                      </div>

                      <span
                        className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${
                          status === 'Accepted'
                            ? 'bg-green-100 text-green-700'
                            : status === 'Rejected'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-orange-100 text-orange-700'
                        }`}
                      >
                        {status}
                      </span>
                    </div>

                    <div className="my-5 grid grid-cols-1 gap-5 border-y border-gray-100 py-5 sm:grid-cols-2 lg:grid-cols-3">

                      <Detail
                        icon={<CalendarDays />}
                        label="Booking Date"
                        value={booking.date}
                      />

                      <Detail
                        icon={<Clock />}
                        label="Preferred Time"
                        value={booking.time}
                      />

                      <Detail
                        icon={<BriefcaseBusiness />}
                        label="Service"
                        value={booking.service}
                      />

                      <Detail
                        icon={<Clock />}
                        label="Duration"
                        value={`${booking.duration || 0} hours`}
                      />

                      <Detail
                        icon={<MapPin />}
                        label="Location"
                        value={booking.address}
                      />

                      <Detail
                        icon={<IndianRupee />}
                        label="Estimated Payment"
                        value={`₹${booking.totalCost || 0}`}
                      />

                    </div>

                    {status === 'Pending' && (
                      <div className="flex flex-col gap-3 sm:flex-row">
                        <button
                          onClick={() => updateRequest(booking.id, 'Accepted')}
                          className="flex items-center justify-center gap-2 rounded-xl bg-[#087F8C] px-5 py-3 font-semibold text-white hover:bg-[#066b76]"
                        >
                          <CheckCircle size={18} />
                          Accept Request
                        </button>

                        <button
                          onClick={() => updateRequest(booking.id, 'Rejected')}
                          className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-3 font-semibold text-red-600 hover:bg-red-50"
                        >
                          <XCircle size={18} />
                          Reject Request
                        </button>
                      </div>
                    )}

                  </div>
                )
              })}
            </div>
          )}
        </section>

        {/* Earnings */}
        <section id="earnings" className="rounded-2xl bg-[#242A31] p-6 text-white md:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#087F8C] p-3">
              <IndianRupee size={25} />
            </div>
            <div>
              <h2 className="text-xl font-bold">Earnings Overview</h2>
              <p className="text-sm text-gray-400">
                Estimated value of accepted bookings
              </p>
            </div>
          </div>

          <h3 className="mt-6 text-4xl font-bold text-[#20C5CE]">
            ₹{earnings}
          </h3>

          <p className="mt-2 text-sm text-gray-400">
            Based on {acceptedBookings.length} accepted booking(s).
            This is not a completed payment record.
          </p>
        </section>

        {/* Profile Placeholder */}
        <section id="profile" className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <UserRound className="text-[#087F8C]" size={25} />
            <div>
              <h2 className="font-bold text-[#171A1F]">My Profile</h2>
              <p className="text-sm text-gray-500">
                Caregiver profile management will be added next.
              </p>
            </div>
          </div>
        </section>

      </main>
    </div>
  )
}

function HeartIcon() {
  return <UserRound size={25} className="text-white" />
}

function StatCard({ title, value, icon, color, bg }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>
        <div className={`rounded-xl p-3 ${bg} ${color}`}>
          {icon}
        </div>
      </div>
      <h2 className="mt-4 text-3xl font-bold text-[#171A1F]">
        {value}
      </h2>
    </div>
  )
}

function Detail({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="text-[#087F8C]">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="break-words font-medium text-[#171A1F]">
          {value || 'Not provided'}
        </p>
      </div>
    </div>
  )
}

export default CaregiverDashboard
