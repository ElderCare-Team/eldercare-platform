
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarDays,
  Clock,
  MapPin,
  IndianRupee,
  ClipboardList,
  XCircle,
  ArrowLeft
} from 'lucide-react'

function MyBookings() {
  const [bookings, setBookings] = useState(() => {
    return JSON.parse(localStorage.getItem('eldercareBookings') || '[]')
  })

  const cancelBooking = (id) => {
    const updatedBookings = bookings.map((booking) =>
      booking.id === id
        ? { ...booking, status: 'Cancelled' }
        : booking
    )

    setBookings(updatedBookings)
    localStorage.setItem('eldercareBookings', JSON.stringify(updatedBookings))
  }

  return (
    <div className="min-h-screen bg-[#F5F3EE] p-5 md:p-8">
      <div className="mx-auto max-w-6xl">

        <Link
          to="/elderly/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#087F8C] hover:underline"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#087F8C]">
            ElderCare
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#171A1F]">
            My Bookings
          </h1>
          <p className="mt-2 text-gray-600">
            View and manage your caregiver bookings.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Bookings</p>
            <h2 className="mt-2 text-3xl font-bold text-[#171A1F]">
              {bookings.length}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Confirmed</p>
            <h2 className="mt-2 text-3xl font-bold text-[#087F8C]">
              {bookings.filter((b) => b.status === 'Confirmed').length}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Cancelled</p>
            <h2 className="mt-2 text-3xl font-bold text-red-500">
              {bookings.filter((b) => b.status === 'Cancelled').length}
            </h2>
          </div>
        </div>

        {bookings.length === 0 ? (
          <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
            <ClipboardList
              size={52}
              className="mx-auto text-gray-300"
            />
            <h2 className="mt-5 text-xl font-bold text-[#171A1F]">
              No Bookings Yet
            </h2>
            <p className="mt-2 text-gray-500">
              You haven't booked a caregiver yet.
            </p>
            <Link
              to="/elderly/caregivers"
              className="mt-6 inline-block rounded-xl bg-[#087F8C] px-6 py-3 font-semibold text-white hover:bg-[#066b75]"
            >
              Find a Caregiver
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-2xl bg-white p-5 shadow-sm md:p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="text-xl font-bold text-[#171A1F]">
                      {booking.caregiverName || 'Caregiver'}
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      Booking ID: {booking.id}
                    </p>
                  </div>

                  <span
                    className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${
                      booking.status === 'Cancelled'
                        ? 'bg-red-100 text-red-600'
                        : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {booking.status || 'Confirmed'}
                  </span>
                </div>

                <div className="my-5 grid grid-cols-1 gap-4 border-y border-gray-100 py-5 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="flex items-center gap-3">
                    <CalendarDays className="text-[#087F8C]" />
                    <div>
                      <p className="text-xs text-gray-500">Date</p>
                      <p className="font-medium text-[#171A1F]">
                        {booking.date || 'Not provided'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="text-[#087F8C]" />
                    <div>
                      <p className="text-xs text-gray-500">Time</p>
                      <p className="font-medium text-[#171A1F]">
                        {booking.time || 'Not provided'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <IndianRupee className="text-[#087F8C]" />
                    <div>
                      <p className="text-xs text-gray-500">Total Cost</p>
                      <p className="font-medium text-[#171A1F]">
                        ₹{booking.totalCost ?? booking.total ?? 0}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <ClipboardList className="text-[#087F8C]" />
                    <div>
                      <p className="text-xs text-gray-500">Service</p>
                      <p className="font-medium text-[#171A1F]">
                        {booking.service || 'Care Service'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="text-[#087F8C]" />
                    <div>
                      <p className="text-xs text-gray-500">Duration</p>
                      <p className="font-medium text-[#171A1F]">
                        {booking.duration || 'Not provided'} hours
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin className="text-[#087F8C]" />
                    <div>
                      <p className="text-xs text-gray-500">Address</p>
                      <p className="font-medium text-[#171A1F]">
                        {booking.address || 'Not provided'}
                      </p>
                    </div>
                  </div>
                </div>

                {booking.status !== 'Cancelled' && (
                  <button
                    onClick={() => cancelBooking(booking.id)}
                    className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    <XCircle size={17} />
                    Cancel Booking
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default MyBookings
