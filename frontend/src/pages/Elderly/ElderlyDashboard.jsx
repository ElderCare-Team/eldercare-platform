
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard,
  CalendarDays,
  Search,
  HeartHandshake,
  UserRound,
  Settings,
  LogOut,
  Bell,
  Menu,
  X,
  Clock,
  MapPin,
  ArrowUpRight,
  Users,
  Activity,
  Mic,
  Plus,
  Star,
  ChevronRight,
  ShieldCheck
} from 'lucide-react'

function ElderlyDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, active: true, path: '/elderly/dashboard' },
    { name: 'Find Caregiver', icon: Search, path: '/elderly/caregivers' },
    { name: 'My Bookings', icon: CalendarDays, path: '/elderly/bookings' },
    { name: 'Voice Assistant', icon: Mic, path: '/elderly/voice-assistant' },
    { name: 'My Profile', icon: UserRound, path: '/elderly/profile' },
    { name: 'Settings', icon: Settings, path: '/elderly/settings' }
  ]

  const stats = [
    { title: 'Total Bookings', value: '12', icon: CalendarDays, color: 'bg-blue-50 text-blue-600', change: '+2 this month' },
    { title: 'Completed Services', value: '08', icon: ShieldCheck, color: 'bg-teal-50 text-teal-700', change: 'Successfully completed' },
    { title: 'Upcoming Visits', value: '02', icon: Clock, color: 'bg-orange-50 text-orange-600', change: 'Next visit tomorrow' },
    { title: 'Caregivers', value: '04', icon: Users, color: 'bg-purple-50 text-purple-600', change: 'Available connections' }
  ]

  const caregivers = [
    { name: 'Ananya Sharma', role: 'Personal Caregiver', rating: '4.9', experience: '5 years', initials: 'AS', color: 'bg-teal-100 text-teal-700' },
    { name: 'Rahul Kumar', role: 'Medical Assistant', rating: '4.8', experience: '4 years', initials: 'RK', color: 'bg-orange-100 text-orange-700' },
    { name: 'Priya Reddy', role: 'Companion Caregiver', rating: '4.9', experience: '6 years', initials: 'PR', color: 'bg-purple-100 text-purple-700' }
  ]

  return (
    <div className="min-h-screen bg-[#F5F3EE] text-[#171A1F]">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-[#171A1F] text-white transition-transform duration-300 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>

        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="rounded-xl bg-[#087F8C] p-2">
              <HeartHandshake size={26} />
            </div>
            <span className="text-2xl font-bold">
              Elder<span className="text-[#087F8C]">Care</span>
            </span>
          </Link>

          <button className="lg:hidden" onClick={() => setSidebarOpen(false)} aria-label="Close menu">
            <X size={23} />
          </button>
        </div>

        <div className="px-5 py-7">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
            Main Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    item.active
                      ? 'bg-[#087F8C] text-white shadow-lg'
                      : 'text-gray-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon size={20} />
                  {item.name}
                  {item.active && <ChevronRight className="ml-auto" size={17} />}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-5">
          <div className="mb-5 rounded-xl bg-[#242A31] p-4">
            <div className="flex items-center gap-2 text-[#087F8C]">
              <HeartHandshake size={20} />
              <span className="font-semibold text-white">Need Assistance?</span>
            </div>
            <p className="mt-2 text-xs leading-5 text-gray-400">
              Our support team is here to help you.
            </p>
            <button className="mt-3 text-sm font-semibold text-[#22B8C5]">
              Contact Support →
            </button>
          </div>

          <Link to="/" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-400 hover:bg-white/10 hover:text-white">
            <LogOut size={19} />
            Back to Home
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen lg:ml-72">

        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-5 md:px-8">

          <div className="flex items-center gap-4">
            <button
              className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>

            <div>
              <h2 className="text-lg font-bold">Dashboard</h2>
              <p className="hidden text-xs text-gray-500 sm:block">
                Manage your care and daily activities
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative rounded-full bg-gray-100 p-3 hover:bg-gray-200" aria-label="Notifications">
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="flex items-center gap-3 border-l border-gray-200 pl-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#087F8C] font-bold text-white">
                RK
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-bold">Ramesh Kumar</p>
                <p className="text-xs text-gray-500">Elderly User</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <div className="mx-auto max-w-7xl space-y-8 p-5 md:p-8">

          {/* Welcome Section */}
          <section className="relative overflow-hidden rounded-2xl bg-[#242A31] p-7 text-white md:p-10">
            <div className="relative z-10 max-w-2xl">
              <p className="font-medium text-[#22B8C5]">
                SATURDAY, OCTOBER 31, 2026
              </p>

              <h1 className="mt-4 text-3xl font-bold md:text-4xl">
                Good Morning, Ramesh! 👋
              </h1>

              <p className="mt-4 max-w-xl leading-7 text-gray-300">
                Welcome to your personal care dashboard.
                We're here to make your everyday life safer,
                healthier and more comfortable.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/elderly/caregivers"
                  className="flex items-center gap-2 rounded-xl bg-[#087F8C] px-5 py-3 font-semibold text-white hover:bg-[#066b76]"
                >
                  <Plus size={19} />
                  Book a Caregiver
                </Link>

                <Link
                  to="/elderly/voice-assistant"
                  className="flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 font-semibold hover:bg-white/10"
                >
                  <Mic size={19} />
                  Voice Assistant
                </Link>
              </div>
            </div>

            <div className="absolute -right-12 -top-20 hidden h-80 w-80 rounded-full border-[35px] border-[#087F8C]/20 md:block" />
            <div className="absolute -bottom-32 right-20 hidden h-64 w-64 rounded-full bg-[#087F8C]/10 md:block" />
          </section>

          {/* Statistics */}
          <section>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold">Your Overview</h2>
              <span className="text-sm text-gray-500">All time</span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon

                return (
                  <div key={stat.title} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                    <div className="flex items-center justify-between">
                      <div className={`rounded-xl p-3 ${stat.color}`}>
                        <Icon size={23} />
                      </div>
                      <ArrowUpRight size={19} className="text-gray-400" />
                    </div>

                    <h3 className="mt-5 text-3xl font-bold">{stat.value}</h3>
                    <p className="mt-1 text-sm font-semibold text-gray-700">
                      {stat.title}
                    </p>
                    <p className="mt-2 text-xs text-gray-400">{stat.change}</p>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Booking and Quick Actions */}
          <section className="grid gap-6 xl:grid-cols-3">

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm xl:col-span-2">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Upcoming Appointment</h2>
                <Link to="/elderly/bookings" className="text-sm font-semibold text-[#087F8C]">
                  View All
                </Link>
              </div>

              <div className="mt-6 rounded-xl border border-[#087F8C]/20 bg-[#087F8C]/5 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-[#087F8C]/10 px-3 py-1 text-xs font-semibold text-[#087F8C]">
                    Confirmed
                  </span>
                  <span className="text-xs text-gray-500">Booking ID: EC1024</span>
                </div>

                <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-bold">Personal Care Visit</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Caregiver: Ananya Sharma
                    </p>

                    <div className="mt-4 space-y-2 text-sm text-gray-600">
                      <p className="flex items-center gap-2">
                        <CalendarDays size={17} className="text-[#087F8C]" />
                        November 1, 2026
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock size={17} className="text-[#087F8C]" />
                        10:00 AM – 12:00 PM
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin size={17} className="text-[#087F8C]" />
                        Home Visit
                      </p>
                    </div>
                  </div>

                  <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-[#087F8C]/10 text-3xl font-bold text-[#087F8C]">
                    AS
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-gray-200 pt-5">
                  <Link to="/elderly/bookings" className="rounded-lg bg-[#087F8C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#066b76]">
                    View Booking
                  </Link>
                  <button className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold hover:bg-white">
                    Contact Caregiver
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold">Quick Actions</h2>

              <div className="mt-6 space-y-4">
                <Link to="/elderly/caregivers" className="flex items-center gap-4 rounded-xl bg-[#F5F3EE] p-4 transition hover:bg-[#087F8C]/10">
                  <div className="rounded-xl bg-[#087F8C]/10 p-3 text-[#087F8C]">
                    <Search size={22} />
                  </div>
                  <div>
                    <p className="font-semibold">Find Caregiver</p>
                    <p className="text-xs text-gray-500">Explore available caregivers</p>
                  </div>
                  <ChevronRight className="ml-auto text-gray-400" size={18} />
                </Link>

                <Link to="/elderly/bookings" className="flex items-center gap-4 rounded-xl bg-[#F5F3EE] p-4 transition hover:bg-[#087F8C]/10">
                  <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
                    <CalendarDays size={22} />
                  </div>
                  <div>
                    <p className="font-semibold">My Bookings</p>
                    <p className="text-xs text-gray-500">Check appointment status</p>
                  </div>
                  <ChevronRight className="ml-auto text-gray-400" size={18} />
                </Link>

                <Link to="/elderly/voice-assistant" className="flex items-center gap-4 rounded-xl bg-[#F5F3EE] p-4 transition hover:bg-[#087F8C]/10">
                  <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
                    <Mic size={22} />
                  </div>
                  <div>
                    <p className="font-semibold">Voice Assistant</p>
                    <p className="text-xs text-gray-500">Get help using your voice</p>
                  </div>
                  <ChevronRight className="ml-auto text-gray-400" size={18} />
                </Link>
              </div>
            </div>
          </section>

          {/* Recommended Caregivers */}
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">Recommended Caregivers</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Explore caregivers for your care requirements.
                </p>
              </div>

              <Link to="/elderly/caregivers" className="flex items-center gap-1 text-sm font-semibold text-[#087F8C]">
                View All <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {caregivers.map((person) => (
                <div key={person.name} className="rounded-xl border border-gray-200 p-5 transition hover:border-[#087F8C] hover:shadow-md">
                  <div className="flex items-center gap-4">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold ${person.color}`}>
                      {person.initials}
                    </div>

                    <div>
                      <h3 className="font-bold">{person.name}</h3>
                      <p className="text-xs text-gray-500">{person.role}</p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1 text-orange-500">
                      <Star size={16} fill="currentColor" /> {person.rating}
                    </span>
                    <span className="text-gray-500">{person.experience} experience</span>
                  </div>

                  <Link to="/elderly/caregivers" className="mt-5 flex items-center justify-center gap-2 rounded-lg border border-[#087F8C] py-2.5 text-sm font-semibold text-[#087F8C] transition hover:bg-[#087F8C] hover:text-white">
                    View Profile <ArrowUpRight size={16} />
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Wellness Banner */}
          <section className="flex flex-col justify-between gap-5 rounded-2xl bg-[#087F8C]/10 p-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-[#087F8C] p-4 text-white">
                <Activity size={28} />
              </div>
              <div>
                <h3 className="font-bold">Your Well-being Matters</h3>
                <p className="mt-1 text-sm text-gray-600">
                  Take care of your health and stay connected with your family.
                </p>
              </div>
            </div>

            <button className="rounded-xl bg-[#087F8C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#066b76]">
              Explore Wellness
            </button>
          </section>

          <footer className="border-t border-gray-200 py-6 text-center text-sm text-gray-500">
            © 2026 ElderCare. Intelligent Care. Compassionate Hearts.
          </footer>

        </div>
      </main>
    </div>
  )
}

export default ElderlyDashboard
