
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  MapPin,
  UserRound,
  ShieldCheck,
  CheckCircle,
  HeartHandshake,
  IndianRupee,
  ClipboardList
} from 'lucide-react'

const caregivers = [
  {
    id: 1,
    name: 'Ananya Sharma',
    role: 'Certified Elderly Caregiver',
    experience: '5 years experience',
    rating: 4.9,
    price: 500,
    specialization: 'Personal Care',
    initials: 'AS'
  },
  {
    id: 2,
    name: 'Priya Reddy',
    role: 'Senior Care Specialist',
    experience: '7 years experience',
    rating: 4.8,
    price: 600,
    specialization: 'Medical Assistance',
    initials: 'PR'
  },
  {
    id: 3,
    name: 'Rahul Kumar',
    role: 'Home Care Assistant',
    experience: '4 years experience',
    rating: 4.7,
    price: 450,
    specialization: 'Daily Assistance',
    initials: 'RK'
  },
  {
    id: 4,
    name: 'Lakshmi Devi',
    role: 'Elderly Support Professional',
    experience: '6 years experience',
    rating: 4.9,
    price: 550,
    specialization: 'Companionship',
    initials: 'LD'
  }
]

function BookingPage() {
  const [searchParams] = useSearchParams()
  const caregiverId = Number(searchParams.get('caregiver')) || 1

  const caregiver =
    caregivers.find((item) => item.id === caregiverId) || caregivers[0]

  const [form, setForm] = useState({
    service: caregiver.specialization,
    date: '',
    time: '',
    duration: '2',
    address: '',
    phone: '',
    notes: ''
  })

  const [confirmed, setConfirmed] = useState(false)
  const [bookingId] = useState(
    () => `EC${Math.floor(100000 + Math.random() * 900000)}`
  )

  const totalCost = caregiver.price * Number(form.duration)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     setConfirmed(true)
//   }
    const handleSubmit = (e) => {
  e.preventDefault()

  const newBooking = {
    id: bookingId,
    caregiverId: caregiver.id,
    caregiverName: caregiver.name,
    service: form.service,
    date: form.date,
    time: form.time,
    duration: form.duration,
    phone: form.phone,
    address: form.address,
    notes: form.notes,
    totalCost: totalCost,
    status: 'Confirmed',
    createdAt: new Date().toISOString()
  }

  const existingBookings = JSON.parse(
    localStorage.getItem('eldercareBookings') || '[]'
  )

  const updatedBookings = [...existingBookings, newBooking]

  localStorage.setItem(
    'eldercareBookings',
    JSON.stringify(updatedBookings)
  )

  setConfirmed(true)
}

  const today = new Date().toISOString().split('T')[0]

  if (confirmed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F3EE] px-5 py-10">
        <div className="w-full max-w-xl rounded-3xl bg-white p-8 text-center shadow-lg md:p-12">

          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle size={45} className="text-green-600" />
          </div>

          <h1 className="text-3xl font-bold text-[#171A1F]">
            Booking Confirmed!
          </h1>

          <p className="mt-3 leading-7 text-gray-500">
            Your booking request has been created successfully.
            Here are your booking details.
          </p>

          <div className="my-8 rounded-2xl bg-[#F5F3EE] p-6 text-left">
            <div className="mb-4 flex justify-between">
              <span className="text-gray-500">Booking ID</span>
              <span className="font-bold text-[#087F8C]">{bookingId}</span>
            </div>

            <div className="mb-4 flex justify-between gap-3">
              <span className="text-gray-500">Caregiver</span>
              <span className="font-semibold text-right">{caregiver.name}</span>
            </div>

            <div className="mb-4 flex justify-between gap-3">
              <span className="text-gray-500">Service</span>
              <span className="font-semibold text-right">{form.service}</span>
            </div>

            <div className="mb-4 flex justify-between gap-3">
              <span className="text-gray-500">Date</span>
              <span className="font-semibold">{form.date}</span>
            </div>

            <div className="mb-4 flex justify-between gap-3">
              <span className="text-gray-500">Time</span>
              <span className="font-semibold">{form.time}</span>
            </div>

            <div className="mb-4 flex justify-between">
              <span className="text-gray-500">Duration</span>
              <span className="font-semibold">{form.duration} hours</span>
            </div>

            <div className="flex justify-between border-t border-gray-200 pt-4">
              <span className="font-bold">Estimated Total</span>
              <span className="text-xl font-bold text-[#087F8C]">
                ₹{totalCost}
              </span>
            </div>
          </div>

          <p className="mb-6 text-sm text-gray-500">
            This is a frontend demo confirmation. The booking has not been
            sent to a backend or caregiver.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to="/elderly/dashboard"
              className="flex-1 rounded-xl bg-[#087F8C] px-5 py-3 font-semibold text-white hover:bg-[#066b76]"
            >
              Back to Dashboard
            </Link>

            <Link
              to="/elderly/caregivers"
              className="flex-1 rounded-xl border border-gray-300 px-5 py-3 font-semibold text-[#242A31] hover:bg-gray-50"
            >
              Find Another Caregiver
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F5F3EE]">

      {/* Header */}
      <header className="border-b bg-white px-5 py-5 md:px-10">
        <Link
          to="/elderly/caregivers"
          className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#087F8C]"
        >
          <ArrowLeft size={17} />
          Back to Caregivers
        </Link>

        <h1 className="text-2xl font-bold text-[#171A1F]">
          Book a Caregiver
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Schedule reliable care at your convenience.
        </p>
      </header>

      <main className="mx-auto grid max-w-7xl gap-7 px-5 py-8 lg:grid-cols-3 md:px-10">

        {/* Booking Form */}
        <section className="lg:col-span-2">
          <form
            onSubmit={handleSubmit}
            className="space-y-7 rounded-2xl bg-white p-6 shadow-sm md:p-8"
          >

            <div>
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-[#E6F5F4] p-3 text-[#087F8C]">
                  <ClipboardList size={22} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#171A1F]">
                    Booking Details
                  </h2>
                  <p className="text-sm text-gray-500">
                    Enter your care requirements.
                  </p>
                </div>
              </div>

              <label className="mb-2 block text-sm font-semibold text-[#242A31]">
                Select Service
              </label>

              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#087F8C]"
              >
                <option value="Personal Care">Personal Care</option>
                <option value="Medical Assistance">Medical Assistance</option>
                <option value="Daily Assistance">Daily Assistance</option>
                <option value="Companionship">Companionship</option>
              </select>
            </div>

            <div>
              <h3 className="mb-4 flex items-center gap-2 font-bold text-[#171A1F]">
                <CalendarDays size={20} className="text-[#087F8C]" />
                Schedule Your Visit
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Booking Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    min={today}
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#087F8C]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Preferred Time
                  </label>
                  <input
                    type="time"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#087F8C]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Service Duration
                  </label>
                  <select
                    name="duration"
                    value={form.duration}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#087F8C]"
                  >
                    <option value="1">1 Hour</option>
                    <option value="2">2 Hours</option>
                    <option value="3">3 Hours</option>
                    <option value="4">4 Hours</option>
                    <option value="6">6 Hours</option>
                    <option value="8">8 Hours</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4 flex items-center gap-2 font-bold text-[#171A1F]">
                <MapPin size={20} className="text-[#087F8C]" />
                Contact & Location
              </h3>

              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    pattern="[0-9]{10}"
                    title="Enter a valid 10-digit phone number"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#087F8C]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Complete Address
                  </label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Enter house number, street, city and PIN code"
                    rows={3}
                    required
                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#087F8C]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Additional Instructions (Optional)
                  </label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Any special care requirements..."
                    rows={3}
                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#087F8C]"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#E6F5F4] p-4 text-sm text-[#087F8C]">
              <div className="flex items-center gap-2 font-semibold">
                <ShieldCheck size={19} />
                Your care details are important.
              </div>
              <p className="mt-1">
                Please check your contact details and booking schedule before confirming.
              </p>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#087F8C] py-4 font-bold text-white transition hover:bg-[#066b76]"
            >
              <CheckCircle size={20} />
              Confirm Booking
            </button>

          </form>
        </section>

        {/* Booking Summary */}
        <aside className="space-y-5">

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-bold text-[#171A1F]">
              Selected Caregiver
            </h2>

            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E6F5F4] text-xl font-bold text-[#087F8C]">
                {caregiver.initials}
              </div>

              <div>
                <h3 className="font-bold text-[#171A1F]">
                  {caregiver.name}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {caregiver.role}
                </p>
                <p className="mt-1 text-sm text-yellow-600">
                  ★ {caregiver.rating} Rating
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3 border-t border-gray-100 pt-5 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Experience</span>
                <span className="font-medium">{caregiver.experience}</span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Service</span>
                <span className="font-medium text-right">{form.service}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-bold text-[#171A1F]">
              Cost Estimate
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Hourly Rate</span>
                <span className="font-medium">₹{caregiver.price}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Duration</span>
                <span className="font-medium">{form.duration} hours</span>
              </div>

              <div className="flex justify-between border-t border-gray-100 pt-4">
                <span className="font-semibold text-[#171A1F]">
                  Estimated Total
                </span>
                <span className="text-xl font-bold text-[#087F8C]">
                  ₹{totalCost}
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs leading-5 text-gray-400">
              This is an estimated amount based on sample hourly rates.
              Final pricing may change after backend integration.
            </p>
          </div>

          <div className="rounded-2xl bg-[#242A31] p-6 text-white">
            <div className="flex items-center gap-3">
              <HeartHandshake size={25} className="text-[#20C5CE]" />
              <h3 className="font-bold">Need Help?</h3>
            </div>
            <p className="mt-3 text-sm leading-6 text-gray-300">
              Contact our support team if you need assistance with your booking.
            </p>
          </div>

        </aside>
      </main>
    </div>
  )
}

export default BookingPage
